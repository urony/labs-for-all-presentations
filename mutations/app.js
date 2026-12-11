window.__deck={S:function(){return[]},cur:0,editing:false,go:function(){},next:function(){},show:function(){}};window.Deck={cleaners:[],component:function(){}};
;
window.KIT={"labsUrl": "https://urony.github.io/labs-for-all-presentations/mutations", "labsLive": "all", "title": "מוטציות", "stations": [{"name": "מה היא מוטציה", "icon": "🔤", "color": "#4338ca"}, {"name": "מוטציות נקודתיות", "icon": "🎯", "color": "#0369a1"}, {"name": "מוטציות כרומוזומליות", "icon": "🧩", "color": "#7c3aed"}, {"name": "מהבגרות, ומה גורם למוטציה", "icon": "☀️", "color": "#b45309"}], "glossary": [["מוטציה", "Mutation", "שינוי ברצף הבסיסים ב-DNA. שינוי כזה יכול לשנות את החלבון שנוצר לפי הגן.", ["מוטציות"]], ["מוטציה נקודתית", "Point mutation", "שינוי בבסיס אחד ב-DNA: החלפה, הוספה או השמטה.", ["מוטציות נקודתיות"]], ["מוטציית החלפה", "Substitution", "בסיס אחד מוחלף בבסיס אחר. משנה קודון אחד בלבד.", ["החלפה"]], ["מוטציית הוספה", "Insertion", "בסיס נוסף נכנס לרצף. מזיזה את מסגרת הקריאה מנקודת המוטציה והלאה.", ["הוספה", "מוטציית עודף"]], ["מוטציית השמטה", "Deletion", "בסיס נעלם מהרצף (נקראת גם חסר או החסרה). מזיזה את מסגרת הקריאה מנקודת המוטציה והלאה.", ["השמטה", "החסרה", "מוטציית חסר"]], ["מוטציה שקטה", "Silent mutation", "מוטציית החלפה שיוצרת קודון אחר לאותה חומצה אמינית, ולכן החלבון לא משתנה.", ["שקטה"]], ["קודון", "Codon", "שלשה של בסיסים שמקודדת חומצה אמינית אחת, או סיום.", ["קודונים", "שלשה"]], ["קודון סיום", "Stop codon", "שלשה שאין לה חומצה אמינית: התרגום נעצר בה (ב-mRNA: UAA, UAG, UGA).", ["קודון עצירה"]], ["מסגרת קריאה", "Reading frame", "החלוקה של הרצף לשלשות, מקודון ההתחלה והלאה. הוספה או השמטה של בסיס מזיזה אותה.", ["מסגרת הקריאה"]], ["מוטציה כרומוזומלית", "Chromosomal mutation", "שינוי במקטע גדול של DNA (במבנה של כרומוזום) או במספר הכרומוזומים.", ["מוטציות כרומוזומליות"]], ["קריוטיפ", "Karyotype", "תמונה של כל הכרומוזומים בתא, מסודרים בזוגות לפי גודל.", []], ["אי-היפרדות", "Nondisjunction", "טעות במיוזה: זוג כרומוזומים לא נפרד, ונוצרת גמטה עם כרומוזום עודף או חסר.", ["אי היפרדות"]], ["גמטה", "Gamete", "תא מין (ביצית או זרע) ובו מערכת אחת של כרומוזומים (23 באדם).", ["גמטות", "תא מין"]], ["טריזומיה", "Trisomy", "שלושה עותקים של כרומוזום מסוים במקום שניים. למשל תסמונת דאון (טריזומיה 21).", []], ["מוטגן", "Mutagen", "גורם שמגביר את קצב המוטציות: קרינה בעלת אנרגיה גבוהה, חומרים כימיים מסוימים ווירוסים מסוימים.", ["גורמים מוטגנים", "מוטגנים", "חומרים מוטגנים"]], ["תא גוף (סומטי)", "Somatic cell", "כל תא בגוף שאינו תא מין. מוטציה בו עוברת רק לתאים שנוצרים ממנו, ולא לצאצאים.", ["תא גוף", "סומטי"]]]};
;
/* kit.js: shared deck layer (guide 8b). Generic, no topic content. Loaded after engine2.js and fx.js.
   Config (set by the topic before this file runs, or any time before the first click):
     window.KIT = { stations:[{name, color, icon}], glossary:[[he, en, definition, [aliases]]], title }
   Labs:   Kit.lab(key, {t, sub, how:[...], take, enr, build(body, api)});  Kit.group([key, key, ...], [tab names])
   Slides: <section class="slide" data-st="2" data-src="...">  ·  a lab button: <button class="labbtn" data-lab="key" data-c="case">
           poster zoom: Kit.poster html from the builder (.pz + markers <i class="t pzs" data-o data-pz data-z="x,y,w,h">)
           jump: <button data-goto="src">   ·   uncover: <div class="kcover" data-uncover>
   Panels: 🧪 lab box (built from the buttons on the slides, by station), 🧭 stations, 📖 glossary with jumps.
   While a panel is open the deck keys are inactive; Escape closes. */
(function(){
'use strict';
const stage=document.getElementById('stage'),D=window.__deck,$=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const K=()=>window.KIT||{};
const LABS={},GROUPS={};
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const slides=()=>D.S();
const stOf=i=>{let st=0;slides().slice(0,i+1).forEach(s=>{if(s.dataset.st)st=+s.dataset.st;});return st;};

/* ---------- DOM: corner buttons and panels (runtime only, never saved) ---------- */
const nav=el('div','float-tool','');nav.id='knav';nav.dataset.runtime='1';
nav.innerHTML='<button id="kBox" data-help="ארגז המעבדות|כל המעבדות וההדמיות, לפי תחנות. סגירה חוזרת לאותו שקף.">🧪</button><button id="kToc" data-help="תחנות|מפת המסע וקפיצה לתחנה.">🧭</button><button id="kDic" data-help="מילון|מונחים, ולחיצה קופצת למקום שבו מדברים עליהם.">📖</button>';
stage.appendChild(nav);
['klab','kbox','ktoc','kdic'].forEach(id=>{const p=el('div','kpanel');p.id=id;p.dataset.runtime='1';stage.appendChild(p);});
const jump=el('div','');jump.id='kjump';jump.dataset.runtime='1';stage.appendChild(jump);
const PANELS=['#klab','#kbox','#ktoc','#kdic'];
const anyOpen=()=>PANELS.some(s=>$(s).classList.contains('show'));
let labApi=null;
function closeAll(){if(labApi){labApi._stop();labApi=null;}PANELS.forEach(s=>{const e=$(s);e.classList.remove('show');e.innerHTML='';});}
if(window.Deck&&Deck.cleaners)Deck.cleaners.push(root=>{root.querySelectorAll('[data-runtime]').forEach(e=>e.remove());root.querySelectorAll('.pzi').forEach(e=>e.style.transform='');});

/* ---------- lab shell ---------- */
function makeApi(body,c){const timers=new Set(),frames=new Set();
  const api={c,body,el,
    side(){const s=el('div','side');body.appendChild(s);return s;},
    main(){const m=el('div','main');body.appendChild(m);return m;},
    btn(parent,label,fn,cls){const b=el('button','b'+(cls?' '+cls:''),label);b.onclick=e=>{e.stopPropagation();b.blur();fn(b,e);};parent.appendChild(b);return b;},
    box(parent,html,cls){const b=el('div','box'+(cls?' '+cls:''),html);parent.appendChild(b);return b;},
    after(ms,fn){const t=setTimeout(()=>{timers.delete(t);fn();},ms);timers.add(t);return t;},
    every(ms,fn){const t=setInterval(fn,ms);timers.add(t);return t;},
    frame(fn){let last=performance.now(),id;const loop=now=>{const dt=Math.max(0,Math.min(.05,(now-last)/1000));/* the first frame time can precede performance.now() */last=now;if(fn(dt,now)!==false){id=requestAnimationFrame(loop);frames.add(id);}};id=requestAnimationFrame(loop);frames.add(id);return ()=>cancelAnimationFrame(id);},
    reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,
    /* prediction: options first, the answer only after a choice; returns {done} */
    /* the options appear in a random order on every open, so the right answer never follows a pattern
       (Uri 4.12). Pass {keep:true} only when the order itself carries meaning. */
    mix(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;},
    predict(parent,q,opts,correct,explain,onPick,o2){const w=el('div','pred');w.innerHTML=`<div class="pq">🤔 ${q}</div>`;const row=el('div','popts');w.appendChild(row);const fb=el('div','pfb');w.appendChild(fb);
      let picked=null;const btns=[],idx=opts.map((_,i)=>i);(o2&&o2.keep?idx:api.mix(idx)).forEach(i=>{const b=el('button','b',opts[i]);btns[i]=b;if(i===correct)b.dataset.ok=1;b.onclick=e=>{e.stopPropagation();b.blur();if(picked!=null)return;w.classList.remove('wait');picked=i;btns.forEach((x,k)=>{x.disabled=true;if(k===correct)x.classList.add('ok');else if(k===i)x.classList.add('no');});setTimeout(()=>{if(w.closest('.side'))w.scrollIntoView({block:'nearest',behavior:'smooth'});},120);
        fb.innerHTML=(i===correct?'✅ הניבוי נכון. ':'❌ הניבוי לא התאים. ')+(explain||'');fb.classList.add('in');if(onPick)onPick(i,i===correct);};row.appendChild(b);});
      parent.appendChild(w);return w;},
    svg(parent,vb,cls){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',vb);if(cls)s.setAttribute('class',cls);parent.appendChild(s);return s;},
    _stop(){timers.forEach(t=>{clearTimeout(t);clearInterval(t);});frames.forEach(f=>cancelAnimationFrame(f));timers.clear();frames.clear();}};
  return api;}
function openLab(k,c){const L=LABS[k];if(!L||D.editing)return;closeAll();const p=$('#klab');p.dataset.k=k;p.dataset.c=c||'';
  const g=GROUPS[k];const tabs=g?`<div class="tabs">${g.keys.map((tk,i)=>`<button data-tab="${tk}" class="${tk===k?'on':''}">${g.names[i]}</button>`).join('')}</div>`:'';
  p.innerHTML=`<div class="lhead"><h2>${L.t}${L.enr?' <span class="enr">★ העשרה</span>':''}</h2><div class="sub">${L.sub||''}</div><div class="lbtns">${qrUrl(k,c)?'<button class="nx nqr">📱 QR</button>':''}<button class="nx nr">↺ מההתחלה</button><button class="nx nc">✕ סגירה</button></div></div>${tabs}<div class="how">${(L.how||[]).map((h,i)=>`<span><i>${i+1}</i>${h}</span>`).join('')}</div><div class="body"></div>`;
  p.classList.toggle('hastabs',!!g);p.classList.add('show');const body=p.querySelector('.body');labApi=makeApi(body,c||'');
  try{L.build(body,labApi);}catch(e){console.error(e);body.innerHTML='<div class="box r">שגיאה בטעינת המעבדה: '+e.message+'</div>';}}
/* phone page of the lab (rules 39-40): shown only for labs that were already uploaded, so a projected QR never leads to an empty page.
   KIT.labsUrl = the topic folder in the labs repository ; KIT.labsLive = 'all' or the list of uploaded keys */
function qrUrl(k,c){const K0=K(),live=K0.labsLive;if(!K0.labsUrl||typeof qrcode!=='function'||!(live==='all'||(live||[]).includes(k)))return '';
  return K0.labsUrl.replace(/\/$/,'')+'/'+k+'.html'+(c?'?c='+encodeURIComponent(c):'');}
function showQr(){const p=$('#klab'),u=qrUrl(p.dataset.k,p.dataset.c);if(!u)return;const q=qrcode(0,'M');q.addData(u);q.make();
  const o=el('div','',`<h3>📱 סרקו ופתחו את המעבדה בטלפון</h3>${q.createSvgTag({cellSize:4,margin:8,scalable:true})}<bdi>${u}</bdi><p>לחיצה בכל מקום, או הקליקר, סוגרים.</p>`);o.id='kqr';
  o.onclick=e=>{e.stopPropagation();o.remove();};p.appendChild(o);}
const qrClose=()=>{const o=$('#kqr');if(o)o.remove();return !!o;};
/* after dragging a slider the focus is released, so the next arrow press advances the lab */
$('#klab').addEventListener('pointerup',e=>{const t=e.target;if(t.type==='range')setTimeout(()=>t.blur(),0);});
$('#klab').addEventListener('click',e=>{e.stopPropagation();const p=$('#klab');const t=e.target.closest('[data-tab]');if(t){openLab(t.dataset.tab,p.dataset.c);return;}
  if(e.target.closest('.nqr')){showQr();return;}if(e.target.closest('.nr')){openLab(p.dataset.k,p.dataset.c);return;}if(e.target.closest('.nc'))closeAll();});

/* ---------- lab box: read from the buttons on the slides ---------- */
const EMOJI=/^(\p{Extended_Pictographic}️?(‍\p{Extended_Pictographic}️?)*)\s*/u;
function collect(){const ST=K().stations||[];const cols=ST.map(()=>[]),seen=new Map();
  slides().forEach((s,i)=>{const st=Math.max(0,stOf(i)-1);s.querySelectorAll('[data-lab]').forEach(b=>{const k=b.dataset.lab,c=b.dataset.c||'';if(!LABS[k])return;const id=k+'|'+c;if(seen.has(id))return;
    const m=b.textContent.trim().match(EMOJI);const it={k,c,icon:m?m[1]:'🧪',name:(b.dataset.name||b.textContent.trim().replace(EMOJI,'')),star:!!LABS[k].enr,slide:i};seen.set(id,it);(cols[st]||cols[0]).push(it);});});
  return cols;}
function box(){if(D.editing)return;closeAll();const ST=K().stations||[],cols=collect(),here=Math.max(0,stOf(D.cur)-1),p=$('#kbox');
  p.innerHTML='<h2>🧪 ארגז המעבדות</h2><button class="nx nc">✕ סגירה</button><div class="sub">כל המעבדות וההדמיות, לפי תחנות. בצהוב: התחנה שאתם נמצאים בה. ★ העשרה. בסגירה חוזרים לאותו שקף.</div>'+
   `<div class="cols" style="grid-template-columns:repeat(${Math.max(1,ST.length)},minmax(0,1fr))">`+cols.map((list,n)=>`<div class="col${n===here?' here':''}" style="--c:${ST[n].color}"><h3><small>${ST[n].icon||''} תחנה ${n+1}${n===here?' · אתם כאן':''}</small>${ST[n].name}</h3><div class="list">${list.map(t=>`<button class="t" data-k="${t.k}" data-cc="${t.c}" title="שקף ${t.slide+1}"><i>${t.icon}</i><span>${t.name}${t.star?' <b class="st">★</b>':''}<small>שקף ${t.slide+1}</small></span></button>`).join('')}</div></div>`).join('')+'</div>';
  p.classList.add('show');}
$('#kbox').addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('.nc')){closeAll();return;}const t=e.target.closest('.t');if(t)openLab(t.dataset.k,t.dataset.cc);});

/* ---------- stations menu ---------- */
function toc(){if(D.editing)return;closeAll();const ST=K().stations||[],here=stOf(D.cur),p=$('#ktoc');
  p.innerHTML=`<h2>🧭 מפת המסע</h2><button class="nx nc">✕ סגירה</button><div class="st">${ST.map((s,i)=>`<button class="s${i+1===here?' here':''}" data-n="${i+1}" style="--c:${s.color}"><i>${s.icon||''}</i><small>תחנה ${i+1}${i+1===here?' · אתם כאן':''}</small><b>${s.name}</b></button>`).join('')}</div>`;p.classList.add('show');}
$('#ktoc').addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('.nc')){closeAll();return;}const b=e.target.closest('[data-n]');if(!b)return;const k=slides().findIndex(s=>+s.dataset.st===+b.dataset.n);closeAll();if(k>=0)D.go(k,false);});

/* ---------- glossary with jumps ---------- */
const textOf=s=>{if(s._kt==null){const c=s.cloneNode(true);c.querySelectorAll('aside,script,[data-runtime]').forEach(x=>x.remove());s._kt=(c.textContent+' '+(s.dataset.terms||'')).replace(/\s+/g,' ').toLowerCase();}return s._kt;};
function places(t){const keys=[t[0],...(t[3]||[])].concat(t[1]&&t[1].length>3?[t[1]]:[]).map(x=>x.toLowerCase());const out=[];
  slides().forEach((s,i)=>{if(s.dataset.kind==='quiz'||s.dataset.hidden)return;const h=textOf(s);if(keys.some(k=>h.includes(k)))out.push(i);});return out;}
let J=null;
function jumpDraw(){if(!J){jump.classList.remove('show');jump.innerHTML='';return;}jump.classList.add('show');jump.innerHTML=`<b>📖 ${J.name}</b><button data-j="-1" title="הקודם">→</button><span>${J.k+1} מתוך ${J.list.length}</span><button data-j="1" title="הבא">←</button><button data-j="back">↩ חזרה לשקף ${J.from+1}</button><button data-j="x">✕</button>`;}
function jumpGo(k){J.k=(k+J.list.length)%J.list.length;D.go(J.list[J.k],true);jumpDraw();}
jump.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-j]');if(!b||!J)return;const v=b.dataset.j;if(v==='back'){const f=J.from;J=null;jumpDraw();D.go(f,true);}else if(v==='x'){J=null;jumpDraw();}else jumpGo(J.k+ +v);});
function dic(){if(D.editing)return;const from=D.cur;closeAll();const T=K().glossary||[],p=$('#kdic'),PL=T.map(places);
  const card=(t,i)=>{const on=PL[i].includes(from);return [on,`<button class="d${on?' here':''}" data-i="${i}" ${PL[i].length?'':'disabled'}><b>${t[0]}</b> ${t[1]?`<i>${t[1]}</i>`:''}<span>${t[2]}</span><em>${PL[i].length?'📍 '+PL[i].length+' מקומות במצגת':''}</em></button>`];};
  const draw=q=>{p.querySelector('.g').innerHTML=T.map((t,i)=>[t,i]).filter(([t])=>!q||t.flat().join(' ').toLowerCase().includes(q.toLowerCase())).map(([t,i])=>card(t,i)).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).join('');};
  p.innerHTML='<h2>📖 מילון מונחים</h2><button class="nx nc">✕ סגירה</button><input placeholder="חיפוש בעברית או באנגלית"> <span class="dnote">לחיצה על מונח קופצת למקום שבו מדברים עליו. בצהוב: מונחים מהשקף הנוכחי.</span><div class="g"></div>';
  p.querySelector('input').oninput=e=>draw(e.target.value);draw('');p.classList.add('show');
  p.querySelector('.g').onclick=e=>{const b=e.target.closest('.d');if(!b)return;const i=+b.dataset.i,list=PL[i];if(!list.length)return;closeAll();J={name:T[i][0],list,k:0,from};const nx=list.findIndex(x=>x!==from);jumpGo(Math.max(0,nx));};}
$('#kdic').addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('.nc'))closeAll();});
$('#kBox').onclick=e=>{e.stopPropagation();e.currentTarget.blur();$('#kbox').classList.contains('show')?closeAll():box();};
$('#kToc').onclick=e=>{e.stopPropagation();e.currentTarget.blur();$('#ktoc').classList.contains('show')?closeAll():toc();};
$('#kDic').onclick=e=>{e.stopPropagation();e.currentTarget.blur();$('#kdic').classList.contains('show')?closeAll():dic();};
nav.addEventListener('click',e=>e.stopPropagation());

/* ---------- clicks inside slides ---------- */
stage.addEventListener('click',e=>{if(D.editing)return;const q=s=>e.target.closest(s);let b;
  if(b=q('[data-lab]')){e.stopPropagation();openLab(b.dataset.lab,b.dataset.c);return;}
  if(b=q('[data-goto]')){e.stopPropagation();const i=slides().findIndex(s=>s.dataset.src===b.dataset.goto);if(i>=0)D.go(i,false);return;}
  if(b=q('[data-uncover]')){e.stopPropagation();b.classList.add('gone');return;}
  if(b=q('.kflip')){e.stopPropagation();b.classList.toggle('open');return;}
  if(q('.kstop'))e.stopPropagation();});
/* capture phase: while a panel is open the deck keys are inactive */
/* clicker inside a lab: "next" presses the next step button (.go) of the lab; when none is left, it closes the lab and moves the deck on.
   An open prediction waits for an answer (it flashes). "back" closes the lab and stays on the slide. A lab can take over with api.onNext / api.onPrev. */
const NEXTK=['ArrowLeft','ArrowDown',' ','PageDown','Enter'],PREVK=['ArrowRight','ArrowUp','PageUp','Backspace'];
const vis=b=>b.offsetParent!==null&&!b.disabled;
function labNext(){if(qrClose())return;const p=$('#klab');if(labApi&&labApi.onNext&&labApi.onNext()!==false)return;
  const g=$$('#klab .body .b.go').filter(b=>vis(b)&&!b.dataset.used)[0];if(g){g.dataset.used=1;g.click();return;}
  /* a side prediction in a free lab asks once; a second press skips it, so a clicker is never trapped */
  const pr=$$('#klab .body .pred').find(w=>w.querySelector('.popts .b:not(:disabled)')&&w.offsetParent!==null&&!(w.dataset.nagged&&w.closest('.side')));
  if(pr){pr.dataset.nagged=1;pr.classList.remove('wait');void pr.offsetWidth;pr.classList.add('wait');pr.scrollIntoView({block:'nearest',behavior:'smooth'});return;}
  closeAll();D.next();}
function labPrev(){if(qrClose())return;if(labApi&&labApi.onPrev&&labApi.onPrev()!==false)return;closeAll();}
window.addEventListener('keydown',e=>{if(!anyOpen())return;if(e.key==='Escape'){if(!qrClose())closeAll();e.stopImmediatePropagation();return;}
  /* a slider keeps its own arrow keys, but the clicker (PageDown / PageUp) always moves the lab */
  const typing=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!(e.target.type==='range'&&/^Page/.test(e.key));
  if($('#klab').classList.contains('show')&&!typing&&!e.ctrlKey&&!e.altKey){
    const btn=/BUTTON/.test(e.target.tagName)&&(e.key===' '||e.key==='Enter');
    if(!btn&&NEXTK.includes(e.key)){e.preventDefault();e.stopImmediatePropagation();labNext();return;}
    if(!btn&&PREVK.includes(e.key)){e.preventDefault();e.stopImmediatePropagation();labPrev();return;}}
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.stopImmediatePropagation();return;}
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','PageDown','PageUp','Enter','Home','End','Backspace'].includes(e.key)||/^[a-z0-9א-ת?]$/i.test(e.key)){e.stopImmediatePropagation();if(!/BUTTON/.test(e.target.tagName))e.preventDefault();}},true);

/* the on-screen arrows behave like the clicker while a lab is open (mouse only teachers): they never move the deck behind the lab */
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#nextB,#prevB');if(!b||!$('#klab').classList.contains('show'))return;
  e.preventDefault();e.stopImmediatePropagation();b.blur();if(b.id==='nextB')labNext();else labPrev();},true);

/* ---------- poster zoom: each marker step zooms to a region; no marker = whole poster ---------- */
function zoomSlide(s){if(!s)return;s.querySelectorAll('.pz').forEach(pz=>{const id=pz.dataset.pz,img=pz.querySelector('img'),inner=pz.querySelector('.pzi');if(!img||!inner)return;
  const on=[...s.querySelectorAll(`.pzs[data-pz="${id}"]`)].filter(m=>m.classList.contains('on'));const m=on[on.length-1];
  const cap=pz.querySelector('.pzcap'),cls=(e,c,on)=>{if(e&&e.classList.contains(c)!==on)e.classList.toggle(c,on);};  /* only real changes: a no-op add/remove still fires the observer */
  if(!m){inner.style.transform='';cls(pz,'zoomed',false);if(cap){cap.textContent='';cls(cap,'in',false);}return;}
  const [x,y,w,h]=m.dataset.z.split(',').map(Number),W=pz.clientWidth,H=pz.clientHeight,iw=+pz.dataset.iw,ih=+pz.dataset.ih;
  const fit=Math.min(W/iw,H/ih),dw=iw*fit,dh=ih*fit,ox=(W-dw)/2,oy=(H-dh)/2;
  const sc=Math.min(W/(w*dw),H/(h*dh),+(pz.dataset.max||4)),cx=ox+(x+w/2)*dw,cy=oy+(y+h/2)*dh;
  const tf=`translate(${W/2-cx*sc}px,${H/2-cy*sc}px) scale(${sc})`;if(inner.style.transform!==tf)inner.style.transform=tf;cls(pz,'zoomed',true);cls(pz,'full',w>.98&&h>.98);
  /* Uri 3.12: hide what lies outside the zoomed part (no half items at the sides) */
  let mk=pz.querySelector('.pzmask');if(!mk){mk=document.createElement('i');mk.className='pzmask';pz.appendChild(mk);}
  const mw=w*dw*sc+8,mh=h*dh*sc+8,ms=`left:${(W-mw)/2}px;top:${(H-mh)/2}px;width:${mw}px;height:${mh}px`;if(mk.getAttribute('style')!==ms)mk.setAttribute('style',ms);
  if(cap){const t=m.dataset.cap||'';if(cap.textContent!==t)cap.textContent=t;cls(cap,'in',!!t);}});}
/* the whole poster on click, also while zoomed (a toggle, without moving the deck) */
stage.addEventListener('click',e=>{const pz=e.target.closest('.pz .pzfull');if(!pz)return;e.stopPropagation();const box=pz.closest('.pz');box.classList.toggle('peek');});

/* ---------- slide change and step change ---------- */
let last=null;
new MutationObserver(ms=>{if(ms.every(m=>m.target.closest&&m.target.closest('.kpanel,#knav,#kjump,.pz')))return;const a=stage.querySelector('section.slide.active');if(a!==last){last=a;closeAll();a&&a.querySelectorAll('.pz.peek').forEach(x=>x.classList.remove('peek'));}zoomSlide(a);}).observe(stage,{subtree:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',()=>zoomSlide(stage.querySelector('section.slide.active')));

window.Kit={lab(k,def){LABS[k]=def;},group(keys,names){keys.forEach(k=>GROUPS[k]={keys,names});},LABS,openLab,closeAll,box,toc,dic,places,collect,zoomSlide,el};
})();

;
/* השפעת האדם: התנהגויות קטנות בשקפים.
   הגדלה של תרשים (.zoomable), סיפור על תמונה (.story, ב-kit זה .kflip), והמחשה מתוך חלונית ההסבר של שאלה ([data-qviz]). */
(function(){
'use strict';
const stage=document.getElementById('stage');
const D=()=>window.__deck;
/* הגדלה: לחיצה על תרשים מציגה אותו בגדול; לחיצה נוספת, Escape או הקליקר סוגרים */
function closeZoom(){let r=false;['tzoom','tstory','tqr'].forEach(i=>{const z=document.getElementById(i);if(z){z.remove();r=true;}});return r;}
function overlay(id,html){closeZoom();const z=document.createElement('div');z.id=id;z.dataset.runtime='1';z.innerHTML=html;
  z.onclick=ev=>{ev.stopPropagation();if(ev.target.closest('a'))return;if(id==='tstory'&&ev.target.classList.contains('sx-p')){z.classList.toggle('big');return;}z.remove();};stage.appendChild(z);return z;}
/* סיפור בכרטיס גדול, QR גדול לסריקה, והגדלת תרשים SVG */
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-story],[data-qr],[data-zoomsvg]');if(!b||(D()&&D().editing))return;
  if(b.classList.contains('f')&&!b.classList.contains('on'))return;e.stopPropagation();e.preventDefault();b.blur();const s=b.closest('section');
  if(b.dataset.story)overlay('tstory','<div class="card">'+s.querySelector('.storyx[data-k="'+b.dataset.story+'"]').innerHTML+'</div>');
  else if(b.dataset.zoomsvg)overlay('tzoom',s.querySelector(b.dataset.zoomsvg).innerHTML+'<p>לחיצה בכל מקום סוגרת.</p>');
  else{const q=qrcode(0,'M');q.addData(b.dataset.qr);q.make();overlay('tqr','<div class="card"><h3>📱 '+b.dataset.qrt+'</h3><p>סרקו במצלמת הטלפון ובדקו את טביעת הרגל שלכם</p>'+q.createSvgTag({cellSize:4,margin:12,scalable:true})+'<a href="'+b.dataset.qr+'" target="_blank" rel="noopener">'+b.dataset.qr+'</a></div>');}},true);
stage.addEventListener('click',e=>{const f=e.target.closest&&e.target.closest('.zoomable');if(!f||(D()&&D().editing))return;
  if(f.classList.contains('f')&&!f.classList.contains('on'))return;
  e.stopPropagation();const z=document.createElement('div');z.id='tzoom';z.dataset.runtime='1';
  z.innerHTML='<img src="'+f.querySelector('img').src+'" alt=""><p>לחיצה בכל מקום סוגרת.</p>';
  z.onclick=ev=>{ev.stopPropagation();z.remove();};stage.appendChild(z);},true);
window.addEventListener('keydown',e=>{if(document.querySelector('#tzoom,#tstory,#tqr')&&['Escape','ArrowLeft','ArrowRight',' ','PageDown','PageUp','Enter'].includes(e.key)){closeZoom();e.preventDefault();e.stopImmediatePropagation();}},true);
stage.addEventListener('deck:slide',closeZoom);
/* סיפור: רק סיפור אחד פתוח בכל פעם */
stage.addEventListener('click',e=>{const f=e.target.closest&&e.target.closest('.story');if(!f)return;
  f.closest('section').querySelectorAll('.story.open').forEach(x=>{if(x!==f)x.classList.remove('open');});},true);
/* המחשה לשאלה מתוך חלונית ההסבר (לא בארגז המעבדות, כדי לא לגלות תשובות) */
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-qviz]');if(!b)return;e.stopPropagation();b.blur();
  if(window.Kit&&!(D()&&D().editing))Kit.openLab(b.dataset.qviz,'');},true);
if(window.Deck&&Deck.cleaners)Deck.cleaners.push(root=>root.querySelectorAll('.story.open').forEach(x=>x.classList.remove('open')));
/* אחרי חשיפה: חלונית ההסבר מתחת לתשובות ולא עליהן (כלל 3). אם חסר מקום, השאלה קטנה (לא מתחת ל-24px, כלל 20), ואז ההסבר (לא מתחת ל-24px). */
function fitPanel(s){const z=s.querySelector('.qz'),x=s.querySelector('.xp.qx');if(!z||!x||x.classList.contains('min')||!s.classList.contains('revealed'))return;
  const bot=()=>{let b=z.offsetTop+z.offsetHeight;const p=s.querySelector('.qpic');if(p){const r=p.getBoundingClientRect(),st=stage.getBoundingClientRect(),k=st.width/stage.offsetWidth;b=Math.max(b,(r.bottom-st.top)/k);}return b;};
  const need=()=>{x.style.setProperty('max-height','none');const h=x.scrollHeight;x.style.removeProperty('max-height');return h;};
  z.style.removeProperty('--fs');x.style.removeProperty('--xf');
  const t=x.querySelector('.xt');
  let fs=30,xf=28;const fits=()=>{const h=need(),top=Math.round(bot()+8);x.style.top=top+'px';x.style.maxHeight=(712-top)+'px';return top+h<=712&&(!t||t.scrollHeight<=t.clientHeight+2);};
  while(!fits()&&xf>24){xf-=1;x.style.setProperty('--xf',xf+'px','important');}
  while(!fits()&&fs>27){fs-=1;z.style.setProperty('--fs',fs+'px','important');}/* התשובות הן 0.9 מהשאלה, ולכן 27 שומר עליהן מעל 24 */
  const top=Math.round(bot()+8);x.style.top=top+'px';x.style.maxHeight=(712-top)+'px';}
new MutationObserver(ms=>ms.forEach(m=>{const t=m.target;if(t.matches&&t.matches('section.slide.active.revealed'))requestAnimationFrame(()=>fitPanel(t));}))
  .observe(stage,{subtree:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',()=>{const s=stage.querySelector('section.slide.active.revealed');if(s)fitPanel(s);});
})();

/* מחיאות כפיים בשקף הסיום */
(function(){
const stage=document.getElementById('stage');let ac=null,on=null,last=null;
function stop(){if(on){try{on.stop();}catch(e){}on=null;}}
function applause(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=ac||new A();ac.resume();stop();
  const sr=ac.sampleRate,len=Math.floor(sr*5),buf=ac.createBuffer(2,len,sr);
  for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);
    for(let n=0;n<900;n++){const t=Math.random()*4.7,i0=Math.floor(t*sr),dur=Math.floor(sr*(.006+Math.random()*.012));
      const env=Math.min(1,t/.5)*Math.min(1,(4.8-t)/1.6),amp=(.12+Math.random()*.3)*env,k=.35+Math.random()*.5;let lp=0,prev=0;
      for(let i=0;i<dur&&i0+i<len;i++){const w=Math.random()*2-1;lp+=k*(w-lp);const hp=lp-prev*.7;prev=lp;d[i0+i]+=hp*amp*Math.exp(-4*i/dur);}}}
  const s=ac.createBufferSource();s.buffer=buf;s.connect(ac.destination);s.start();on=s;window.__applause=(window.__applause||0)+1;}
function check(){const s=stage.querySelector('section.slide.active');if(s===last)return;last=s;
  if(s&&s.dataset.src==='send'&&!(window.__deck&&__deck.editing))applause();else stop();}
new MutationObserver(check).observe(stage,{subtree:true,attributes:true,attributeFilter:['class']});
})();

;
/* מוטציות: מעבדות (אושרו על ידי אורי, 11.12.2026).
   mutant: מעבדת המוטנטים (אחרי שקף 15). karyo: בלשי הקריוטיפ (אחרי שקף 34).
   v41, v42, v42a: המחשות שנפתחות מחלונית ההסבר של שאלות 41, 42 והשאלה מהג'פרדי.
   כללים: שום דבר לא מסומן מראש; טעות = "לא נכון" וניסיון נוסף בלי לגלות את התשובה; אפשרויות מעורבבות;
   הקליקר מתקדם בשלבים (כפתורי .go ו-api.onNext), ובסוף המסלול סוגר וממשיך. */
(function(){
'use strict';
if(!window.Kit)return;
const NS='http://www.w3.org/2000/svg';
const S=(tag,a,p,txt)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;if(p)p.appendChild(e);return e;};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,lerp=(a,b,k)=>a+(b-a)*k;
function T(p,x,y,str,size,o){o=o||{};const t=S('text',{x,y,'font-size':size,'text-anchor':o.a||'middle','font-weight':o.w||800,fill:o.fill||'#0f172a',direction:o.ltr?'ltr':'rtl'},p);t.textContent=str;return t;}
function tween(api,ms,fn,done){if(api.reduced){fn(1);if(done)done();return;}const t0=performance.now();
  api.frame((dt,now)=>{const p=Math.max(0,Math.min(1,(now-t0)/ms));fn(ease(p));if(p>=1){if(done)done();return false;}});}
function pop(api,el){if(api.reduced||!el.animate)return;if(el instanceof SVGElement){el.animate([{opacity:0},{opacity:1}],{duration:420});return;}
  el.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.3,1.4,.6,1)'});}
function shake(api,el){if(api.reduced||!el.animate)return;el.animate([{transform:'translateX(0)'},{transform:'translateX(-10px)'},{transform:'translateX(10px)'},{transform:'translateX(-6px)'},{transform:'translateX(0)'}],{duration:420});}
function ask(api,parent,q,opts,onOk){const w=api.el('div','pred');w.innerHTML=`<div class="pq">🤔 ${q}</div>`;const row=api.el('div','popts'),fb=api.el('div','pfb');w.append(row,fb);
  shuffle(opts).forEach(o=>{const b=api.el('button','b',o.t);b.onclick=e=>{e.stopPropagation();b.blur();if(b.disabled)return;
    if(o.ok){row.querySelectorAll('.b').forEach(x=>{x.disabled=true;if(x!==b)x.style.display='none';});b.classList.add('ok');w.classList.add('done');fb.innerHTML='✅ נכון. '+(o.why||'');fb.className='pfb in ok';if(onOk)onOk();}
    else{b.disabled=true;b.classList.add('no');fb.innerHTML='❌ לא נכון. נסו שוב.';fb.className='pfb in no';}};row.appendChild(b);});
  parent.appendChild(w);return w;}
function goBtn(api,parent,label,fn,ms){parent.querySelectorAll('.b.go[data-used]').forEach(x=>x.remove());const b=api.btn(parent,label,()=>{if(b.disabled)return;b.disabled=true;b.dataset.used=1;hold(api,ms||1200);fn();},'go');return b;}
function hold(api,ms){api.busyUntil=Math.max(api.busyUntil||0,performance.now()+ms);}
const busy=api=>performance.now()<(api.busyUntil||0);
function fbk(api,box,html,ok){box.innerHTML='';const d=api.box(box,(ok?'✅ ':'❌ ')+html,ok?'g':'r');pop(api,d);return d;}
const BASE={A:'#dc2626',T:'#c2410c',U:'#7c3aed',G:'#15803d',C:'#1d4ed8'};
function tile(p,ch,x,y,w,fs){const g=S('g',{transform:`translate(${x},${y})`},p);S('rect',{x:-w/2,y:-w*.55,width:w,height:w*1.1,rx:8,fill:BASE[ch]||'#64748b'},g);T(g,0,fs*.36,ch,fs,{fill:'#fff',ltr:1});return g;}
const CODE=(()=>{const L='UCAG',s='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const n={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr','*':'stop',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly'};
  const m={};let i=0;for(const a of L)for(const b of L)for(const c of L)m[a+b+c]=n[s[i++]];return m;})();
const AAC={Met:'#a7f3d0',Arg:'#fde047',Ile:'#fdba74',Phe:'#f9a8d4',Pro:'#c4b5fd',Ser:'#fbcfe8',Val:'#bbf7d0',Gly:'#f5d0fe',Leu:'#fed7aa',Asn:'#a5f3fc',Thr:'#99f6e4',Ala:'#fecdd3',
  Gln:'#bae6fd',Glu:'#fecaca',His:'#ddd6fe',Asp:'#d9f99d',Cys:'#e9d5ff',Lys:'#c7d2fe',Trp:'#e7e5e4',Tyr:'#fef08a'};
const aaCol=a=>AAC[a]||'#e2e8f0';
const HEB={Met:'מתיונין',Ala:'אלנין',Tyr:'טירוזין',Lys:'ליזין',Trp:'טריפטופן',Leu:'לאוצין',Gly:'גליצין',Pro:'פרולין',His:'היסטידין',Glu:'חומצה גלוטמית',Phe:'פנילאלנין',Thr:'תראונין',
  Ser:'סרין',Arg:'ארגינין',Ile:'איזולאוצין',Val:'ואלין',Asp:'חומצה אספרטית',Asn:'אספרגין',Gln:'גלוטמין',Cys:'ציסטאין'};
const rna=s=>s.replace(/T/g,'U');
function translate(dna){const out=[];for(let j=0;j+3<=dna.length;j+=3){const a=CODE[rna(dna.slice(j,j+3))];out.push(a);if(a==='stop')return{aa:out,stop:true};}return{aa:out,stop:false};}
function bead(p,x,y,aa,r,ring,fs){const g=S('g',{transform:`translate(${x},${y})`},p);
  S('circle',{r,fill:aa==='stop'?'#fff':aaCol(aa),stroke:ring?'#dc2626':'#0f172a','stroke-width':ring?6:3,'stroke-dasharray':aa==='stop'?'0':'none'},g);
  T(g,0,(fs||22)*.36,aa==='stop'?'✋':aa,fs||22,{ltr:1,fill:aa==='stop'?'#b91c1c':'#0f172a'});return g;}

/* ============================ 1. מעבדת המוטנטים (אחרי שקף 15) ============================ */
const GENE='ATGGCATACAAGTGGCTTTAA',TAIL='GCATAG',G0=GENE+TAIL;
const MIS=[['silent','צרו מוטציה שקטה: הגן משתנה, החלבון לא.'],['short','צרו חלבון מקוצר.'],['frame','צרו מוטציה שמזיזה את מסגרת הקריאה.']];
const KIND={sub:'🔁 החלפה',ins:'➕ הוספה',del:'➖ השמטה'};
Kit.lab('mutant',{t:'🧬 מעבדת המוטנטים',sub:'יוצרים מוטציה בגן, ורואים מה קורה לחלבון. אפשר פשוט לשחק, ואפשר לנסות את המשימות.',how:['בוחרים סוג מוטציה','לוחצים על בסיס בגן','רואים את החלבון'],
 build(body,api){const side=api.side(),main=api.main();
  const stepBox=api.el('div','');side.appendChild(stepBox);const fb=api.el('div','');side.appendChild(fb);const again=api.el('div','gorow');side.appendChild(again);
  const sv=api.svg(main,'0 0 1000 400','labsvg pick');sv.style.height='auto';
  const mis=api.el('div','misbox');main.appendChild(mis);const done={};
  function drawMis(){if(mis.dataset.fin)return;mis.innerHTML='<b>משימות:</b>'+MIS.map(([k,t])=>`<div class="mis${done[k]?' ok':''}">${done[k]?'✅':'⬜'} ${t}</div>`).join('');}
  drawMis();
  T(sv,500,34,'הגן (הגדיל המקודד ב-DNA)',28,{fill:'#334155'});T(sv,500,170,'החלבון שנוצר',28,{fill:'#334155'});T(sv,500,300,'החלבון המקורי',26,{fill:'#64748b'});
  const gG=S('g',{},sv),gB=S('g',{},sv),gP=S('g',{},sv),gO=S('g',{},sv);
  const X=(i,n)=>{const W=n*34+Math.ceil(n/3)*8;return 500-W/2+i*34+Math.floor(i/3)*8+17;};
  const orig=translate(G0).aa;
  let cur=G0,kind=null,phase='kind',asking=false,last=null;
  function drawGene(s,hl,fresh){gG.innerHTML='';gB.innerHTML='';const n=s.length;
    [...s].forEach((ch,i)=>{const t=tile(gG,ch,X(i,n),90,32,26);t.dataset.i=i;t.classList.add('ptag');
      if(i<3||(s===G0&&i>=18&&i<21))t.setAttribute('opacity',.55);if(i===hl&&fresh){pop(api,t);S('rect',{x:-19,y:-22,width:38,height:44,rx:9,fill:'none',stroke:'#f59e0b','stroke-width':4},t);}});
    for(let j=0;j+3<=n;j+=3){const x0=X(j,n)-16,x1=X(j+2,n)+16;S('path',{d:`M${x0} 116 v8 H${x1} v-8`,fill:'none',stroke:'#f59e0b','stroke-width':3},gB);}
    if(s===G0){T(gB,X(1,n),146,'התחלה',22,{fill:'#475569'});T(gB,X(19,n),146,'סיום',22,{fill:'#475569'});}}
  function drawProt(g,y,aa,stop,cmp,dim){g.innerHTML='';const n=aa.length,more=!stop;const W=Math.min(92,880/(n+(more?1:0)));
    aa.forEach((a,j)=>{const x=500-(n-1)*W/2+j*W-(more?W/2:0);bead(g,x,y,a,Math.min(30,W/2-4),cmp&&cmp[j]!==a,a.length>3?18:20).setAttribute('opacity',dim?.55:1);});
    if(more)T(g,500+(n)*W/2,y+10,'…',40,{fill:'#475569',ltr:1});}
  drawGene(G0);drawProt(gP,220,orig,true);drawProt(gO,345,orig,true,null,true);
  function setKind(){stepBox.innerHTML='';fb.innerHTML='';const b=api.box(stepBox,'<b>1.</b> בחרו סוג מוטציה:','');const r=api.el('div','gorow');b.appendChild(r);
    Object.keys(KIND).forEach(k=>{const x=api.btn(r,KIND[k],()=>{if(busy(api))return;kind=k;r.querySelectorAll('.b').forEach(q=>q.classList.toggle('on',q===x));phase='base';
      fb.innerHTML='';const h=k==='sub'?'לחצו על הבסיס שתרצו להחליף.':k==='ins'?'לחצו על בסיס: הבסיס החדש ייכנס אחריו.':'לחצו על הבסיס שיושמט.';
      let s2=stepBox.querySelector('.s2');if(!s2){s2=api.el('div','s2');stepBox.appendChild(s2);}s2.innerHTML='';api.box(s2,'<b>2.</b> '+h,'');});});}
  setKind();
  sv.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('g.ptag');if(!t||busy(api)||asking)return;e.stopPropagation();
    if(phase!=='base'){fbk(api,fb,'קודם בחרו סוג מוטציה.',false);return;}
    const i=+t.dataset.i;if(i<3||(i>=18&&i<21)){shake(api,t);fbk(api,fb,'את קודון ההתחלה ואת קודון הסיום משאירים כמו שהם. בחרו בסיס אחר.',false);return;}
    if(i>=21){fbk(api,fb,'הבסיס הזה נמצא אחרי קודון הסיום. בחרו בסיס בתוך הגן.',false);return;}
    fb.innerHTML='';const s2=stepBox.querySelector('.s2');if(s2)s2.innerHTML='';let s3=stepBox.querySelector('.s3');if(!s3){s3=api.el('div','s3');stepBox.appendChild(s3);}s3.innerHTML='';
    gG.querySelectorAll('.selr').forEach(x=>x.remove());S('rect',{class:'selr',x:-19,y:-22,width:38,height:44,rx:9,fill:'none',stroke:'#f59e0b','stroke-width':5},t);
    if(kind==='del'){apply(i,null);return;}
    const b=api.box(s3,'<b>3.</b> '+(kind==='sub'?'בחרו את הבסיס החדש:':'בחרו את הבסיס שייכנס:'),'');const r=api.el('div','gorow keys');b.appendChild(r);
    'ATGC'.split('').filter(c=>kind!=='sub'||c!==G0[i]).forEach(c=>{const x=api.btn(r,c,()=>{if(asking)return;apply(i,c);},'nt');x.style.background=BASE[c];});});
  function apply(i,c){const s=kind==='sub'?G0.slice(0,i)+c+G0.slice(i+1):kind==='ins'?G0.slice(0,i+1)+c+G0.slice(i+1):G0.slice(0,i)+G0.slice(i+1);
    const ci=Math.floor(i/3)*3,oc=G0.slice(ci,ci+3),nc=s.slice(ci,ci+3);const R=translate(s);
    let res;if(kind!=='sub')res='frame';else{const a0=CODE[rna(oc)],a1=CODE[rna(nc)];res=a1===a0?'silent':a1==='stop'?'short':'miss';}
    const why={silent:`<bdi>${oc}</bdi> הפך ל-<bdi>${nc}</bdi>, ושניהם מקודדים ${HEB[CODE[rna(oc)]]} (<bdi>${CODE[rna(oc)]}</bdi>). מוטציה שקטה.`,
      miss:`<bdi>${oc}</bdi> הפך ל-<bdi>${nc}</bdi>: במקום ${HEB[CODE[rna(oc)]]} נכנס ${HEB[CODE[rna(nc)]]}.`,
      short:`<bdi>${nc}</bdi> (ב-mRNA <bdi>${rna(nc)}</bdi>) הוא קודון סיום, והתרגום נעצר מוקדם.`,
      frame:`${kind==='ins'?'נוסף':'הושמט'} בסיס, ולכן כל השלשות מהמוטציה והלאה נקראות אחרת.${R.stop?'':' גם קודון הסיום המקורי "נבלע", והתרגום ממשיך הלאה.'}`}[res];
    stepBox.querySelectorAll('.b').forEach(b=>b.disabled=true);asking=true;phase='pred';
    const s3=stepBox.querySelector('.s3');if(s3){s3.innerHTML='';api.box(s3,`${KIND[kind]}: <bdi>${oc}</bdi> ← <bdi>${nc}</bdi>`,'');}
    drawGene(G0);const tg=gG.children[i];S('rect',{x:-19,y:-22,width:38,height:44,rx:9,fill:'none',stroke:'#f59e0b','stroke-width':5},tg);
    let s4=stepBox.querySelector('.s4');if(!s4){s4=api.el('div','s4');stepBox.appendChild(s4);}s4.innerHTML='';
    (()=>{asking=false;hold(api,1400);fbk(api,s4,why,true);
      tween(api,700,k=>gG.setAttribute('opacity',1-k*.8),()=>{drawGene(s,kind==='del'?-1:kind==='ins'?i+1:i,true);gG.setAttribute('opacity',1);
        drawProt(gP,220,R.aa,R.stop,orig);pop(api,gP);cur=s;
        if(!done[res]&&res!=='miss'){done[res]=1;drawMis();}
        const all=MIS.every(([k])=>done[k]);
        if(all&&!last){last=1;mis.dataset.fin=1;const c=api.el('div','mis ok');c.innerHTML='🎉 השלמתם את כל המשימות! אפשר להמשיך לנסות, או להתקדם.';mis.appendChild(c);pop(api,c);}
        again.innerHTML='';api.btn(again,'↺ מוטציה חדשה',()=>{again.innerHTML='';kind=null;phase='kind';fb.innerHTML='';drawGene(G0);drawProt(gP,220,orig,true);setKind();},'b2');});})();}
  api.onNext=()=>busy(api)||asking;
 }});

/* ============================ 2. בלשי הקריוטיפ (אחרי שקף 34) ============================ */
const PAT=[{t:'XX',n:46,d:'ok',why:'46 כרומוזומים, וכרומוזומי המין XX: אישה עם קריוטיפ תקין.'},
  {t:'XY',n:46,d:'ok',why:'46 כרומוזומים, וכרומוזומי המין XY: גבר עם קריוטיפ תקין.'},
  {t:'T21',n:47,d:'down',why:'47 כרומוזומים: שלושה עותקים של כרומוזום 21. זו תסמונת דאון.'},
  {t:'X',n:45,d:'turner',why:'45 כרומוזומים: X אחד בלבד, בלי כרומוזום מין שני. זו תסמונת טרנר.'},
  {t:'XXY',n:47,d:'kline',why:'47 כרומוזומים: XXY, כלומר גבר עם כרומוזום X נוסף. זו תסמונת קליינפלטר. לא למדנו אותה, אבל עכשיו אתם יודעים לזהות אותה.'}];
const DX=[['ok','קריוטיפ תקין'],['down','תסמונת דאון'],['turner','תסמונת טרנר'],['kline','תסמונת קליינפלטר']];
Kit.lab('karyo',{t:'🔎 בלשי הקריוטיפ',sub:'חמישה מטופלים, חמישה קריוטיפים: סופרים, מוצאים מה השתנה, ומאבחנים.',how:['סופרים את הכרומוזומים','מאבחנים','עוברים למטופל הבא'],
 build(body,api){const side=api.side(),main=api.main();const head=api.box(side,'','');const qs=api.el('div','');side.appendChild(qs);const go=api.el('div','gorow');side.appendChild(go);
  const sv=api.svg(main,'0 0 760 520','labsvg');const pats=shuffle(PAT);let i=-1,fin=false,asking=false;
  function show(){i++;qs.innerHTML='';go.innerHTML='';sv.innerHTML='';const P=pats[i];window.MUTK.karyo(sv,P.t,0,14,760);pop(api,sv);
    head.innerHTML=`<b>מטופל ${i+1} מתוך ${pats.length}.</b> כל זוג כרומוזומים מסודר לפי גודל. בשורה האחרונה: 19 עד 22, וכרומוזומי המין.`;
    asking=true;ask(api,qs,'כמה כרומוזומים יש בקריוטיפ?',['45','46','47'].map(n=>({t:n,ok:+n===P.n,why:''})),()=>{
      ask(api,qs,'מה האבחנה?',DX.map(([k,t])=>({t,ok:k===P.d,why:P.why})),()=>{asking=false;
        if(P.t==='T21'){const c=S('circle',{cx:380,cy:430,r:56,fill:'none',stroke:'#f59e0b','stroke-width':6},sv);pop(api,c);}
        if(P.t!=='T21'){const c=S('circle',{cx:684,cy:444,r:62,fill:'none',stroke:'#f59e0b','stroke-width':6},sv);pop(api,c);}
        if(i<pats.length-1)goBtn(api,go,'למטופל הבא ←',show,600);else{fin=true;api.box(go,'🎉 אבחנתם את כל המטופלים. <b>שימו לב:</b> בכל השינויים שראינו השתנה <b>מספר</b> הכרומוזומים, וזה קרה בגלל טעות בחלוקת המיוזה.','y');}});});}
  show();api.onNext=()=>busy(api)||asking;
 }});

/* ============================ 3. המחשות לשאלות: מהגן לחלבון, שורה מול שורה ============================ */
function rowsLab(key,t,sub,rows,intro,end){
 Kit.lab(key,{t,sub,how:['קוראים בשלשות','מתרגמים','משווים'],
  build(body,api){const side=api.side(),main=api.main();api.box(side,intro,'');const msg=api.el('div','');side.appendChild(msg);const go=api.el('div','gorow');side.appendChild(go);
   const H=rows.length*150+(end?150:20);const sv=api.svg(main,`0 0 900 ${H}`,'labsvg');
   const R=rows.map((r,k)=>{const y=60+k*150,g=S('g',{},sv);const n=r.s.length;const X=i=>60+i*44+Math.floor(i/3)*14;
     T(g,820,y+10,r.l,28,{fill:'#0f172a'});[...r.s].forEach((ch,i)=>tile(g,ch,X(i),y,40,26));
     const br=S('g',{opacity:0},g),bd=S('g',{},g);const tr=translate(r.s);
     tr.aa.forEach((a,j)=>{const x0=X(3*j)-20,x1=X(3*j+2)+20;S('path',{d:`M${x0} ${y+28} v10 H${x1} v-10`,fill:'none',stroke:'#f59e0b','stroke-width':4},br);});
     return{g,br,bd,tr,y,X};});
   const ref=R[0].tr.aa;let st=0;
   function s1(){R.forEach(r=>{r.br.setAttribute('opacity',1);pop(api,r.br);});api.box(msg,'קוראים את הגן בשלשות, מקודון ההתחלה ATG.','');goBtn(api,go,'🧬 מתרגמים ←',s2,900);}
   function s2(){R.forEach(r=>{r.tr.aa.forEach((a,j)=>{const b=bead(r.bd,(r.X(3*j)+r.X(3*j+2))/2,r.y+78,a,28,false,a.length>3?18:20);pop(api,b);});});
     msg.innerHTML='';api.box(msg,'כל שלשה הפכה לחומצה אמינית (קודון סיום = ✋).','');goBtn(api,go,'🔍 משווים ←',s3,900);}
   function s3(){R.forEach((r,k)=>{if(!k)return;r.bd.innerHTML='';r.tr.aa.forEach((a,j)=>bead(r.bd,(r.X(3*j)+r.X(3*j+2))/2,r.y+78,a,28,a!==ref[j],a.length>3?18:20));});
     msg.innerHTML='';api.box(msg,end.msg,'y');if(end.draw)end.draw(sv,api,rows.length*150+40);st=3;}
   goBtn(api,go,'📖 קוראים בשלשות ←',s1,700);api.onNext=()=>busy(api);
  }});}
function enzyme(sv,api,y){const g=S('g',{},sv);
  const one=(x,ok,lbl)=>{const e=S('g',{transform:`translate(${x},${y+50})`},g);
    S('path',{d:ok?'M-70 -40 A70 60 0 1 0 70 -40 L30 -40 L22 -10 L-22 -10 L-30 -40 Z':'M-70 -40 A70 60 0 1 0 70 -40 L18 -40 L30 -22 L0 -14 L-30 -22 L-18 -40 Z',fill:ok?'#a7f3d0':'#fecaca',stroke:'#0f172a','stroke-width':3},e);
    const l=S('g',{transform:`translate(0,${ok?-26:-66})`},e);S('path',{d:'M-28 -14 L-14 -20 L0 -14 L0 2 L-14 8 L-28 2Z M0 -14 L14 -20 L28 -14 L28 2 L14 8 L0 2Z',fill:'#fef3c7',stroke:'#92400e','stroke-width':3},l);
    T(e,0,74,lbl,24,{fill:ok?'#166534':'#991b1b'});return e;};
  pop(api,one(560,true,'אנזים תקין: הלקטוז נכנס לאתר הפעיל'));pop(api,one(230,false,'אנזים שונה: הלקטוז לא נכנס'));}
rowsLab('v41','🎬 מהגן לאנזים','אותו גן, בסיס אחד שונה: מה יקרה ללקטאז?',
  [{l:'מעכלים לקטוז',s:'ATGTGGGAATTC'},{l:'לא מעכלים',s:'ATGTGGAAATTC'}],
  'שני אנשים, אותו גן של האנזים לקטאז. אצל השני בסיס אחד שונה (A במקום G).',
  {msg:'בסיס אחד שונה בגן ← קודון אחר ב-mRNA ← חומצה אמינית אחרת (<bdi>Lys</bdi> במקום <bdi>Glu</bdi>). המבנה הראשוני השתנה, ולכן האנזים עלול לא לתפקד.',draw:enzyme});
rowsLab('v42','🎬 שני קודונים, חומצה אחת','החלפה של בסיס, ובכל זאת אותו חלבון.',
  [{l:'גן תקין',s:'ATGCATGGA'},{l:'אחרי ההחלפה',s:'ATGCACGGA'}],
  'בגן השני הוחלף בסיס אחד: T הפך ל-C בקודון השני.',
  {msg:'CAU וגם CAC מקודדים היסטידין (<bdi>His</bdi>). הקודון השתנה, אבל החומצה האמינית לא: זו <b>מוטציה שקטה</b>.'});
rowsLab('v42a','🎬 נתרגם את שני הרצפים','הרצף התקין, רצף A ורצף B.',
  [{l:'תקין',s:'ATGCCTGAATTT'},{l:'רצף A',s:'ATGCATGAATTT'},{l:'רצף B',s:'ATGACCTGAATTT'}],
  'שלושת הרצפים מהשאלה. מתרגמים את כולם, ומשווים לרצף התקין.',
  {msg:'ב-A הוחלפה חומצה אחת (<bdi>Pro</bdi> ← <bdi>His</bdi>): החלפה. ב-B נוסף בסיס, המסגרת זזה, ומיד נוצר קודון סיום: הוספה.'});
})();

;
/* מוטציות: הנפשות שמתקדמות בקליקר. המסגרת והתרגום מ"מ-DNA לחלבון" (11.12.2026), וההנפשות החדשות בהמשך.
   סצנה = <div class="free animscene on" data-anim="שם">, סמנים <i class="f stm" data-sst="N"> מעלים את המצב. */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
const REG={};
function E(tag,a,p){const e=document.createElementNS(NS,tag);if(a)for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
function T(p,x,y,lines,o){o=o||{};const t=E('text',{x,y,'text-anchor':o.anchor||'middle','font-size':o.size||28,'font-weight':o.w||700,fill:o.fill||'#0f172a',direction:o.dir||'rtl'},p);
  setLines(t,lines,o.size||28,x);return t;}
function setLines(t,lines,size,x){if(typeof lines==='string')lines=[lines];const key=lines.join('|');if(t._l===key)return;t._l=key;t.textContent='';
  lines.forEach((l,i)=>{const s=E('tspan',i?{x:x!=null?x:t.getAttribute('x'),dy:size*1.2}:{},t);s.textContent=l;});}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,ease=k=>k<=0?0:k>=1?1:k*k*(3-2*k);
const stg=(K,i,n,w)=>clamp((K-(i/n)*(1-(w||.3)))/(w||.3),0,1);
const BASE={A:'#dc2626',T:'#c2410c',U:'#7c3aed',G:'#15803d',C:'#1d4ed8'};
const PAL=['#f87171','#fb923c','#fbbf24','#a3e635','#4ade80','#34d399','#22d3ee','#60a5fa','#818cf8','#c084fc','#f472b6','#fda4af','#fdba74','#fde047','#bef264','#86efac','#5eead4','#7dd3fc','#a5b4fc','#f0abfc'];
const AAC={Met:'#a7f3d0',Arg:'#fde047',Ile:'#fdba74',Phe:'#f9a8d4'};
function mv(g,x,y,s,o,r){g.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')'+(s!=null&&s!==1?' scale('+Math.max(.001,s).toFixed(3)+')':'')+(r?' rotate('+r.toFixed(1)+')':''));
  if(o!=null){const v=clamp(o,0,1);g.setAttribute('opacity',v.toFixed(3));g.style.display=v<.004?'none':'';}}
function op(e,o){const v=clamp(o,0,1);e.setAttribute('opacity',v.toFixed(3));e.style.display=v<.004?'none':'';}
function tile(p,ch,w,h,fs){const g=E('g',null,p);E('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:Math.min(10,w/5),fill:BASE[ch]||'#64748b'},g);
  const t=E('text',{x:0,y:fs*.36,'text-anchor':'middle','font-size':fs,'font-weight':800,fill:'#fff',direction:'ltr'},g);t.textContent=ch;return g;}
function word(p,str,w,h,fs){const g=E('g',null,p);E('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:10,fill:'#fff',stroke:'#cbd5e1','stroke-width':2},g);
  const t=E('text',{x:0,y:fs*.36,'text-anchor':'middle','font-size':fs,'font-weight':800,direction:'ltr'},g);for(const ch of str){const s=E('tspan',{fill:BASE[ch]||'#0f172a'},t);s.textContent=ch;}return g;}
function root(sc,vb){return E('svg',{viewBox:vb||'0 0 1250 640',class:'ansvg'},sc);}
function caption(s,mini){const g=E('g',null,s);if(mini){g.style.display='none';}
  E('rect',{x:16,y:8,width:1218,height:60,rx:18,fill:'#eef2ff',stroke:'#c7d2fe','stroke-width':2},g);
  const t=T(g,625,49,'',{size:30,w:800,fill:'#1e1b4b'});return x=>setLines(t,x||'',30,625);}
/* ציר זמן: beats = [{st, d, f(pose,k), w (במקביל לקודם), dl (השהיה), lin}] לפי סדר המצבים */
function prep(b){let st=null,cur=0,last=0;b.forEach(x=>{if(x.st!==st){st=x.st;cur=0;last=0;}const s=(x.w?last:cur)+(x.dl||0);x.t0=s;cur=Math.max(cur,s+x.d);last=s;});return b;}
function run(b,p,st,t){for(const x of b){if(x.st>st)break;let k=1;if(x.st===st){if(t<x.t0)continue;k=x.d?clamp((t-x.t0)/x.d,0,1):1;}x.f(p,x.lin?k:ease(k),k);}return p;}
function mk(def){prep(def.beats);return{init:def.init,render(sc,a,st,t){const p=def.pose0(a,sc);run(def.beats,p,st,t);def.draw(a,p,a.T,sc);}};}
const cap=(st,text)=>({st,d:0,f:p=>{p.cap=text;}});

function stateOf(sc){if(sc.dataset.fixed)return +sc.dataset.fixed;if(!sc.classList.contains('on'))return 0;let st=+(sc.dataset.st0||1);
  const s=sc.closest('section');if(s)s.querySelectorAll('i.stm.on').forEach(m=>{st=Math.max(st,+m.dataset.sst||1);});return st;}
let last=0;
function frame(now){const dt=Math.min(.05,(now-(last||now))/1000);last=now;
  document.querySelectorAll('section.slide.active .animscene').forEach(sc=>{const d=REG[sc.dataset.anim];if(!d)return;
    let a=sc._a;if(!a||!sc.firstChild){a=sc._a={T:0};sc.textContent='';try{d.init(sc,a);}catch(e){console.error(e);return;}}
    const st=stateOf(sc);if(st!==a.st){const back=a.st!=null&&st<a.st;a.st=st;a.t=(back||sc.dataset.fixed)?99:0;}
    a.t+=dt;a.T+=dt;try{d.render(sc,a,st,a.t);}catch(e){if(!a.err){a.err=1;console.error('anim '+sc.dataset.anim+' st'+st+': '+e.message+' '+String(e.stack).split('\n')[1]);}}});
  requestAnimationFrame(frame);}
requestAnimationFrame(frame);
window.Deck=window.Deck||{};(window.Deck.cleaners=window.Deck.cleaners||[]).push(root=>{root.querySelectorAll('.animscene').forEach(sc=>{sc.textContent='';sc._a=null;});});
document.querySelectorAll('.animscene').forEach(sc=>{sc.textContent='';});

/* ---------- תרגום (שקף 10), מ"מ-DNA לחלבון" ---------- */
const MR='AUGCGUAUACGGAUCUAA',SY=440,CW=176,PX=545;
const TR={t1:['UAC','Met',0],t2:['GCA','Arg',1],t3:['UAU','Ile',2],t4:['GCC','Arg',3],t5:['UAG','Ile',4],tw:['AAA','Phe',1]};
function trnaG(s,anti,aa){const g=E('g',null,s);
  E('rect',{x:-15,y:-178,width:30,height:156,rx:10,fill:'url(#trg)',stroke:'#6d28d9','stroke-width':3},g);
  E('ellipse',{cx:-48,cy:-100,rx:32,ry:20,fill:'url(#trg)',stroke:'#6d28d9','stroke-width':3},g);E('ellipse',{cx:48,cy:-100,rx:32,ry:20,fill:'url(#trg)',stroke:'#6d28d9','stroke-width':3},g);
  E('rect',{x:-70,y:-34,width:140,height:14,rx:7,fill:'#7c3aed'},g);
  [...anti].forEach((ch,m)=>mv(tile(g,ch,42,42,26),(m-1)*47,0));
  const ball=E('g',null,g);E('circle',{cx:0,cy:-205,r:31,fill:AAC[aa],stroke:'#0f172a','stroke-width':3},ball);T(ball,0,-196,aa,{size:24,w:800,dir:'ltr'});
  return{g,ball};}
const pos=(p,id)=>{const r=p.T[id];return{x:PX+(TR[id][2]-p.s)*CW+r.ox,y:SY-48+r.oy};};
const chainOff=m=>({x:-58*m,y:-34*m});
REG.translate=mk({
init(sc,a){const mini=sc.dataset.arg==='mini';a.mini=mini;const s=root(sc,mini?'170 70 900 600':null);
  const d=E('defs',null,s);const g1=E('linearGradient',{id:'trg',x1:0,y1:0,x2:0,y2:1},d);E('stop',{offset:0,'stop-color':'#c4b5fd'},g1);E('stop',{offset:1,'stop-color':'#f0abfc'},g1);
  const g2=E('radialGradient',{id:'ribg',cx:.45,cy:.3,r:.8},d);E('stop',{offset:0,'stop-color':'#f8fafc'},g2);E('stop',{offset:1,'stop-color':'#94a3b8'},g2);
  a.big=E('path',{d:`M${PX+CW/2-245} ${SY-26} C${PX+CW/2-250} ${SY-270} ${PX+CW/2+250} ${SY-270} ${PX+CW/2+245} ${SY-26} Z`,fill:'url(#ribg)',stroke:'#475569','stroke-width':4,opacity:.7},s);
  a.small=E('ellipse',{cx:PX+CW/2,cy:SY+48,rx:255,ry:52,fill:'url(#ribg)',stroke:'#475569','stroke-width':4,opacity:.9},s);
  a.rl=T(s,PX+CW/2,SY+62,'ריבוזום',{size:28,w:800,fill:'#1e293b'});
  a.strip=E('g',null,s);[...MR].forEach((ch,i)=>mv(tile(a.strip,ch,50,50,30),Math.floor(i/3)*CW+(i%3)*54+27,0));
  T(a.strip,-70,10,'mRNA',{size:28,w:800,fill:'#0f766e',dir:'ltr'});
  a.box=E('rect',{y:SY-32,width:170,height:64,rx:12,fill:'none','stroke-width':5},s);a.stop=T(s,0,SY-70,'✋ סיום',{size:30,w:800,fill:'#dc2626'});
  a.bonds=E('polyline',{fill:'none',stroke:'#334155','stroke-width':6},s);
  a.tr={};for(const id in TR)a.tr[id]=trnaG(s,TR[id][0],TR[id][1]);
  a.x=E('g',null,s);E('circle',{r:34,fill:'#fff',stroke:'#dc2626','stroke-width':5},a.x);T(a.x,0,14,'✗',{size:44,w:800,fill:'#dc2626'});
  a.beads=[];for(let i=0;i<6;i++){const g=E('g',null,s);E('circle',{r:31,stroke:'#0f172a','stroke-width':3},g);T(g,0,9,'',{size:24,w:800,dir:'ltr'});a.beads.push(g);}
  a.flash=E('circle',{r:40,fill:'none',stroke:'#f59e0b','stroke-width':8},s);
  a.fl=T(s,0,0,'החלבון מתקפל',{size:28,w:800,fill:'#9a3412'});
  a.cap=caption(s,mini);},
pose0:()=>{const T0={};for(const id in TR)T0[id]={ox:300,oy:-300,o:0,carry:true};
  return{cap:'',s:0,ra:0,T:T0,pep:[],holder:null,xf:null,free:null,fold:0,bx:0,wx:0,stop:0,flash:0,split:0,mout:0};},
beats:[cap(1,'ה-mRNA בציטופלסמה. הריבוזום עוד מפורק לשני חלקים.'),
  cap(2,'1. הריבוזום נצמד ל-mRNA בקודון ההתחלה AUG.'),{st:2,d:1.3,f:(p,k)=>{p.ra=k;p.bx=k;}},
  cap(3,'2. tRNA עם האנטי-קודון UAC מביא מתיונין (Met).'),{st:3,d:1.5,f:(p,k)=>{const r=p.T.t1;r.ox=lerp(300,0,k);r.oy=lerp(-300,0,k);r.o=k;p.bx=1-k;p.holder='t1';}},
  cap(4,'3. tRNA לא מתאים מנסה להיכנס: AAA לא משלים ל-CGU. נדחה!'),
  {st:4,d:1.2,f:(p,k)=>{const r=p.T.tw;r.ox=lerp(300,0,k);r.oy=lerp(-300,-26,k);r.o=k;}},{st:4,d:.9,f:(p,k,r0)=>{p.T.tw.ox=16*Math.sin(r0*Math.PI*6);p.wx=k;}},
  {st:4,d:1,dl:.3,f:(p,k)=>{const r=p.T.tw;r.ox=lerp(0,320,k);r.oy=lerp(-26,-320,k);r.o=1-k;p.wx=1-k;}},
  cap(5,'4. tRNA מתאים, עם האנטי-קודון GCA, מביא ארגינין (Arg).'),{st:5,d:1.5,f:(p,k)=>{const r=p.T.t2;r.ox=lerp(300,0,k);r.oy=lerp(-300,0,k);r.o=k;}},
  cap(6,'5. נוצר קשר פפטידי: Met עוברת ונקשרת ל-Arg.'),{st:6,d:1.5,f:(p,k)=>bond(p,'t1','t2',k)},
  cap(7,'6. הריבוזום מתקדם בשלשה אחת, וה-tRNA הריק יוצא.'),{st:7,d:1.3,f:(p,k)=>{p.s=k;}},{st:7,d:1.1,dl:.4,w:1,f:(p,k)=>leave(p,'t1',k)},
  cap(8,'7. וכך שוב ושוב: Ile, Arg, Ile. השרשרת מתארכת.'),
  ...[['t3','t2',1],['t4','t3',2],['t5','t4',3]].flatMap(([n,o,i])=>[{st:8,d:.9,f:(p,k)=>{const r=p.T[n];r.ox=lerp(300,0,k);r.oy=lerp(-300,0,k);r.o=k;}},
    {st:8,d:.8,f:(p,k)=>bond(p,o,n,k)},{st:8,d:.9,f:(p,k)=>{p.s=i+k;}},{st:8,d:.8,w:1,dl:.2,f:(p,k)=>leave(p,o,k)}]),
  cap(9,'8. קודון הסיום UAA: אין לו tRNA. השרשרת משתחררת.'),{st:9,d:.6,f:(p,k)=>{p.stop=k;}},
  {st:9,d:1.6,f:(p,k)=>{if(p.holder==='t5'){p.pep=['Met','Arg','Ile','Arg','Ile'];p.T.t5.carry=false;p.holder=null;}const h=pos(p,'t5');p.free={x:lerp(h.x,1010,k),y:lerp(h.y-157,250,k)};}},
  {st:9,d:1,w:1,dl:.6,f:(p,k)=>leave(p,'t5',k)},
  cap(10,'9. הריבוזום מתפרק, וה-mRNA משתחרר ממנו.'),{st:10,d:1.4,f:(p,k)=>{p.ra=1-k;p.stop=1-k;p.split=k;}},{st:10,d:1.4,w:1,f:(p,k)=>{p.mout=k;}},
  cap(11,'10. השרשרת מתקפלת למבנה מרחבי: זה החלבון.'),{st:11,d:1.8,f:(p,k)=>{p.fold=k;}}],
draw(a,p,Tm){a.cap(p.cap);
  const sx=PX-81-p.s*CW;a.strip.setAttribute('transform',`translate(${sx+p.mout*120} ${SY+p.mout*70})`);op(a.strip,1-p.mout*.55);
  mv(a.big,0,lerp(-110,0,p.ra)-p.split*60,1,lerp(.55,.72,p.ra)*(1-p.split));mv(a.small,0,lerp(80,0,p.ra)+p.split*40,1,lerp(.7,.92,p.ra)*(1-p.split));op(a.rl,p.ra);
  const bx=p.stop>0?PX+CW-85:PX-85;a.box.setAttribute('x',bx);a.box.setAttribute('stroke',p.stop>0?'#dc2626':'#f59e0b');op(a.box,Math.max(p.bx,p.stop));
  a.stop.setAttribute('x',PX+CW);op(a.stop,p.stop);
  for(const id in TR){const r=p.T[id],t=a.tr[id],q=pos(p,id);mv(t.g,q.x,q.y,1,r.o);op(t.ball,r.carry?1:0);}
  /* השרשרת: חרוזים מעוגנים לכדור של ה-tRNA המחזיק, ובזמן קשר פפטידי עוברים מ-P ל-A */
  const list=[];
  if(p.xf){const A=pos(p,p.xf.from),B=pos(p,p.xf.to),k=p.xf.k,mov=p.pep.concat([TR[p.xf.from][1]]);
    mov.forEach((aa,j)=>{const m=mov.length-1-j,o1=chainOff(m),o2=chainOff(m+1);list.push({aa,x:lerp(A.x+o1.x,B.x+o2.x,k),y:lerp(A.y-157+o1.y,B.y-157+o2.y,k)});});
    a.flash.setAttribute('cx',B.x-26);a.flash.setAttribute('cy',B.y-172);op(a.flash,Math.sin(Math.PI*k));}
  else{op(a.flash,0);let A=null;if(p.holder){A=pos(p,p.holder);A={x:A.x,y:A.y-157};}else if(p.free)A=p.free;
    if(A){const n=p.pep.length;p.pep.forEach((aa,j)=>{const m=n-j-(p.holder?0:1),o=chainOff(m);
      const fx=A.x-60+52*Math.cos(j*1.25+.6),fy=A.y-30+46*Math.sin(j*1.25+.6);list.push({aa,x:lerp(A.x+o.x,fx,p.fold),y:lerp(A.y+o.y,fy,p.fold)});});}}
  const hb=p.holder&&!p.xf?(()=>{const q=pos(p,p.holder);return{x:q.x,y:q.y-157};})():null;
  const pts=list.map(b=>b.x.toFixed(1)+','+b.y.toFixed(1));if(hb&&list.length)pts.push(hb.x+','+hb.y);a.bonds.setAttribute('points',pts.join(' '));
  a.beads.forEach((g,i)=>{const b=list[i];if(!b){op(g,0);return;}mv(g,b.x,b.y,1,1);g.firstChild.setAttribute('fill',AAC[b.aa]);setLines(g.lastChild,b.aa,24);});
  const tw=pos(p,'tw');mv(a.x,tw.x+80,tw.y-120,1,p.wx);
  a.fl.setAttribute('x',p.free?p.free.x-60:0);a.fl.setAttribute('y',p.free?p.free.y+110:0);op(a.fl,p.fold);}
});
function bond(p,from,to,k){if(k>=1){p.pep=p.pep.concat([TR[from][1]]);p.holder=to;p.xf=null;p.T[from].carry=false;return;}p.xf={from,to,k};p.T[from].carry=false;p.holder=null;}
function leave(p,id,k){const r=p.T[id];r.ox=lerp(0,-260,k);r.oy=lerp(0,-260,k);r.o=1-k;}

/* =================================================================== */
/* מוטציות: ההנפשות החדשות (אושרו על ידי אורי, 11.12.2026)             */
/* =================================================================== */
Object.assign(AAC,{Gln:'#bae6fd',Glu:'#fecaca',Val:'#bbf7d0',His:'#ddd6fe',Ser:'#fbcfe8',Leu:'#fed7aa',Asn:'#a5f3fc',Ala:'#fecdd3',Asp:'#d9f99d',Cys:'#e9d5ff',Thr:'#99f6e4',Lys:'#c7d2fe',Trp:'#e7e5e4',Gly:'#f5d0fe',Pro:'#c4b5fd',Tyr:'#fef08a'});
const CODEM=(()=>{const L='UCAG',s='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const n={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr','*':'stop',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly'};
  const m={};let i=0;for(const a of L)for(const b of L)for(const c of L)m[a+b+c]=n[s[i++]];return m;})();
const aac=a=>AAC[a]||'#e2e8f0';
function capW(s,W,y){const g=E('g',null,s);y=y||8;E('rect',{x:8,y,width:W-16,height:58,rx:18,fill:'#eef2ff',stroke:'#c7d2fe','stroke-width':2},g);
  const t=T(g,W/2,y+40,'',{size:28,w:800,fill:'#1e1b4b'});return x=>setLines(t,x||'',28,W/2);}
function bead(p,r,fs){const g=E('g',null,p);const c=E('circle',{r,stroke:'#0f172a','stroke-width':3,fill:'#fff'},g);const t=T(g,0,fs*.36,'',{size:fs,w:800,dir:'ltr'});
  return{g,c,t,set(aa,ring){c.setAttribute('fill',aa==='stop'?'#fff':aac(aa));c.setAttribute('stroke',ring?'#dc2626':'#0f172a');c.setAttribute('stroke-width',ring?6:3);setLines(t,aa==='stop'?'✋':aa,fs);}};}
function lbl(p,x,y,txt,o){o=o||{};const g=E('g',null,p);const w=o.w||(txt.length*(o.size||26)*.56+36),h=(o.size||26)+22;
  E('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:h/2,fill:o.fill||'#fff',stroke:o.stroke||'#334155','stroke-width':3},g);T(g,0,(o.size||26)*.36,txt,{size:o.size||26,w:800,fill:o.color||'#0f172a'});mv(g,x,y);return g;}
function dnaT(s){return s.replace(/T/g,'U');}

/* ---------- 1. החידה (שקף 4): אותיות שנופלות, חוזרות ונחתכות למילים ---------- */
const PZ=[['ד'],['ו'],['ק','m'],['מ'],['ה'],['י'],['כ'],['ו'],['ל','m'],['כ'],['ב'],['ר'],['ל'],['ה'],['ש'],['ל','x'],['ת'],['ב'],['ש']];
const PZGAP={2:"',",4:'',8:'',11:'',18:'?'};
function pzLay(skip,gaps){const STEP=56,GAP=38;const idx=PZ.map((_,i)=>i).filter(i=>PZ[i][1]!==skip);
  const tot=idx.length*STEP+(gaps?Object.keys(PZGAP).filter(k=>+k<18).length*GAP:0);let xr=620+tot/2;const X={};
  idx.forEach(i=>{X[i]=xr-STEP/2;xr-=STEP;if(gaps&&PZGAP[i]!=null&&i<18)xr-=GAP;});return X;}
REG.puzzle=mk({
init(sc,a){const s=root(sc,'0 0 1240 330');a.M=pzLay('m');a.F=pzLay('x');a.W=pzLay('x',true);
  PZ.forEach((it,i)=>{if(it[1]==='m')a.M[i]=(a.M[i-1]+a.M[i+1])/2;if(it[1]==='x'){a.F[i]=a.M[i];a.W[i]=a.M[i];}});
  a.marks=E('g',null,s);a.tl=PZ.map((it,i)=>{const g=E('g',null,s);const r=E('rect',{x:-25,y:-34,width:50,height:68,rx:12,fill:'#fff',stroke:'#334155','stroke-width':3},g);
    const t=T(g,0,16,it[0],{size:46,w:800});return{g,r,t,k:it[1]};});
  a.carets=PZ.map((it,i)=>it[1]==='m'?(()=>{const g=E('g',null,a.marks);E('path',{d:'M-14 -10 L0 8 L14 -10',fill:'none',stroke:'#dc2626','stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round'},g);mv(g,a.M[i],108);
      g.appendChild(lbl(a.marks,0,0,'מוטציית חסר',{size:24,stroke:'#dc2626'}));const L=g.lastChild;L.setAttribute('transform','translate(0 -42)');return g;})():null);
  a.xl=lbl(a.marks,a.M[15],52,'מוטציית עודף',{size:24,stroke:'#dc2626'});
  a.pun=Object.keys(PZGAP).filter(k=>PZGAP[k]).map(k=>{const t=T(s,a.W[k]-38,186,PZGAP[k],{size:46,w:800,fill:'#4c1d95'});return t;});
  a.line=T(s,620,292,'גם ב-DNA קוראים בשלשות, ו"חיתוך" לא נכון משבש הכול.',{size:34,w:800,fill:'#1e1b4b'});},
pose0:()=>({mk:0,fix:0,split:0,ln:0}),
beats:[{st:2,d:.9,f:(p,k)=>{p.mk=k;}},{st:3,d:1.8,f:(p,k)=>{p.fix=k;}},{st:4,d:1.3,f:(p,k)=>{p.split=k;}},{st:5,d:1,f:(p,k)=>{p.ln=k;}}],
draw(a,p){a.tl.forEach((o,i)=>{const x=lerp(lerp(a.M[i],a.F[i],p.fix),a.W[i],p.split);let y=150,opv=1,rot=0;
    if(o.k==='m'){y=lerp(40,150,p.fix);opv=p.fix;}
    if(o.k==='x'){y=150-130*p.fix;opv=1-p.fix;rot=-40*p.fix;}
    mv(o.g,x,y,1,opv,rot);
    const red=o.k==='x'&&p.mk>.5,pur=o.k==='m';
    o.r.setAttribute('fill',red?'#fee2e2':pur?'#ede9fe':'#fff');o.r.setAttribute('stroke',red?'#dc2626':pur?'#7c3aed':'#334155');o.t.setAttribute('fill',red?'#991b1b':pur?'#4c1d95':'#0f172a');});
  op(a.marks,p.mk*(1-p.fix));a.pun.forEach(t=>op(t,p.split));op(a.line,p.ln);}
});

/* ---------- 2. החלפת בסיס בשלשה אחת (שקף 15), משורטט מחדש ---------- */
const SB=[{top:'CAG',bot:'GTC',h:['תהליך','תקין'],aa:'Gln',res:['חלבון תקין'],hl:-1},
  {top:'CAA',bot:'GTT',h:['קודון לחומצה','אמינית זהה'],aa:'Gln',res:['לא נגרם כל','שינוי בחלבון'],hl:2},
  {top:'CGG',bot:'GCC',h:['קודון לחומצה','אמינית אחרת'],aa:'Arg',res:['החלפת חומצה','אמינית אחת באחרת'],hl:1},
  {top:'TAG',bot:'ATC',h:['נוצר קודון','סיום'],aa:'stop',res:['קיצור החלבון'],hl:0}];
const SBX=[1110,840,570,300],CHN=['Met','Ala','Lys','Gln','Thr','Leu','Ser'];
REG.subst=mk({
init(sc,a){const s=root(sc);a.cap=caption(s);
  [['DNA',190],['mRNA',330],['חומצה','436'],['אמינית',466],['החלבון',590]].forEach(([t,y])=>T(s,90,+y,t,{size:26,w:800,fill:'#475569',dir:t.length<5?'ltr':'rtl'}));
  a.cols=SB.map((c,i)=>{const x=SBX[i],g=E('g',null,s);const o={g};
    o.h=E('g',null,g);E('rect',{x:x-125,y:78,width:250,height:72,rx:14,fill:i?'#fff7ed':'#ecfdf5',stroke:i?'#f59e0b':'#10b981','stroke-width':3},o.h);T(o.h,x,108,c.h,{size:25,w:800,fill:'#0f172a'});
    o.dna=E('g',null,g);E('line',{x1:x-100,y1:168,x2:x+100,y2:168,stroke:'#64748b','stroke-width':4},o.dna);E('line',{x1:x-100,y1:224,x2:x+100,y2:224,stroke:'#64748b','stroke-width':4},o.dna);
    [...c.top].forEach((ch,m)=>{const t=tile(o.dna,ch,48,48,28);mv(t,x+(m-1)*54,170);if(m===c.hl){E('rect',{x:x+(m-1)*54-28,y:142,width:56,height:56,rx:10,fill:'none',stroke:'#f59e0b','stroke-width':5},o.dna);}});
    [...c.bot].forEach((ch,m)=>{const t=tile(o.dna,ch,48,48,28);mv(t,x+(m-1)*54,222);t.setAttribute('opacity',.8);});
    o.ar1=E('g',null,g);E('path',{d:`M${x} 252 V288`,stroke:'#334155','stroke-width':5,'marker-end':'url(#sbA)'},o.ar1);if(!i)T(o.ar1,x+70,280,'תעתוק',{size:24,w:700,fill:'#475569'});
    o.m=E('g',null,g);[...dnaT(c.top)].forEach((ch,m)=>{mv(tile(o.m,ch,48,48,28),x+(m-1)*54,326);if(m===c.hl)E('rect',{x:x+(m-1)*54-28,y:298,width:56,height:56,rx:10,fill:'none',stroke:'#f59e0b','stroke-width':5},o.m);});
    o.ar2=E('g',null,g);E('path',{d:`M${x} 358 V392`,stroke:'#334155','stroke-width':5,'stroke-dasharray':'7 6','marker-end':'url(#sbA)'},o.ar2);if(!i)T(o.ar2,x+70,384,'תרגום',{size:24,w:700,fill:'#475569'});
    o.aa=bead(g,34,24);mv(o.aa.g,x,446);o.aa.set(c.aa,false);if(c.aa==='stop')o.aa.c.setAttribute('fill','#fee2e2');
    o.res=T(g,x,512,c.res,{size:26,w:800,fill:i===3?'#b91c1c':i===2?'#b45309':'#15803d'});
    o.ch=E('g',null,g);E('line',{x1:x-96,y1:592,x2:x+96,y2:592,stroke:'#334155','stroke-width':4},o.ch);
    o.beads=CHN.map((aa,j)=>{const b=bead(o.ch,14,0);mv(b.g,x-96+j*32,592);let a2=aa;if(j===3)a2=c.aa;b.set(a2,j===3&&i>=2);setLines(b.t,'',1);
      if(i===3&&j>3){b.c.setAttribute('fill','#fff');b.c.setAttribute('stroke','#cbd5e1');b.c.setAttribute('stroke-dasharray','4 4');}if(i===3&&j===3)b.g.setAttribute('opacity',0);return b;});
    return o;});
  const d=E('defs',null,s);const m=E('marker',{id:'sbA',viewBox:'0 0 10 10',refX:5,refY:5,markerWidth:4,markerHeight:4,orient:'auto'},d);E('path',{d:'M0 0L10 5L0 10z',fill:'#334155'},m);},
pose0:()=>({cap:'',v:[[1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]}),
beats:[cap(1,'תהליך תקין: בגן (ב-DNA) כתוב הקודון CAG.'),
  cap(2,'תעתוק: ב-mRNA נוצר הקודון CAG.'),{st:2,d:.9,f:(p,k)=>{p.v[0][1]=k;}},
  cap(3,'תרגום: CAG מקודד גלוטמין (Gln), והחלבון תקין.'),{st:3,d:.9,f:(p,k)=>{p.v[0][2]=k;}},{st:3,d:.8,dl:.4,f:(p,k)=>{p.v[0][3]=k;}},
  ...[[4,'החלפה באות השלישית: הקודון CAG הופך ל-CAA.','גם CAA מקודד גלוטמין: לא נגרם כל שינוי בחלבון.'],
      [6,'החלפה באות השנייה: הקודון CAG הופך ל-CGG.','CGG מקודד ארגינין (Arg): חומצה אמינית אחת מתחלפת באחרת.'],
      [8,'החלפה באות הראשונה: CAG הופך ל-TAG (ב-mRNA: UAG).','UAG הוא קודון סיום: התרגום נעצר, והחלבון מתקצר.']].flatMap(([st,c1,c2],j)=>[
    cap(st,c1),{st,d:.8,f:(p,k)=>{p.v[j+1][0]=k;}},{st,d:.9,dl:.3,f:(p,k)=>{p.v[j+1][1]=k;}},
    cap(st+1,c2),{st:st+1,d:.9,f:(p,k)=>{p.v[j+1][2]=k;}},{st:st+1,d:.8,dl:.4,f:(p,k)=>{p.v[j+1][3]=k;}}])],
draw(a,p){a.cap(p.cap);a.cols.forEach((o,i)=>{const v=p.v[i];op(o.h,v[0]);op(o.dna,v[0]);op(o.ar1,v[1]);op(o.m,v[1]);op(o.ar2,v[2]);op(o.aa.g,v[2]);op(o.res,v[3]);op(o.ch,v[3]);});}
});

/* ---------- 3. מסגרת הקריאה זזה (שקף 18) ---------- */
const FN='CGUAUACGGAUCAAUGCUCA',FX0=125,FST=50,FY=150;
const fx=i=>FX0+i*FST;
function frList(mode){const ids=[...Array(20).keys()];if(mode==='D')return ids.filter(i=>i!==8);if(mode==='T')return ids.filter(i=>i<6||i>8);if(mode==='I'){ids.splice(7,0,'n');return ids;}return ids;}
function frSeq(mode){return frList(mode).map(i=>i==='n'?'A':FN[i]).join('');}
function frGroups(a,mode,g,bd){g.textContent='';bd.textContent='';const aa=frAA(frSeq(mode));
  aa.forEach((x,j)=>{const x0=fx(3*j)-22,x1=fx(3*j+2)+22;E('path',{d:`M${x0} ${FY+34} v10 H${x1} v-10`,fill:'none',stroke:'#f59e0b','stroke-width':4},g);
    const b=bead(bd,28,20);mv(b.g,(x0+x1)/2,FY+128);b.set(x,(mode==='D'||mode==='I')&&x!==a.N[j]);});}
function frAA(seq){const o=[];for(let j=0;j+3<=seq.length;j+=3){o.push(CODEM[seq.slice(j,j+3)]);}return o;}
const FRAME={
init(sc,a){const s=root(sc,'0 0 1250 420');a.cap=caption(s);
  T(s,95,FY+10,'mRNA',{size:26,w:800,fill:'#0f766e',dir:'ltr',anchor:'end'});T(s,95,FY+138,'חלבון',{size:26,w:800,fill:'#475569',anchor:'start'});
  a.brA=E('g',null,s);a.brB=E('g',null,s);a.bdA=E('g',null,s);a.bdB=E('g',null,s);
  a.tt={};[...Array(20).keys()].forEach(i=>{a.tt[i]=tile(s,FN[i],44,48,28);});a.tt.n=tile(s,'A',44,48,28);
  a.ring=E('rect',{width:52,height:56,rx:10,fill:'none',stroke:'#f59e0b','stroke-width':5},s);a.ring3=E('rect',{width:152,height:56,rx:10,fill:'none',stroke:'#f59e0b','stroke-width':5},s);
  a.N=frAA(FN);a.cache={};},
pose0:()=>({cap:'',mode:'N',fall:0,shift:0,nk:0,hl:0,hl3:0}),
draw(a,p){a.cap(p.cap);const after=frList(p.mode),pos={};after.forEach((id,j)=>{pos[id]=j;});
  for(let i=0;i<20;i++){const rem=!(i in pos);const xb=fx(i),xa=rem?xb:fx(pos[i]);
    if(rem)mv(a.tt[i],xb,FY+p.fall*130,1,1-p.fall,p.fall*25);else mv(a.tt[i],lerp(xb,xa,p.shift),FY,1,1);}
  if(p.mode==='I')mv(a.tt.n,lerp((fx(6)+fx(7))/2,fx(7),p.shift),lerp(FY-75,FY,p.shift),1,p.nk);else op(a.tt.n,0);
  a.ring.setAttribute('x',fx(8)-26);a.ring.setAttribute('y',FY-28);op(a.ring,p.hl);a.ring3.setAttribute('x',fx(6)-26);a.ring3.setAttribute('y',FY-28);op(a.ring3,p.hl3);
  if(!a.mA){frGroups(a,'N',a.brA,a.bdA);a.mA=1;}if(a.mB!==p.mode){frGroups(a,p.mode,a.brB,a.bdB);a.mB=p.mode;}
  const kA=p.shift<.5?1-2*p.shift:0,kB=p.shift>=.5?2*p.shift-1:0;op(a.brA,kA);op(a.bdA,kA);op(a.brB,kB);op(a.bdB,kB);}
};
REG.frameins=mk({...FRAME,beats:[cap(1,'קטע תקין: ה-mRNA נקרא בשלשות (קודונים), וכל שלשה מקודדת חומצה אמינית.'),
  cap(2,'הוספה: נכנס בסיס A.'),{st:2,d:1,f:(p,k)=>{p.mode='I';p.fall=0;p.shift=0;p.nk=k;}},
  cap(3,'כל הבסיסים אחריו זזים, והשלשות נבנות מחדש: החומצות משתנות מנקודת המוטציה ואילך!'),{st:3,d:1.4,f:(p,k)=>{p.mode='I';p.nk=1;p.shift=k;}}]});
REG.framedel=mk({...FRAME,beats:[cap(1,'קטע תקין: ה-mRNA נקרא בשלשות (קודונים), וכל שלשה מקודדת חומצה אמינית.'),
  cap(2,'השמטה: הבסיס G נעלם.'),{st:2,d:.5,f:(p,k)=>{p.mode='D';p.hl=k;}},{st:2,d:1,dl:.3,f:(p,k)=>{p.fall=k;p.hl=1-k;}},
  cap(3,'שוב כל השלשות זזות, וכל החומצות מהמוטציה והלאה משתנות.'),{st:3,d:1.4,f:(p,k)=>{p.mode='D';p.fall=1;p.shift=k;}},
  cap(4,'העשרה: ומה אם נשמיט 3 בסיסים?'),{st:4,d:.6,f:(p,k)=>{p.mode='T';p.fall=0;p.shift=0;p.hl3=k;}},{st:4,d:1,dl:.3,f:(p,k)=>{p.fall=k;p.hl3=1-k;}},
  cap(5,'המסגרת חוזרת: רק חומצה אמינית אחת נעלמת, וכל השאר זהות.'),{st:5,d:1.4,f:(p,k)=>{p.mode='T';p.fall=1;p.shift=k;}}]});

/* ---------- 4. אנמיה חרמשית: מהקודון עד הנימים (שקף 25) ---------- */
REG.sickle=mk({
init(sc,a){const s=root(sc,'0 0 800 640');a.cap=capW(s,800);
  T(s,640,104,'הקודון בגן',{size:26,w:800,fill:'#475569'});a.cod=[0,1,2].map(m=>{const g=tile(s,'GAG'[m],50,54,30);mv(g,586+m*56,148);return g;});
  a.ring=E('rect',{x:614,y:118,width:60,height:62,rx:10,fill:'none',stroke:'#f59e0b','stroke-width':5},s);
  T(s,250,104,'שרשרת ההמוגלובין',{size:26,w:800,fill:'#475569'});E('line',{x1:40,y1:150,x2:460,y2:150,stroke:'#334155','stroke-width':4},s);
  a.ch=['Val','His','Leu','Thr','Pro','Glu','Glu','Lys'].map((x,j)=>{const b=bead(s,22,0);mv(b.g,40+j*60,150);b.set(x,false);setLines(b.t,'',1);return b;});
  a.chl=T(s,340,214,'Glu',{size:28,w:800,dir:'ltr'});
  /* תא דם אדום */
  a.cell=E('g',null,s);a.cOut=E('ellipse',{cx:0,cy:0,rx:150,ry:150,fill:'#ef4444',stroke:'#991b1b','stroke-width':5},a.cell);a.cIn=E('ellipse',{cx:0,cy:0,rx:70,ry:70,fill:'#f87171'},a.cell);
  a.bite=E('ellipse',{cx:0,cy:0,rx:0,ry:0,fill:'#fff'},a.cell);
  a.hb=[...Array(15).keys()].map(i=>{const c=E('circle',{r:13,fill:'#7f1d1d',stroke:'#fecaca','stroke-width':2},a.cell);const an=i*2.4;return{c,x0:Math.cos(an)*(30+i*6),y0:Math.sin(an)*(30+i*6)*.85};});
  a.cl=T(s,400,620,'',{size:26,w:800,fill:'#7f1d1d'});
  /* נים */
  a.cap2=E('g',null,s);E('path',{d:'M30 330 H330 Q420 330 470 380 H770 M30 560 H330 Q420 560 470 510 H770',fill:'none',stroke:'#b91c1c','stroke-width':8},a.cap2);
  E('rect',{x:30,y:334,width:740,height:222,fill:'#fff1f2',opacity:.6},a.cap2);T(a.cap2,620,600,'כלי דם קטן (נים)',{size:26,w:800,fill:'#7f1d1d'});
  a.flow=[...Array(9).keys()].map(i=>{const g=E('g',null,a.cap2);E('ellipse',{rx:34,ry:28,fill:'#ef4444',stroke:'#991b1b','stroke-width':3},g);return g;});
  a.stuck=[0,1,2].map(i=>{const g=E('g',null,a.cap2);E('path',{d:'M-40 10 Q0 -40 40 10 Q0 -14 -40 10Z',fill:'#dc2626',stroke:'#7f1d1d','stroke-width':3},g);return g;});
  a.blk=T(a.cap2,400,300,'✋ חסימה!',{size:32,w:800,fill:'#b91c1c'});
  /* מלריה */
  a.mal=E('g',null,s);const c2=(x,t)=>{const g=E('g',null,a.mal);E('ellipse',{cx:x,cy:440,rx:130,ry:120,fill:'#ef4444',stroke:'#991b1b','stroke-width':5},g);T(g,x,612,t,{size:26,w:800,fill:'#0f172a'});return g;};
  c2(590,'תא של אדם ללא הגן הפגום');c2(210,'תא של נשא (עותק פגום אחד)');
  a.par1=[...Array(8).keys()].map(i=>E('circle',{r:12,fill:'#7c3aed',stroke:'#fff','stroke-width':2},a.mal));
  a.par2=E('circle',{cx:210,cy:440,r:14,fill:'#7c3aed',stroke:'#fff','stroke-width':2},a.mal);a.x2=T(a.mal,250,420,'✗',{size:54,w:800,fill:'#fff'});
  T(a.mal,400,300,'🦟 טפיל המלריה',{size:28,w:800,fill:'#4c1d95'});},
pose0:()=>({cap:'',mut:0,fib:0,sic:0,cel:1,cap2:0,stk:0,mal:0,grow:0}),
beats:[cap(1,'בגן של ההמוגלובין: הקודון GAG מקודד חומצה גלוטמית (Glu).'),
  cap(2,'החלפה של בסיס אחד: GAG הופך ל-GTG, ובמקום Glu נכנסת ואלין (Val).'),{st:2,d:1.2,f:(p,k)=>{p.mut=k;}},
  cap(3,'מולקולות ההמוגלובין הפגום נדבקות זו לזו ויוצרות סיבים ארוכים.'),{st:3,d:1.6,f:(p,k)=>{p.mut=1;p.fib=k;}},
  cap(4,'הסיבים מעקמים את התא האדום לצורת חרמש.'),{st:4,d:1.6,f:(p,k)=>{p.mut=1;p.fib=1;p.sic=k;}},
  cap(5,'התאים החרמשיים נתקעים בכלי הדם הקטנים, והדם לא זורם.'),{st:5,d:.8,f:(p,k)=>{p.mut=1;p.fib=1;p.sic=1;p.cel=1-k;p.cap2=k;}},{st:5,d:1.4,dl:.3,f:(p,k)=>{p.stk=k;}},
  cap(6,'אצל נשא, טפיל המלריה מתקשה לגדול בתאים, ולכן הנשא מוגן.'),{st:6,d:.8,f:(p,k)=>{p.mut=1;p.cel=0;p.cap2=1-k;p.stk=1;p.mal=k;}},{st:6,d:2,dl:.3,f:(p,k)=>{p.grow=k;}}],
draw(a,p,Tm){a.cap(p.cap);
  a.cod.forEach((g,m)=>{if(m===1){g.firstChild.setAttribute('fill',p.mut>.5?BASE.T:BASE.A);setLines(g.lastChild,p.mut>.5?'T':'A',30);}});op(a.ring,p.mut);
  a.ch[5].set(p.mut>.5?'Val':'Glu',p.mut>.5);setLines(a.ch[5].t,'',1);setLines(a.chl,p.mut>.5?'Val':'Glu',28);a.chl.setAttribute('fill',p.mut>.5?'#15803d':'#b91c1c');
  mv(a.cell,400,440,1,p.cel);const s=p.sic;a.cOut.setAttribute('rx',150+20*s);a.cOut.setAttribute('ry',150-60*s);a.cIn.setAttribute('opacity',1-s);
  a.bite.setAttribute('cx',40+40*s);a.bite.setAttribute('cy',-70*s);a.bite.setAttribute('rx',s*150);a.bite.setAttribute('ry',s*110);
  a.hb.forEach((h,i)=>{const r=i%3,c=Math.floor(i/3);const fxx=-110+c*36+r*4,fyy=40+r*22-c*10;h.c.setAttribute('cx',lerp(h.x0,fxx,p.fib));h.c.setAttribute('cy',lerp(h.y0,fyy,p.fib));h.c.setAttribute('r',lerp(13,11,p.fib));});
  op(a.cap2,p.cap2);const tt=(Tm||0);a.flow.forEach((g,i)=>{let x=((i*90+tt*(1-p.stk)*120)%760)+30;if(p.stk>0)x=Math.min(x,300-i*8);mv(g,x,445+((i%3)-1)*55,1,1);});
  a.stuck.forEach((g,i)=>mv(g,lerp(-60,420+i*30,p.stk),400+i*45,1,p.stk,i*25));op(a.blk,p.stk);
  op(a.mal,p.mal);a.par1.forEach((c,i)=>{const n=1+Math.floor(p.grow*7.99);const an=i*0.9;c.setAttribute('cx',590+Math.cos(an)*55*(i?1:0));c.setAttribute('cy',440+Math.sin(an)*50*(i?1:0));op(c,i<n?1:0);});
  a.par2.setAttribute('r',14-6*p.grow);op(a.x2,p.grow);}
});

/* ---------- 5. אי-היפרדות (שקף חדש אחרי 30) ---------- */
const MP='#ec4899',MP2='#9d174d',FT='#0ea5e9';
function rod(p,col,t){const g=E('g',null,p);E('rect',{x:-11,y:-34,width:22,height:68,rx:11,fill:col,stroke:'#0f172a','stroke-width':2.5},g);E('rect',{x:-11,y:-4,width:22,height:6,fill:'#fff',opacity:.7},g);
  T(g,0,62,t||'21',{size:22,w:800,fill:'#0f172a',dir:'ltr'});return g;}
REG.nondis=mk({
init(sc,a){const s=root(sc);a.cap=caption(s);
  const circ=(x,y,r,f,st,t)=>{const g=E('g',null,s);E('circle',{cx:x,cy:y,r,fill:f,stroke:st,'stroke-width':4},g);if(t)a[t]=T(g,x,y+r+38,'',{size:28,w:800,fill:'#0f172a'});return g;};
  a.cell=circ(1080,330,140,'#fdf2f8','#be185d','cl');setLines(a.cl,'תא בשחלה: 46',28);
  a.gA=circ(680,210,95,'#fdf2f8','#be185d','gAl');a.gB=circ(680,470,95,'#fdf2f8','#be185d','gBl');
  a.exp=E('g',null,s);[[680,210],[680,470]].forEach(([x,y])=>{E('circle',{cx:x,cy:y,r:95,fill:'none',stroke:'#94a3b8','stroke-width':3,'stroke-dasharray':'8 8'},a.exp);});
  a.e1=rod(a.exp,MP);a.e2=rod(a.exp,MP2);mv(a.e1,680,200);mv(a.e2,680,460);T(a.exp,520,345,'הצפוי: כרומוזום 21 אחד בכל ביצית',{size:26,w:700,fill:'#475569'});
  a.arA=E('path',{d:'M940 280 L790 230',stroke:'#334155','stroke-width':5,'marker-end':'url(#ndA)'},s);a.arB=E('path',{d:'M940 380 L790 450',stroke:'#334155','stroke-width':5,'marker-end':'url(#ndA)'},s);
  a.sp=E('g',null,s);E('ellipse',{cx:0,cy:0,rx:40,ry:30,fill:'#e0f2fe',stroke:'#0369a1','stroke-width':4},a.sp);E('path',{d:'M38 0 C80 -20 110 20 150 0',fill:'none',stroke:'#0369a1','stroke-width':4},a.sp);
  a.spr=rod(a.sp,FT);a.spr.setAttribute('transform','translate(0 -2) scale(.6)');a.spl=T(a.sp,40,80,'זרע: 23',{size:26,w:800,fill:'#0f172a'});
  a.zy=circ(290,330,140,'#f0f9ff','#0369a1','zl');a.q=T(a.zy,290,350,'?',{size:110,w:800,fill:'#0369a1'});
  a.r1=rod(s,MP);a.r2=rod(s,MP2);a.r3=rod(s,FT);a.rx=rod(s,FT,'X');
  T(s,1080,262,'+ עוד 22 זוגות',{size:24,w:700,fill:'#64748b'});
  a.res=T(s,290,580,'',{size:30,w:800,fill:'#b91c1c'});
  const d=E('defs',null,s);const m=E('marker',{id:'ndA',viewBox:'0 0 10 10',refX:5,refY:5,markerWidth:4,markerHeight:4,orient:'auto'},d);E('path',{d:'M0 0L10 5L0 10z',fill:'#334155'},m);},
pose0:()=>({cap:'',exp:0,mei:0,cnt:0,sp:0,fer:0,ans:0,b:0,sx:0}),
beats:[cap(1,'תא בשחלה: זוג כרומוזומים 21 (ועוד 22 זוגות). בסך הכל 46 כרומוזומים.'),
  cap(2,'במיוזה כל זוג אמור להיפרד: כרומוזום 21 אחד לכל ביצית.'),{st:2,d:1,f:(p,k)=>{p.exp=k;}},
  cap(3,'אבל כאן הזוג לא נפרד: ביצית אחת קיבלה שני כרומוזומי 21, והשנייה אף אחד.'),{st:3,d:.5,f:(p,k)=>{p.exp=1-k;}},{st:3,d:1.6,f:(p,k)=>{p.mei=k;}},{st:3,d:.6,dl:1.2,f:(p,k)=>{p.cnt=k;}},
  cap(4,'זרע תקין (23 כרומוזומים) מפרה את הביצית עם 24. כמה כרומוזומים יהיו לעובר?'),{st:4,d:1.4,f:(p,k)=>{p.sp=k;}},
  cap(5,'23 + 24 = 47 כרומוזומים: שלושה כרומוזומי 21. זו תסמונת דאון.'),{st:5,d:1.2,f:(p,k)=>{p.sp=1;p.fer=k;}},{st:5,d:.6,dl:1,f:(p,k)=>{p.ans=k;}},
  cap(6,'ומה עם הביצית שחסר בה 21? 22 + 23 = 45. עובר כזה בדרך כלל לא מתפתח.'),{st:6,d:1.2,f:(p,k)=>{p.sp=1;p.fer=1;p.ans=1;p.b=k;}},
  cap(7,'אותה טעות בזוג המין: ביצית בלי X, וזרע עם X. לעובר 45 כרומוזומים ו-X אחד: תסמונת טרנר.'),{st:7,d:1.2,f:(p,k)=>{p.b=1;p.sx=k;}}],
draw(a,p){a.cap(p.cap);op(a.exp,p.exp);op(a.arA,Math.max(p.exp,p.mei));op(a.arB,Math.max(p.exp,p.mei));
  const m=p.mei,f=p.fer,b=p.b;
  /* כרומוזומי האם: בתא, אחר כך שניהם בביצית העליונה, ואז בעובר */
  const zx=290,zy=330;
  const pr=(x0,y0,x1,y1,x2,y2)=>({x:f<=0?lerp(x0,x1,m):lerp(x1,x2,f),y:f<=0?lerp(y0,y1,m):lerp(y1,y2,f)});
  const q1=pr(1060,330,665,210,zx-40,zy),q2=pr(1100,330,695,210,zx,zy);
  const bf=1-b;mv(a.r1,q1.x,q1.y,1,bf);mv(a.r2,q2.x,q2.y,1,bf);
  setLines(a.gAl,p.cnt>.5?'ביצית: 24':'',28);setLines(a.gBl,p.cnt>.5?'ביצית: 22':'',28);const gv=Math.max(p.exp,p.mei);op(a.gA,gv);op(a.gB,gv);
  const spx=lerp(980,560,p.sp),spy=lerp(560,330,p.sp);mv(a.sp,lerp(spx,zx+60,f),lerp(spy,zy,f),1,(1-f*0.999)*Math.max(p.sp,.001)*(p.sp>0?1:0));
  mv(a.r3,lerp(spx,zx+40,f),lerp(spy,zy,f),1,f*(1-p.sx));mv(a.rx,zx+40,zy,1,p.sx);
  op(a.q,1-f);setLines(a.zl,f>.5?(p.sx>.5?'עובר: 45, X אחד':b>.5?'עובר: 45':'עובר: 47'):'',28);
  setLines(a.res,p.ans>.5?(p.sx>.5?'תסמונת טרנר':b>.5?'✗ בדרך כלל לא מתפתח':'תסמונת דאון'):'',30);op(a.res,p.ans);}
});

/* ---------- 6. גרף שכיחות דאון לפי גיל האם (שקף 32) ---------- */
REG.dbars=mk({
init(sc,a){const s=root(sc,'0 0 540 220');T(s,270,26,'לידות עם תסמונת דאון, מתוך 10,000',{size:24,w:800,fill:'#334155'});
  E('line',{x1:60,y1:186,x2:520,y2:186,stroke:'#334155','stroke-width':3},s);
  a.b=[[25,7],[30,11],[35,25],[40,111]].map(([age,v],i)=>{const x=110+i*115;const r=E('rect',{x:x-34,width:68,rx:8,fill:i===2?'#dc2626':'#7c3aed'},s);
    T(s,x,212,'גיל '+age,{size:24,w:800,fill:'#0f172a'});const t=T(s,x,0,String(v),{size:24,w:800,fill:'#0f172a',dir:'ltr'});return{r,t,v};});},
pose0:()=>({g:0}),beats:[{st:2,d:1.6,f:(p,k)=>{p.g=k;}}],
draw(a,p){a.b.forEach((b,i)=>{const k=stg(p.g,i,4,.4),h=Math.max(1,b.v/111*118*k);b.r.setAttribute('y',186-h);b.r.setAttribute('height',h);b.t.setAttribute('y',180-h);op(b.t,k);});}
});

/* ---------- 7. ארבעה שינויים במבנה (שקף 36) ---------- */
const BAND=[['א','#93c5fd'],['ב','#fde68a'],['ג','#f87171'],['ד','#86efac'],['ה','#c4b5fd']],BAND2=[['ו','#fdba74'],['ז','#67e8f9'],['ח','#d9f99d'],['ט','#fbcfe8']];
const BH=44,BY=120;
function chromo(p,bands){const g=E('g',null,p);const o={g,b:{}};bands.forEach(([t,c],i)=>{const bg=E('g',null,g);E('rect',{x:-26,y:-BH/2,width:52,height:BH,rx:i===0||i===bands.length-1?18:4,fill:c,stroke:'#334155','stroke-width':2.5},bg);
    T(bg,0,9,t,{size:26,w:800,fill:'#0f172a'});o.b[t]=bg;});return o;}
const STR=[{x:1090,t:'חֶסֶר',d:['קטע מן הכרומוזום','חסר'],c:'#dc2626'},{x:790,t:'הכפלה',d:['קטע מן הכרומוזום','מופיע פעמיים'],c:'#b45309'},{x:490,t:'היפוך',d:['קטע מן הכרומוזום','נחתך והתחבר הפוך'],c:'#0369a1'},{x:180,t:'החלפה',d:['החלפת מקטעים בין','כרומוזומים שונים'],c:'#7c3aed'}];
REG.struct=mk({
init(sc,a){const s=root(sc,'0 0 1250 520');
  a.p=STR.map((q,i)=>{const g=E('g',null,s);E('rect',{x:q.x-140,y:20,width:280,height:490,rx:20,fill:'#f8fafc',stroke:'#e2e8f0','stroke-width':2},g);
    const l=E('g',null,g);T(l,q.x,410,q.t,{size:32,w:800,fill:q.c});T(l,q.x,446,q.d,{size:25,w:700,fill:'#0f172a'});
    const c1=chromo(g,BAND);const c2=i===2?null:null;const ex=i===3?chromo(g,BAND2):null;const dup=i===1?chromo(g,[['ג','#f87171']]):null;
    return{g,l,c1,ex,dup};});},
pose0:()=>({k:[0,0,0,0]}),
beats:[0,1,2,3].map(i=>({st:i+2,d:1.8,f:(p,k)=>{p.k[i]=k;}})),
draw(a,p){a.p.forEach((P,i)=>{const k=p.k[i],x=STR[i].x+(i===3?-50:0);op(P.l,k);P.g.setAttribute('opacity',(.45+.55*Math.min(1,k*3)).toFixed(2));
    const y=j=>BY+j*BH;
    if(i===0){['א','ב'].forEach((t,j)=>mv(P.c1.b[t],x,y(j)+BH*k*.5));mv(P.c1.b['ג'],x+90*k,y(2),1-k*.3,1-k,k*30);['ד','ה'].forEach((t,j)=>mv(P.c1.b[t],x,y(j+3)-BH*k+BH*k*.5));}
    if(i===1){['א','ב','ג'].forEach((t,j)=>mv(P.c1.b[t],x,y(j)-BH*k*.5));mv(P.dup.b['ג'],x,y(3)-BH*k*.5,1,k);['ד','ה'].forEach((t,j)=>mv(P.c1.b[t],x,y(j+3)+BH*k*.5));}
    if(i===2){['א','ב','ה'].forEach(t=>{const j=BAND.findIndex(b=>b[0]===t);mv(P.c1.b[t],x,y(j));});const a1=Math.PI*k;
      mv(P.c1.b['ג'],x-38*Math.sin(a1),y(2)+BH*k,1,1,180*k);mv(P.c1.b['ד'],x+38*Math.sin(a1),y(3)-BH*k,1,1,180*k);}
    if(i===3){const x2=x+100;BAND.forEach(([t],j)=>{if(j<3)mv(P.c1.b[t],x,y(j));});BAND2.forEach(([t],j)=>{if(j<2)mv(P.ex.b[t],x2,y(j));});
      mv(P.c1.b['ד'],lerp(x,x2,k),y(3)-BH*Math.sin(Math.PI*k)*.6+(-BH)*k,1,1);mv(P.c1.b['ה'],lerp(x,x2,k),y(4)-BH*Math.sin(Math.PI*k)*.6+(-BH)*k,1,1);
      mv(P.ex.b['ח'],lerp(x2,x,k),y(2)+BH*Math.sin(Math.PI*k)*.6+BH*k,1,1);mv(P.ex.b['ט'],lerp(x2,x,k),y(3)+BH*Math.sin(Math.PI*k)*.6+BH*k,1,1);}});}
});

/* ---------- 8. איך מוטגן יוצר מוטציה (שקף חדש אחרי 45) ---------- */
const MPX=[1040,630,215];
REG.mutagen=mk({
init(sc,a){const s=root(sc);a.cap=caption(s);
  const head=(x,t,c)=>{E('rect',{x:x-195,y:80,width:390,height:540,rx:20,fill:'#f8fafc',stroke:'#e2e8f0','stroke-width':2},s);T(s,x,122,t,{size:30,w:800,fill:c});};
  head(MPX[0],'☀️ קרינת UV','#b45309');head(MPX[1],'☢️ קרינת רנטגן','#0369a1');head(MPX[2],'🚬 חומר מעשן הסיגריות','#b91c1c');
  const pair=(g,x,y,t,b)=>{const top=[...t].map((ch,i)=>{const q=tile(g,ch,40,44,24);mv(q,x-120+i*48,y);return q;});const bot=[...b].map((ch,i)=>{const q=tile(g,ch,40,44,24);mv(q,x-120+i*48,y+58);return q;});
    const l1=E('line',{x1:x-150,y1:y-26,x2:x+150,y2:y-26,stroke:'#64748b','stroke-width':4},g);const l2=E('line',{x1:x-150,y1:y+84,x2:x+150,y2:y+84,stroke:'#64748b','stroke-width':4},g);return{top,bot,l1,l2};};
  /* UV */
  a.uv=E('g',null,s);a.uvp=pair(a.uv,MPX[0],230,'GTTACA','CAATGT');a.sun=T(a.uv,MPX[0]+120,190,'☀️',{size:46});a.ray=E('path',{d:`M${MPX[0]+100} 196 l-20 10 l14 6 l-22 12`,fill:'none',stroke:'#f59e0b','stroke-width':5},a.uv);
  a.dim=E('rect',{x:MPX[0]-120+48-6,y:230-24,width:60,height:12,rx:6,fill:'#dc2626'},a.uv);
  a.uvn=E('g',null,s);T(a.uvn,MPX[0],420,'בשכפול נוצר גדיל חדש:',{size:24,w:700,fill:'#334155'});a.uvnew=[...'CAGTGT'].map((ch,i)=>{const q=tile(a.uvn,ch,40,44,24);mv(q,MPX[0]-120+i*48,470);return q;});
  a.uvr=E('rect',{x:MPX[0]-120+96-24,y:446,width:48,height:48,rx:9,fill:'none',stroke:'#dc2626','stroke-width':5},a.uvn);T(a.uvn,MPX[0],540,['במקום A נכנס G:','מוטציה!'],{size:26,w:800,fill:'#b91c1c'});
  /* רנטגן */
  a.xr=E('g',null,s);a.xL=E('g',null,a.xr);a.xR=E('g',null,a.xr);a.xpL=pair(a.xL,MPX[1],230,'ACG','TGC');a.xpR=pair(a.xR,MPX[1]+144,230,'TAC','ATG');
  a.bolt=E('path',{d:`M${MPX[1]+20} 160 l-26 40 l22 0 l-26 44`,fill:'none',stroke:'#0369a1','stroke-width':6,'stroke-linejoin':'round'},a.xr);
  a.xc=E('g',null,s);a.xc1=E('rect',{x:MPX[1]-80,y:420,width:160,height:34,rx:17,fill:'#93c5fd',stroke:'#1d4ed8','stroke-width':3},a.xc);
  a.xc2=E('rect',{x:MPX[1],y:420,width:80,height:34,rx:17,fill:'#93c5fd',stroke:'#1d4ed8','stroke-width':3},a.xc);T(a.xc,MPX[1],520,['שני הגדילים נשברו:','הכרומוזום נשבר'],{size:26,w:800,fill:'#1e3a8a'});
  /* חומר כימי */
  a.ch=E('g',null,s);a.chp=pair(a.ch,MPX[2],230,'CGATTC','GCTAAG');
  a.mol=E('g',null,a.ch);E('path',{d:'M0 -22 L19 -11 L19 11 L0 22 L-19 11 L-19 -11Z',fill:'#44403c',stroke:'#0f172a','stroke-width':3},a.mol);
  a.star=T(a.ch,MPX[2]-72+14,222,'*',{size:34,w:800,fill:'#fff'});
  a.chn=E('g',null,s);T(a.chn,MPX[2],420,'אחרי שכפול:',{size:24,w:700,fill:'#334155'});
  a.chA=tile(a.chn,'A',44,48,26);a.chT=tile(a.chn,'T',44,48,26);mv(a.chA,MPX[2]-30,470);mv(a.chT,MPX[2]+30,470);T(a.chn,MPX[2],545,['במקום G-C יש A-T:','שינוי קבוע'],{size:26,w:800,fill:'#b91c1c'});},
pose0:()=>({cap:'',uv:0,dim:0,uvn:0,xr:0,brk:0,xc:0,mol:0,mis:0,chn:0}),
beats:[cap(1,'שלושה מוטגנים, שלוש דרכים לשנות את ה-DNA.'),
  cap(2,'קרינת UV פוגעת בשני בסיסי T שכנים.'),{st:2,d:1.2,f:(p,k)=>{p.uv=k;}},
  cap(3,'שני ה-T נקשרים זה לזה, והסליל מתעקם.'),{st:3,d:1.2,f:(p,k)=>{p.uv=1;p.dim=k;}},
  cap(4,'בשכפול, מול הקטע המעוות נכנס בסיס שגוי: מוטציה.'),{st:4,d:1.2,f:(p,k)=>{p.dim=1;p.uvn=k;}},
  cap(5,'קרינת רנטגן חזקה פוגעת ב-DNA...'),{st:5,d:1,f:(p,k)=>{p.xr=k;}},
  cap(6,'...ושוברת את שני הגדילים. כך כרומוזום שלם יכול להישבר.'),{st:6,d:1.4,f:(p,k)=>{p.xr=1;p.brk=k;}},{st:6,d:1,dl:.6,f:(p,k)=>{p.xc=k;}},
  cap(7,'חומר מהעשן נקשר לבסיס G ומשנה את המבנה שלו.'),{st:7,d:1.4,f:(p,k)=>{p.mol=k;}},
  cap(8,'ה-G המשונה מזדווג לא נכון: מולו נכנס T במקום C.'),{st:8,d:1.2,f:(p,k)=>{p.mol=1;p.mis=k;}},
  cap(9,'אחרי שכפול נוסף, השינוי קבוע: מוטציה.'),{st:9,d:1.2,f:(p,k)=>{p.mis=1;p.chn=k;}}],
draw(a,p){a.cap(p.cap);
  mv(a.sun,0,0,1,p.uv);op(a.ray,p.uv*(1-p.dim*.6));op(a.dim,p.dim);a.uvp.top.forEach((q,i)=>mv(q,MPX[0]-120+i*48+(i===1?8*p.dim:i===2?-8*p.dim:0),230-(i===1||i===2?14*p.dim:0)));op(a.uvn,p.uvn);
  op(a.bolt,p.xr*(1-p.brk));a.xL.setAttribute('transform',`translate(${-28*p.brk} ${18*p.brk}) rotate(${-6*p.brk} ${MPX[1]} 260)`);a.xR.setAttribute('transform',`translate(${28*p.brk} ${-18*p.brk}) rotate(${6*p.brk} ${MPX[1]+144} 260)`);
  op(a.xc,p.xc);a.xc1.setAttribute('width',80);a.xc1.setAttribute('x',MPX[1]-80-20*p.xc);a.xc2.setAttribute('x',MPX[1]+20*p.xc);
  mv(a.mol,lerp(MPX[2]+150,MPX[2]-72,p.mol),lerp(160,190,p.mol),1,p.mol);op(a.star,p.mol);
  const g=a.chp.top[1];g.firstChild.setAttribute('stroke',p.mol>.5?'#0f172a':'none');g.firstChild.setAttribute('stroke-width',4);
  const b=a.chp.bot[1];b.firstChild.setAttribute('fill',p.mis>.5?BASE.T:BASE.C);setLines(b.lastChild,p.mis>.5?'T':'C',24);
  op(a.chn,p.chn);}
});

/* ---------- 9. בתא גוף או בתא מין? (שקף חדש אחרי 46) ---------- */
function person(p,x,y,sc,fill){const g=E('g',null,p);E('circle',{cx:0,cy:-150,r:46,fill,stroke:'#64748b','stroke-width':4},g);
  E('path',{d:'M-60 -96 Q0 -112 60 -96 L78 40 L44 40 L40 170 L6 170 L0 60 L-6 170 L-40 170 L-44 40 L-78 40Z',fill,stroke:'#64748b','stroke-width':4},g);mv(g,x,y,sc);return g;}
REG.soma=mk({
init(sc,a){const s=root(sc);a.cap=caption(s);
  a.par=person(s,330,370,1.15,'#e2e8f0');T(s,330,628,'הורה',{size:28,w:800,fill:'#334155'});
  const zoom=(x,y,lx,ly,t)=>{const g=E('g',null,s);E('line',{x1:lx,y1:ly,x2:x,y2:y,stroke:'#94a3b8','stroke-width':3,'stroke-dasharray':'6 6'},g);E('circle',{cx:x,cy:y,r:74,fill:'#fff',stroke:'#475569','stroke-width':4},g);T(g,x,y-86,t,{size:26,w:800,fill:'#0f172a'});return g;};
  a.zs=zoom(110,230,265,300,'תא עור');a.zg=zoom(110,470,320,420,'תא ביצית');
  a.skin=[...Array(7).keys()].map(i=>{const g=E('g',null,a.zs);const an=i?i*Math.PI/3:0,r=i?40:0;E('circle',{cx:0,cy:0,r:20,fill:'#fde7c8',stroke:'#b45309','stroke-width':3},g);
    const d=E('circle',{cx:0,cy:0,r:7,fill:'#dc2626'},g);mv(g,110+Math.cos(an)*r,230+Math.sin(an)*r);return{g,d};});
  a.egg=E('g',null,a.zg);E('circle',{cx:110,cy:470,r:44,fill:'#fdf2f8',stroke:'#be185d','stroke-width':4},a.egg);E('circle',{cx:110,cy:470,r:16,fill:'#f9a8d4'},a.egg);a.eggd=E('circle',{cx:122,cy:462,r:9,fill:'#dc2626'},a.egg);
  a.sun=T(s,190,140,'☀️',{size:56});
  a.kid=E('g',null,s);a.kidc=[];const cell=(x,y)=>{const g=E('g',null,a.kid);E('circle',{cx:x,cy:y,r:15,fill:'#e0f2fe',stroke:'#0369a1','stroke-width':2.5},g);const d=E('circle',{cx:x+3,cy:y-2,r:6,fill:'#dc2626'},g);a.kidc.push(d);};
  for(let i=0;i<10;i++){const an=i/10*Math.PI*2;cell(960+Math.cos(an)*36,250+Math.sin(an)*36);}cell(960,250);
  for(let r=0;r<6;r++)for(let c=0;c<5;c++)cell(900+c*30,322+r*32);for(let r=0;r<4;r++){cell(915,520+r*30);cell(1005,520+r*30);}
  a.kidl=T(a.kid,1110,410,'הילד',{size:28,w:800,fill:'#334155'});a.ar=E('path',{d:'M520 360 H800',stroke:'#334155','stroke-width':5,'marker-end':'url(#soA)'},s);
  a.kt=T(s,960,190,'',{size:28,w:800,fill:'#b91c1c'});
  const d=E('defs',null,s);const m=E('marker',{id:'soA',viewBox:'0 0 10 10',refX:5,refY:5,markerWidth:4,markerHeight:4,orient:'auto'},d);E('path',{d:'M0 0L10 5L0 10z',fill:'#334155'},m);},
pose0:()=>({cap:'',uv:0,m1:0,div:0,kid:0,m2:0,all:0}),
beats:[cap(1,'בגוף יש תאי גוף (כמו תאי עור), ויש תאי מין (ביצית או זרע).'),
  cap(2,'השמש גרמה למוטציה בתא עור אחד.'),{st:2,d:1,f:(p,k)=>{p.uv=k;}},{st:2,d:.6,dl:.6,f:(p,k)=>{p.m1=k;}},
  cap(3,'התא מתחלק, וכל התאים שנוצרים ממנו נושאים את המוטציה. אבל רק בעור, ורק במקום הזה.'),{st:3,d:1.6,f:(p,k)=>{p.uv=0;p.m1=1;p.div=k;}},
  cap(4,'לילדים היא לא עוברת: תאי העור לא יוצרים ביציות או זרע.'),{st:4,d:1.2,f:(p,k)=>{p.kid=k;}},
  cap(5,'ומה אם המוטציה נמצאת בתא ביצית?'),{st:5,d:1,f:(p,k)=>{p.kid=1;p.m2=k;}},
  cap(6,'כל תא בגוף הילד נוצר מהביצית המופרית, ולכן בכל התאים שלו יש את המוטציה.'),{st:6,d:1.6,f:(p,k)=>{p.m2=1;p.all=k;}}],
draw(a,p){a.cap(p.cap);op(a.sun,p.uv);a.skin.forEach((c,i)=>{op(c.g,i?p.div:1);op(c.d,i?p.div:p.m1);});op(a.eggd,p.m2);
  op(a.kid,p.kid);op(a.ar,p.kid);a.kidc.forEach((d,i)=>op(d,stg(p.all,i,a.kidc.length,.2)));setLines(a.kt,p.all>.5?'המוטציה בכל התאים':p.kid>.5&&p.m2<.5?'אין מוטציה':'',28);
  a.kt.setAttribute('fill',p.all>.5?'#b91c1c':'#15803d');}
});

/* ---------- תצוגה מקדימה לשקפי המעבדות ---------- */
const GENE='ATGGCATACAAGTGGCTTTAA';
REG.labprev=mk({
init(sc,a){const s=root(sc,'0 0 760 420');T(s,380,48,'הגן',{size:28,w:800,fill:'#334155'});
  [...GENE].forEach((ch,i)=>{const x=40+i*32+Math.floor(i/3)*8;const q=tile(s,ch,30,38,22);mv(q,x,100);if(i===7){E('rect',{x:x-19,y:77,width:38,height:46,rx:8,fill:'none',stroke:'#f59e0b','stroke-width':4},s);}});
  T(s,380,190,'החלבון',{size:28,w:800,fill:'#334155'});E('line',{x1:110,y1:250,x2:650,y2:250,stroke:'#334155','stroke-width':4},s);
  ['Met','Ala','Tyr','Lys','Trp','Leu'].forEach((x,j)=>{const b=bead(s,32,20);mv(b.g,155+j*90,250);b.set(x,false);});
  T(s,380,345,'👆 לוחצים על בסיס... ומה יקרה לחלבון? 🤔',{size:30,w:800,fill:'#4338ca'});},
pose0:()=>({}),beats:[],draw(){}
});
function karyo(p,type,x0,y0,W){/* קריוטיפ מצויר: type = XX, XY, T21, X, XXY */
  const g=E('g',null,p);const rows=[[1,2,3,4,5],[6,7,8,9,10,11,12],[13,14,15,16,17,18],[19,20,21,22,'S']];const len=n=>n==='S'?0:Math.round(120-(n-1)*4.3);
  const sc=W/760;let y=y0;rows.forEach((row,ri)=>{const n=row.length,step=760/n;let maxL=0;
    row.forEach((c,ci)=>{const cx=x0+(ci+.5)*step*sc;let chs=[];
      if(c==='S'){chs=type==='XY'||type==='T21'?['X','Y']:type==='X'?['X']:type==='XXY'?['X','X','Y']:['X','X'];}
      else chs=c===21&&type==='T21'?[21,21,21]:[c,c];
      chs.forEach((q,k)=>{const L=(q==='X'?92:q==='Y'?36:len(q))*sc*.8,w=12*sc*1.4;maxL=Math.max(maxL,L);const xx=cx+(k-(chs.length-1)/2)*w*1.5;
        E('rect',{x:xx-w/2,y,width:w,height:L,rx:w/2,fill:q==='X'||q==='Y'?'#c4b5fd':'#cbd5e1',stroke:'#334155','stroke-width':1.6},g);
        E('rect',{x:xx-w/2,y:y+L*.3,width:w,height:L*.08,fill:'#64748b'},g);E('rect',{x:xx-w/2,y:y+L*.65,width:w,height:L*.06,fill:'#64748b'},g);});
      T(g,cx,y+(c==='S'?100:len(c))*sc*.8+26*sc+8,c==='S'?'מין':String(c),{size:Math.max(16,22*sc),w:800,fill:'#334155',dir:'ltr'});});
    y+=(ri===0?120:ri===1?100:ri===2?80:100)*sc*.8+50*sc;});
  return g;}
window.MUTK={karyo,bead,tile,T,E,mv,op,aac,CODE:CODEM,BASE};
REG.karyprev=mk({
init(sc,a){const s=root(sc,'0 0 760 500');karyo(s,'T21',0,20,760);E('circle',{cx:380,cy:428,r:58,fill:'none',stroke:'#f59e0b','stroke-width':6},s);
  E('line',{x1:421,y1:469,x2:460,y2:498,stroke:'#f59e0b','stroke-width':10,'stroke-linecap':'round'},s);},
pose0:()=>({}),beats:[],draw(){}
});

window.ANIM={REG};
})();
