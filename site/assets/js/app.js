// OpenBot Vault app layer: Supabase auth + shared UI helpers.
const cfg = window.OB_CONFIG || {};
export const CONFIG = cfg;
export const configured = Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase);
export const sb = configured ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
  auth: { persistSession: true, autoRefreshToken: true }
}) : null;

export function toast(msg, type = 'info') {
  let el = document.getElementById('ob-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'ob-toast';
    el.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:999;background:#1e1e1e;border:1px solid #3a3a3a;color:#fff;padding:12px 18px;border-radius:8px;font:600 14px Space Grotesk,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.5);max-width:90vw';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.borderColor = type === 'error' ? '#ff444f' : type === 'ok' ? '#00ae7a' : '#3a3a3a';
  el.style.display = 'block';
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.display = 'none'; }, 3600);
}

let authModal;
function injectAuthModal() {
  if (document.getElementById('auth-modal')) return;
  const wrap = document.createElement('div');
  wrap.className = 'modal';
  wrap.id = 'auth-modal';
  wrap.innerHTML = `
    <div class="modal-card" style="max-width:440px">
      <div class="modal-head">
        <div><div class="eyebrow">Account</div><h3 id="auth-title">Sign in</h3></div>
        <button class="close-btn" id="auth-close" aria-label="Close">×</button>
      </div>
      <div class="banner-warn" id="auth-note" style="display:none"></div>
      <form id="auth-form">
        <div class="field"><label>Email</label><input id="auth-email" type="email" required autocomplete="email" placeholder="you@example.com"></div>
        <div class="field" id="name-field" style="display:none"><label>Display name</label><input id="auth-name" type="text" placeholder="Trader"></div>
        <div class="field"><label>Password</label><input id="auth-password" type="password" required minlength="6" autocomplete="current-password" placeholder="••••••••"></div>
        <button class="btn btn-primary btn-block" type="submit" id="auth-submit">Sign in</button>
      </form>
      <div style="display:flex;gap:10px;margin:14px 0">
        <button class="btn btn-google btn-sm" style="flex:1" id="oauth-google">Google</button>
        <button class="btn btn-github btn-sm" style="flex:1" id="oauth-github">GitHub</button>
      </div>
      <p class="muted" style="font-size:13px;text-align:center;margin:0">
        <a href="#" id="auth-toggle">No account? Create one</a>
      </p>
    </div>`;
  document.body.appendChild(wrap);
  authModal = wrap;
  let mode = 'in';
  const setMode = (m) => {
    mode = m;
    document.getElementById('auth-title').textContent = m === 'in' ? 'Sign in' : 'Create account';
    document.getElementById('auth-submit').textContent = m === 'in' ? 'Sign in' : 'Sign up';
    document.getElementById('name-field').style.display = m === 'up' ? 'block' : 'none';
    document.getElementById('auth-password').autocomplete = m === 'in' ? 'current-password' : 'new-password';
    document.getElementById('auth-toggle').textContent = m === 'in' ? 'No account? Create one' : 'Have an account? Sign in';
  };
  document.getElementById('auth-toggle').onclick = (e) => { e.preventDefault(); setMode(mode === 'in' ? 'up' : 'in'); };
  document.getElementById('auth-close').onclick = () => wrap.classList.remove('open');
  wrap.addEventListener('click', (e) => { if (e.target === wrap) wrap.classList.remove('open'); });
  document.getElementById('auth-form').onsubmit = async (e) => {
    e.preventDefault();
    if (!sb) return toast('Backend not configured yet (missing Supabase keys).', 'error');
    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-password').value;
    try {
      if (mode === 'up') {
        const name = document.getElementById('auth-name').value.trim();
        const { error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name } } });
        if (error) throw error;
        toast('Check your email to confirm, then sign in.', 'ok');
        wrap.classList.remove('open');
      } else {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast('Welcome back.', 'ok');
        wrap.classList.remove('open');
        location.reload();
      }
    } catch (err) { toast(err.message || 'Auth failed', 'error'); }
  };
  const oauth = async (provider) => {
    if (!sb) return toast('Backend not configured yet.', 'error');
    const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo: location.href.split('#')[0] } });
    if (error) toast(error.message, 'error');
  };
  document.getElementById('oauth-google').onclick = () => oauth('google');
  document.getElementById('oauth-github').onclick = () => oauth('github');
  return wrap;
}

export function openAuth() {
  if (!configured) {
    toast('Community accounts activate after Supabase keys are added to assets/js/config.js.', 'error');
    return;
  }
  const m = authModal || injectAuthModal();
  m.classList.add('open');
}

export async function currentProfile() {
  if (!sb) return null;
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return null;
  const { data: profile } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  return { user, profile: profile || { id: user.id, display_name: user.email.split('@')[0] } };
}

export function initials(name) {
  return String(name || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase()).join('') || '?';
}

// Render a compact account control into every [data-auth-area].
export async function renderAuthArea() {
  const areas = document.querySelectorAll('[data-auth-area]');
  if (!areas.length) return;
  if (!configured) {
    areas.forEach(a => { a.innerHTML = `<button class="btn btn-secondary btn-sm" id="ob-auth-btn">Connect backend</button>`; });
    document.getElementById('ob-auth-btn')?.addEventListener('click', openAuth);
    return;
  }
  const ctx = await currentProfile();
  areas.forEach(a => {
    if (ctx) {
      const name = ctx.profile.display_name || ctx.user.email;
      a.innerHTML = `
        <span style="display:inline-flex;align-items:center;gap:8px">
          <span class="avatar" style="width:30px;height:30px;font-size:12px">${initials(name)}</span>
          <button class="btn btn-ghost btn-sm" id="ob-signout">Sign out</button>
        </span>`;
      a.querySelector('#ob-signout')?.addEventListener('click', async () => { await sb.auth.signOut(); location.reload(); });
    } else {
      a.innerHTML = `<button class="btn btn-primary btn-sm" id="ob-auth-btn">Sign in</button>`;
      a.querySelector('#ob-auth-btn')?.addEventListener('click', openAuth);
    }
  });
}

// Shared client-side bot XML validation (mirrors backend rules).
export function validateBotXml(text) {
  const errors = [], warnings = [];
  if (!text || text.length < 50) errors.push('File is empty or too small.');
  if (text && text.length > 2 * 1024 * 1024) errors.push('File exceeds 2 MB.');
  if (text && !/<xml[\s>]/i.test(text)) errors.push('Root element is not <xml>.');
  if (text && !/trade_definition|before_purchase|<block type="trade"/.test(text)) errors.push('No Deriv/Binary Bot trade blocks found.');
  const secrets = [];
  const tg = text?.match(/\b\d{8,10}:[A-Za-z0-9_-]{30,}\b/g);
  if (tg) secrets.push(...tg);
  if (/api[_-]?key|secret|password/i.test(text) && /[A-Za-z0-9]{24,}/.test(text)) warnings.push('Possible API key/secret embedded in XML — remove before sharing.');
  if (secrets.length) errors.push(`Embedded token(s) detected (${secrets.length}). Remove them.`);
  const urls = [...(text?.match(/https?:\/\/[^\s"'<>]+/g) || [])].filter(u => !/w3\.org|blockly|github\.com\/deriv-com|deriv\.com/.test(u));
  const martingale = /martingale|recovery multiplier|Recovery Multiplier/i.test(text) || /multiplier["']?\s*[:>]\s*(1\.[5-9]|[2-9])/i.test(text);
  const hasSL = /stop.?loss|max.?loss|Stop Loss/i.test(text);
  const hasTP = /take.?profit|Take Profit/i.test(text);
  let grade = 'C';
  if (!martingale && hasSL) grade = 'A';
  else if (martingale && hasSL) grade = 'B';
  else if (martingale && !hasSL) grade = 'D';
  else if (!hasSL) grade = 'C';
  let family = 'other';
  if (/DIGITEVEN|DIGITODD|evenodd/i.test(text)) family = 'evenodd';
  else if (/DIGITOVER|DIGITUNDER|overunder/i.test(text)) family = 'overunder';
  else if (/DIGITMATCH|DIGITDIFF|matchesdiffers/i.test(text)) family = 'matchesdiffers';
  else if (/CALL|PUT|risefall|callput/i.test(text)) family = 'risefall';
  const symbol = text?.match(/SYMBOL_LIST">([^<]+)</)?.[1] || null;
  const hash = async (str) => {
    const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(str.replace(/>\s+</g, '><').trim()));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  };
  return { errors, warnings, grade, family, symbol, martingale, hasSL, hasTP, externalUrls: [...new Set(urls)].slice(0, 20), hash };
}

renderAuthArea();
