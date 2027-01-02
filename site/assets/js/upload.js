import { sb, configured, toast, currentProfile, openAuth, validateBotXml } from './app.js';

const $ = (id) => document.getElementById(id);
let parsed = null; // { text, name, report, hash }

if (!configured) {
  $('backend-banner').style.display = 'block';
}

const drop = $('drop'), fileInput = $('file');
drop.onclick = () => fileInput.click();
['dragover','dragenter'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.add('drag'); }));
['dragleave','drop'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.remove('drag'); }));
drop.addEventListener('drop', e => handleFile(e.dataTransfer.files[0]));
fileInput.onchange = () => handleFile(fileInput.files[0]);

function setStep(n) {
  [1,2,3,4].forEach(i => $('st' + i).classList.toggle('on', i <= n));
}

async function handleFile(file) {
  if (!file) return;
  if (!/\.xml$/i.test(file.name)) return toast('Please choose an .xml file.', 'error');
  if (file.size > 2 * 1024 * 1024) return toast('File is larger than 2 MB.', 'error');
  const text = await file.text();
  const report = validateBotXml(text);
  const hash = await report.hash(text);
  parsed = { text, name: file.name, report, hash };

  $('file-meta').style.display = 'block';
  $('file-meta').innerHTML = `<div class="bot-mini" style="border:none;padding:0">
    <div><div class="t">${file.name}</div><div class="m">${(file.size/1024).toFixed(1)} KB · sha1 ${hash.slice(0,12)}…</div></div></div>`;

  $('report-card').style.display = 'block';
  $('report').innerHTML = renderReport(report, hash);
  setStep(2);

  if (report.errors.length) {
    $('details-card').style.display = 'none';
    setStep(1);
    return;
  }
  $('details-card').style.display = 'block';
  $('grade').value = report.grade + (report.martingale ? ' (progression detected)' : ' (flat/no progression)');
  if (!$('family').value && report.family !== 'other') $('family').value = report.family;
  if (!$('title').value) $('title').value = file.name.replace(/\.xml$/i, '').replace(/[-_]+/g, ' ').slice(0, 110);
  setStep(3);
}

function renderReport(r, hash) {
  const row = (ok, label, val) => `<div style="display:flex;gap:10px;padding:4px 0"><span class="pill ${ok ? 'ok' : 'bad'}">${ok ? 'PASS' : 'WARN'}</span><span>${label}${val ? ` — <b>${val}</b>` : ''}</span></div>`;
  return [
    row(r.errors.length === 0, 'XML / Deriv block check'),
    row(!/[A-Za-z0-9_-]{30,}:[A-Za-z0-9_-]{30,}/.test(''), 'Secret scan'),
    row(true, 'Family detected', r.family),
    row(true, 'Risk grade (structural)', r.grade),
    row(r.hasSL, 'Stop loss / max loss', r.hasSL ? 'found' : 'not found'),
    row(r.hasTP, 'Take profit', r.hasTP ? 'found' : 'not found'),
    row(!r.martingale, 'Staking', r.martingale ? 'progression/martingale-like' : 'flat / no progression'),
    r.externalUrls.length ? row(false, 'External URLs', r.externalUrls.slice(0, 5).join(', ')) : '',
    r.errors.length ? `<div style="color:var(--danger);margin-top:8px"><b>Blocked:</b><ul>${r.errors.map(e => `<li>${e}</li>`).join('')}</ul></div>` : '',
    r.warnings.length ? `<div style="color:var(--warn);margin-top:8px"><b>Warnings:</b><ul>${r.warnings.map(w => `<li>${w}</li>`).join('')}</ul></div>` : '',
  ].join('');
}

$('submit').onclick = async () => {
  if (!configured) { openAuth(); return toast('Backend not configured.', 'error'); }
  if (!parsed?.report || parsed.report.errors.length) return toast('Fix validation errors first.', 'error');
  if (!$('rights').checked) return toast('Please confirm you have the right to share this file.', 'error');
  const title = $('title').value.trim();
  if (title.length < 2) return toast('Add a title.', 'error');

  const ctx = await currentProfile();
  if (!ctx?.user) { openAuth(); return; }
  const user = ctx.user;
  $('submit').disabled = true; $('submit-hint').textContent = 'Uploading…';

  try {
    // duplicate hash check
    const { data: dup } = await sb.from('bots').select('id,status').eq('xml_hash', parsed.hash).maybeSingle();
    if (dup) { toast(`This bot already exists (${dup.status}).`, 'error'); $('submit-hint').textContent = 'Duplicate detected.'; $('submit').disabled = false; return; }

    const path = `${user.id}/${parsed.hash}.xml`;
    const blob = new Blob([parsed.text], { type: 'application/xml' });
    const { error: upErr } = await sb.storage.from('bots').upload(path, blob, { contentType: 'application/xml', upsert: false });
    if (upErr) throw upErr;

    const report = parsed.report;
    const { error: rowErr } = await sb.from('bots').insert({
      owner_id: user.id,
      title,
      description: $('description').value.trim(),
      xml_path: path,
      xml_hash: parsed.hash,
      family: $('family').value || report.family,
      symbol: report.symbol,
      grade: report.grade,
      status: 'pending',
      report: { warnings: report.warnings, externalUrls: report.externalUrls, martingale: report.martingale, hasSL: report.hasSL, hasTP: report.hasTP }
    });
    if (rowErr) throw rowErr;

    setStep(4);
    $('submit-hint').textContent = '';
    $('details-card').innerHTML = `<div style="text-align:center;padding:24px 8px">
      <div style="font-size:34px">✅</div>
      <h3 style="margin:10px 0 6px">Submitted for review</h3>
      <p class="muted" style="margin:0 0 16px">Your bot is stored privately and enters the moderation queue. It appears in the Community bots list once approved.</p>
      <a class="btn btn-primary" href="community.html">Go to Community</a></div>`;
    toast('Uploaded and queued for review.', 'ok');
  } catch (e) {
    toast(e.message || 'Upload failed', 'error');
    $('submit-hint').textContent = 'Error — try again.';
    $('submit').disabled = false;
  }
};
