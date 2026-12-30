// Shared DOM utilities for OpenBot Vault site
export function qs(s, r=document) {return r.querySelector(s)}
export function qsa(s, r=document) {return Array.from(r.querySelectorAll(s))}
export function ce(tag, attrs={}, text=''){
  const e=document.createElement(tag)
  Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v))
  if(text) e.textContent=text
  return e
}
export function renderError(msg, targetId='root'){
  document.getElementById(targetId).innerHTML=`<div class="card" style="color:red"><strong>Error:</strong> ${msg}</div>`
}
export function renderBusy(msg='Loading...', targetId='root'){
  document.getElementById(targetId).innerHTML=`<div class="card">${msg}</div>`
}
// Initialize page after DOMContentLoaded
export function onDomReady(cb){if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',cb);else cb()}
// Simple fetch + JSON
export async function json(url){const r=await fetch(url);if(!r.ok)throw new Error(`JSON ${r.status}`);return await r.json()}
export async function loadJSON(url){ return json(url); }
export function esc(s){ return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
// Pagination state
export function makePager(total, pageSize=20, renderItem){
  let page=1, nPages=Math.max(1, Math.ceil(total/pageSize))
  const render=()=>{const start=(page-1)*pageSize, end=Math.min(start+pageSize,total)}
  const pages=Array.from({length:nPages},(_,i)=>i+1)
  return {page,nPages,total,start,end,render,setPage:p=>{page=p;render();},first(){page=1;render()},last(){page=nPages;render()},next(){if(page<nPages){page+=1;render()}},prev(){if(page>1){page-=1;render()}}}
}
// Export global for inline scripts
if(typeof window==='undefined') globalThis={}
