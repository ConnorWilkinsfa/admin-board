import {firebaseConfig} from './config.js';

/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pad=n=>String(n).padStart(2,'0');
const dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dstr(new Date());
const pd=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const addDays=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return dstr(d)};
const fmtD=(s,long)=>s?pd(s).toLocaleDateString(undefined,long?{weekday:'short',month:'short',day:'numeric',year:'numeric'}:{month:'short',day:'numeric'}):'';
const ago=t=>{if(!t)return'';const s=(Date.now()-t)/1000;if(s<60)return'just now';if(s<3600)return Math.floor(s/60)+'m ago';if(s<86400)return Math.floor(s/3600)+'h ago';if(s<604800)return Math.floor(s/86400)+'d ago';return new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric'})};
const clean=o=>JSON.parse(JSON.stringify(o));

const I={
  folder:c=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${esc(c)}" d="M2 6.5A2.5 2.5 0 0 1 4.5 4h5l2 2.5h8A2.5 2.5 0 0 1 22 9v8.5a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5z"/></svg>`,
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  me:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></svg>',
  all:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/></svg>',
  loose:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2.6"><path d="M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M9 6l6 6-6 6"/></svg>',
  board:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/></svg>',
  table:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M10 4v16"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 12l5 5L20 6"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  dots:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>',
  menu:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/></svg>',
  flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>',
  dot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>',
  people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.5 3.6-5 7-5s6.2 1.5 7 5M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.4 2.2 4 5"/></svg>',
  tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
  field:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10v4"/></svg>',
  mark:'<svg viewBox="0 0 24 24" fill="none" stroke="#1a0d08" stroke-width="2.6"><rect x="3.5" y="4" width="5" height="16" rx="1.2"/><rect x="10.5" y="4" width="5" height="10" rx="1.2"/><rect x="17.5" y="4" width="3" height="6" rx="1"/></svg>'
};

/* ---------- state ---------- */
const DEF={title:'Admin board',accent:'#ff6b4a',
  statuses:[{id:'todo',name:'Not started',color:'#5b616a'},{id:'working',name:'Working on it',color:'#c98a1c'},{id:'stuck',name:'Stuck',color:'#d9404a'},{id:'done',name:'Done',color:'#258a5a',done:true}],
  priorities:[{id:'low',name:'Low',color:'#3f8f86'},{id:'med',name:'Medium',color:'#b4861f'},{id:'high',name:'High',color:'#d9404a'},{id:'urgent',name:'Urgent',color:'#b3166b'}],
  tags:[],fields:[]};
const FOLDER_COLORS=['#ff6b4a','#3fb8a8','#e2a93b','#7aa7ff','#d96fb4','#9bc53d','#c0c4ca','#ff8f86'];
const AVC=['#3fb8a8','#e2a93b','#7aa7ff','#d96fb4','#9bc53d','#ffb199'];
const ACCENTS=['#ff6b4a','#3fb8a8','#e2a93b','#7aa7ff','#d96fb4','#9bc53d','#f1efe8'];
const FTYPES=[['text','Text'],['number','Number'],['date','Date'],['select','Dropdown'],['checkbox','Checkbox'],['person','Person'],['link','Link']];
const S={items:new Map(),comments:new Map(),members:{},settings:clean(DEF),me:'',meEmail:'',page:'home',fileId:null,ready:false,demo:false,admins:null};
let FB=null;

let P={};try{P=JSON.parse(localStorage.getItem('ab-prefs')||'{}')}catch(e){}
const savePrefs=()=>{try{localStorage.setItem('ab-prefs',JSON.stringify(P))}catch(e){}};
const pkey=pg=>pg.startsWith('s:')?'search':pg;
function prefs(pg){
  const k=pkey(pg),list=['mine','all','search'].includes(k);
  const d={view:list?'list':'board',by:'status',group:list?'folder':'status',sort:list?'due':'manual',showDone:!list,deep:false,hide:['start','updated','folder'],f:{status:[],who:[],tag:[],prio:[]},cal:today().slice(0,7)};
  P[k]=Object.assign(d,P[k]||{});P[k].f=Object.assign({status:[],who:[],tag:[],prio:[]},P[k].f||{});
  return P[k];
}
P._open=P._open||{};

/* ---------- accessors ---------- */
const all=()=>[...S.items.values()];
const folders=()=>all().filter(i=>i.type==='folder');
const files=()=>all().filter(i=>i.type==='file');
const byOrder=(a,b)=>(a.order||0)-(b.order||0);
const par=i=>i.parent&&S.items.get(i.parent)?.type==='folder'?i.parent:'';
const kids=pid=>folders().filter(f=>par(f)===pid).sort(byOrder);
const desc=id=>{const out=[];const walk=p=>{for(const k of kids(p)){out.push(k.id);walk(k.id)}};walk(id);return out};
const path=id=>{const out=[];let c=S.items.get(id),n=0;while(c&&n++<50){out.unshift(c);c=S.items.get(par(c))}return out};
const pathLabel=id=>path(id).map(f=>f.name).join(' / ');
const owners=f=>Array.isArray(f.who)?f.who:(f.who?[f.who]:[]);
const stOf=id=>S.settings.statuses.find(s=>s.id===id)||S.settings.statuses[0];
const prOf=id=>S.settings.priorities.find(p=>p.id===id);
const tagOf=id=>S.settings.tags.find(t=>t.id===id);
const isDone=f=>!!stOf(f.status)?.done;
const nameOf=u=>u?(S.members[u]?.name||'Someone'):'';
const initials=n=>String(n).split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('')||'?';
const avColor=u=>{let h=0;for(const c of String(u))h=(h*31+c.charCodeAt(0))>>>0;return AVC[h%AVC.length]};
const avs=ids=>ids.length?`<span class="avs">${ids.slice(0,4).map(u=>`<span class="av" style="background:${avColor(u)}" title="${esc(nameOf(u))}">${esc(initials(nameOf(u)))}</span>`).join('')}${ids.length>4?`<span class="av" style="background:var(--card2);color:var(--ink)">+${ids.length-4}</span>`:''}</span>`:'';
const pill=(name,color)=>`<span class="pill" style="background:${esc(color)}">${esc(name)}</span>`;
const dueHtml=f=>{if(!f.due)return'';const t=today(),late=f.due<t&&!isDone(f),soon=!late&&f.due<=addDays(t,2)&&!isDone(f);return `<span class="due${late?' late':soon?' soon':''}">${late?'Overdue ':f.due===t?'Due today ':'Due '}${f.due===t?'':esc(fmtD(f.due))}</span>`};
const tagsHtml=f=>(f.tags||[]).map(tagOf).filter(Boolean).map(t=>`<span class="tag"><i style="background:${esc(t.color)}"></i>${esc(t.name)}</span>`).join('');
const progHtml=f=>{const c=f.check||[];if(!c.length)return'';const d=c.filter(x=>x.done).length;return `<span class="prog"><span class="pb"><i style="width:${Math.round(d/c.length*100)}%"></i></span>${d}/${c.length}</span>`};
const cmtCount=id=>[...S.comments.values()].filter(c=>c.fileId===id).length;

/* ---------- data writes ---------- */
async function writeItem(id){
  if(S.demo)return;const it=S.items.get(id);if(!it)return;
  try{await FB.fs.setDoc(FB.fs.doc(FB.db,'items',id),clean(it))}catch(e){toast('That change did not save. Check your connection.')}
}
function put(id,patch,quiet){
  const cur=S.items.get(id)||{};const next={...cur,...patch,id};
  if(!quiet){next.updatedAt=Date.now();next.updatedBy=S.me}
  S.items.set(id,next);schedule();writeItem(id);return next;
}
function delItem(id){S.items.delete(id);schedule();if(!S.demo)FB.fs.deleteDoc(FB.fs.doc(FB.db,'items',id)).catch(()=>toast('Could not delete that.'))}
function putComment(c){S.comments.set(c.id,c);schedule();if(!S.demo)FB.fs.setDoc(FB.fs.doc(FB.db,'comments',c.id),clean(c)).catch(()=>toast('Comment did not save.'))}
function delComment(id){S.comments.delete(id);schedule();if(!S.demo)FB.fs.deleteDoc(FB.fs.doc(FB.db,'comments',id)).catch(()=>{})}
function saveSettings(patch){
  S.settings={...S.settings,...patch};applyTheme();schedule();
  if(!S.demo)FB.fs.setDoc(FB.fs.doc(FB.db,'config','board'),clean(S.settings)).catch(()=>toast('Settings did not save.'));
}
function setStatus(id,v){const st=stOf(v);put(id,{status:v,doneAt:st&&st.done?Date.now():null})}
function nextOrder(list){return list.length?Math.max(...list.map(x=>x.order||0))+1000:1000}
function createFile(o){
  const id=uid(),parent=o.parent||'';
  const sib=files().filter(f=>par(f)===parent);
  const st0=o.status||S.settings.statuses[0].id;
  put(id,{type:'file',name:(o.name||'').trim()||'Untitled file',parent,status:st0,doneAt:stOf(st0)?.done?Date.now():null,prio:o.prio||'',who:o.who||[],tags:o.tags||[],start:o.start||'',due:o.due||'',notes:'',check:[],cf:{},order:nextOrder(sib),createdBy:S.me,createdAt:Date.now()});
  return id;
}
function createFolder(name,parent){
  const id=uid();
  put(id,{type:'folder',name:(name||'').trim()||'New folder',parent:parent||'',color:FOLDER_COLORS[folders().length%FOLDER_COLORS.length],desc:'',order:nextOrder(kids(parent||'')),createdBy:S.me,createdAt:Date.now()});
  if(parent){P._open[parent]=true;savePrefs()}
  return id;
}

/* ---------- theme ---------- */
function applyTheme(){
  const a=S.settings.accent||DEF.accent;const r=parseInt(a.slice(1,3),16),g=parseInt(a.slice(3,5),16),b=parseInt(a.slice(5,7),16);
  const lum=(.299*r+.587*g+.114*b)/255;
  document.documentElement.style.setProperty('--acc',a);
  document.documentElement.style.setProperty('--accink',lum>.55?'#16120f':'#ffffff');
  document.title=S.settings.title||'Admin board';
}

/* ---------- render scheduling ---------- */
let raf=0,pendMain=false,pendDrawer=false;
const typing=sel=>{const a=document.activeElement,box=$(sel);if(!a||!box||!box.contains(a))return false;if(a.closest('.kadd,.tadd,[data-sub="ckadd"]')&&!a.value)return false;return a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&!['checkbox','date','color','radio'].includes(a.type))};
let pendSide=false;
function schedule(){if(raf)return;raf=setTimeout(()=>{raf=0;renderAll()},0)}
function renderAll(){
  if(!S.ready)return;
  if(typing('#side'))pendSide=true;else renderSide();
  if(typing('#main'))pendMain=true;else renderMain();
  if(S.fileId){if(typing('#drawer'))pendDrawer=true;else renderDrawer()}
}
document.addEventListener('focusout',()=>setTimeout(()=>{
  if(pendSide&&!typing('#side')){pendSide=false;renderSide()}
  if(pendMain&&!typing('#main')){pendMain=false;renderMain()}
  if(pendDrawer&&!typing('#drawer')){pendDrawer=false;if(S.fileId)renderDrawer()}
},0));

/* ---------- routing ---------- */
function parseHash(){const h=decodeURIComponent(location.hash.slice(1));const i=h.indexOf('|');S.page=(i<0?h:h.slice(0,i))||'home';S.fileId=i<0?null:h.slice(i+1)||null}
function go(pg,file){const h='#'+encodeURIComponent(pg)+(file?'|'+file:'');if(location.hash===h)route();else location.hash=h}
function route(){
  parseHash();closePop();$('#side').classList.remove('on');
  if(S.page.startsWith('f:')&&!S.items.get(S.page.slice(2))&&S.ready&&S.items.size){S.page='home'}
  renderSide();renderMain();
  if(S.fileId&&S.items.get(S.fileId)){renderDrawer();$('#drawer').classList.add('on');$('#scrim').classList.add('on')}
  else{S.fileId=null;$('#drawer').classList.remove('on');if(!$('#modal').classList.contains('on'))$('#scrim').classList.remove('on')}
}
window.addEventListener('hashchange',route);
const openFile=id=>go(S.page,id);
const closeFile=()=>go(S.page);

/* ---------- sidebar ---------- */
function openCount(ids){const set=new Set(ids);return files().filter(f=>set.has(par(f))&&!isDone(f)).length}
function treeHtml(pid,depth){
  return kids(pid).map(f=>{
    const ch=kids(f.id).length,open=!!P._open[f.id],on=S.page==='f:'+f.id;
    const n=openCount([f.id,...desc(f.id)]);
    return `<div class="nl${on?' on':''}" role="button" tabindex="0" data-act="go" data-pg="f:${esc(f.id)}" data-drop="${esc(f.id)}" style="padding-left:${8+depth*14}px">
      <button class="tw${ch?'':' none'}${open?' open':''}" data-act="tw" data-id="${esc(f.id)}" aria-label="${open?'Collapse':'Expand'} ${esc(f.name)}">${I.chev}</button>
      <span class="ic">${I.folder(f.color||FOLDER_COLORS[0])}</span><span class="t">${esc(f.name)}</span>${n?`<span class="c">${n}</span>`:''}</div>
      ${ch&&open?treeHtml(f.id,depth+1):''}`}).join('');
}
function renderSide(){
  const mine=files().filter(f=>owners(f).includes(S.me)&&!isDone(f)).length;
  const loose=files().filter(f=>!par(f)&&!isDone(f)).length;
  const nav=(pg,ic,label,c,drop)=>`<div class="nl${S.page===pg?' on':''}" role="button" tabindex="0" data-act="go" data-pg="${pg}"${drop!==undefined?` data-drop="${drop}"`:''}><span class="tw none"></span><span class="ic">${ic}</span><span class="t">${label}</span>${c?`<span class="c">${c}</span>`:''}</div>`;
  const sq=S.page.startsWith('s:')?S.page.slice(2):'';
  $('#side').innerHTML=`<div class="brand"><span class="mark">${I.mark}</span><b>${esc(S.settings.title)}</b></div>
  <form class="sq" data-sub="gsearch"><span>${I.search}</span><input id="gq" type="search" placeholder="Search everything" aria-label="Search everything" value="${esc(sq)}"></form>
  <button class="newbtn" data-act="new">${I.plus}New</button>
  <nav class="nav">
    ${nav('home',I.home,'Home')}${nav('mine',I.me,'My work',mine)}${nav('all',I.all,'All files',files().filter(f=>!isDone(f)).length)}${nav('loose',I.loose,'Loose files',loose,'')}
    <div class="sh"><span>Folders</span><button data-act="new" data-t="folder" aria-label="New folder" title="New folder">+</button></div>
    ${treeHtml('',0)||'<div class="nl" style="cursor:default"><span class="t" style="font-size:13px">No folders yet. Press + to add one.</span></div>'}
  </nav>
  <div class="foot">${S.me?`<span class="av" style="background:${avColor(S.me)};margin:0;border:0">${esc(initials(nameOf(S.me)))}</span>`:''}<span class="who">${esc(nameOf(S.me)||'')}</span>
    <button class="ib" data-act="go" data-pg="settings" title="Settings" aria-label="Settings">${I.gear}</button>
    ${S.demo?'':`<button class="ib" data-act="signout" title="Sign out" aria-label="Sign out">${I.out}</button>`}</div>`;
}

/* ---------- page model ---------- */
function pageInfo(pg){
  if(pg.startsWith('f:')){const f=S.items.get(pg.slice(2));if(!f)return null;return{kind:'folder',folder:f,title:f.name,parent:f.id}}
  if(pg==='loose')return{kind:'loose',title:'Loose files',sub:'Files that are not in any folder.',parent:''};
  if(pg==='mine')return{kind:'mine',title:'My work',sub:'Everything you own, from every folder.',parent:''};
  if(pg==='all')return{kind:'all',title:'All files',sub:'Every file on the board.',parent:''};
  if(pg.startsWith('s:'))return{kind:'search',q:pg.slice(2),title:`Search: ${pg.slice(2)}`,parent:''};
  return null;
}
function baseFiles(info,p){
  if(info.kind==='folder'){const set=new Set([info.folder.id,...(p.deep?desc(info.folder.id):[])]);return files().filter(f=>set.has(par(f)))}
  if(info.kind==='loose')return files().filter(f=>!par(f));
  if(info.kind==='mine')return files().filter(f=>owners(f).includes(S.me));
  if(info.kind==='search'){const q=info.q.toLowerCase();return files().filter(f=>matchQ(f,q))}
  return files();
}
function matchQ(f,q){
  if(!q)return true;
  const cf=Object.values(f.cf||{}).join(' ');
  const hay=[f.name,f.notes,owners(f).map(nameOf).join(' '),(f.tags||[]).map(t=>tagOf(t)?.name).join(' '),(f.check||[]).map(c=>c.text).join(' '),cf,stOf(f.status)?.name].join(' ').toLowerCase();
  return q.split(/\s+/).every(w=>hay.includes(w));
}
const PRI_RANK=id=>{const i=S.settings.priorities.findIndex(p=>p.id===id);return i<0?-1:i};
function viewFiles(info,p,q){
  let l=baseFiles(info,p);
  if(!p.showDone)l=l.filter(f=>!isDone(f));
  const F=p.f;
  if(F.status.length)l=l.filter(f=>F.status.includes(f.status));
  if(F.prio.length)l=l.filter(f=>F.prio.includes(f.prio||''));
  if(F.who.length)l=l.filter(f=>owners(f).some(u=>F.who.includes(u))||(F.who.includes('')&&!owners(f).length));
  if(F.tag.length)l=l.filter(f=>(f.tags||[]).some(t=>F.tag.includes(t)));
  if(q)l=l.filter(f=>matchQ(f,q.toLowerCase()));
  const s=p.sort;
  const cmp={manual:byOrder,due:(a,b)=>(a.due||'9999').localeCompare(b.due||'9999')||byOrder(a,b),prio:(a,b)=>PRI_RANK(b.prio)-PRI_RANK(a.prio)||byOrder(a,b),name:(a,b)=>(a.name||'').localeCompare(b.name||''),updated:(a,b)=>(b.updatedAt||0)-(a.updatedAt||0),created:(a,b)=>(b.createdAt||0)-(a.createdAt||0)}[s]||byOrder;
  return l.sort(cmp);
}
function groups(list,by){
  if(by==='none')return[{key:'*',name:'',color:'',items:list}];
  if(by==='status')return S.settings.statuses.map(s=>({key:s.id,name:s.name,color:s.color,items:list.filter(f=>stOf(f.status).id===s.id)}));
  if(by==='prio')return[...[...S.settings.priorities].reverse().map(p=>({key:p.id,name:p.name,color:p.color,items:list.filter(f=>f.prio===p.id)})),{key:'',name:'No priority',color:'#5b616a',items:list.filter(f=>!prOf(f.prio))}];
  if(by==='who'){const ids=Object.keys(S.members);return[...ids.map(u=>({key:u,name:nameOf(u),color:avColor(u),items:list.filter(f=>owners(f).includes(u))})),{key:'',name:'Nobody',color:'#5b616a',items:list.filter(f=>!owners(f).length)}]}
  if(by==='tag')return[...S.settings.tags.map(t=>({key:t.id,name:t.name,color:t.color,items:list.filter(f=>(f.tags||[]).includes(t.id))})),{key:'',name:'No tags',color:'#5b616a',items:list.filter(f=>!(f.tags||[]).length)}];
  if(by==='folder'){const keys=[...new Set(list.map(par))];return keys.map(k=>({key:k,name:k?pathLabel(k):'Loose files',color:k?S.items.get(k).color:'#5b616a',items:list.filter(f=>par(f)===k)}))}
  return[{key:'*',name:'',color:'',items:list}];
}
const GROUPS=[['none','No grouping'],['status','Status'],['prio','Priority'],['who','Owner'],['tag','Tag'],['folder','Folder']];
const SORTS=[['manual','Manual order'],['due','Due date'],['prio','Priority'],['name','Name'],['updated','Recently updated'],['created','Newest']];

/* ---------- main ---------- */
let localQ='';
function renderMain(){
  const m=$('#main');if(!S.ready)return;
  const top=(crumb)=>`<div class="top"><button class="menu" data-act="side" aria-label="Open menu">${I.menu}</button><div class="crumb">${crumb||''}</div></div>`;
  if(S.page==='home'){m.innerHTML=top('')+homeHtml();return}
  if(S.page==='settings'){m.innerHTML=top('')+settingsHtml();loadAdmins();return}
  const info=pageInfo(S.page);
  if(!info){m.innerHTML=top('')+'<div class="empty"><b>That page is gone</b>It may have been deleted. <a href="#home" style="color:var(--ink)">Go home</a></div>';return}
  const p=prefs(S.page);
  let crumb='',head='';
  if(info.kind==='folder'){
    const f=info.folder;
    crumb=path(f.id).slice(0,-1).map(x=>`<a href="#f:${esc(x.id)}">${esc(x.name)}</a><span>/</span>`).join('');
    crumb=`<a href="#home">Home</a><span>/</span>${crumb}`;
    const subs=kids(f.id);
    head=`<div class="head"><span class="fi" style="background:color-mix(in srgb,${esc(f.color)} 18%,transparent)">${I.folder(f.color)}</span>
      <div class="ht"><input class="title" data-ch="ftitle" data-id="${esc(f.id)}" value="${esc(f.name)}" aria-label="Folder name" maxlength="120">
      <textarea class="desc" rows="1" data-ch="fdesc" data-id="${esc(f.id)}" placeholder="Add a description for this folder" aria-label="Folder description">${esc(f.desc||'')}</textarea></div>
      <button class="ib" data-act="fmenu" data-id="${esc(f.id)}" aria-label="Folder options" title="Folder options">${I.dots}</button></div>
      <div class="subs">${subs.map(s=>`<a class="chip" href="#f:${esc(s.id)}">${I.folder(s.color)}${esc(s.name)}<span style="color:var(--faint);font-size:12.5px">${openCount([s.id,...desc(s.id)])||''}</span></a>`).join('')}<button class="chip ghost" data-act="new" data-t="folder" data-p="${esc(f.id)}">+ Subfolder</button></div>`;
  }else{
    crumb='<a href="#home">Home</a>';
    head=`<div class="head"><div class="ht"><h1 class="title">${esc(info.title)}</h1>${info.sub?`<p style="color:var(--mute);margin:4px 0 0">${esc(info.sub)}</p>`:''}</div></div>`;
  }
  const fcount=Object.values(p.f).reduce((a,b)=>a+b.length,0);
  const viewTabs=[['board','Board',I.board],['table','Table',I.table],['list','List',I.list],['cal','Calendar',I.cal]].map(([v,n,ic])=>`<button class="${p.view===v?'on':''}" data-act="view" data-v="${v}">${ic}<span>${n}</span></button>`).join('');
  const grpLabel=p.view==='board'?({status:'Status',prio:'Priority'}[p.by]||'Status'):(GROUPS.find(g=>g[0]===p.group)||GROUPS[0])[1];
  const bar=`<div class="bar"><div class="tabs" role="tablist">${viewTabs}</div>
    <input class="fq" id="fq" type="search" placeholder="Filter this page" value="${esc(localQ)}" aria-label="Filter this page">
    <button class="tb${fcount?' on':''}" data-act="filters">Filter${fcount?` (${fcount})`:''}</button>
    ${p.view!=='cal'?`<button class="tb" data-act="sort">Sort: ${esc((SORTS.find(s=>s[0]===p.sort)||SORTS[0])[1])}</button>`:''}
    ${p.view!=='cal'?`<button class="tb" data-act="group">${p.view==='board'?'Columns':'Group'}: ${esc(grpLabel)}</button>`:''}
    ${p.view==='table'?'<button class="tb" data-act="cols">Fields</button>':''}
    <button class="tb${p.showDone?'':' on'}" data-act="tdone">${p.showDone?'Hide done':'Showing open only'}</button>
    ${info.kind==='folder'&&kids(info.folder.id).length?`<button class="tb${p.deep?' on':''}" data-act="tdeep">${p.deep?'Including subfolders':'Include subfolders'}</button>`:''}
    <span class="grow"></span><button class="tb main" data-act="new" data-t="file">${I.plus}New file</button></div>`;
  m.innerHTML=top(crumb)+head+bar+`<div class="body" id="vbody"></div>`;
  renderBody();
  const d=$('.desc',m);if(d)autosize(d);
}
function renderBody(){
  const info=pageInfo(S.page);const b=$('#vbody');if(!info||!b)return;
  const p=prefs(S.page);const list=viewFiles(info,p,localQ);
  const noneAtAll=!baseFiles(info,p).length;
  if(noneAtAll&&p.view!=='cal'){
    b.innerHTML=`<div class="empty"><b>${info.kind==='search'?'Nothing matches':'No files here yet'}</b>${info.kind==='search'?'Try other words.':'Press New file, or add one straight into a column below.'}</div>${info.kind!=='search'&&p.view==='board'?boardHtml(list,p,info):''}`;
    return;
  }
  b.innerHTML=p.view==='table'?tableHtml(list,p,info):p.view==='list'?listHtml(list,p,info):p.view==='cal'?calHtml(list,p,info):boardHtml(list,p,info);
}
const autosize=t=>{t.style.height='auto';t.style.height=(t.scrollHeight+2)+'px'};

/* ----- board ----- */
function cardHtml(f,showFolder){
  const pr=prOf(f.prio),cc=cmtCount(f.id);
  return `<article class="card" draggable="true" tabindex="0" data-act="open" data-id="${esc(f.id)}">
    ${showFolder?`<div class="cf">${esc(par(f)?pathLabel(par(f)):'Loose files')}</div>`:''}
    <div class="ct">${esc(f.name)}</div>
    <div class="cm">${pr?pill(pr.name,pr.color):''}${tagsHtml(f)}${dueHtml(f)}${progHtml(f)}${cc?`<span class="cnt">${I.chat}${cc}</span>`:''}${f.notes?'<span class="cnt" title="Has notes">Notes</span>':''}<span class="sp"></span>${avs(owners(f))}</div></article>`;
}
function boardHtml(list,p,info){
  const by=p.by==='prio'?'prio':'status';
  let gs=groups(list,by);
  if(by==='status'&&!p.showDone)gs=gs.filter(g=>!stOf(g.key).done);
  const showFolder=info.kind!=='folder'||p.deep;
  return `<div class="kb">${gs.map(g=>`<section class="kc"><div class="kh"><span class="dot" style="background:${esc(g.color)}"></span><b>${esc(g.name)}</b><span>${g.items.length}</span></div>
    <div class="kl" data-col="${esc(by)}" data-key="${esc(g.key)}">${g.items.map(f=>cardHtml(f,showFolder)).join('')}</div>
    <form class="kadd" data-sub="addin" data-gby="${esc(by)}" data-gk="${esc(g.key)}"><input placeholder="+ Add a file" aria-label="Add a file to ${esc(g.name)}" maxlength="160"></form></section>`).join('')}</div>`;
}

/* ----- table ----- */
function tcols(p){
  const base=[['status','Status'],['who','Owner'],['prio','Priority'],['start','Start'],['due','Due'],['tags','Tags'],['check','Checklist'],['folder','Folder'],['updated','Updated']];
  return [...base,...S.settings.fields.map(f=>['cf:'+f.id,f.name])].filter(c=>!p.hide.includes(c[0]));
}
function cellHtml(f,k){
  const id=esc(f.id);
  if(k==='status'){const s=stOf(f.status);return `<button class="cellb" data-act="pick" data-k="status" data-id="${id}">${pill(s.name,s.color)}</button>`}
  if(k==='prio'){const pr=prOf(f.prio);return `<button class="cellb" data-act="pick" data-k="prio" data-id="${id}">${pr?pill(pr.name,pr.color):'<span class="ph">Set</span>'}</button>`}
  if(k==='who')return `<button class="cellb" data-act="pick" data-k="who" data-id="${id}">${avs(owners(f))||'<span class="ph">Assign</span>'}</button>`;
  if(k==='tags')return `<button class="cellb" data-act="pick" data-k="tags" data-id="${id}">${tagsHtml(f)||'<span class="ph">Add</span>'}</button>`;
  if(k==='start'||k==='due')return `<input class="ci" type="date" data-ch="date" data-f="${k}" data-id="${id}" value="${esc(f[k]||'')}" aria-label="${k}">`;
  if(k==='check')return progHtml(f)||'<span class="ph" style="color:var(--faint);font-size:13px">None</span>';
  if(k==='folder')return `<button class="cellb" data-act="pick" data-k="folder" data-id="${id}"><span style="font-size:13.5px">${esc(par(f)?pathLabel(par(f)):'Loose files')}</span></button>`;
  if(k==='updated')return `<span style="font-size:13px;color:var(--mute);white-space:nowrap">${esc(ago(f.updatedAt||f.createdAt))}</span>`;
  if(k.startsWith('cf:'))return cfCell(f,S.settings.fields.find(x=>x.id===k.slice(3)));
  return '';
}
function cfCell(f,fd){
  if(!fd)return'';const v=(f.cf||{})[fd.id],id=esc(f.id),fid=esc(fd.id);
  if(fd.type==='checkbox')return `<input type="checkbox" class="ck" data-ch="cf" data-id="${id}" data-cf="${fid}"${v?' checked':''} aria-label="${esc(fd.name)}">`;
  if(fd.type==='select'){return `<button class="cellb" data-act="pick" data-k="cf" data-cf="${fid}" data-id="${id}">${v?`<span class="tag">${esc(v)}</span>`:'<span class="ph">Choose</span>'}</button>`}
  if(fd.type==='person')return `<button class="cellb" data-act="pick" data-k="cf" data-cf="${fid}" data-id="${id}">${v?avs([v]):'<span class="ph">Choose</span>'}</button>`;
  const t=fd.type==='number'?'number':fd.type==='date'?'date':fd.type==='link'?'url':'text';
  return `<input class="ci" type="${t}" data-ch="cf" data-id="${id}" data-cf="${fid}" value="${esc(v??'')}" aria-label="${esc(fd.name)}"${t==='url'?' placeholder="https://"':''}>`;
}
function tableHtml(list,p,info){
  const cols=tcols(p);const gs=groups(list,p.group);
  const head=`<tr><th>Name</th>${cols.map(c=>`<th>${esc(c[1])}</th>`).join('')}</tr>`;
  const row=f=>`<tr class="r" draggable="true" data-id="${esc(f.id)}"><td><div class="nm"><input data-ch="name" data-id="${esc(f.id)}" value="${esc(f.name)}" aria-label="File name"><button class="op" data-act="open" data-id="${esc(f.id)}">Open${cmtCount(f.id)?` (${cmtCount(f.id)})`:''}</button></div></td>${cols.map(c=>`<td>${cellHtml(f,c[0])}</td>`).join('')}</tr>`;
  const add=g=>`<tr class="tadd"><td colspan="${cols.length+1}"><form data-sub="addin" data-gby="${esc(p.group)}" data-gk="${esc(g.key)}"><input placeholder="+ Add a file${g.name?' to '+esc(g.name):''}" maxlength="160" aria-label="Add a file"></form></td></tr>`;
  const bodyRows=gs.filter(g=>g.items.length||['status','none'].includes(p.group)).map(g=>`${p.group!=='none'?`<tr class="gh"><td colspan="${cols.length+1}"><i style="background:${esc(g.color)}"></i>${esc(g.name)} <span style="color:var(--faint);font:400 13px 'DM Sans'">${g.items.length}</span></td></tr>`:''}${g.items.map(row).join('')}${['folder','who','tag'].includes(p.group)?'':add(g)}`).join('');
  return `<div class="tw2"><table class="tt"><thead>${head}</thead><tbody>${bodyRows}</tbody></table></div>`;
}

/* ----- list ----- */
function listHtml(list,p,info){
  const gs=groups(list,p.group);const showFolder=info.kind!=='folder'||p.deep;
  const row=f=>{const s=stOf(f.status),pr=prOf(f.prio),dn=isDone(f);
    return `<div class="lr${dn?' done':''}" draggable="true" data-act="open" data-id="${esc(f.id)}"><input type="checkbox" class="ck" data-ch="ldone" data-id="${esc(f.id)}"${dn?' checked':''} aria-label="Mark done"><span class="ln">${esc(f.name)}${showFolder?` <span class="lf">in ${esc(par(f)?pathLabel(par(f)):'Loose files')}</span>`:''}</span>${pill(s.name,s.color)}${pr?pill(pr.name,pr.color):''}${tagsHtml(f)}${dueHtml(f)}${progHtml(f)}${avs(owners(f))}</div>`};
  const shown=gs.filter(g=>g.items.length);
  if(!shown.length)return '<div class="empty"><b>Nothing to show</b>Change the filters or show done files.</div>';
  return `<div class="ls">${shown.map(g=>`${p.group!=='none'?`<div class="lg"><i style="background:${esc(g.color)}"></i>${esc(g.name)} <span style="color:var(--faint);font:400 13px 'DM Sans'">${g.items.length}</span></div>`:''}${g.items.map(row).join('')}`).join('')}</div>`;
}

/* ----- calendar ----- */
function calHtml(list,p,info){
  const [y,mo]=p.cal.split('-').map(Number);const first=new Date(y,mo-1,1);
  const start=new Date(first);start.setDate(1-first.getDay());
  const t=today();const days=[];
  for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);days.push(d)}
  const trimmed=days[35].getMonth()!==mo-1?days.slice(0,35):days;
  const by={};for(const f of list)if(f.due)(by[f.due]=by[f.due]||[]).push(f);
  const nodue=list.filter(f=>!f.due);
  const label=first.toLocaleDateString(undefined,{month:'long',year:'numeric'});
  const wd=[...Array(7)].map((_,i)=>new Date(2024,8,1+i).toLocaleDateString(undefined,{weekday:'short'}));
  return `<div class="ch2"><b>${esc(label)}</b><button class="tb" data-act="calm" data-n="-1" aria-label="Previous month">Prev</button><button class="tb" data-act="calm" data-n="0">Today</button><button class="tb" data-act="calm" data-n="1" aria-label="Next month">Next</button></div>
  <div class="cal">${wd.map(w=>`<div class="dh">${esc(w)}</div>`).join('')}${trimmed.map(d=>{const ds=dstr(d);const ev=by[ds]||[];
    return `<div class="d${d.getMonth()!==mo-1?' out':''}${ds===t?' today':''}" data-day="${ds}"><div class="dtop"><span class="dn">${d.getDate()}</span><button class="dadd" data-act="caladd" data-day="${ds}" aria-label="Add file on ${esc(fmtD(ds))}">+</button></div>
    ${ev.slice(0,4).map(f=>`<div class="ce${isDone(f)?' done':''}" draggable="true" data-act="open" data-id="${esc(f.id)}" style="border-left-color:${esc(stOf(f.status).color)}" title="${esc(f.name)}">${esc(f.name)}</div>`).join('')}${ev.length>4?`<span style="font-size:12px;color:var(--mute)">+${ev.length-4} more</span>`:''}</div>`}).join('')}</div>
  ${nodue.length?`<div class="blk"><h3>No due date <small>${nodue.length}</small></h3><div style="display:flex;flex-wrap:wrap;gap:8px">${nodue.slice(0,40).map(f=>`<div class="ce" draggable="true" data-act="open" data-id="${esc(f.id)}" style="border-left-color:${esc(stOf(f.status).color)};max-width:240px">${esc(f.name)}</div>`).join('')}</div><p style="color:var(--faint);font-size:13px">Drag one onto a day to give it a due date.</p></div>`:''}`;
}

/* ----- home ----- */
function homeHtml(){
  const t=today(),wk=addDays(t,7),fl=files();
  const open=fl.filter(f=>!isDone(f));
  const over=open.filter(f=>f.due&&f.due<t);
  const week=open.filter(f=>f.due&&f.due>=t&&f.due<=wk);
  const doneWk=fl.filter(f=>isDone(f)&&f.doneAt&&f.doneAt>Date.now()-7*864e5);
  const mine=open.filter(f=>owners(f).includes(S.me)).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999')).slice(0,8);
  const h=new Date().getHours(),hi=h<12?'Good morning':h<18?'Good afternoon':'Good evening';
  const row=f=>{const s=stOf(f.status);return `<div class="lr" data-act="open" data-id="${esc(f.id)}"><span class="ln">${esc(f.name)} <span class="lf">in ${esc(par(f)?pathLabel(par(f)):'Loose files')}</span></span>${pill(s.name,s.color)}${dueHtml(f)}${avs(owners(f))}</div>`};
  const fcard=f=>{const ids=new Set([f.id,...desc(f.id)]);const fs=fl.filter(x=>ids.has(par(x)));const n=fs.length,d=fs.filter(isDone).length;
    const segs=S.settings.statuses.map(s=>{const c=fs.filter(x=>stOf(x.status).id===s.id).length;return c?`<i style="width:${c/n*100}%;background:${esc(s.color)}" title="${esc(s.name)}: ${c}"></i>`:''}).join('');
    return `<a class="fcard" href="#f:${esc(f.id)}"><span class="fh">${I.folder(f.color)}${esc(f.name)}</span><span class="bar2">${segs}</span><small>${n?`${d} of ${n} done`:'Empty'}${kids(f.id).length?`, ${kids(f.id).length} subfolder${kids(f.id).length===1?'':'s'}`:''}</small></a>`};
  const recent=fl.filter(f=>f.updatedAt).sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,8);
  const cm=[...S.comments.values()].sort((a,b)=>b.at-a.at).slice(0,5);
  return `<div class="head"><div class="ht"><h1 class="title">${hi}, ${esc((nameOf(S.me)||'').split(' ')[0]||'there')}</h1><p style="color:var(--mute);margin:4px 0 0">${new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}</p></div></div>
  <div class="body">
    <div class="stats">
      <button class="stat" data-act="go" data-pg="all"><b>${open.length}</b><span>Open files</span></button>
      <button class="stat${over.length?' warn':''}" data-act="go" data-pg="all" data-sortdue="1"><b>${over.length}</b><span>Overdue</span></button>
      <button class="stat" data-act="go" data-pg="all" data-sortdue="1"><b>${week.length}</b><span>Due in the next 7 days</span></button>
      <button class="stat" data-act="go" data-pg="mine"><b>${open.filter(f=>owners(f).includes(S.me)).length}</b><span>Yours, still open</span></button>
      <div class="stat" style="cursor:default"><b>${doneWk.length}</b><span>Done this week</span></div>
    </div>
    <div class="hgrid">
      <div>
        <div class="sec"><h2>Your work</h2>${mine.length?`<div class="ls">${mine.map(row).join('')}</div>`:'<div class="ls"><div class="lr" style="cursor:default;color:var(--mute)">Nothing assigned to you. Set yourself as owner on a file to see it here.</div></div>'}</div>
        ${over.length?`<div class="sec" style="margin-top:18px"><h2>Overdue</h2><div class="ls">${over.slice(0,8).map(row).join('')}</div></div>`:''}
        <div class="sec" style="margin-top:18px"><h2>Folders</h2>${kids('').length?`<div class="fcards">${kids('').map(fcard).join('')}</div>`:'<div class="ls"><div class="lr" style="cursor:default;color:var(--mute)">No folders yet. Use New to make one.</div></div>'}</div>
      </div>
      <div class="sec"><h2>Recent activity</h2><div class="act">${recent.map(f=>`<div><b>${esc(nameOf(f.updatedBy)||'Someone')}</b> updated <a href="#${esc(S.page)}|${esc(f.id)}">${esc(f.name)}</a>, ${esc(ago(f.updatedAt))}</div>`).join('')}${cm.map(c=>{const f=S.items.get(c.fileId);return f?`<div><b>${esc(nameOf(c.by))}</b> commented on <a href="#${esc(S.page)}|${esc(f.id)}">${esc(f.name)}</a>, ${esc(ago(c.at))}</div>`:''}).join('')||''}${!recent.length&&!cm.length?'<div>No activity yet.</div>':''}</div></div>
    </div>
  </div>`;
}

/* ----- settings ----- */
function listEditor(key,title,help,withDone,withColor=true){
  const L=S.settings[key];
  return `<section><h2>${title}</h2><p class="h">${help}</p>
  ${L.map((x,i)=>`<div class="er">${withColor?`<input type="color" value="${esc(x.color)}" data-ch="sedit" data-list="${key}" data-i="${i}" data-f="color" aria-label="Colour">`:''}
    <input type="text" value="${esc(x.name)}" data-ch="sedit" data-list="${key}" data-i="${i}" data-f="name" aria-label="Name" maxlength="40">
    ${withDone?`<label><input type="checkbox" class="ck" data-ch="sedit" data-list="${key}" data-i="${i}" data-f="done"${x.done?' checked':''}>Counts as done</label>`:''}
    <button class="ib" data-act="smove" data-list="${key}" data-i="${i}" data-n="-1" aria-label="Move up"${i===0?' disabled':''}>&#8593;</button>
    <button class="ib" data-act="smove" data-list="${key}" data-i="${i}" data-n="1" aria-label="Move down"${i===L.length-1?' disabled':''}>&#8595;</button>
    <button class="ib" data-act="sdel" data-list="${key}" data-i="${i}" aria-label="Delete">${I.trash}</button></div>`).join('')||'<p class="h">None yet.</p>'}
  <button class="btn addrow" data-act="sadd" data-list="${key}">+ Add</button></section>`;
}
function settingsHtml(){
  const s=S.settings;
  const fields=s.fields.map((f,i)=>`<div class="er"><input type="text" value="${esc(f.name)}" data-ch="fedit" data-i="${i}" data-f="name" aria-label="Field name" maxlength="40">
    <select data-ch="fedit" data-i="${i}" data-f="type" aria-label="Field type">${FTYPES.map(([v,n])=>`<option value="${v}"${f.type===v?' selected':''}>${n}</option>`).join('')}</select>
    ${f.type==='select'?`<input type="text" value="${esc((f.options||[]).join(', '))}" data-ch="fedit" data-i="${i}" data-f="options" placeholder="Options, separated by commas" aria-label="Options">`:''}
    <button class="ib" data-act="fdel" data-i="${i}" aria-label="Delete field">${I.trash}</button></div>`).join('');
  return `<div class="head"><div class="ht"><h1 class="title">Settings</h1><p style="color:var(--mute);margin:4px 0 0">Changes here apply to everyone on the board.</p></div></div>
  <div class="body"><div class="set">
    <section><h2>Board</h2><p class="h">Name and accent colour.</p>
      <div class="fld"><label for="s-title">Board name</label><input id="s-title" data-ch="stitle" value="${esc(s.title)}" maxlength="40"></div>
      <div class="fld"><label>Accent colour</label><div class="sw">${ACCENTS.map(c=>`<button data-act="accent" data-c="${c}" class="${c===s.accent?'on':''}" style="background:${c}" aria-label="Accent ${c}"></button>`).join('')}<input type="color" value="${esc(s.accent)}" data-ch="saccent" aria-label="Custom accent" style="width:40px;height:32px;border:1px solid var(--line);border-radius:9px;background:var(--bg);padding:2px"></div></div>
    </section>
    <section><h2>You</h2><p class="h">The name the others see on owners, comments and activity.</p>
      <div class="fld"><label for="s-me">Display name</label><input id="s-me" data-ch="sme" value="${esc(nameOf(S.me))}" maxlength="40"></div></section>
    ${listEditor('statuses','Statuses','The steps a file moves through. These become the board columns. Tick "Counts as done" for finished steps.',true)}
    ${listEditor('priorities','Priorities','Listed lowest to highest.',false)}
    ${listEditor('tags','Tags','Labels you can put on any file.',false)}
    <section><h2>Custom fields</h2><p class="h">Extra fields on every file, shown on the file page and as table columns. Types: text, number, date, dropdown, checkbox, person or link.</p>${fields||'<p class="h">None yet.</p>'}<button class="btn addrow" data-act="fadd">+ Add field</button></section>
    <section><h2>Admins</h2><p class="h">Google accounts that can open this board. Only the owner can change this list.</p><div id="adm">${S.demo?'<p class="h">Not available in preview mode.</p>':'<p class="h">Loading...</p>'}</div></section>
    <section><h2>Backup</h2><p class="h">Download everything on the board as a JSON file.</p><button class="btn" data-act="backup">Download backup</button></section>
  </div></div>`;
}
async function loadAdmins(){
  if(S.demo)return;const box=$('#adm');if(!box)return;
  try{const s=await FB.fs.getDoc(FB.fs.doc(FB.db,'config','admins'));S.admins=s.exists()?(s.data().emails||[]):[]}catch(e){S.admins=S.admins||[]}
  drawAdmins();
}
function drawAdmins(){
  const box=$('#adm');if(!box)return;
  box.innerHTML=`${S.admins.map(e=>`<div class="er"><span style="flex:1;overflow-wrap:anywhere">${esc(e)}</span><button class="ib" data-act="arm" data-e="${esc(e)}" aria-label="Remove ${esc(e)}">${I.trash}</button></div>`).join('')||'<p class="h">No extra admins yet. Only the owner can get in.</p>'}
  <form class="er" data-sub="aadd"><input type="text" id="a-email" placeholder="name@gmail.com" aria-label="Admin email" inputmode="email"><button class="btn main">Add admin</button></form>`;
}
async function saveAdmins(next){
  try{await FB.fs.setDoc(FB.fs.doc(FB.db,'config','admins'),{emails:next});S.admins=next;drawAdmins();toast('Admin list saved.')}catch(e){toast('Only the owner can change the admin list.')}
}

/* ---------- file page (drawer) ---------- */
let notesTimer=null;
function renderDrawer(){
  const f=S.items.get(S.fileId),d=$('#drawer');if(!f){closeFile();return}
  const s=stOf(f.status),pr=prOf(f.prio),c=f.check||[],dn=c.filter(x=>x.done).length;
  const crumb=(par(f)?path(par(f)).map(x=>`<a href="#f:${esc(x.id)}">${esc(x.name)}</a>`).join('<span>/</span>'):'<a href="#loose">Loose files</a>');
  const cm=[...S.comments.values()].filter(x=>x.fileId===f.id).sort((a,b)=>a.at-b.at);
  const opt=(v,label)=>`<option value="${esc(v)}"${par(f)===v?' selected':''}>${esc(label)}</option>`;
  const cf=S.settings.fields.map(fd=>`<span class="pl">${I.field}${esc(fd.name)}</span><div class="pv">${cfCell(f,fd)}${fd.type==='link'&&/^https?:\/\//.test((f.cf||{})[fd.id]||'')?`<a href="${esc(f.cf[fd.id])}" target="_blank" rel="noopener" class="tb" style="margin-left:6px;text-decoration:none">Open</a>`:''}</div>`).join('');
  d.innerHTML=`<div class="dbar"><div class="crumb">${crumb}</div>
    <button class="ib" data-act="copylink" title="Copy link" aria-label="Copy link">${I.copy}</button>
    <button class="ib" data-act="dup" data-id="${esc(f.id)}" title="Duplicate" aria-label="Duplicate">Duplicate</button>
    <button class="ib" data-act="delfile" data-id="${esc(f.id)}" title="Delete" aria-label="Delete file">${I.trash}</button>
    <button class="ib" data-act="closefile" title="Close" aria-label="Close">${I.x}</button></div>
  <div class="dbody">
    <textarea class="dname" rows="1" data-ch="name" data-id="${esc(f.id)}" aria-label="File name" maxlength="160">${esc(f.name)}</textarea>
    <div class="props">
      <span class="pl">${I.dot}Status</span><div class="pv"><button class="cellb" style="width:auto" data-act="pick" data-k="status" data-id="${esc(f.id)}">${pill(s.name,s.color)}</button></div>
      <span class="pl">${I.flag}Priority</span><div class="pv"><button class="cellb" style="width:auto" data-act="pick" data-k="prio" data-id="${esc(f.id)}">${pr?pill(pr.name,pr.color):'<span class="ph">Set priority</span>'}</button></div>
      <span class="pl">${I.people}Owners</span><div class="pv"><button class="cellb" style="width:auto" data-act="pick" data-k="who" data-id="${esc(f.id)}">${owners(f).length?owners(f).map(u=>`<span class="tag"><span class="av" style="background:${avColor(u)};width:18px;height:18px;font-size:9px;border:0;margin:0">${esc(initials(nameOf(u)))}</span>${esc(nameOf(u))}</span>`).join(''):'<span class="ph">Assign people</span>'}</button></div>
      <label for="d-start">${I.cal}Start date</label><div class="pv"><input type="date" id="d-start" data-ch="date" data-f="start" data-id="${esc(f.id)}" value="${esc(f.start||'')}"></div>
      <label for="d-due">${I.cal}Due date</label><div class="pv"><input type="date" id="d-due" data-ch="date" data-f="due" data-id="${esc(f.id)}" value="${esc(f.due||'')}">${dueHtml(f)}</div>
      <span class="pl">${I.tag}Tags</span><div class="pv"><button class="cellb" style="width:auto" data-act="pick" data-k="tags" data-id="${esc(f.id)}">${tagsHtml(f)||'<span class="ph">Add tags</span>'}</button></div>
      <label for="d-folder">${I.folder('currentColor')}Folder</label><div class="pv"><select id="d-folder" data-ch="dfolder" data-id="${esc(f.id)}">${opt('','Loose files')}${folders().sort((a,b)=>pathLabel(a.id).localeCompare(pathLabel(b.id))).map(x=>opt(x.id,pathLabel(x.id))).join('')}</select></div>
      ${cf}
    </div>
    <div class="blk"><h3>Description</h3><textarea class="notes" id="d-notes" data-id="${esc(f.id)}" placeholder="Details, links, steps, anything the others should know">${esc(f.notes||'')}</textarea></div>
    <div class="blk"><h3>Checklist <small>${c.length?`${dn} of ${c.length} done`:''}</small></h3>
      ${c.length?`<div class="bigprog"><i style="width:${Math.round(dn/c.length*100)}%"></i></div>`:''}
      <div class="ckl">${c.map((x,i)=>`<div class="cki${x.done?' done':''}"><input type="checkbox" class="ck" data-ch="ckdone" data-i="${i}"${x.done?' checked':''} aria-label="Done"><input type="text" value="${esc(x.text)}" data-ch="cktext" data-i="${i}" aria-label="Checklist item" maxlength="200"><button class="ib x" data-act="ckdel" data-i="${i}" aria-label="Remove item">${I.x}</button></div>`).join('')}</div>
      <form data-sub="ckadd"><input class="ckadd" placeholder="+ Add an item" aria-label="Add checklist item" maxlength="200"></form></div>
    <div class="blk"><h3>Comments <small>${cm.length||''}</small></h3>
      <div class="cmts">${cm.map(x=>`<div class="cmt"><span class="av" style="background:${avColor(x.by)}">${esc(initials(nameOf(x.by)))}</span><div class="cb"><b>${esc(nameOf(x.by))}</b> <small>${esc(ago(x.at))}${x.by===S.me?`<button data-act="cdel" data-id="${esc(x.id)}">Delete</button>`:''}</small><p>${esc(x.text)}</p></div></div>`).join('')||'<p style="color:var(--faint);margin:0">No comments yet.</p>'}</div>
      <div class="cnew"><textarea id="c-new" placeholder="Write a comment. Ctrl+Enter to post." aria-label="New comment"></textarea><button class="btn main" data-act="cpost">Post</button></div></div>
    <div class="meta2">Created by ${esc(nameOf(f.createdBy)||'someone')} ${f.createdAt?'on '+esc(new Date(f.createdAt).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})):''}<br>${f.updatedAt?`Last changed by ${esc(nameOf(f.updatedBy)||'someone')}, ${esc(ago(f.updatedAt))}`:''}</div>
  </div>`;
  autosize($('.dname',d));autosize($('#d-notes',d));
}

/* ---------- popovers ---------- */
let popEl=null;
function closePop(){if(popEl){popEl.remove();popEl=null}}
function pop(anchor,html,bind){
  closePop();const el=document.createElement('div');el.className='pop';el.innerHTML=html;document.body.appendChild(el);
  const r=anchor.getBoundingClientRect();let x=r.left,y=r.bottom+4;const w=el.offsetWidth,h=el.offsetHeight;
  if(x+w>innerWidth-8)x=innerWidth-w-8;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-4);
  el.style.left=Math.max(8,x)+'px';el.style.top=y+'px';popEl=el;bind&&bind(el);
  const fi=$('input.pin',el);fi&&fi.focus();
}
document.addEventListener('mousedown',e=>{if(popEl&&!popEl.contains(e.target))closePop()},true);
function choose(anchor,o){
  const draw=el=>{const q=($('.pin',el)?.value||'').trim().toLowerCase();const its=o.items().filter(i=>!q||i.label.toLowerCase().includes(q));
    $('.mis',el).innerHTML=its.map(i=>`<button class="mi${i.on?' on':''}" data-v="${esc(i.id)}">${i.color?`<i style="background:${esc(i.color)}"></i>`:''}<span>${esc(i.label)}</span>${i.on?'<span class="ok">&#10003;</span>':''}</button>`).join('')+(o.create&&q&&!o.items().some(i=>i.label.toLowerCase()===q)?`<button class="mi" data-new="1">Create "${esc(q)}"</button>`:'')+(!its.length&&!o.create?'<div class="lab">Nothing here</div>':'')};
  pop(anchor,`${o.title?`<div class="lab">${esc(o.title)}</div>`:''}${o.search?'<input class="pin" placeholder="Search" aria-label="Search">':''}<div class="mis"></div>${o.foot||''}`,el=>{
    draw(el);
    el.addEventListener('input',e=>{if(e.target.classList.contains('pin'))draw(el)});
    el.addEventListener('click',e=>{const b=e.target.closest('button.mi');if(!b)return;
      if(b.dataset.new){o.create($('.pin',el).value.trim());$('.pin',el).value=''}else o.onPick(b.dataset.v);
      if(o.multi)draw(el);else closePop()});
    el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const b=$('button.mi',el);b&&b.click()}});
    o.bind&&o.bind(el);
  });
}
const memberItems=on=>Object.keys(S.members).map(u=>({id:u,label:nameOf(u)+(u===S.me?' (you)':''),color:avColor(u),on:on(u)}));
function pickFor(anchor,id,k,cfId){
  const f=()=>S.items.get(id)||{};
  if(k==='status')return choose(anchor,{items:()=>S.settings.statuses.map(s=>({id:s.id,label:s.name,color:s.color,on:f().status===s.id})),onPick:v=>setStatus(id,v)});
  if(k==='prio')return choose(anchor,{items:()=>[...S.settings.priorities.map(p=>({id:p.id,label:p.name,color:p.color,on:f().prio===p.id})),{id:'',label:'No priority',on:!f().prio}],onPick:v=>put(id,{prio:v})});
  if(k==='who')return choose(anchor,{multi:true,search:true,title:'Owners',items:()=>memberItems(u=>owners(f()).includes(u)),onPick:u=>{const o=owners(f());put(id,{who:o.includes(u)?o.filter(x=>x!==u):[...o,u]})}});
  if(k==='tags')return choose(anchor,{multi:true,search:true,title:'Tags',items:()=>S.settings.tags.map(t=>({id:t.id,label:t.name,color:t.color,on:(f().tags||[]).includes(t.id)})),onPick:t=>{const o=f().tags||[];put(id,{tags:o.includes(t)?o.filter(x=>x!==t):[...o,t]})},
    create:name=>{const t={id:uid(),name,color:FOLDER_COLORS[S.settings.tags.length%FOLDER_COLORS.length]};saveSettings({tags:[...S.settings.tags,t]});put(id,{tags:[...(f().tags||[]),t.id]})}});
  if(k==='folder')return choose(anchor,{search:true,title:'Move to',items:()=>[{id:'',label:'Loose files',on:!par(f())},...folders().map(x=>({id:x.id,label:pathLabel(x.id),color:x.color,on:par(f())===x.id}))].sort((a,b)=>a.id===''?-1:b.id===''?1:a.label.localeCompare(b.label)),onPick:v=>moveFile(id,v)});
  if(k==='cf'){const fd=S.settings.fields.find(x=>x.id===cfId);if(!fd)return;
    const setv=v=>put(id,{cf:{...(f().cf||{}),[fd.id]:v}});
    if(fd.type==='person')return choose(anchor,{items:()=>[...memberItems(u=>(f().cf||{})[fd.id]===u),{id:'',label:'Nobody',on:!(f().cf||{})[fd.id]}],onPick:setv});
    return choose(anchor,{search:(fd.options||[]).length>8,items:()=>[...(fd.options||[]).map(o=>({id:o,label:o,on:(f().cf||{})[fd.id]===o})),{id:'',label:'Clear',on:false}],onPick:setv});
  }
}
function moveFile(id,parent){const sib=files().filter(x=>par(x)===parent&&x.id!==id);put(id,{parent,order:nextOrder(sib)});if(parent){P._open[parent]=P._open[parent]||false}toast(`Moved to ${parent?S.items.get(parent).name:'Loose files'}`)}

/* ---------- folder menu ---------- */
function folderMenu(anchor,id){
  const f=S.items.get(id);if(!f)return;
  pop(anchor,`<div class="lab">Colour</div><div class="sw" style="padding:4px 8px 8px">${FOLDER_COLORS.map(c=>`<button data-c="${c}" class="${c===f.color?'on':''}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}</div><hr>
    <button class="mi" data-a="rename">Rename</button><button class="mi" data-a="sub">New subfolder</button><button class="mi" data-a="file">New file here</button><button class="mi" data-a="move">Move folder</button><hr><button class="mi" data-a="del" style="color:var(--bad)">Delete folder</button>`,el=>{
    el.addEventListener('click',e=>{
      const c=e.target.closest('[data-c]');if(c){put(id,{color:c.dataset.c},true);closePop();return}
      const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
      if(a==='rename'){closePop();const t=$('.title');t&&(t.focus(),t.select())}
      if(a==='sub'){closePop();newModal('folder',id)}
      if(a==='file'){closePop();newModal('file',id)}
      if(a==='move'){const bad=new Set([id,...desc(id)]);choose(anchor,{search:true,title:'Move folder into',items:()=>[{id:'',label:'Top level',on:!par(f)},...folders().filter(x=>!bad.has(x.id)).map(x=>({id:x.id,label:pathLabel(x.id),color:x.color,on:par(f)===x.id}))],onPick:v=>{put(id,{parent:v,order:nextOrder(kids(v))},true);if(v)P._open[v]=true;savePrefs()}})}
      if(a==='del'){closePop();deleteFolder(id)}
    });
  });
}
function deleteFolder(id){
  const f=S.items.get(id);if(!f)return;const up=par(f);
  const movedFiles=files().filter(x=>par(x)===id).map(x=>({id:x.id,parent:x.parent}));
  const movedFolders=kids(id).map(x=>({id:x.id,parent:x.parent}));
  const saved={...f};
  movedFiles.forEach(x=>put(x.id,{parent:up},true));movedFolders.forEach(x=>put(x.id,{parent:up},true));
  delItem(id);if(S.page==='f:'+id)go(up?'f:'+up:'home');
  toast(`Deleted folder "${f.name}". Its contents moved up.`,()=>{S.items.set(saved.id,saved);writeItem(saved.id);movedFiles.forEach(x=>put(x.id,{parent:x.parent},true));movedFolders.forEach(x=>put(x.id,{parent:x.parent},true))});
}

/* ---------- new modal ---------- */
let newType='file';
function newModal(type,parent){
  newType=type||newType;
  const def=parent!==undefined?parent:(S.page.startsWith('f:')?S.page.slice(2):'');
  const opts=`<option value="">${'Loose files / top level'}</option>`+folders().sort((a,b)=>pathLabel(a.id).localeCompare(pathLabel(b.id))).map(x=>`<option value="${esc(x.id)}"${x.id===def?' selected':''}>${esc(pathLabel(x.id))}</option>`).join('');
  const m=$('#modal');
  m.innerHTML=`<h3>Create new</h3><div class="seg"><button type="button" data-t="file">${I.loose}File</button><button type="button" data-t="folder">${I.folder(S.settings.accent)}Folder</button></div>
  <form id="n-form"><div class="fld"><label for="n-name" id="n-label">Name</label><input id="n-name" required maxlength="160" autocomplete="off"></div>
  <div class="fld"><label for="n-parent" id="n-plabel">In folder</label><select id="n-parent">${opts}</select></div>
  <div id="n-file"><div class="fld"><label for="n-status">Status</label><select id="n-status">${S.settings.statuses.map(s=>`<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('')}</select></div>
  <div class="fld"><label for="n-due">Due date (optional)</label><input id="n-due" type="date"></div></div>
  <div class="row"><button type="button" class="btn" id="n-cancel">Cancel</button><button class="btn main">Create</button></div></form>`;
  const setT=t=>{newType=t;$$('.seg button',m).forEach(b=>b.classList.toggle('on',b.dataset.t===t));$('#n-file',m).hidden=t!=='file';$('#n-label',m).textContent=t==='file'?'File name':'Folder name';$('#n-plabel',m).textContent=t==='file'?'In folder':'Inside folder';$('#n-name',m).placeholder=t==='file'?'e.g. Review ban appeals':'e.g. Moderation'};
  setT(newType);
  $('.seg',m).addEventListener('click',e=>{const b=e.target.closest('button');if(b){setT(b.dataset.t);$('#n-name',m).focus()}});
  $('#n-cancel',m).addEventListener('click',closeModal);
  $('#n-form',m).addEventListener('submit',e=>{e.preventDefault();const n=$('#n-name',m).value.trim();if(!n)return;const p=$('#n-parent',m).value;
    if(newType==='folder'){const id=createFolder(n,p);closeModal();go('f:'+id)}
    else{const id=createFile({name:n,parent:p,status:$('#n-status',m).value,due:$('#n-due',m).value});closeModal();go(p?'f:'+p:(S.page==='home'||S.page==='settings'?'loose':S.page),id)}});
  m.classList.add('on');$('#scrim').classList.add('on');setTimeout(()=>$('#n-name',m).focus(),30);
}
function closeModal(){$('#modal').classList.remove('on');if(!S.fileId)$('#scrim').classList.remove('on')}

/* ---------- toast ---------- */
let toastT=null,undoFn=null;
function toast(msg,undo){
  $('#t-msg').textContent=msg;undoFn=undo||null;$('#t-undo').hidden=!undo;$('#toast').classList.add('on');clearTimeout(toastT);
  toastT=setTimeout(()=>{$('#toast').classList.remove('on');undoFn=null},undo?7000:3500);
}
$('#t-undo').addEventListener('click',()=>{undoFn&&undoFn();undoFn=null;$('#toast').classList.remove('on')});

/* ---------- actions (click) ---------- */
const ACT={
  go:t=>{if(t.dataset.sortdue){prefs('all').sort='due';prefs('all').showDone=false;savePrefs()}localQ='';go(t.dataset.pg)},
  tw:(t,e)=>{e.stopPropagation();P._open[t.dataset.id]=!P._open[t.dataset.id];savePrefs();renderSide()},
  side:()=>$('#side').classList.toggle('on'),
  new:t=>newModal(t.dataset.t||'file',t.dataset.p),
  open:t=>openFile(t.dataset.id),
  closefile:()=>closeFile(),
  pick:t=>pickFor(t,t.dataset.id,t.dataset.k,t.dataset.cf),
  view:t=>{prefs(S.page).view=t.dataset.v;savePrefs();renderMain()},
  tdone:()=>{const p=prefs(S.page);p.showDone=!p.showDone;savePrefs();renderMain()},
  tdeep:()=>{const p=prefs(S.page);p.deep=!p.deep;savePrefs();renderMain()},
  sort:t=>{const p=prefs(S.page);choose(t,{title:'Sort by',items:()=>SORTS.map(([id,label])=>({id,label,on:p.sort===id})),onPick:v=>{p.sort=v;savePrefs();renderMain()}})},
  group:t=>{const p=prefs(S.page);
    if(p.view==='board')return choose(t,{title:'Columns by',items:()=>[['status','Status'],['prio','Priority']].map(([id,label])=>({id,label,on:(p.by||'status')===id})),onPick:v=>{p.by=v;savePrefs();renderMain()}});
    choose(t,{title:'Group by',items:()=>GROUPS.map(([id,label])=>({id,label,on:p.group===id})),onPick:v=>{p.group=v;savePrefs();renderMain()}})},
  cols:t=>{const p=prefs(S.page);const base=[['status','Status'],['who','Owner'],['prio','Priority'],['start','Start'],['due','Due'],['tags','Tags'],['check','Checklist'],['folder','Folder'],['updated','Updated'],...S.settings.fields.map(f=>['cf:'+f.id,f.name])];
    choose(t,{multi:true,title:'Show fields',items:()=>base.map(([id,label])=>({id,label,on:!p.hide.includes(id)})),onPick:v=>{p.hide=p.hide.includes(v)?p.hide.filter(x=>x!==v):[...p.hide,v];savePrefs();renderBody()}})},
  filters:t=>{const p=prefs(S.page);const F=p.f;
    const it=()=>[
      ...S.settings.statuses.map(s=>({id:'status:'+s.id,label:'Status: '+s.name,color:s.color,on:F.status.includes(s.id)})),
      ...S.settings.priorities.map(x=>({id:'prio:'+x.id,label:'Priority: '+x.name,color:x.color,on:F.prio.includes(x.id)})),
      ...Object.keys(S.members).map(u=>({id:'who:'+u,label:'Owner: '+nameOf(u),color:avColor(u),on:F.who.includes(u)})),{id:'who:',label:'Owner: nobody',on:F.who.includes('')},
      ...S.settings.tags.map(x=>({id:'tag:'+x.id,label:'Tag: '+x.name,color:x.color,on:F.tag.includes(x.id)}))];
    choose(t,{multi:true,search:true,title:'Show only',items:it,foot:'<hr><button class="mi" data-clear="1">Clear all filters</button>',
      onPick:v=>{const i=v.indexOf(':'),k=v.slice(0,i),val=v.slice(i+1);F[k]=F[k].includes(val)?F[k].filter(x=>x!==val):[...F[k],val];savePrefs();renderMain();},
      bind:el=>el.addEventListener('click',e=>{if(e.target.closest('[data-clear]')){p.f={status:[],who:[],tag:[],prio:[]};savePrefs();closePop();renderMain()}})})},
  fmenu:t=>folderMenu(t,t.dataset.id),
  calm:t=>{const p=prefs(S.page);const n=+t.dataset.n;if(!n)p.cal=today().slice(0,7);else{const[y,m]=p.cal.split('-').map(Number);const d=new Date(y,m-1+n,1);p.cal=d.getFullYear()+'-'+pad(d.getMonth()+1)}savePrefs();renderBody()},
  caladd:(t,e)=>{e.stopPropagation();const info=pageInfo(S.page);const id=createFile({name:'New file',parent:info?.parent||'',due:t.dataset.day,who:S.page==='mine'?[S.me]:[]});openFile(id);setTimeout(()=>{const n=$('.dname');n&&(n.focus(),n.select())},60)},
  copylink:()=>{navigator.clipboard?.writeText(location.href).then(()=>toast('Link copied.'),()=>toast('Could not copy. Copy the address bar instead.'))},
  dup:t=>{const f=S.items.get(t.dataset.id);if(!f)return;const id=uid();put(id,{...clean(f),id,name:f.name+' (copy)',order:(f.order||0)+1,createdBy:S.me,createdAt:Date.now()});openFile(id);toast('Duplicated.')},
  delfile:t=>{const f=S.items.get(t.dataset.id);if(!f)return;const saved={...f};const cms=[...S.comments.values()].filter(c=>c.fileId===f.id);
    closeFile();delItem(f.id);cms.forEach(c=>delComment(c.id));
    toast(`Deleted "${f.name}"`,()=>{S.items.set(saved.id,saved);writeItem(saved.id);cms.forEach(putComment);schedule()})},
  ckdel:t=>{const f=S.items.get(S.fileId);const c=[...(f.check||[])];c.splice(+t.dataset.i,1);put(f.id,{check:c})},
  cpost:()=>{const ta=$('#c-new');const v=ta.value.trim();if(!v)return;putComment({id:uid(),fileId:S.fileId,by:S.me,at:Date.now(),text:v});ta.value='';put(S.fileId,{},false)},
  cdel:t=>delComment(t.dataset.id),
  sadd:t=>{const k=t.dataset.list;const L=[...S.settings[k]];L.push({id:uid(),name:k==='statuses'?'New status':k==='priorities'?'New priority':'New tag',color:FOLDER_COLORS[L.length%FOLDER_COLORS.length]});saveSettings({[k]:L})},
  sdel:t=>{const k=t.dataset.list,i=+t.dataset.i;const L=[...S.settings[k]];const gone=L[i];
    if(k==='statuses'&&L.length<2)return toast('You need at least one status.');
    L.splice(i,1);saveSettings({[k]:L});
    if(k==='statuses')files().filter(f=>f.status===gone.id).forEach(f=>put(f.id,{status:L[0].id},true));
    if(k==='priorities')files().filter(f=>f.prio===gone.id).forEach(f=>put(f.id,{prio:''},true));
    if(k==='tags')files().filter(f=>(f.tags||[]).includes(gone.id)).forEach(f=>put(f.id,{tags:f.tags.filter(x=>x!==gone.id)},true));
    toast(`Removed "${gone.name}".`)},
  smove:t=>{const k=t.dataset.list,i=+t.dataset.i,n=+t.dataset.n;const L=[...S.settings[k]];const j=i+n;if(j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];saveSettings({[k]:L})},
  fadd:()=>saveSettings({fields:[...S.settings.fields,{id:uid(),name:'New field',type:'text',options:[]}]}),
  fdel:t=>{const L=[...S.settings.fields];const g=L.splice(+t.dataset.i,1)[0];saveSettings({fields:L});toast(`Removed field "${g.name}".`)},
  accent:t=>saveSettings({accent:t.dataset.c}),
  arm:t=>saveAdmins(S.admins.filter(x=>x!==t.dataset.e)),
  backup:()=>{const data={exportedAt:new Date().toISOString(),settings:S.settings,items:all(),comments:[...S.comments.values()],members:S.members};
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download=`admin-board-backup-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)},
  signout:()=>FB&&FB.au.signOut(FB.auth)
};
document.addEventListener('click',e=>{
  if(e.target.closest('.pop'))return;
  const t=e.target.closest('[data-act]');if(!t)return;
  if(t.closest('.lr')&&e.target.closest('input'))return;
  ACT[t.dataset.act]?.(t,e);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(popEl)return closePop();if($('#modal').classList.contains('on'))return closeModal();if(S.fileId)return closeFile();$('#side').classList.remove('on')}
  if(e.key==='Enter'&&e.target.matches('[role=button],.card')){e.preventDefault();e.target.click()}
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&e.target.id==='c-new'){ACT.cpost()}
  if(e.key==='Enter'&&e.target.classList.contains('dname')){e.preventDefault();e.target.blur()}
  if(e.key==='Enter'&&e.target.matches('.title')){e.target.blur()}
});
$('#scrim').addEventListener('click',()=>{if($('#modal').classList.contains('on'))closeModal();else closeFile()});

/* ---------- changes ---------- */
const CH={
  name:t=>{const v=t.value.trim();if(v&&v!==S.items.get(t.dataset.id)?.name)put(t.dataset.id,{name:v})},
  ftitle:t=>{const v=t.value.trim();if(v)put(t.dataset.id,{name:v},true)},
  fdesc:t=>put(t.dataset.id,{desc:t.value},true),
  date:t=>put(t.dataset.id,{[t.dataset.f]:t.value}),
  dfolder:t=>moveFile(t.dataset.id,t.value),
  cf:t=>{const f=S.items.get(t.dataset.id);const fd=S.settings.fields.find(x=>x.id===t.dataset.cf);if(!f||!fd)return;
    const v=fd.type==='checkbox'?t.checked:fd.type==='number'?(t.value===''?'':Number(t.value)):t.value.trim();put(f.id,{cf:{...(f.cf||{}),[fd.id]:v}})},
  ldone:t=>{const f=S.items.get(t.dataset.id);if(!f)return;const st=S.settings.statuses;const done=st.find(s=>s.done)||st[st.length-1];setStatus(f.id,t.checked?done.id:st.find(s=>!s.done)?.id||st[0].id)},
  ckdone:t=>{const f=S.items.get(S.fileId);const c=(f.check||[]).map((x,i)=>i===+t.dataset.i?{...x,done:t.checked}:x);put(f.id,{check:c})},
  cktext:t=>{const f=S.items.get(S.fileId);const v=t.value.trim();const c=[...(f.check||[])];if(!v)c.splice(+t.dataset.i,1);else c[+t.dataset.i]={...c[+t.dataset.i],text:v};put(f.id,{check:c})},
  sedit:t=>{const k=t.dataset.list,i=+t.dataset.i,fl=t.dataset.f;const L=S.settings[k].map((x,j)=>j===i?{...x,[fl]:fl==='done'?t.checked:fl==='name'?(t.value.trim()||x.name):t.value}:x);saveSettings({[k]:L})},
  fedit:t=>{const i=+t.dataset.i,fl=t.dataset.f;const L=S.settings.fields.map((x,j)=>j===i?{...x,[fl]:fl==='options'?t.value.split(',').map(s=>s.trim()).filter(Boolean):fl==='name'?(t.value.trim()||x.name):t.value}:x);saveSettings({fields:L})},
  stitle:t=>saveSettings({title:t.value.trim()||'Admin board'}),
  saccent:t=>saveSettings({accent:t.value}),
  sme:t=>{const v=t.value.trim();if(!v)return;S.members[S.me]={...(S.members[S.me]||{}),name:v};schedule();if(!S.demo)FB.fs.setDoc(FB.fs.doc(FB.db,'members',S.me),{name:v,email:S.meEmail}).catch(()=>toast('Name did not save.'))}
};
document.addEventListener('change',e=>{const t=e.target.closest('[data-ch]');if(t)CH[t.dataset.ch]?.(t,e)});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='fq'){localQ=t.value;renderBody();return}
  if(t.classList.contains('desc')||t.classList.contains('dname'))autosize(t);
  if(t.id==='d-notes'){autosize(t);const id=t.dataset.id,v=t.value;clearTimeout(notesTimer);notesTimer=setTimeout(()=>{notesTimer=null;put(id,{notes:v})},800)}
});
document.addEventListener('focusout',e=>{const t=e.target;if(t.id==='d-notes'&&notesTimer){clearTimeout(notesTimer);notesTimer=null;put(t.dataset.id,{notes:t.value})}});

/* ---------- submits ---------- */
document.addEventListener('submit',e=>{
  const f=e.target.closest('[data-sub]');if(!f)return;e.preventDefault();
  const k=f.dataset.sub,inp=$('input',f);
  if(k==='gsearch'){const q=$('#gq').value.trim();if(q)go('s:'+q);return}
  if(k==='addin'){const v=inp.value.trim();if(!v)return;const info=pageInfo(S.page);const by=f.dataset.gby,gk=f.dataset.gk;
    const o={name:v,parent:info?.parent||'',who:S.page==='mine'?[S.me]:[]};
    if(by==='status'&&gk)o.status=gk;if(by==='prio')o.prio=gk;
    createFile(o);inp.value='';
    setTimeout(()=>{const again=$(`[data-sub="addin"][data-gk="${CSS.escape(gk)}"] input`);again&&again.focus()},30);return}
  if(k==='ckadd'){const v=inp.value.trim();if(!v)return;const fl=S.items.get(S.fileId);put(fl.id,{check:[...(fl.check||[]),{id:uid(),text:v,done:false}]});inp.value='';setTimeout(()=>{const n=$('.ckadd');n&&n.focus()},30);return}
  if(k==='aadd'){const v=$('#a-email').value.trim().toLowerCase();if(!v||!v.includes('@')||S.admins.includes(v))return;saveAdmins([...S.admins,v])}
});

/* ---------- drag and drop ---------- */
let dragId=null;
const clearDrag=()=>$$('.over,.before,.drop').forEach(x=>x.classList.remove('over','before','drop'));
document.addEventListener('dragstart',e=>{const el=e.target.closest('[data-id][draggable]');if(!el)return;dragId=el.dataset.id;el.classList.add('drag');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',dragId)});
document.addEventListener('dragend',()=>{dragId=null;clearDrag();$$('.drag').forEach(x=>x.classList.remove('drag'))});
document.addEventListener('dragover',e=>{
  if(!dragId)return;
  const nav=e.target.closest('.nl[data-drop]'),col=e.target.closest('.kc'),day=e.target.closest('.cal .d');
  if(!nav&&!col&&!day)return;e.preventDefault();clearDrag();
  if(nav)nav.classList.add('drop');
  if(day)day.classList.add('over');
  if(col){const kl=$('.kl',col);kl.classList.add('over');const b=$$('.card:not(.drag)',kl).find(x=>{const r=x.getBoundingClientRect();return e.clientY<r.top+r.height/2});b&&b.classList.add('before')}
});
document.addEventListener('drop',e=>{
  if(!dragId)return;const id=dragId;
  const nav=e.target.closest('.nl[data-drop]'),col=e.target.closest('.kc'),day=e.target.closest('.cal .d');
  if(!nav&&!col&&!day)return;e.preventDefault();
  if(nav)moveFile(id,nav.dataset.drop);
  else if(day)put(id,{due:day.dataset.day});
  else if(col){const kl=$('.kl',col);const by=kl.dataset.col,key=kl.dataset.key;const before=$('.before',kl);
    const sib=$$('.card',kl).map(x=>S.items.get(x.dataset.id)).filter(x=>x&&x.id!==id);
    let order;if(before){const i=sib.findIndex(s=>s.id===before.dataset.id);const nx=sib[i].order||0;const pv=i>0?(sib[i-1].order||0):nx-2000;order=(pv+nx)/2}else order=sib.length?(sib[sib.length-1].order||0)+1000:1000;
    const f=S.items.get(id);const patch={order};
    if(by==='status'&&f.status!==key){const st=stOf(key);patch.status=key;patch.doneAt=st.done?Date.now():null}
    if(by==='prio')patch.prio=key;
    const p=prefs(S.page);if(p.sort!=='manual'&&!patch.status&&by==='status'){p.sort='manual';savePrefs()}
    put(id,patch)}
  dragId=null;clearDrag();
});

/* ---------- boot ---------- */
function ready(){S.ready=true;applyTheme();route()}
function startDemo(){
  S.demo=true;S.me='u1';S.members={u1:{name:'Connor'},u2:{name:'Sam Rivera'},u3:{name:'Alex Chen'}};
  S.settings={...clean(DEF),tags:[{id:'tg1',name:'Discord',color:'#7aa7ff'},{id:'tg2',name:'Roblox',color:'#ff6b4a'},{id:'tg3',name:'Urgent review',color:'#d96fb4'}],fields:[{id:'cf1',name:'Ticket ID',type:'text'},{id:'cf2',name:'Platform',type:'select',options:['Discord','Roblox','Website']}]};
  const t=today();
  const mod=createFolder('Moderation',''),app=createFolder('Appeals',mod),ev=createFolder('Events',''),st=createFolder('Staff','');
  const mk=(name,parent,o)=>{const id=createFile({name,parent,...o});return id};
  mk('Review ban appeals backlog',app,{status:'working',prio:'high',who:['u1','u2'],due:addDays(t,1),tags:['tg1']});
  mk('Appeal from user 4412',app,{status:'todo',prio:'med',who:['u3'],due:addDays(t,4)});
  mk('Update moderation guidelines',mod,{status:'stuck',prio:'urgent',who:['u1'],due:addDays(t,-2),tags:['tg3']});
  mk('Weekly report',mod,{status:'done',who:['u2'],due:addDays(t,-1)});
  mk('Plan weekend game night',ev,{status:'working',prio:'med',who:['u2','u3'],due:addDays(t,5),tags:['tg2']});
  mk('Book event hosts',ev,{status:'todo',due:addDays(t,9)});
  mk('Onboard new trial staff',st,{status:'todo',prio:'high',who:['u1'],due:addDays(t,3)});
  mk('Ideas dump','',{status:'todo'});
  const first=files()[0];put(first.id,{check:[{id:'a',text:'Sort by date',done:true},{id:'b',text:'Reply to each',done:false}],notes:'Check the ticket log first.',cf:{cf1:'T-1042',cf2:'Discord'}});
  putComment({id:uid(),fileId:first.id,by:'u2',at:Date.now()-3600e3,text:'I took the first ten.'});
  ready();toast('Preview mode with sample data. Nothing here is saved.');
}
async function startFirebase(){
  const V='10.14.1',base=`https://www.gstatic.com/firebasejs/${V}/`;
  const [app,au,fs]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
  const fapp=app.initializeApp(firebaseConfig);
  FB={auth:au.getAuth(fapp),db:fs.getFirestore(fapp),au,fs};
  const gate=$('#gate'),gErr=$('#g-err');let gateMsg='',unsubs=[];
  const showGate=step=>{gate.classList.add('on');$('#g-login').hidden=step!=='login';$('#g-name').hidden=step!=='name';$('#g-sub').textContent=step==='name'?'One last thing: what should the others see as your name?':'Sign in with your admin Google account.';gErr.textContent=gateMsg;gateMsg=''};
  $('#g-go').addEventListener('click',async()=>{gErr.textContent='';try{await au.signInWithPopup(FB.auth,new au.GoogleAuthProvider())}catch(err){gErr.textContent=({'auth/popup-closed-by-user':'Sign-in window was closed. Try again.','auth/popup-blocked':'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.','auth/unauthorized-domain':'This web address is not allowed to sign in yet.'}[err.code]||'Could not sign in.')}});
  $('#g-name').addEventListener('submit',async e=>{e.preventDefault();const n=$('#g-nick').value.trim();if(!n){gErr.textContent='Type a name.';return}
    try{await fs.setDoc(fs.doc(FB.db,'members',S.me),{name:n,email:S.meEmail});gate.classList.remove('on');subscribe()}catch(err){gErr.textContent='Your account is not on the admin list.'}});
  const subscribe=()=>{
    let got=0;const need=()=>{if(++got===2&&!S.ready)ready()};
    unsubs.push(fs.onSnapshot(fs.collection(FB.db,'items'),s=>{S.items=new Map(s.docs.map(d=>[d.id,{...d.data(),id:d.id}]));if(S.ready)schedule();else need()},()=>toast('Lost connection to the board.')));
    unsubs.push(fs.onSnapshot(fs.doc(FB.db,'config','board'),s=>{S.settings=Object.assign(clean(DEF),s.exists()?s.data():{});applyTheme();if(S.ready)schedule();else need()},()=>{}));
    unsubs.push(fs.onSnapshot(fs.collection(FB.db,'members'),s=>{S.members=Object.fromEntries(s.docs.map(d=>[d.id,d.data()]));schedule()},()=>{}));
    unsubs.push(fs.onSnapshot(fs.collection(FB.db,'comments'),s=>{S.comments=new Map(s.docs.map(d=>[d.id,{...d.data(),id:d.id}]));schedule()},()=>{}));
  };
  au.onAuthStateChanged(FB.auth,async u=>{
    unsubs.forEach(f=>f());unsubs=[];S.ready=false;S.items=new Map();
    if(!u){S.me='';showGate('login');return}
    S.me=u.uid;S.meEmail=(u.email||'').toLowerCase();
    try{
      const m=await fs.getDoc(fs.doc(FB.db,'members',S.me));
      if(!m.exists()){showGate('name');$('#g-nick').value=u.displayName||'';return}
      gate.classList.remove('on');subscribe();
    }catch(err){gateMsg=`${u.email||'This account'} is not on the admin list. Ask the owner to add it.`;await au.signOut(FB.auth)}
  });
}
const DEMO=new URLSearchParams(location.search).has('demo')||!firebaseConfig||!firebaseConfig.apiKey||String(firebaseConfig.apiKey).startsWith('PASTE');
if(DEMO)startDemo();else startFirebase().catch(()=>{$('#main').innerHTML='<div class="empty"><b>Could not load</b>Check your internet connection and refresh.</div>'});
