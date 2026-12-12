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
  mark:'<svg viewBox="0 0 24 24" fill="none" stroke="#1a0d08" stroke-width="2.6"><rect x="3.5" y="4" width="5" height="16" rx="1.2"/><rect x="10.5" y="4" width="5" height="10" rx="1.2"/><rect x="17.5" y="4" width="3" height="6" rx="1"/></svg>',
  note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M9 11h6M9 15h6M9 7h3"/></svg>',
  wb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 13c2-4 3 0 5-3s3 1 5-1M9 21l3-4 3 4"/></svg>'
};
const TI=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const WI={select:TI('<path d="M5 3l14 8-6 1.5L10 19z"/>'),hand:TI('<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 7-6.5 7-3 0-4.5-1.5-6-4l-2-3.5a1.5 1.5 0 0 1 2.6-1.5L8 13"/>'),
  pen:TI('<path d="M4 20l1-5L16 4l4 4L9 19z"/>'),hl:TI('<path d="M9 15l-4 6h6l1-2M9 15l7-11 4 3-7 10z"/>'),eraser:TI('<path d="M8 20h12M5 15l9-9 5 5-8 8H8z"/>'),
  line:TI('<path d="M5 19L19 5"/>'),arrow:TI('<path d="M5 19L19 5M10 5h9v9"/>'),rect:TI('<rect x="4" y="6" width="16" height="12" rx="1.5"/>'),ell:TI('<ellipse cx="12" cy="12" rx="8.5" ry="6.5"/>'),
  redo:TI('<path d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3"/>'),dup:TI('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/>'),
  front:TI('<rect x="9" y="9" width="11" height="11" rx="2" fill="currentColor" fill-opacity=".4"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>'),
  back:TI('<rect x="3" y="3" width="11" height="11" rx="2" fill="currentColor" fill-opacity=".4"/><path d="M18 9h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-1"/>'),dash:TI('<path d="M3 12h4M10 12h4M17 12h4"/>'),
  text:TI('<path d="M5 7V4h14v3M12 4v16M9 20h6"/>'),sticky:TI('<path d="M4 4h16v10l-6 6H4z"/><path d="M14 20v-6h6"/>'),undo:TI('<path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>'),
  fill:TI('<rect x="4" y="5" width="16" height="14" rx="2" fill="currentColor" fill-opacity=".35"/>'),img:TI('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>')};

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
const isPage=i=>i.type==='note'||i.type==='wb';
const pages=()=>all().filter(isPage);
const kidPages=pid=>pages().filter(p=>par(p)===pid).sort(byOrder);
const pageHref=p=>(p.type==='note'?'n:':'w:')+p.id;
const pageIcon=p=>`<span style="color:${p.type==='note'?'#3fb8a8':'#e2a93b'};display:inline-grid">${p.type==='note'?I.note:I.wb}</span>`;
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
function createPage(type,name,parent){
  const id=uid();parent=parent||'';
  put(id,{type,name:(name||'').trim()||(type==='note'?'Untitled note':'Untitled whiteboard'),parent,snippet:'',order:nextOrder(kidPages(parent)),createdBy:S.me,createdAt:Date.now()});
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
  if(DP&&DP.pg!==S.page)closeDocPage();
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
  const pg=kidPages(pid).map(p=>`<div class="nl${S.page===pageHref(p)?' on':''}" role="button" tabindex="0" data-act="go" data-pg="${esc(pageHref(p))}" style="padding-left:${8+depth*14}px"><span class="tw none"></span><span class="ic">${pageIcon(p)}</span><span class="t">${esc(p.name)}</span></div>`).join('');
  return kids(pid).map(f=>{
    const ch=kids(f.id).length+kidPages(f.id).length,open=!!P._open[f.id],on=S.page==='f:'+f.id;
    const n=openCount([f.id,...desc(f.id)]);
    return `<div class="nl${on?' on':''}" role="button" tabindex="0" data-act="go" data-pg="f:${esc(f.id)}" data-drop="${esc(f.id)}" style="padding-left:${8+depth*14}px">
      <button class="tw${ch?'':' none'}${open?' open':''}" data-act="tw" data-id="${esc(f.id)}" aria-label="${open?'Collapse':'Expand'} ${esc(f.name)}">${I.chev}</button>
      <span class="ic">${I.folder(f.color||FOLDER_COLORS[0])}</span><span class="t">${esc(f.name)}</span>${n?`<span class="c">${n}</span>`:''}</div>
      ${ch&&open?treeHtml(f.id,depth+1):''}`}).join('')+pg;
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
    <div class="sh"><span>Quick add</span></div>
    <div class="nl" role="button" tabindex="0" data-act="newpage" data-t="note"><span class="tw none"></span><span class="ic">${pageIcon({type:'note'})}</span><span class="t">New note</span></div>
    <div class="nl" role="button" tabindex="0" data-act="newpage" data-t="wb"><span class="tw none"></span><span class="ic">${pageIcon({type:'wb'})}</span><span class="t">New whiteboard</span></div>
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
const topBar=(crumb)=>`<div class="top"><button class="menu" data-act="side" aria-label="Open menu">${I.menu}</button><div class="crumb">${crumb||''}</div></div>`;
function pageCard(p){
  const who=nameOf(p.updatedBy||p.createdBy);
  return `<a class="pcard" href="#${esc(pageHref(p))}"><span class="ph2">${pageIcon(p)}<b>${esc(p.name)}</b></span>${p.type==='note'&&p.snippet?`<span class="sn">${esc(p.snippet)}</span>`:''}<small>${p.type==='note'?'Note':'Whiteboard'}${who?`, edited by ${esc(who)}`:''} ${esc(ago(p.updatedAt||p.createdAt))}</small></a>`;
}
function pagesStrip(list,parent,title){
  const btns=parent===null?'':`<button class="chip ghost" data-act="newpage" data-t="note" data-p="${esc(parent)}">${pageIcon({type:'note'})}New note</button><button class="chip ghost" data-act="newpage" data-t="wb" data-p="${esc(parent)}">${pageIcon({type:'wb'})}New whiteboard</button>`;
  if(!list.length&&parent===null)return '';
  return `<div class="pgs"><div class="pgh"><b>${esc(title||'Notes and whiteboards')}</b>${btns}</div>${list.length?`<div class="pgl">${list.map(pageCard).join('')}</div>`:''}</div>`;
}
function renderMain(){
  const m=$('#main');if(!S.ready)return;
  m.classList.toggle('full',S.page.startsWith('w:'));
  if(/^[nw]:/.test(S.page)){renderDocPage();return}
  m.dataset.pg='';
  const top=topBar;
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
      <div class="subs">${subs.map(s=>`<a class="chip" href="#f:${esc(s.id)}">${I.folder(s.color)}${esc(s.name)}<span style="color:var(--faint);font-size:12.5px">${openCount([s.id,...desc(s.id)])||''}</span></a>`).join('')}<button class="chip ghost" data-act="new" data-t="folder" data-p="${esc(f.id)}">+ Subfolder</button></div>`+pagesStrip(kidPages(f.id),f.id);
  }else{
    crumb='<a href="#home">Home</a>';
    head=`<div class="head"><div class="ht"><h1 class="title">${esc(info.title)}</h1>${info.sub?`<p style="color:var(--mute);margin:4px 0 0">${esc(info.sub)}</p>`:''}</div></div>`;
    if(info.kind==='loose')head+=pagesStrip(kidPages(''),'','Loose notes and whiteboards');
    if(info.kind==='search'){const q=info.q.toLowerCase();head+=pagesStrip(pages().filter(p=>q.split(/\s+/).every(w=>(p.name+' '+(p.snippet||'')).toLowerCase().includes(w))),null,'Matching notes and whiteboards')}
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
        <div class="sec" style="margin-top:18px">${pagesStrip(pages().sort((a,b)=>(b.updatedAt||b.createdAt||0)-(a.updatedAt||a.createdAt||0)).slice(0,6),'','Recent notes and whiteboards')}</div>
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
  const movedFiles=all().filter(x=>(x.type==='file'||isPage(x))&&par(x)===id).map(x=>({id:x.id,parent:x.parent}));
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
  m.innerHTML=`<h3>Create new</h3><div class="seg"><button type="button" data-t="file">${I.loose}File</button><button type="button" data-t="folder">${I.folder(S.settings.accent)}Folder</button><button type="button" data-t="note">${pageIcon({type:'note'})}Note</button><button type="button" data-t="wb">${pageIcon({type:'wb'})}Whiteboard</button></div>
  <form id="n-form"><div class="fld"><label for="n-name" id="n-label">Name</label><input id="n-name" required maxlength="160" autocomplete="off"></div>
  <div class="fld"><label for="n-parent" id="n-plabel">In folder</label><select id="n-parent">${opts}</select></div>
  <div id="n-file"><div class="fld"><label for="n-status">Status</label><select id="n-status">${S.settings.statuses.map(s=>`<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('')}</select></div>
  <div class="fld"><label for="n-due">Due date (optional)</label><input id="n-due" type="date"></div></div>
  <div class="row"><button type="button" class="btn" id="n-cancel">Cancel</button><button class="btn main">Create</button></div></form>`;
  const L={file:['File name','In folder','e.g. Review ban appeals'],folder:['Folder name','Inside folder','e.g. Moderation'],note:['Note title','In folder','e.g. Combat gameplay loop'],wb:['Whiteboard name','In folder','e.g. Map layout sketch']};
  const setT=t=>{newType=t;$$('.seg button',m).forEach(b=>b.classList.toggle('on',b.dataset.t===t));$('#n-file',m).hidden=t!=='file';$('#n-label',m).textContent=L[t][0];$('#n-plabel',m).textContent=L[t][1];$('#n-name',m).placeholder=L[t][2]};
  setT(newType);
  $('.seg',m).addEventListener('click',e=>{const b=e.target.closest('button');if(b){setT(b.dataset.t);$('#n-name',m).focus()}});
  $('#n-cancel',m).addEventListener('click',closeModal);
  $('#n-form',m).addEventListener('submit',e=>{e.preventDefault();const n=$('#n-name',m).value.trim();if(!n)return;const p=$('#n-parent',m).value;
    if(newType==='folder'){const id=createFolder(n,p);closeModal();go('f:'+id)}
    else if(newType==='note'||newType==='wb'){const id=createPage(newType,n,p);closeModal();go((newType==='note'?'n:':'w:')+id)}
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
  newpage:t=>{let p=t.dataset.p;if(p===undefined){const cur=S.page.startsWith('f:')?S.page.slice(2):(/^[nw]:/.test(S.page)?par(S.items.get(S.page.slice(2))||{}):'');p=cur||''}
    const id=createPage(t.dataset.t,'',p);go((t.dataset.t==='note'?'n:':'w:')+id);setTimeout(()=>{const n=$('#main .title');n&&(n.focus(),n.select())},80)},
  pmenu:t=>pageMenu(t,t.dataset.id),
  ncmd:t=>noteCmd(t.dataset.c,t),
  wbtool:t=>wbTool(t.dataset.v),
  wbcolor:t=>wbStyle({c:t.dataset.c}),
  wbtog:t=>{const k=t.dataset.k;wbStyle({[k]:wbCur()[k]?0:1})},
  wbundo:()=>wbUndo(),
  wbredo:()=>wbRedo(),
  wbdup:()=>wbDup(),
  wbfront:()=>wbOrder(true),
  wbback:()=>wbOrder(false),
  wbimg:()=>$('#wbfile').click(),
  wbdel:()=>wbDelSel(),
  wbclear:()=>wbClear(),
  wbzoom:t=>{const n=+t.dataset.n;if(!n)wbFit();else wbZoomAt(n>0?1.25:0.8,DP.W/2,DP.H/2)},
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
  ptitle:t=>{const v=t.value.trim();if(v&&v!==S.items.get(t.dataset.id)?.name)put(t.dataset.id,{name:v})},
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

/* ---------- live page storage (notes, whiteboards, presence) ---------- */
const DS={notes:new Map(),wb:new Map(),pres:new Map(),lis:new Map()};
const dsOn=(k,f)=>{DS.lis.set(k,[...(DS.lis.get(k)||[]),f]);return()=>DS.lis.set(k,(DS.lis.get(k)||[]).filter(x=>x!==f))};
const dsEmit=(k,v)=>setTimeout(()=>(DS.lis.get(k)||[]).forEach(f=>f(v)),0);
const wbMap=id=>{if(!DS.wb.has(id))DS.wb.set(id,new Map());return DS.wb.get(id)};
const store={
  noteSub(id,cb){
    if(S.demo){setTimeout(()=>cb(DS.notes.get(id)||null,false),0);return dsOn('n'+id,v=>cb(v,false))}
    return FB.fs.onSnapshot(FB.fs.doc(FB.db,'notes',id),{includeMetadataChanges:false},s=>cb(s.exists()?s.data():null,s.metadata.hasPendingWrites),()=>toast('Lost connection to this note.'));
  },
  noteGet(id){if(S.demo)return Promise.resolve(DS.notes.get(id)||null);return FB.fs.getDoc(FB.fs.doc(FB.db,'notes',id)).then(s=>s.exists()?s.data():null)},
  noteSave(id,data){if(S.demo){DS.notes.set(id,data);return Promise.resolve()}return FB.fs.setDoc(FB.fs.doc(FB.db,'notes',id),data)},
  noteDel(id){if(S.demo){DS.notes.delete(id);return Promise.resolve()}return FB.fs.deleteDoc(FB.fs.doc(FB.db,'notes',id))},
  wbSub(id,cb){
    if(S.demo){const send=()=>cb([...wbMap(id).values()].map(clean));setTimeout(send,0);return dsOn('w'+id,send)}
    return FB.fs.onSnapshot(FB.fs.collection(FB.db,'wb',id,'els'),s=>cb(s.docs.map(d=>({...d.data(),id:d.id}))),()=>toast('Lost connection to this whiteboard.'));
  },
  wbAll(id){if(S.demo)return Promise.resolve([...wbMap(id).values()].map(clean));return FB.fs.getDocs(FB.fs.collection(FB.db,'wb',id,'els')).then(s=>s.docs.map(d=>({...d.data(),id:d.id})))},
  wbPut(id,el){if(S.demo){wbMap(id).set(el.id,clean(el));dsEmit('w'+id);return Promise.resolve()}return FB.fs.setDoc(FB.fs.doc(FB.db,'wb',id,'els',el.id),clean(el)).catch(()=>toast('A drawing change did not save.'))},
  wbDel(id,eid){if(S.demo){wbMap(id).delete(eid);dsEmit('w'+id);return Promise.resolve()}return FB.fs.deleteDoc(FB.fs.doc(FB.db,'wb',id,'els',eid)).catch(()=>{})},
  async wbMany(id,put,del){
    if(S.demo){(put||[]).forEach(el=>wbMap(id).set(el.id,clean(el)));(del||[]).forEach(e=>wbMap(id).delete(e));dsEmit('w'+id);return}
    const ops=[...(put||[]).map(el=>['p',el]),...(del||[]).map(e=>['d',e])];
    // batches stay under 400 writes and about 7MB (images are large)
    let b=null,n=0,size=0;const flush=async()=>{if(b&&n)await b.commit();b=FB.fs.writeBatch(FB.db);n=0;size=0};await flush();
    for(const [k,v] of ops){const sz=k==='p'?JSON.stringify(v).length:100;if(n>=400||size+sz>7e6)await flush();
      if(k==='p')b.set(FB.fs.doc(FB.db,'wb',id,'els',v.id),clean(v));else b.delete(FB.fs.doc(FB.db,'wb',id,'els',v));n++;size+=sz}
    await flush();
  },
  presSet(id,v){if(S.demo)return;FB.fs.setDoc(FB.fs.doc(FB.db,'pres',id),{[S.me]:v},{merge:true}).catch(()=>{})},
  presSub(id,cb){if(S.demo){cb({});return()=>{}}return FB.fs.onSnapshot(FB.fs.doc(FB.db,'pres',id),s=>cb(s.exists()?s.data():{}),()=>{})}
};

/* ---------- note / whiteboard pages ---------- */
let DP=null;
function closeDocPage(){
  if(!DP)return;const d=DP;
  if(d.type==='note'&&d.dirty)noteFlush();
  if(d.type==='wb'&&d.edit)wbCommitText();
  d.unsubs.forEach(f=>{try{f()}catch(e){}});d.cleanup.forEach(f=>{try{f()}catch(e){}});
  store.presSet(d.id,{at:0});
  DP=null;const m=$('#main');m.dataset.pg='';m.classList.remove('full');
}
function docMeta(it){const who=nameOf(it.updatedBy||it.createdBy);return `${it.type==='note'?'Note':'Whiteboard'}${who?`, last edited by ${esc(who)}`:''} ${esc(ago(it.updatedAt||it.createdAt))}`}
function docHead(it){
  const crumb=`<a href="#home">Home</a><span>/</span>`+(par(it)?path(par(it)).map(x=>`<a href="#f:${esc(x.id)}">${esc(x.name)}</a><span>/</span>`).join(''):'<a href="#loose">Loose</a><span>/</span>');
  return topBar(crumb)+`<div class="head dhead"><span class="fi" style="background:color-mix(in srgb,${it.type==='note'?'#3fb8a8':'#e2a93b'} 16%,transparent)">${pageIcon(it)}</span>
    <div class="ht"><input class="title" data-ch="ptitle" data-id="${esc(it.id)}" value="${esc(it.name)}" aria-label="Name" maxlength="120"><div class="dmeta" id="dmeta">${docMeta(it)}</div></div>
    <div class="pres" id="pres"></div><button class="ib" data-act="pmenu" data-id="${esc(it.id)}" aria-label="Page options" title="Options">${I.dots}</button></div>`;
}
function renderDocPage(){
  const m=$('#main');const id=S.page.slice(2),it=S.items.get(id);
  if(!it||!isPage(it)){if(DP)closeDocPage();m.innerHTML=topBar('')+'<div class="empty"><b>That page is gone</b>It may have been deleted. <a href="#home" style="color:var(--ink)">Go home</a></div>';return}
  if(DP&&DP.pg===S.page&&m.dataset.pg===S.page){
    const t=$('.title',m);if(t&&document.activeElement!==t&&t.value!==it.name)t.value=it.name;
    const mt=$('#dmeta');if(mt)mt.innerHTML=docMeta(it);return;
  }
  if(DP)closeDocPage();
  m.dataset.pg=S.page;m.classList.toggle('full',it.type==='wb');
  DP={pg:S.page,id:it.id,type:it.type,unsubs:[],cleanup:[],pres:{}};
  if(it.type==='note')openNote(it);else openWb(it);
  // presence: tell the others you are here, and show who else is
  const beat=()=>{if(DP&&DP.id===it.id)store.presSet(it.id,{at:Date.now(),typing:DP.typingAt||0})};beat();
  const iv=setInterval(beat,20000);DP.cleanup.push(()=>clearInterval(iv));
  DP.unsubs.push(store.presSub(it.id,p=>{if(!DP)return;DP.pres=p||{};drawPres()}));
  const iv2=setInterval(drawPres,10000);DP.cleanup.push(()=>clearInterval(iv2));
}
function drawPres(){
  const box=$('#pres');if(!box||!DP)return;const now=Date.now();
  const here=Object.entries(DP.pres).filter(([u,v])=>u!==S.me&&v&&v.at>now-45000).map(([u,v])=>({u,typing:v.typing>now-8000}));
  box.innerHTML=here.length?`<span class="live"><i></i>Live</span>${here.map(h=>`<span class="av" style="background:${avColor(h.u)}" title="${esc(nameOf(h.u))} is here${h.typing?' and typing':''}">${esc(initials(nameOf(h.u)))}</span>`).join('')}`:'';
  const w=$('#nwarn');if(w){const t=here.filter(h=>h.typing).map(h=>nameOf(h.u));w.textContent=t.length?`${t.join(' and ')} ${t.length>1?'are':'is'} typing here too. Changes merge as you both write.`:'';}
}
function pageMenu(anchor,id){
  const it=S.items.get(id);if(!it)return;
  pop(anchor,`<button class="mi" data-a="rename">Rename</button><button class="mi" data-a="move">Move to folder</button><button class="mi" data-a="dl">${it.type==='note'?'Download as text':'Download as image'}</button><button class="mi" data-a="link">Copy link</button><hr><button class="mi" data-a="del" style="color:var(--bad)">Delete ${it.type==='note'?'note':'whiteboard'}</button>`,el=>{
    el.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
      if(a==='rename'){closePop();const t=$('#main .title');t&&(t.focus(),t.select())}
      if(a==='move')choose(anchor,{search:true,title:'Move to',items:()=>[{id:'',label:'No folder (loose)',on:!par(it)},...folders().map(x=>({id:x.id,label:pathLabel(x.id),color:x.color,on:par(it)===x.id}))],onPick:v=>{put(id,{parent:v,order:nextOrder(kidPages(v))});if(v){P._open[v]=true;savePrefs()}toast(`Moved to ${v?S.items.get(v).name:'loose notes'}`)}});
      if(a==='dl'){closePop();it.type==='note'?noteDownload(it):wbExport(it)}
      if(a==='link'){closePop();ACT.copylink()}
      if(a==='del'){closePop();deletePage(id)}
    });
  });
}
async function deletePage(id){
  const it=S.items.get(id);if(!it)return;const saved={...it};const up=par(it);
  let body=null;
  try{body=it.type==='note'?(DP&&DP.id===id&&DP.type==='note'?{html:$('#ned').innerHTML,by:S.me,at:Date.now()}:await store.noteGet(id)):(DP&&DP.id===id?[...DP.els.values()]:await store.wbAll(id))}catch(e){}
  if(DP&&DP.id===id){DP.dirty=false;closeDocPage()}
  delItem(id);
  if(it.type==='note')store.noteDel(id).catch(()=>{});else if(body&&body.length)store.wbMany(id,null,body.map(e=>e.id)).catch(()=>{});
  go(up?'f:'+up:'home');
  toast(`Deleted "${it.name}"`,()=>{S.items.set(saved.id,saved);writeItem(saved.id);schedule();if(it.type==='note'&&body)store.noteSave(id,body);if(it.type==='wb'&&body&&body.length)store.wbMany(id,body,null)});
}

/* ----- notes ----- */
const OKTAG={P:1,H1:1,H2:1,H3:1,B:1,STRONG:1,I:1,EM:1,U:1,S:1,STRIKE:1,UL:1,OL:1,LI:1,BR:1,HR:1,BLOCKQUOTE:1,PRE:1,CODE:1,A:1,DIV:1};
function sanitize(html){
  const b=new DOMParser().parseFromString('<body>'+(html||''),'text/html').body;
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3)return;if(c.nodeType!==1){c.remove();return}
    walk(c);
    if(!OKTAG[c.tagName]){if(['SCRIPT','STYLE','IFRAME','OBJECT'].includes(c.tagName))c.remove();else c.replaceWith(...c.childNodes);return}
    [...c.attributes].forEach(a=>{const k=a.name;if(c.tagName==='A'&&k==='href'&&/^https?:\/\//i.test(a.value))return;if(c.tagName==='UL'&&k==='class'&&a.value==='todo')return;if(c.tagName==='LI'&&k==='data-done')return;c.removeAttribute(k)});
    if(c.tagName==='A'){c.setAttribute('target','_blank');c.setAttribute('rel','noopener')}
  })};
  walk(b);return b.innerHTML;
}
const BLOCKS=new Set(['P','H1','H2','H3','UL','OL','BLOCKQUOTE','PRE','HR','DIV']);
function normBlocks(root){
  let p=null;[...root.childNodes].forEach(n=>{
    if(n.nodeType===1&&BLOCKS.has(n.tagName)){p=null;return}
    if(n.nodeType===3&&!n.textContent.trim()&&!p){n.remove();return}
    if(!p){p=document.createElement('p');root.insertBefore(p,n)}p.appendChild(n);
  });
  if(!root.childNodes.length)root.innerHTML='<p><br></p>';
}
function blocksOf(html){const d=document.createElement('div');d.innerHTML=html||'';normBlocks(d);return [...d.children].map(x=>x.outerHTML)}
function mergeHtml(base,local,remote){
  if(remote===base||local===remote)return local;if(local===base)return remote;
  const B=blocksOf(base),L=blocksOf(local),R=blocksOf(remote);
  const cnt=a=>{const m=new Map();a.forEach(x=>m.set(x,(m.get(x)||0)+1));return m};
  const cB=cnt(B),cR=cnt(R);let out=[...L];
  for(const [x,n] of cB){let rm=n-(cR.get(x)||0);while(rm-->0){const i=out.indexOf(x);if(i<0)break;out.splice(i,1)}}
  const seen=new Map();
  R.forEach((x,i)=>{const k=(seen.get(x)||0)+1;seen.set(x,k);if(k<=(cB.get(x)||0))return;if((cnt(out).get(x)||0)>=k)return;
    let j=-1;for(let q=i-1;q>=0;q--){const at=out.lastIndexOf(R[q]);if(at>=0){j=at;break}}out.splice(j+1,0,x)});
  return out.join('')||'<p><br></p>';
}
function caretGet(ed){
  const s=getSelection();if(!s.rangeCount||!ed.contains(s.anchorNode))return null;
  let b=s.anchorNode;while(b&&b.parentNode!==ed)b=b.parentNode;if(!b)return null;
  const r=document.createRange();r.selectNodeContents(b);r.setEnd(s.anchorNode,s.anchorOffset);
  return{i:[...ed.childNodes].indexOf(b),text:b.textContent,off:r.toString().length};
}
function caretSet(ed,c){
  if(!c)return;const bl=[...ed.children];let b=null,best=1e9;
  bl.forEach((x,i)=>{if(x.textContent===c.text&&Math.abs(i-c.i)<best){best=Math.abs(i-c.i);b=x}});
  if(!b)b=bl[Math.min(c.i,bl.length-1)];if(!b)return;
  let off=Math.min(c.off,b.textContent.length);const w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let n,node=null;
  while((n=w.nextNode())){if(off<=n.length){node=n;break}off-=n.length}
  const r=document.createRange();if(node)r.setStart(node,off);else{r.selectNodeContents(b);r.collapse(false)}r.collapse(true);
  const s=getSelection();s.removeAllRanges();s.addRange(r);
}
const NTB=[['h1','Title','Big heading'],['h2','Heading','Heading'],['h3','Subheading','Small heading'],['p','Text','Normal text'],'|',['b','<b>B</b>','Bold (Ctrl+B)'],['i','<i>I</i>','Italic (Ctrl+I)'],['u','<u>U</u>','Underline (Ctrl+U)'],['s','<s>S</s>','Strikethrough'],'|',['ul','&bull; List','Bullet list'],['ol','1. List','Numbered list'],['todo','&#9744; Checklist','Checklist'],'|',['quote','Quote','Quote'],['code','Code','Code block'],['hr','Divider','Divider line'],['link','Link','Add a link']];
function openNote(it){
  const m=$('#main');
  m.innerHTML=docHead(it)+`<div class="ntb" id="ntb">${NTB.map(x=>x==='|'?'<span class="sepv"></span>':`<button type="button" data-act="ncmd" data-c="${x[0]}" title="${esc(x[2])}">${x[1]}</button>`).join('')}</div>
  <div class="body nbody"><div class="nwarn" id="nwarn" aria-live="polite"></div><div class="ned" id="ned" contenteditable="true" spellcheck="true" role="textbox" aria-multiline="true" aria-label="Note text" data-ph="Start writing. Type # for a heading, - for a list, [] for a checklist."><p class="ldg">Loading...</p></div></div>`;
  Object.assign(DP,{synced:null,dirty:false,saveT:0,lastPut:0,typingAt:0});
  const ed=$('#ned');
  try{document.execCommand('defaultParagraphSeparator',false,'p')}catch(e){}
  $('#ntb').addEventListener('mousedown',e=>{if(e.target.closest('button'))e.preventDefault()});
  DP.unsubs.push(store.noteSub(it.id,(d,pending)=>{
    if(!DP||DP.id!==it.id||pending)return;
    const html=sanitize(d?.html||'');
    if(DP.synced===null){ed.innerHTML=html||'<p><br></p>';DP.synced=ed.innerHTML;noteEmpty();return}
    if(html===DP.synced)return;
    if(DP.dirty){DP.remote=html;noteSaveSoon(150);return}
    const c=document.activeElement===ed?caretGet(ed):null;ed.innerHTML=html||'<p><br></p>';DP.synced=ed.innerHTML;if(c)caretSet(ed,c);noteEmpty();
  }));
  ed.addEventListener('input',e=>{
    if(DP.synced===null)return;
    DP.dirty=true;noteEmpty();
    if(e.inputType==='insertText'&&e.data===' ')setTimeout(()=>noteShortcut(ed),0);
    const now=Date.now();if(now-DP.typingAt>6000){DP.typingAt=now;store.presSet(DP.id,{at:now,typing:now})}
    noteSaveSoon(700);
  });
  ed.addEventListener('paste',e=>{e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,t)});
  ed.addEventListener('click',e=>{
    const a=e.target.closest('a');if(a&&(e.ctrlKey||e.metaKey)){window.open(a.href,'_blank','noopener');return}
    const li=e.target.closest('ul.todo>li');if(li&&e.clientX-li.getBoundingClientRect().left<28){
      if(li.hasAttribute('data-done'))li.removeAttribute('data-done');else li.setAttribute('data-done','1');DP.dirty=true;noteSaveSoon(200)}
  });
  ed.addEventListener('blur',()=>{if(DP&&DP.dirty)noteSaveSoon(0)});
  const keyS=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'&&DP&&DP.type==='note'){e.preventDefault();noteSaveSoon(0);toast('Saved.')}};
  document.addEventListener('keydown',keyS);DP.cleanup.push(()=>document.removeEventListener('keydown',keyS));
}
function noteEmpty(){const ed=$('#ned');if(ed)ed.classList.toggle('blank',!ed.textContent.trim()&&!ed.querySelector('hr,li'))}
function noteSaveSoon(ms){if(!DP||DP.type!=='note')return;clearTimeout(DP.saveT);DP.saveT=setTimeout(noteFlush,ms)}
function noteFlush(){
  const d=DP;if(!d||d.type!=='note')return;clearTimeout(d.saveT);const ed=$('#ned');if(!ed||d.synced===null)return;
  const focused=document.activeElement===ed;let c=focused?caretGet(ed):null;
  normBlocks(ed);let html=sanitize(ed.innerHTML);
  if(d.remote){const merged=mergeHtml(d.synced,html,d.remote);d.remote=null;if(merged!==html){html=merged;ed.innerHTML=merged;if(c)caretSet(ed,c)}}
  else if(ed.innerHTML!==html&&!focused){ed.innerHTML=html}
  d.dirty=false;if(html===d.synced)return;d.synced=html;
  store.noteSave(d.id,{html,by:S.me,at:Date.now()}).catch(()=>toast('That note change did not save. Check your connection.'));
  const snip=ed.innerText.replace(/\s+/g,' ').trim().slice(0,220);const it=S.items.get(d.id);
  if(it&&(snip!==it.snippet||Date.now()-d.lastPut>15000)){d.lastPut=Date.now();put(d.id,{snippet:snip})}
}
function noteShortcut(ed){
  const s=getSelection();if(!s.rangeCount)return;let b=s.anchorNode;while(b&&b.parentNode!==ed)b=b.parentNode;
  if(!b||b.nodeType!==1||!['P','DIV'].includes(b.tagName))return;
  const t=b.textContent.replace(/ /g,' ');const M={'# ':'h1','## ':'h2','### ':'h3','- ':'ul','* ':'ul','1. ':'ol','[] ':'todo','[ ] ':'todo','> ':'quote'};const c=M[t];if(!c)return;
  b.innerHTML='<br>';const r=document.createRange();r.setStart(b,0);r.collapse(true);s.removeAllRanges();s.addRange(r);noteCmd(c);
}
function noteCmd(c,btn){
  const ed=$('#ned');if(!ed)return;if(document.activeElement!==ed&&c!=='link')ed.focus();
  const ex=(a,v)=>document.execCommand(a,false,v);
  const unwrap=()=>[...ed.children].forEach(p=>{if((p.tagName==='P'||p.tagName==='DIV')&&p.querySelector(':scope>ul,:scope>ol')){const s=getSelection(),an=s.anchorNode,ao=s.anchorOffset;p.replaceWith(...p.childNodes);if(an&&ed.contains(an)){const r=document.createRange();r.setStart(an,ao);r.collapse(true);s.removeAllRanges();s.addRange(r)}}});
  const blockOf=()=>{unwrap();const s=getSelection();let n=s.anchorNode;while(n&&n.parentNode!==ed)n=n.parentNode;return n};
  if(['h1','h2','h3','p'].includes(c))ex('formatBlock','<'+c+'>');
  else if(c==='b')ex('bold');else if(c==='i')ex('italic');else if(c==='u')ex('underline');else if(c==='s')ex('strikeThrough');
  else if(c==='ul'||c==='ol'){const b=blockOf();if(b&&b.tagName==='UL'&&b.classList.contains('todo')&&c==='ul'){b.classList.remove('todo')}else{ex(c==='ul'?'insertUnorderedList':'insertOrderedList');unwrap()}}
  else if(c==='todo'){let b=blockOf();if(b&&b.tagName==='UL'){b.classList.toggle('todo');if(!b.className)b.removeAttribute('class')}else{ex('insertUnorderedList');b=blockOf();if(b&&b.tagName==='UL')b.classList.add('todo')}}
  else if(c==='quote')ex('formatBlock','<blockquote>');else if(c==='code')ex('formatBlock','<pre>');else if(c==='hr')ex('insertHorizontalRule');
  else if(c==='link'){
    const s=getSelection();const rng=s.rangeCount&&ed.contains(s.anchorNode)?s.getRangeAt(0).cloneRange():null;
    if(!rng||rng.collapsed){toast('Select some text first, then add the link.');return}
    pop(btn||$('#ntb'),`<div class="lab">Link address</div><form id="lk" style="padding:4px"><input class="pin" placeholder="https://" aria-label="Link address"><button class="btn main" style="width:100%;margin-top:6px">Add link</button></form>`,el=>{
      $('#lk',el).addEventListener('submit',e=>{e.preventDefault();let u=$('.pin',el).value.trim();if(!u)return;if(!/^https?:\/\//i.test(u))u='https://'+u;closePop();ed.focus();const s2=getSelection();s2.removeAllRanges();s2.addRange(rng);ex('createLink',u);DP.dirty=true;noteSaveSoon(100)})});
    return;
  }
  DP.dirty=true;noteEmpty();noteSaveSoon(300);
}
function noteDownload(it){
  const go2=t=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download=(it.name||'note').replace(/[\\/:*?"<>|]+/g,'')+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
  if(DP&&DP.id===it.id){go2(it.name+'\n\n'+$('#ned').innerText);return}
  store.noteGet(it.id).then(d=>{const x=document.createElement('div');x.innerHTML=sanitize(d?.html||'');go2(it.name+'\n\n'+x.innerText)});
}

/* ----- whiteboards ----- */
const WB_COLORS=['#f1efe8','#ff6b4a','#e2a93b','#9bc53d','#3fb8a8','#7aa7ff','#d96fb4','#6f757d'];
const WB_TOOLS=[['select','Select, move and resize (V)'],['hand','Move around (H or hold Space)'],['pen','Pen (P)'],['hl','Highlighter (M)'],['eraser','Eraser (E)'],['line','Line (L)'],['arrow','Arrow (A)'],['rect','Box (R)'],['ell','Circle (O)'],['text','Text (T)'],['sticky','Sticky note (S)']];
const WB_DEF={c:'#f1efe8',s:4,o:1,d:0,f:0,fs:26,b:0};
const r1=n=>Math.round(n*10)/10;
const hexMix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)||0);const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const stickyFill=c=>c==='#f1efe8'?'#f3d36b':c==='#6f757d'?'#c9cdd2':hexMix(c,'#ffffff',.45);
const txtSize=s=>({2:18,4:26,8:42})[s]||26;
const fsOf=el=>el.fs||(el.k==='sticky'?18:txtSize(el.s));
const FONT=(px,b)=>`${b?700:500} ${px}px "DM Sans", system-ui, sans-serif`;
const hasP=el=>!!el.p;
function wrapLines(ctx,text,maxW){
  const out=[];String(text||'').split('\n').forEach(par=>{if(!maxW){out.push(par);return}
    const words=par.split(' ');let line='';
    words.forEach(w=>{const t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){out.push(line);line=w}else line=t});out.push(line)});
  return out;
}
let mctx=null;const measure=()=>mctx||(mctx=document.createElement('canvas').getContext('2d'));
function wbBox(el){
  if(el.p){let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;for(let i=0;i<el.p.length;i+=2){x1=Math.min(x1,el.p[i]);x2=Math.max(x2,el.p[i]);y1=Math.min(y1,el.p[i+1]);y2=Math.max(y2,el.p[i+1])}const pad=(el.k==='hl'?el.s*2:el.s/2)||2;return{x:x1-pad,y:y1-pad,w:x2-x1+pad*2,h:y2-y1+pad*2}}
  return{x:el.x,y:el.y,w:el.w||10,h:el.h||10};
}
function unionBox(els){let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;els.forEach(e=>{const b=wbBox(e);x1=Math.min(x1,b.x);y1=Math.min(y1,b.y);x2=Math.max(x2,b.x+b.w);y2=Math.max(y2,b.y+b.h)});return{x:x1,y:y1,w:x2-x1,h:y2-y1}}
const segD=(px,py,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;let t=l?((px-x1)*dx+(py-y1)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(x1+t*dx),py-(y1+t*dy))};
function wbHitEl(el,x,y,tol){
  if(el.k==='pen'||el.k==='hl'||el.k==='line'||el.k==='arrow'){const w=(el.k==='hl'?el.s*2:el.s/2)+tol;const p=el.p;if(p.length<4)return Math.hypot(x-p[0],y-p[1])<w;for(let i=0;i<p.length-2;i+=2)if(segD(x,y,p[i],p[i+1],p[i+2],p[i+3])<w)return true;return false}
  if(el.k==='rect'||el.k==='ell'){const b=wbBox(el);const inside=x>=b.x-tol&&x<=b.x+b.w+tol&&y>=b.y-tol&&y<=b.y+b.h+tol;if(!inside)return false;if(el.f)return true;
    if(el.k==='rect')return x<b.x+tol*2+el.s||x>b.x+b.w-tol*2-el.s||y<b.y+tol*2+el.s||y>b.y+b.h-tol*2-el.s;
    const cx=b.x+b.w/2,cy=b.y+b.h/2,rx=b.w/2,ry=b.h/2;const d=Math.hypot((x-cx)/Math.max(rx,1),(y-cy)/Math.max(ry,1));return Math.abs(d-1)*Math.min(rx,ry)<tol*2+el.s}
  const b=wbBox(el);return x>=b.x-tol&&x<=b.x+b.w+tol&&y>=b.y-tol&&y<=b.y+b.h+tol;
}
const wbSorted=()=>[...DP.els.values()].sort((a,b)=>(a.at||0)-(b.at||0));
function wbHit(x,y){const tol=6/DP.view.z;const l=wbSorted();for(let i=l.length-1;i>=0;i--)if(wbHitEl(l[i],x,y,tol))return l[i];return null}
/* image cache: decoded once per element source */
const IMGS=new Map();
function imgOf(el){
  const k=el.id+':'+(el.src||'').length;let r=IMGS.get(k);
  if(!r){const im=new Image();r={im,ok:false};IMGS.set(k,r);im.onload=()=>{r.ok=true;wbDraw()};im.src=el.src}
  return r.ok?r.im:null;
}
function wbEl(ctx,el){
  ctx.save();const c=el.c||'#f1efe8',s=el.s||4;ctx.globalAlpha=el.o??1;
  const dash=el.d?[Math.max(4,s*2.6),Math.max(4,s*2.2)]:[];
  if(el.k==='pen'||el.k==='hl'){
    if(el.k==='hl')ctx.globalAlpha*=.35;ctx.setLineDash(el.k==='pen'?dash:[]);ctx.strokeStyle=c;ctx.lineWidth=el.k==='hl'?s*4:s;ctx.lineCap=el.d?'butt':'round';ctx.lineJoin='round';
    const p=el.p;ctx.beginPath();ctx.moveTo(p[0],p[1]);
    if(p.length<=4)ctx.lineTo(p[2]??p[0]+.01,p[3]??p[1]);else{for(let i=2;i<p.length-2;i+=2)ctx.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2);ctx.lineTo(p[p.length-2],p[p.length-1])}
    ctx.stroke();
  }else if(el.k==='line'||el.k==='arrow'){
    const [x1,y1,x2,y2]=el.p;ctx.strokeStyle=c;ctx.lineWidth=s;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
    if(el.k==='arrow'){ctx.setLineDash([]);const a=Math.atan2(y2-y1,x2-x1),L=Math.max(12,s*3.4);ctx.beginPath();ctx.moveTo(x2-L*Math.cos(a-.45),y2-L*Math.sin(a-.45));ctx.lineTo(x2,y2);ctx.lineTo(x2-L*Math.cos(a+.45),y2-L*Math.sin(a+.45));ctx.stroke()}
  }else if(el.k==='rect'||el.k==='ell'){
    const [x1,y1,x2,y2]=el.p;const x=Math.min(x1,x2),y=Math.min(y1,y2),w=Math.abs(x2-x1),h=Math.abs(y2-y1);
    ctx.beginPath();if(el.k==='rect'){ctx.roundRect?ctx.roundRect(x,y,w,h,Math.min(8,w/4,h/4)):ctx.rect(x,y,w,h)}else ctx.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,Math.PI*2);
    if(el.f){ctx.fillStyle=c;const ga=ctx.globalAlpha;ctx.globalAlpha=ga*.24;ctx.fill();ctx.globalAlpha=ga}
    ctx.setLineDash(dash);ctx.strokeStyle=c;ctx.lineWidth=s;ctx.lineJoin='round';ctx.stroke();
  }else if(el.k==='text'){
    const fs=fsOf(el);ctx.fillStyle=c;ctx.font=FONT(fs,el.b);ctx.textBaseline='top';
    String(el.t||'').split('\n').forEach((ln,i)=>ctx.fillText(ln,el.x,el.y+i*fs*1.3));
  }else if(el.k==='sticky'){
    const fs=fsOf(el);
    ctx.shadowColor='#0008';ctx.shadowBlur=14;ctx.shadowOffsetY=5;ctx.fillStyle=stickyFill(c);ctx.beginPath();ctx.roundRect?ctx.roundRect(el.x,el.y,el.w,el.h,6):ctx.rect(el.x,el.y,el.w,el.h);ctx.fill();
    ctx.shadowColor='transparent';ctx.fillStyle='#1b1b1b';ctx.font=FONT(fs,el.b);ctx.textBaseline='top';
    ctx.beginPath();ctx.rect(el.x,el.y,el.w,el.h);ctx.clip();
    wrapLines(ctx,el.t,el.w-24).forEach((ln,i)=>ctx.fillText(ln,el.x+12,el.y+12+i*fs*1.3));
  }else if(el.k==='img'){
    const im=imgOf(el);
    if(im)ctx.drawImage(im,el.x,el.y,el.w,el.h);else{ctx.fillStyle='#23262a';ctx.fillRect(el.x,el.y,el.w,el.h)}
  }
  ctx.restore();
}
function wbPaint(ctx,W,H,v,els,extra){
  const d=devicePixelRatio||1;ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle='#16181b';ctx.fillRect(0,0,W,H);
  const g=24*v.z;if(g>=9){ctx.fillStyle='#2c3137';const ox=((v.x%g)+g)%g,oy=((v.y%g)+g)%g,rr=Math.max(1.2,1.6*Math.min(1.4,v.z));for(let x=ox;x<W;x+=g)for(let y=oy;y<H;y+=g)ctx.fillRect(x-rr/2,y-rr/2,rr,rr)}
  ctx.setTransform(d*v.z,0,0,d*v.z,d*v.x,d*v.y);
  els.forEach(el=>wbEl(ctx,el));extra&&extra(ctx);
}
const selEls=()=>[...DP.sel].map(id=>DP.els.get(id)).filter(Boolean);
function wbHandles(){
  const els=selEls();if(!els.length)return[];const b=unionBox(els),p=6/DP.view.z,x0=b.x,y0=b.y,x1=b.x+b.w,y1=b.y+b.h;
  return[{h:'nw',dx:x0-p,dy:y0-p,cx:x0,cy:y0,ax:x1,ay:y1},{h:'ne',dx:x1+p,dy:y0-p,cx:x1,cy:y0,ax:x0,ay:y1},{h:'sw',dx:x0-p,dy:y1+p,cx:x0,cy:y1,ax:x1,ay:y0},{h:'se',dx:x1+p,dy:y1+p,cx:x1,cy:y1,ax:x0,ay:y0}];
}
function handleAt(p){const t=9/DP.view.z;return wbHandles().find(h=>Math.abs(p.x-h.dx)<=t&&Math.abs(p.y-h.dy)<=t)||null}
function wbDraw(){if(!DP||DP.type!=='wb'||DP.drawT)return;DP.drawT=setTimeout(()=>{DP&&(DP.drawT=0);if(!DP||!DP.ctx||!DP.view)return;
  const v=DP.view,acc=S.settings.accent||'#ff6b4a';wbPaint(DP.ctx,DP.W,DP.H,v,wbSorted().filter(e=>e.id!==DP.hide),ctx=>{
    if(DP.draft)wbEl(ctx,DP.draft);
    const els=selEls();
    if(els.length){
      ctx.strokeStyle=acc;ctx.lineWidth=1.4/v.z;
      if(els.length>1){ctx.globalAlpha=.45;els.forEach(e=>{const b=wbBox(e);ctx.strokeRect(b.x,b.y,b.w,b.h)});ctx.globalAlpha=1}
      const b=unionBox(els),p=6/v.z;ctx.setLineDash([6/v.z,4/v.z]);ctx.strokeRect(b.x-p,b.y-p,b.w+p*2,b.h+p*2);ctx.setLineDash([]);
      if(!DP.edit){const hs=9/v.z;wbHandles().forEach(h=>{ctx.fillStyle='#111214';ctx.fillRect(h.dx-hs/2,h.dy-hs/2,hs,hs);ctx.strokeRect(h.dx-hs/2,h.dy-hs/2,hs,hs)})}
    }
    const a=DP.act;if(a&&a.k==='marq'){const x=Math.min(a.x0,a.x1),y=Math.min(a.y0,a.y1),w=Math.abs(a.x1-a.x0),h=Math.abs(a.y1-a.y0);ctx.fillStyle=acc;ctx.globalAlpha=.08;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;ctx.strokeStyle=acc;ctx.lineWidth=1/v.z;ctx.strokeRect(x,y,w,h)}
  });
  const z=$('#wbzl');if(z)z.textContent=Math.round(v.z*100)+'%';
  const e=$('#wbempty');if(e)e.hidden=DP.els.size>0||!!DP.draft||!DP.loaded;
},0)}

/* history: each entry is a list of {id,before,after}; undo applies before, redo applies after */
function wbApply(list){
  const put=[],del=[];list.forEach(([id,el])=>{if(el){const c2=clean(el);DP.els.set(id,c2);put.push(c2)}else{DP.els.delete(id);del.push(id)}});
  store.wbMany(DP.id,put,del).catch(()=>toast('A drawing change did not save.'));
}
function wbCommit(ch){
  ch=ch.filter(x=>JSON.stringify(x.before)!==JSON.stringify(x.after));if(!ch.length)return;
  DP.undo.push(ch);if(DP.undo.length>120)DP.undo.shift();DP.redo=[];wbTouched();wbBar();
}
function wbDo(list){wbApply(list.map(x=>[x.id,x.after]));wbCommit(list)}
function wbUndo(){
  if(!DP||DP.type!=='wb')return;if(DP.edit)wbCommitText();const ch=DP.undo.pop();if(!ch){toast('Nothing to undo.');return}
  wbApply(ch.map(x=>[x.id,x.before]));DP.redo.push(ch);[...DP.sel].forEach(id=>{if(!DP.els.has(id))DP.sel.delete(id)});wbTouched();wbBar();wbDraw();
}
function wbRedo(){
  if(!DP||DP.type!=='wb')return;const ch=DP.redo.pop();if(!ch){toast('Nothing to redo.');return}
  wbApply(ch.map(x=>[x.id,x.after]));DP.undo.push(ch);[...DP.sel].forEach(id=>{if(!DP.els.has(id))DP.sel.delete(id)});wbTouched();wbBar();wbDraw();
}
function wbTouched(){const now=Date.now();if(now-(DP.lastPut||0)>20000){DP.lastPut=now;put(DP.id,{})}}
function wbAdd(el){el.by=S.me;el.at=el.at||Date.now();wbDo([{id:el.id,before:null,after:clean(el)}]);wbDraw()}
function wbAddMany(els,select){const t=Date.now();els.forEach((e,i)=>{e.by=S.me;e.at=t+i});wbDo(els.map(e=>({id:e.id,before:null,after:clean(e)})));if(select){DP.tool='select';DP.sel=new Set(els.map(e=>e.id))}wbBar();wbDraw()}

/* styling: the bar edits the selection, or the defaults for new things when nothing is selected */
const STYLE_FOR={c:k=>k!=='img',s:k=>['pen','hl','line','arrow','rect','ell'].includes(k),o:()=>true,d:k=>['pen','line','arrow','rect','ell'].includes(k),f:k=>k==='rect'||k==='ell',fs:k=>k==='text'||k==='sticky',b:k=>k==='text'||k==='sticky'};
function styled(el,patch){
  const out={...el};Object.entries(patch).forEach(([k,v])=>{if(STYLE_FOR[k]&&STYLE_FOR[k](el.k))out[k]=v});
  if(out.k==='text'){const m=wbMeasure(out);out.w=m.w;out.h=m.h}
  if(out.k==='sticky')out.h=Math.max(out.h,stickyNeed(out));
  return out;
}
function wbCur(){const el=selEls()[0];if(!el)return{...DP.style};const o={...DP.style};Object.keys(STYLE_FOR).forEach(k=>{if(STYLE_FOR[k](el.k)){o[k]=k==='fs'?fsOf(el):(el[k]??WB_DEF[k])}});return o}
function wbStyle(patch,live){
  Object.assign(DP.style,patch);P._wbs={...DP.style};savePrefs();
  const els=selEls();
  if(els.length){
    if(!DP.liveOrig)DP.liveOrig=new Map(els.map(e=>[e.id,clean(e)]));
    const orig=DP.liveOrig;const next=els.map(e=>styled(orig.get(e.id)||e,patch));
    if(live){next.forEach(e=>DP.els.set(e.id,e))}
    else{DP.liveOrig=null;wbDo(next.map(e=>({id:e.id,before:orig.get(e.id)||null,after:e})))}
    wbDraw();
  }
  wbBar(live);
}
function wbMeasure(el){const ctx=measure();const fs=fsOf(el);ctx.font=FONT(fs,el.b);const lines=String(el.t||'').split('\n');return{w:Math.max(20,...lines.map(l=>ctx.measureText(l).width)),h:lines.length*fs*1.3}}
function stickyNeed(el){const ctx=measure();const fs=fsOf(el);ctx.font=FONT(fs,el.b);return wrapLines(ctx,el.t,el.w-24).length*fs*1.3+24}
function wbBar(live){
  const t=$('#wbt');if(!t||!DP)return;const cur=wbCur(),n=DP.sel.size;
  $$('[data-act="wbtool"]',t).forEach(b=>b.classList.toggle('on',b.dataset.v===DP.tool));
  $$('[data-act="wbcolor"]',t).forEach(b=>b.classList.toggle('on',b.dataset.c.toLowerCase()===String(cur.c).toLowerCase()));
  const cp=$('[data-wb="c"]',t);if(cp&&document.activeElement!==cp)cp.value=/^#[0-9a-f]{6}$/i.test(cur.c)?cur.c:'#f1efe8';
  if(!live)[['s',cur.s,cur.s+''],['fs',cur.fs,Math.round(cur.fs)+''],['o',Math.round((cur.o??1)*100),Math.round((cur.o??1)*100)+'%']].forEach(([k,v,lab])=>{const i=$(`[data-wb="${k}"]`,t);if(i)i.value=v;const l=$('#wbv-'+k);if(l)l.textContent=lab});
  [['d',cur.d],['f',cur.f],['b',cur.b]].forEach(([k,v])=>{const b=$(`[data-act="wbtog"][data-k="${k}"]`,t);b&&b.classList.toggle('on',!!v)});
  $$('[data-need="sel"]',t).forEach(b=>b.disabled=!n);
  const u=$('[data-act="wbundo"]',t),r=$('[data-act="wbredo"]',t);if(u)u.disabled=!DP.undo.length;if(r)r.disabled=!DP.redo.length;
  const st=$('#wbsel');if(st)st.textContent=n?`${n} selected`:'';
  const c=DP.c;if(c&&!DP.act)c.style.cursor=DP.tool==='hand'||DP.space?'grab':DP.tool==='select'?'default':DP.tool==='text'?'text':'crosshair';
}
function wbTool(v){if(!DP||DP.type!=='wb')return;if(DP.edit)wbCommitText();DP.tool=v;if(v!=='select'){DP.sel.clear();wbDraw()}P._wbt={tool:v};savePrefs();wbBar()}

/* selection actions */
function wbDelSel(){const els=selEls();if(!els.length)return;wbDo(els.map(e=>({id:e.id,before:clean(e),after:null})));DP.sel.clear();wbBar();wbDraw()}
let wbClip=null;
function wbCopy(){const els=selEls();if(!els.length)return false;wbClip=clean(els.sort((a,b)=>(a.at||0)-(b.at||0)));try{navigator.clipboard.writeText('rello-wb:'+els.length)}catch(e){}toast(`Copied ${els.length} item${els.length>1?'s':''}.`);return true}
function wbPasteEls(list,at){
  if(!list||!list.length)return;const b=unionBox(list);let dx=20,dy=20;
  if(at){dx=at.x-(b.x+b.w/2);dy=at.y-(b.y+b.h/2)}
  wbAddMany(list.map(o=>{const e=clean(o);e.id=uid();if(e.p)e.p=e.p.map((n,i)=>r1(n+(i%2?dy:dx)));else{e.x=r1(e.x+dx);e.y=r1(e.y+dy)}return e}),true);
}
function wbDup(){const els=selEls();if(els.length)wbPasteEls(els.sort((a,b)=>(a.at||0)-(b.at||0)))}
function wbOrder(front){
  const els=selEls().sort((a,b)=>(a.at||0)-(b.at||0));if(!els.length)return;const all2=wbSorted();
  const base=front?Math.max(Date.now(),(all2[all2.length-1]?.at||0)+1):(all2[0]?.at||0)-els.length-1;
  wbDo(els.map((e,i)=>({id:e.id,before:clean(e),after:{...clean(e),at:base+i}})));wbDraw();
}
function wbNudge(dx,dy){const els=selEls();if(!els.length)return;wbDo(els.map(o=>({id:o.id,before:clean(o),after:moved(o,dx,dy)})));wbDraw()}
const moved=(o,dx,dy)=>o.p?{...o,p:o.p.map((n,i)=>r1(n+(i%2?dy:dx)))}:{...o,x:r1(o.x+dx),y:r1(o.y+dy)};
function scaled(o,ax,ay,sx,sy){
  const X=x=>r1(ax+(x-ax)*sx),Y=y=>r1(ay+(y-ay)*sy);
  if(o.p)return{...o,p:o.p.map((n,i)=>i%2?Y(n):X(n))};
  if(o.k==='text'){const k=Math.sqrt(sx*sy);const e={...o,x:X(o.x),y:Y(o.y),fs:Math.max(6,Math.min(600,r1(fsOf(o)*k)))};const m=wbMeasure(e);e.w=m.w;e.h=m.h;return e}
  return{...o,x:X(o.x),y:Y(o.y),w:r1(Math.max(o.k==='sticky'?60:8,o.w*sx)),h:r1(Math.max(o.k==='sticky'?50:8,o.h*sy))};
}
function wbClear(){
  const gone=[...DP.els.values()];if(!gone.length)return toast('The whiteboard is already empty.');
  wbDo(gone.map(e=>({id:e.id,before:clean(e),after:null})));DP.sel.clear();wbDraw();wbBar();
  const id=DP.id;toast('Cleared the whiteboard.',()=>{if(DP&&DP.id===id)wbUndo()});
}
function wbSave(){P._wbv=P._wbv||{};P._wbv[DP.id]=DP.view;clearTimeout(DP.svT);DP.svT=setTimeout(savePrefs,400)}
function wbZoomAt(f,sx,sy){const v=DP.view;const z=Math.min(5,Math.max(.1,v.z*f));const wx=(sx-v.x)/v.z,wy=(sy-v.y)/v.z;v.z=z;v.x=sx-wx*z;v.y=sy-wy*z;wbDraw();wbSave()}
function wbFit(){
  const els=[...DP.els.values()];if(!els.length){DP.view={x:DP.W/2,y:DP.H/2,z:1};wbDraw();wbSave();return}
  const b=unionBox(els),pad=60,z=Math.min(2,Math.max(.1,Math.min((DP.W-pad*2)/Math.max(1,b.w),(DP.H-pad*2)/Math.max(1,b.h))));
  DP.view={z,x:DP.W/2-(b.x+b.w/2)*z,y:DP.H/2-(b.y+b.h/2)*z};wbDraw();wbSave();
}
function wbEraseAt(p,a){
  const tol=8/DP.view.z;let hit=false;
  for(const el of wbSorted())if(wbHitEl(el,p.x,p.y,tol)){DP.els.delete(el.id);store.wbDel(DP.id,el.id);a.gone.push(el);hit=true}
  if(hit){[...DP.sel].forEach(id=>{if(!DP.els.has(id))DP.sel.delete(id)});wbDraw()}
}
function wbExport(it){
  const run=els=>{
    if(!els.length)return toast('Nothing on this whiteboard yet.');
    const b=unionBox(els),pad=40,W=Math.min(6000,b.w+pad*2),H=Math.min(6000,b.h+pad*2),sc=2;
    const cv=document.createElement('canvas');cv.width=W*sc;cv.height=H*sc;const ctx=cv.getContext('2d');
    const d0=window.devicePixelRatio;Object.defineProperty(window,'devicePixelRatio',{value:sc,configurable:true});
    try{wbPaint(ctx,W,H,{x:pad-b.x,y:pad-b.y,z:1},els.sort((a,b2)=>(a.at||0)-(b2.at||0)))}finally{Object.defineProperty(window,'devicePixelRatio',{value:d0,configurable:true})}
    cv.toBlob(bl=>{const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=(it.name||'whiteboard').replace(/[\\/:*?"<>|]+/g,'')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)});
  };
  if(DP&&DP.id===it.id)run([...DP.els.values()]);else store.wbAll(it.id).then(run);
}

/* images: shrunk in the browser and kept inside the whiteboard (no paid storage needed) */
async function imgToData(file){
  if(file.size>25e6)throw new Error('big');
  const url=URL.createObjectURL(file);
  try{
    const im=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
    let max=1600,q=.86,out='',w=0,h=0;
    for(let tries=0;tries<10;tries++){
      const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));w=Math.max(1,Math.round(im.naturalWidth*k));h=Math.max(1,Math.round(im.naturalHeight*k));
      const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(im,0,0,w,h);
      out=cv.toDataURL('image/webp',q);if(!out.startsWith('data:image/webp'))out=cv.toDataURL('image/jpeg',q);
      if(out.length<820000)break;if(q>.6)q-=.12;else max=Math.round(max*.75);
    }
    return{src:out,w,h};
  }finally{URL.revokeObjectURL(url)}
}
async function wbAddImages(files,at){
  files=[...files].filter(f=>/^image\//.test(f.type));if(!files.length)return false;
  if(!DP||DP.type!=='wb')return true;const id=DP.id;toast(files.length>1?`Adding ${files.length} images...`:'Adding image...');
  const v=DP.view,c0=at||{x:(DP.W/2-v.x)/v.z,y:(DP.H/2-v.y)/v.z},out=[];
  for(let i=0;i<files.length;i++){
    try{const d=await imgToData(files[i]);const lim=Math.min(DP.W,DP.H)*.6/v.z,k=Math.min(1,lim/Math.max(d.w,d.h));const w=r1(d.w*k),h=r1(d.h*k);
      out.push({id:uid(),k:'img',src:d.src,x:r1(c0.x-w/2+i*30),y:r1(c0.y-h/2+i*30),w,h,o:1})}
    catch(e){toast(`Could not add ${files[i].name||'that image'}.`)}
  }
  if(out.length&&DP&&DP.id===id){wbAddMany(out,true);toast(out.length>1?`Added ${out.length} images.`:'Image added.')}
  return true;
}

/* text and sticky editing */
function wbEditText(el,isNew){
  const w=$('#wbw');if(!w)return;DP.edit={el:clean(el),isNew};DP.hide=el.id;DP.sel.clear();wbDraw();wbBar();
  const v=DP.view,ta=document.createElement('textarea');ta.className='wbta'+(el.k==='sticky'?' st':'');ta.value=el.t||'';ta.setAttribute('aria-label',el.k==='sticky'?'Sticky note text':'Text');
  const fs=fsOf(el);
  Object.assign(ta.style,{left:(el.x*v.z+v.x)+'px',top:(el.y*v.z+v.y)+'px',fontSize:fs*v.z+'px',lineHeight:1.3,fontWeight:el.b?700:500,opacity:el.o??1,color:el.k==='sticky'?'#1b1b1b':el.c});
  if(el.k==='sticky')Object.assign(ta.style,{width:el.w*v.z+'px',height:el.h*v.z+'px',background:stickyFill(el.c),padding:12*v.z+'px'});
  const grow=()=>{if(el.k==='sticky'){ta.style.height=Math.max(el.h*v.z,ta.scrollHeight)+'px';return}ta.style.width='10px';ta.style.height='10px';ta.style.width=Math.max(60*v.z,ta.scrollWidth+8)+'px';ta.style.height=ta.scrollHeight+'px'};
  w.appendChild(ta);grow();ta.addEventListener('input',grow);
  ta.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'||(e.key==='Enter'&&(e.ctrlKey||e.metaKey))){e.preventDefault();ta.blur()}});
  ta.addEventListener('paste',e=>e.stopPropagation());
  ta.focus();setTimeout(()=>{ta.focus();ta.addEventListener('blur',()=>wbCommitText())},60);
}
function wbCommitText(){
  const ed=DP&&DP.edit;if(!ed)return;DP.edit=null;const ta=$('.wbta');const t=ta?ta.value.replace(/\s+$/,''):'';ta&&ta.remove();DP.hide=null;
  const el=ed.el,old=DP.els.get(el.id);
  if(!t){if(old)wbDo([{id:el.id,before:clean(old),after:null}]);wbDraw();wbBar();return}
  const now={...(old||el),t};
  if(now.k==='text'){const m=wbMeasure(now);now.w=m.w;now.h=m.h}else now.h=Math.max(now.h||140,stickyNeed(now));
  if(!old)wbAdd(now);else{wbDo([{id:el.id,before:clean(old),after:now}]);wbDraw()}
  DP.sel=new Set([el.id]);if(DP.tool!=='select'&&DP.tool!=='text'&&DP.tool!=='sticky')DP.sel.clear();wbBar();wbDraw();
}

function openWb(it){
  const m=$('#main');const pref=P._wbt||{};
  Object.assign(DP,{els:new Map(),tool:pref.tool||'pen',style:{...WB_DEF,...(P._wbs||{})},sel:new Set(),undo:[],redo:[],draft:null,act:null,ptrs:new Map(),pinch:null,space:false,loaded:false,view:null,W:0,H:0,liveOrig:null});
  const sl=(k,lab,min,max,step,title)=>`<label class="wsl" title="${esc(title)}"><span>${lab}</span><input type="range" data-wb="${k}" min="${min}" max="${max}" step="${step}" aria-label="${esc(title)}"><b id="wbv-${k}"></b></label>`;
  m.innerHTML=docHead(it)+`<div class="wbt" id="wbt" role="toolbar" aria-label="Whiteboard tools">
    <div class="tg">${WB_TOOLS.map(([v,n])=>`<button class="wtb" data-act="wbtool" data-v="${v}" title="${esc(n)}" aria-label="${esc(n)}">${WI[v]}</button>`).join('')}<button class="wtb" data-act="wbimg" title="Add image (or drop / paste one)" aria-label="Add image">${WI.img}</button></div>
    <div class="tg"><button class="wtb" data-act="wbundo" title="Undo (Ctrl+Z)" aria-label="Undo">${WI.undo}</button><button class="wtb" data-act="wbredo" title="Redo (Ctrl+Y or Ctrl+Shift+Z)" aria-label="Redo">${WI.redo}</button></div>
    <div class="tg"><button class="wtb" data-act="wbdup" data-need="sel" title="Duplicate (Ctrl+D)" aria-label="Duplicate">${WI.dup}</button><button class="wtb" data-act="wbfront" data-need="sel" title="Bring to front (])" aria-label="Bring to front">${WI.front}</button><button class="wtb" data-act="wbback" data-need="sel" title="Send to back ([)" aria-label="Send to back">${WI.back}</button><button class="wtb" data-act="wbdel" data-need="sel" title="Delete selected (Delete)" aria-label="Delete selected">${I.trash}</button><button class="tb" data-act="wbclear" title="Remove everything">Clear</button><span class="wbsel" id="wbsel"></span></div>
    <div class="wbrow">
    <div class="tg">${WB_COLORS.map(c=>`<button class="wsw" data-act="wbcolor" data-c="${c}" style="--c:${c}" title="Colour" aria-label="Colour ${c}"></button>`).join('')}<input type="color" class="wcp" data-wb="c" title="Any colour" aria-label="Pick any colour"></div>
    <div class="tg">${sl('s','Line',1,40,1,'Line thickness')}${sl('fs','Text',8,160,1,'Text size')}<button class="wtb" data-act="wbtog" data-k="b" title="Bold text" aria-label="Bold text"><b style="font-size:15px">B</b></button>${sl('o','Opacity',10,100,5,'Opacity')}</div>
    <div class="tg"><button class="wtb" data-act="wbtog" data-k="d" title="Dashed lines" aria-label="Dashed lines">${WI.dash}</button><button class="wtb" data-act="wbtog" data-k="f" title="Fill boxes and circles" aria-label="Fill shapes">${WI.fill}</button></div>
    </div>
  </div>
  <div class="wbw" id="wbw"><canvas id="wbc" aria-label="Whiteboard canvas"></canvas>
    <div class="wbempty" id="wbempty" hidden><b>Empty whiteboard</b>Pick a tool and start sketching, or drop images here. Everyone on the board sees it live.</div>
    <div class="wbdrop" id="wbdrop">Drop images to add them</div>
    <input type="file" id="wbfile" accept="image/*" multiple hidden>
    <div class="wbz"><button data-act="wbzoom" data-n="-1" aria-label="Zoom out">&minus;</button><span id="wbzl">100%</span><button data-act="wbzoom" data-n="1" aria-label="Zoom in">+</button><button data-act="wbzoom" data-n="0" title="Fit everything">Fit</button></div></div>`;
  const w=$('#wbw'),c=$('#wbc'),bar=$('#wbt');DP.c=c;DP.ctx=c.getContext('2d');
  // style controls: live preview while dragging a slider, one undo step when let go
  bar.addEventListener('input',e=>{const k=e.target.dataset.wb;if(!k)return;let v=e.target.value;if(k!=='c')v=+v;if(k==='o')v=v/100;
    const l=$('#wbv-'+k);if(l)l.textContent=k==='o'?Math.round(v*100)+'%':v;wbStyle({[k]:v},true)});
  bar.addEventListener('change',e=>{const k=e.target.dataset.wb;if(!k)return;let v=e.target.value;if(k!=='c')v=+v;if(k==='o')v=v/100;wbStyle({[k]:v},false);if(k!=='c')e.target.blur()});
  const fi=$('#wbfile');fi.addEventListener('change',()=>{const f=[...fi.files];fi.value='';wbAddImages(f)});
  const ro=new ResizeObserver(()=>{if(!DP)return;const r=w.getBoundingClientRect();DP.W=r.width;DP.H=r.height;const d=devicePixelRatio||1;c.width=Math.max(1,Math.round(r.width*d));c.height=Math.max(1,Math.round(r.height*d));c.style.width=r.width+'px';c.style.height=r.height+'px';if(!DP.view){const sv=(P._wbv||{})[it.id];DP.view=sv?{...sv}:{x:r.width/2,y:r.height/2,z:1};DP.needFit=!sv}if(DP.needFit&&DP.loaded&&DP.els.size){DP.needFit=false;wbFit()}wbDraw()});
  ro.observe(w);DP.cleanup.push(()=>ro.disconnect());
  const toW=e=>{const r=c.getBoundingClientRect(),v=DP.view;return{x:(e.clientX-r.left-v.x)/v.z,y:(e.clientY-r.top-v.y)/v.z}};
  const pinchStart=()=>{const [a,b]=[...DP.ptrs.values()];DP.pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,v:{...DP.view}}};
  const snap=ids=>new Map([...ids].map(id=>[id,clean(DP.els.get(id))]).filter(x=>x[1]));
  c.addEventListener('pointerdown',e=>{
    e.preventDefault();if(document.activeElement&&document.activeElement!==document.body&&!document.activeElement.classList.contains('wbta'))document.activeElement.blur();
    c.setPointerCapture(e.pointerId);DP.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(DP.ptrs.size===2){DP.act=null;DP.draft=null;pinchStart();wbDraw();return}
    if(DP.edit){wbCommitText();if(DP.tool==='text'||DP.tool==='sticky')return}
    const p=toW(e),t=DP.tool,st=DP.style;
    if(e.button===1||t==='hand'||DP.space){DP.act={k:'pan',sx:e.clientX,sy:e.clientY,v0:{...DP.view}};c.style.cursor='grabbing';return}
    if(e.button!==0)return;
    if(t==='select'){
      const h=handleAt(p);if(h){DP.act={k:'scale',h,orig:snap(DP.sel)};return}
      const hit=wbHit(p.x,p.y);
      if(hit){
        if(e.shiftKey){if(DP.sel.has(hit.id))DP.sel.delete(hit.id);else DP.sel.add(hit.id)}
        else if(!DP.sel.has(hit.id))DP.sel=new Set([hit.id]);
        if(e.altKey&&DP.sel.size){const copies=selEls().sort((a,b)=>(a.at||0)-(b.at||0)).map(o=>({...clean(o),id:uid()}));wbAddMany(copies,true)}
        DP.act={k:'move',sx:p.x,sy:p.y,orig:snap(DP.sel),moved:false};
      }else{if(!e.shiftKey)DP.sel.clear();DP.act={k:'marq',x0:p.x,y0:p.y,x1:p.x,y1:p.y,base:new Set(DP.sel)}}
      wbBar();wbDraw();return;
    }
    if(t==='eraser'){DP.act={k:'erase',gone:[]};wbEraseAt(p,DP.act);return}
    if(t==='text'){const h=wbHit(p.x,p.y);if(h&&h.k==='text')wbEditText(h,false);else wbEditText({id:uid(),k:'text',c:st.c,fs:st.fs,b:st.b,o:st.o,x:r1(p.x),y:r1(p.y-st.fs*.65),w:0,h:0,t:''},true);return}
    if(t==='sticky'){const h=wbHit(p.x,p.y);if(h&&h.k==='sticky')wbEditText(h,false);else wbEditText({id:uid(),k:'sticky',c:st.c,fs:18,b:st.b,o:st.o,x:r1(p.x-90),y:r1(p.y-70),w:180,h:140,t:''},true);return}
    if(t==='pen'||t==='hl'){DP.draft={id:uid(),k:t,c:st.c,s:st.s,o:st.o,d:t==='pen'?st.d:0,p:[r1(p.x),r1(p.y)]};DP.act={k:'draw'};wbDraw();return}
    DP.draft={id:uid(),k:t,c:st.c,s:st.s,o:st.o,d:st.d,f:st.f&&(t==='rect'||t==='ell')?1:0,p:[r1(p.x),r1(p.y),r1(p.x),r1(p.y)]};DP.act={k:'shape'};
  });
  c.addEventListener('pointermove',e=>{
    if(DP.ptrs.has(e.pointerId))DP.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(DP.pinch&&DP.ptrs.size>=2){const [a,b]=[...DP.ptrs.values()],P0=DP.pinch,r=c.getBoundingClientRect();const z=Math.min(5,Math.max(.1,P0.v.z*Math.hypot(a.x-b.x,a.y-b.y)/P0.d));const wx=(P0.mx-r.left-P0.v.x)/P0.v.z,wy=(P0.my-r.top-P0.v.y)/P0.v.z;DP.view={z,x:(a.x+b.x)/2-r.left-wx*z,y:(a.y+b.y)/2-r.top-wy*z};wbDraw();return}
    const a=DP.act,p=toW(e);
    if(!a){if(DP.tool==='select'&&!DP.space){const h=handleAt(p);c.style.cursor=h?(h.h==='nw'||h.h==='se'?'nwse-resize':'nesw-resize'):(wbHit(p.x,p.y)?'move':'default')}return}
    if(a.k==='pan'){DP.view.x=a.v0.x+(e.clientX-a.sx);DP.view.y=a.v0.y+(e.clientY-a.sy);wbDraw();return}
    if(a.k==='draw'){const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];const P2=DP.draft.p;for(const ev of (evs.length?evs:[e])){const q=toW(ev);if(Math.hypot(q.x-P2[P2.length-2],q.y-P2[P2.length-1])>=1.2/DP.view.z)P2.push(r1(q.x),r1(q.y))}wbDraw();return}
    if(a.k==='shape'){let x=p.x,y=p.y;const P2=DP.draft.p;if(e.shiftKey){if(DP.draft.k==='rect'||DP.draft.k==='ell'){const s=Math.max(Math.abs(x-P2[0]),Math.abs(y-P2[1]));x=P2[0]+Math.sign(x-P2[0]||1)*s;y=P2[1]+Math.sign(y-P2[1]||1)*s}else{const ang=Math.round(Math.atan2(y-P2[1],x-P2[0])/(Math.PI/4))*(Math.PI/4),L=Math.hypot(x-P2[0],y-P2[1]);x=P2[0]+L*Math.cos(ang);y=P2[1]+L*Math.sin(ang)}}P2[2]=r1(x);P2[3]=r1(y);wbDraw();return}
    if(a.k==='erase'){wbEraseAt(p,a);return}
    if(a.k==='move'){const dx=p.x-a.sx,dy=p.y-a.sy;if(!a.moved&&Math.hypot(dx,dy)*DP.view.z<3)return;a.moved=true;a.orig.forEach(o=>DP.els.set(o.id,moved(o,dx,dy)));wbDraw();return}
    if(a.k==='scale'){
      const h=a.h,W0=h.cx-h.ax,H0=h.cy-h.ay;let sx=Math.abs(W0)<1?1:(p.x-h.ax)/W0,sy=Math.abs(H0)<1?1:(p.y-h.ay)/H0;
      sx=Math.max(.03,sx);sy=Math.max(.03,sy);
      const one=a.orig.size===1?[...a.orig.values()][0]:null;
      if(e.shiftKey||(one&&(one.k==='text'||one.k==='img'))){const k=Math.abs(W0)<1?sy:Math.abs(H0)<1?sx:Math.max(sx,sy);sx=sy=k}
      a.orig.forEach(o=>DP.els.set(o.id,scaled(o,h.ax,h.ay,sx,sy)));a.moved=true;wbDraw();return;
    }
    if(a.k==='marq'){a.x1=p.x;a.y1=p.y;const x0=Math.min(a.x0,a.x1),y0=Math.min(a.y0,a.y1),x1=Math.max(a.x0,a.x1),y1=Math.max(a.y0,a.y1);
      DP.sel=new Set(a.base);DP.els.forEach(el=>{const b=wbBox(el);if(b.x<x1&&b.x+b.w>x0&&b.y<y1&&b.y+b.h>y0)DP.sel.add(el.id)});wbDraw()}
  });
  const up=e=>{
    DP.ptrs.delete(e.pointerId);if(DP.pinch){if(DP.ptrs.size<2){DP.pinch=null;wbSave()}return}
    const a=DP.act;DP.act=null;if(!a)return;
    if(a.k==='pan'){wbBar();wbSave();return}
    if(a.k==='draw'){const d=DP.draft;DP.draft=null;if(d.p.length===2)d.p.push(r1(d.p[0]+.1),d.p[1]);wbAdd(d);return}
    if(a.k==='shape'){const d=DP.draft;DP.draft=null;const P2=d.p;if(Math.hypot(P2[2]-P2[0],P2[3]-P2[1])*DP.view.z<4){wbDraw();return}wbAdd(d);return}
    if(a.k==='erase'){if(a.gone.length)wbCommit(a.gone.map(g=>({id:g.id,before:clean(g),after:null})));wbBar();return}
    if((a.k==='move'||a.k==='scale')&&a.moved){wbDo([...a.orig.values()].map(o=>({id:o.id,before:o,after:DP.els.get(o.id)||null})))}
    wbBar();wbDraw();
  };
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  c.addEventListener('dblclick',e=>{const p=toW(e);const h=wbHit(p.x,p.y);if(h&&(h.k==='text'||h.k==='sticky'))wbEditText(h,false)});
  c.addEventListener('wheel',e=>{e.preventDefault();const r=c.getBoundingClientRect();if(e.ctrlKey||e.metaKey)wbZoomAt(Math.exp(-e.deltaY*.01),e.clientX-r.left,e.clientY-r.top);else{DP.view.x-=e.deltaX;DP.view.y-=e.deltaY;wbDraw();wbSave()}},{passive:false});
  // drag and drop images
  let dragN=0;const dz=$('#wbdrop');const isFiles=e=>[...(e.dataTransfer?.types||[])].includes('Files');
  w.addEventListener('dragenter',e=>{if(!isFiles(e))return;e.preventDefault();dragN++;dz.classList.add('on')});
  w.addEventListener('dragover',e=>{if(!isFiles(e))return;e.preventDefault();e.dataTransfer.dropEffect='copy'});
  w.addEventListener('dragleave',()=>{if(--dragN<=0){dragN=0;dz.classList.remove('on')}});
  w.addEventListener('drop',e=>{if(!isFiles(e))return;e.preventDefault();dragN=0;dz.classList.remove('on');const p=toW(e);if(!wbAddImages_(e.dataTransfer.files,p))toast('Only images can go on a whiteboard.')});
  const wbAddImages_=(files,p)=>{const ok=[...files].some(f=>/^image\//.test(f.type));if(ok)wbAddImages(files,p);return ok};
  // paste: images from the clipboard, copied whiteboard items, or plain text as a text box
  const onPaste=e=>{
    if(!DP||DP.type!=='wb')return;const tg=e.target;if(tg&&tg.closest&&tg.closest('input,textarea,[contenteditable="true"]'))return;if($('#modal').classList.contains('on')||S.fileId)return;
    const cd=e.clipboardData;if(!cd)return;const files=[...cd.files].filter(f=>/^image\//.test(f.type));
    if(files.length){e.preventDefault();wbAddImages(files);return}
    const txt=(cd.getData('text/plain')||'').trim();
    if(/^rello-wb:\d+$/.test(txt)&&wbClip){e.preventDefault();wbPasteEls(wbClip,{x:(DP.W/2-DP.view.x)/DP.view.z,y:(DP.H/2-DP.view.y)/DP.view.z});return}
    if(txt){e.preventDefault();const st=DP.style,v=DP.view;const el={id:uid(),k:'text',c:st.c,fs:st.fs,b:st.b,o:st.o,t:txt.slice(0,5000),x:0,y:0};const m=wbMeasure(el);el.w=m.w;el.h=m.h;el.x=r1((DP.W/2-v.x)/v.z-m.w/2);el.y=r1((DP.H/2-v.y)/v.z-m.h/2);wbAddMany([el],true)}
    else if(wbClip){e.preventDefault();wbPasteEls(wbClip)}
  };
  document.addEventListener('paste',onPaste);DP.cleanup.push(()=>document.removeEventListener('paste',onPaste));
  const kd=e=>{
    if(!DP||DP.type!=='wb')return;const tg=e.target;if(tg&&tg.closest&&tg.closest('input:not([type=range]),textarea,select,[contenteditable="true"]'))return;if($('#modal').classList.contains('on')||S.fileId||popEl)return;
    const mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();
    if(e.key===' '){if(!DP.space){DP.space=true;wbBar()}e.preventDefault();return}
    if(mod&&k==='z'){e.preventDefault();e.shiftKey?wbRedo():wbUndo();return}
    if(mod&&k==='y'){e.preventDefault();wbRedo();return}
    if(mod&&k==='a'){e.preventDefault();DP.tool='select';DP.sel=new Set(DP.els.keys());wbBar();wbDraw();return}
    if(mod&&k==='d'){e.preventDefault();wbDup();return}
    if(mod&&k==='c'){if(DP.sel.size){e.preventDefault();wbCopy()}return}
    if(mod&&k==='x'){if(DP.sel.size){e.preventDefault();wbCopy();wbDelSel()}return}
    if(mod)return;
    if(tg&&tg.type==='range')return;
    if(e.key==='Delete'||e.key==='Backspace'){if(DP.sel.size){e.preventDefault();wbDelSel()}return}
    if(e.key==='Escape'){DP.sel.clear();wbBar();wbDraw();return}
    if(e.key==='Enter'&&DP.sel.size===1){const el=selEls()[0];if(el.k==='text'||el.k==='sticky'){e.preventDefault();wbEditText(el,false)}return}
    const ar={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(ar&&DP.sel.size){e.preventDefault();const n=(e.shiftKey?10:1)/Math.max(.25,DP.view.z);wbNudge(ar[0]*n,ar[1]*n);return}
    if(e.key===']'){wbOrder(true);return}if(e.key==='['){wbOrder(false);return}
    if(e.altKey)return;
    const map={v:'select',h:'hand',p:'pen',m:'hl',e:'eraser',l:'line',a:'arrow',r:'rect',o:'ell',t:'text',s:'sticky'};const tl=map[k];
    if(tl){wbTool(tl);return}
    if(k==='i'){$('#wbfile').click();return}
    if(e.key==='+'||e.key==='=')wbZoomAt(1.25,DP.W/2,DP.H/2);if(e.key==='-')wbZoomAt(.8,DP.W/2,DP.H/2);if(e.key==='0')wbFit();
  };
  const ku=e=>{if(e.key===' '&&DP&&DP.space){DP.space=false;wbBar()}};
  document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);DP.cleanup.push(()=>{document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku)});
  DP.unsubs.push(store.wbSub(it.id,arr=>{
    if(!DP||DP.id!==it.id)return;const first=!DP.loaded;DP.loaded=true;
    // keep my in-progress versions of things I am dragging, resizing or restyling
    const busy=new Set([...(DP.act&&DP.act.orig?DP.act.orig.keys():[]),...(DP.liveOrig?DP.liveOrig.keys():[])]);
    const mine=[...busy].map(id=>DP.els.get(id)).filter(Boolean);
    DP.els=new Map(arr.map(e=>[e.id,e]));mine.forEach(e=>{if(DP.els.has(e.id))DP.els.set(e.id,e)});
    [...DP.sel].forEach(id=>{if(!DP.els.has(id))DP.sel.delete(id)});
    if(first&&DP.needFit&&arr.length&&DP.W){DP.needFit=false;wbFit()}
    wbBar();wbDraw();
  }));
  wbBar();
}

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
  const nt=createPage('note','Game night format',ev);DS.notes.set(nt,{html:'<h2>Round plan</h2><p>Three rounds, <b>20 minutes</b> each.</p><ul class="todo"><li data-done="1">Pick the maps</li><li>Write the rules post</li></ul>',by:'u2',at:Date.now()});
  put(nt,{snippet:'Round plan Three rounds, 20 minutes each. Pick the maps Write the rules post'},true);
  const wb=createPage('wb','Lobby layout sketch',ev);
  [{id:'d1',k:'rect',c:'#3fb8a8',s:4,f:1,p:[-220,-120,40,60]},{id:'d2',k:'arrow',c:'#ff6b4a',s:4,p:[60,-20,200,-80]},{id:'d3',k:'sticky',c:'#f1efe8',x:210,y:-170,w:180,h:140,t:'Spawn goes here, near the shop'},{id:'d4',k:'text',c:'#f1efe8',s:4,x:-210,y:-170,w:160,h:34,t:'Main hall'}].forEach((e,i)=>wbMap(wb).set(e.id,{...e,by:'u3',at:i+1}));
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
