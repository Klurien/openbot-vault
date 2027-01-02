import { sb, configured, toast, currentProfile, initials, openAuth } from './app.js';

const $ = (id) => document.getElementById(id);
let me = null;
let imageFile = null;

if (!configured) {
  $('backend-banner').style.display = 'block';
  $('feed').innerHTML = '<div class="empty">The social feed needs the Supabase backend. The bot library works now.</div>';
  $('bots-list').innerHTML = '<div class="empty">Community uploads activate after backend setup. Browse the <a href="library.html" style="color:var(--accent)">existing library</a>.</div>';
  $('post-btn').onclick = openAuth;
} else {
  init();
}

function timeAgo(ts) {
  const s = Math.floor((Date.now() - new Date(ts).getTime()) / 1000);
  if (s < 60) return s + 's';
  if (s < 3600) return Math.floor(s / 60) + 'm';
  if (s < 86400) return Math.floor(s / 3600) + 'h';
  return Math.floor(s / 86400) + 'd';
}

async function init() {
  const ctx = await currentProfile();
  me = ctx?.user || null;
  bindTabs();
  bindComposer();
  loadFeed();
  loadBots();
}

function bindTabs() {
  document.querySelectorAll('.app-tab').forEach(t => t.onclick = () => {
    document.querySelectorAll('.app-tab').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    $('tab-feed').style.display = t.dataset.tab === 'feed' ? '' : 'none';
    $('tab-bots').style.display = t.dataset.tab === 'bots' ? '' : 'none';
  });
}

function bindComposer() {
  $('pick-image').onclick = () => $('post-image').click();
  $('post-image').onchange = (e) => { imageFile = e.target.files[0] || null; $('image-name').textContent = imageFile ? imageFile.name : ''; };
  $('post-btn').onclick = createPost;
}

async function createPost() {
  if (!me) return openAuth();
  const body = $('post-body').value.trim();
  if (!body && !imageFile) return toast('Write something first.', 'error');
  const btn = $('post-btn'); btn.disabled = true; btn.textContent = 'Posting…';
  try {
    let media_paths = [];
    if (imageFile) {
      if (imageFile.size > 10 * 1024 * 1024) throw new Error('Image must be under 10 MB.');
      const path = `${me.id}/${Date.now()}-${imageFile.name.replace(/[^\w.-]+/g, '_')}`;
      const { error: upErr } = await sb.storage.from('posts-media').upload(path, imageFile);
      if (upErr) throw upErr;
      media_paths = [path];
    }
    const { error } = await sb.from('posts').insert({ author_id: me.id, body, media_paths, post_type: 'text' });
    if (error) throw error;
    $('post-body').value = ''; $('post-image').value = ''; $('image-name').textContent = ''; imageFile = null;
    toast('Posted.', 'ok');
    loadFeed();
  } catch (e) { toast(e.message || 'Could not post', 'error'); }
  finally { btn.disabled = false; btn.textContent = 'Post'; }
}

async function loadFeed() {
  const { data: posts, error } = await sb.from('posts')
    .select('id,body,created_at,media_paths,author_id,profiles:author_id(display_name,username,avatar_url)')
    .order('created_at', { ascending: false }).limit(50);
  if (error) { $('feed').innerHTML = `<div class="empty">${error.message}</div>`; return; }
  if (!posts?.length) { $('feed').innerHTML = '<div class="empty">No posts yet. Start the conversation.</div>'; return; }

  const likeRows = await sb.from('likes').select('post_id,user_id').in('post_id', posts.map(p => p.id));
  const likesByPost = {};
  for (const l of likeRows.data || []) { (likesByPost[l.post_id] ||= []).push(l.user_id); }

  $('feed').innerHTML = posts.map(p => {
    const prof = p.profiles || {};
    const name = prof.display_name || prof.username || 'Trader';
    const likes = likesByPost[p.id] || [];
    const liked = me && likes.includes(me.id);
    const img = (p.media_paths || [])[0]
      ? sb.storage.from('posts-media').getPublicUrl(p.media_paths[0]).data.publicUrl : '';
    return `<article class="post" data-id="${p.id}">
      <div class="post-head">
        <span class="avatar">${initials(name)}</span>
        <div><div class="post-user">${esc(name)}</div>
        <div class="post-handle">@${esc(prof.username || 'trader')} · ${timeAgo(p.created_at)}</div></div>
      </div>
      ${p.body ? `<div class="post-body">${esc(p.body)}</div>` : ''}
      ${img ? `<img class="post-media" src="${img}" alt="post image" loading="lazy">` : ''}
      <div class="post-actions">
        <button data-like class="${liked ? 'liked' : ''}">♥ <span>${likes.length}</span></button>
        <button data-comments>💬 <span class="cc" data-id="${p.id}">0</span></button>
      </div>
      <div class="comments" data-comments-for="${p.id}" style="display:none;margin-top:10px"></div>
    </article>`;
  }).join('');

  // comment counts + events
  const { data: comments } = await sb.from('comments').select('post_id');
  const cc = {};
  (comments || []).forEach(c => cc[c.post_id] = (cc[c.post_id] || 0) + 1);
  document.querySelectorAll('.cc').forEach(s => s.textContent = cc[s.dataset.id] || 0);

  document.querySelectorAll('[data-like]').forEach(b => b.onclick = () => toggleLike(b.closest('.post').dataset.id, b));
  document.querySelectorAll('[data-comments]').forEach(b => b.onclick = () => toggleComments(b.closest('.post').dataset.id));
}

async function toggleLike(pid, btn) {
  if (!me) return openAuth();
  const liked = btn.classList.contains('liked');
  if (liked) {
    await sb.from('likes').delete().eq('post_id', pid).eq('user_id', me.id);
    btn.classList.remove('liked');
  } else {
    await sb.from('likes').insert({ post_id: pid, user_id: me.id });
    btn.classList.add('liked');
  }
  const n = btn.querySelector('span');
  n.textContent = Math.max(0, Number(n.textContent) + (liked ? -1 : 1));
}

async function toggleComments(pid) {
  const box = document.querySelector(`[data-comments-for="${pid}"]`);
  if (box.style.display === 'block') { box.style.display = 'none'; return; }
  box.style.display = 'block';
  const { data } = await sb.from('comments').select('body,created_at,profiles:author_id(display_name,username)').eq('post_id', pid).order('created_at');
  box.innerHTML = (data || []).map(c => `<div style="font-size:13px;padding:6px 0;border-top:1px solid var(--border)"><b>${esc(c.profiles?.display_name || 'Trader')}</b> <span class="muted">${timeAgo(c.created_at)}</span><div>${esc(c.body)}</div></div>`).join('')
    + (me ? `<div style="display:flex;gap:8px;margin-top:8px"><input class="filter-input cinput" placeholder="Write a comment…" style="flex:1"><button class="btn btn-primary btn-sm csend">Send</button></div>`
          : `<button class="btn btn-secondary btn-sm" style="margin-top:8px" onclick="document.getElementById('auth-modal')?.classList.add('open')">Sign in to comment</button>`);
  const input = box.querySelector('.cinput');
  box.querySelector('.csend')?.addEventListener('click', async () => {
    const body = input.value.trim(); if (!body) return;
    await sb.from('comments').insert({ post_id: pid, author_id: me.id, body });
    toggleComments(pid); toggleComments(pid); loadFeed();
  });
  input?.addEventListener('keydown', e => { if (e.key === 'Enter') box.querySelector('.csend').click(); });
}

async function loadBots() {
  const { data: bots, error } = await sb.from('bots').select('id,title,family,grade,downloads,created_at').eq('status', 'approved').order('created_at', { ascending: false }).limit(100);
  if (error) { $('bots-list').innerHTML = `<div class="empty">${error.message}</div>`; return; }
  if (!bots?.length) { $('bots-list').innerHTML = '<div class="empty">No community uploads approved yet. <a href="upload.html" style="color:var(--accent)">Be the first.</a></div>'; return; }
  const fn = CONFIG.SUPABASE_URL ? `${CONFIG.SUPABASE_URL}/functions/v1/bot-download` : '#';
  $('bots-list').innerHTML = bots.map(b => `
    <div class="bot-mini">
      <div style="min-width:0">
        <div class="t">${esc(b.title)}</div>
        <div class="m">${esc(b.family || 'other')} · Grade ${esc(b.grade || '?')} · ${b.downloads} downloads · ${timeAgo(b.created_at)}</div>
      </div>
      <a class="btn btn-primary btn-sm" href="${fn}?id=${b.id}">Download</a>
    </div>`).join('');
}

function esc(s){return String(s??'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
