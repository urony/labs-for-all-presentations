window.__deck={S:function(){return[]},cur:0,editing:false,go:function(){},next:function(){},show:function(){}};window.Deck={cleaners:[],component:function(){}};
;
window.KIT={"labsUrl": "https://urony.github.io/labs-for-all-presentations/ecology-intro", "labsLive": [], "title": "מבוא לאקולוגיה", "stations": [{"name": "מי במקום הנכון?", "icon": "🦒", "color": "#b45309"}, {"name": "רמות ארגון ומגוון ביולוגי", "icon": "🌍", "color": "#0f766e"}, {"name": "גורמים ביוטיים וא־ביוטיים", "icon": "🌿", "color": "#15803d"}, {"name": "גורם מגביל וכושר נשיאה", "icon": "⚖️", "color": "#6d28d9"}, {"name": "סרטון ומהבגרות באהבה", "icon": "🎓", "color": "#c0102a"}], "glossary": [["אקולוגיה", "Ecology", "הענף בביולוגיה החוקר את יחסי הגומלין בין אורגניזמים לסביבתם ובינם לבין עצמם, הקובעים את התפוצה והשפע שלהם.", []], ["אוכלוסייה", "Population", "אורגניזמים מאותו מין, שחיים באותו אזור ומקיימים יחסי גומלין (רבייה, תחרות).", ["אוכלוסיות"]], ["חברה", "Community", "כל האוכלוסיות ממינים שונים שחיות יחד באותה מערכת אקולוגית.", []], ["מערכת אקולוגית", "Ecosystem", "סביבה שמקיימת את עצמה בלי חומרים מבחוץ, פרט למים ולאנרגיית השמש. כוללת גורמים ביוטיים וא־ביוטיים.", ["מערכות אקולוגיות"]], ["ביוספרה", "Biosphere", "כל המקומות בכדור הארץ שבהם מתקיימים חיים.", []], ["מגוון ביולוגי", "Biodiversity", "השונות בעולם החי: מגוון בתי גידול, מינים, פרטים באוכלוסייה ומגוון גנטי.", ["המגוון הביולוגי"]], ["גורם ביוטי", "Biotic factor", "מרכיב בבית הגידול שמקורו ביצורים חיים.", ["גורמים ביוטיים"]], ["גורם א־ביוטי", "Abiotic factor", "מרכיב של הסביבה הדוממת: אור, טמפרטורה, מים, מינרלים.", ["גורמים א־ביוטיים", "גורמים א-ביוטיים"]], ["תנאי", "Condition", "מאפיין כימי או פיזיקלי של הסביבה, שמשפיע על תהליכים באורגניזם ואינו נצרך.", ["תנאים"]], ["משאב", "Resource", "מרכיב בסביבה שנצרך על ידי אורגניזמים, ולכן כמותו פוחתת.", ["משאבים"]], ["גורם מגביל", "Limiting factor", "הגורם שנמצא במחסור ומגביל את קצב התהליך או את גודל האוכלוסייה.", ["גורמים מגבילים"]], ["כושר נשיאה", "Carrying capacity", "מספר הפרטים המרבי של מין מסוים שבית הגידול יכול לקיים לאורך זמן.", ["כושר הנשיאה"]], ["אוכלוסייה בשיווי משקל", "Population equilibrium", "אוכלוסייה שגודלה והרכבה יציבים לאורך זמן, עם תנודות קטנות.", []], ["מין אנדמי", "Endemic species", "מין מקומי המתקיים באזור גאוגרפי אחד בלבד.", ["אנדמי"]]]};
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
function closeZoom(){let r=false;['tzoom','tstory','tqr','twhen'].forEach(i=>{const z=document.getElementById(i);if(z){z.remove();r=true;}});return r;}
function overlay(id,html){closeZoom();const z=document.createElement('div');z.id=id;z.dataset.runtime='1';z.innerHTML=html;
  z.onclick=ev=>{ev.stopPropagation();if(ev.target.closest('a'))return;if(id==='tstory'&&ev.target.classList.contains('sx-p')){z.classList.toggle('big');return;}z.remove();};stage.appendChild(z);return z;}
/* סיפור בכרטיס גדול, QR גדול לסריקה, והגדלת תרשים SVG */
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-story],[data-qr],[data-zoomsvg]');if(!b||(D()&&D().editing))return;
  if(b.classList.contains('f')&&!b.classList.contains('on'))return;e.stopPropagation();e.preventDefault();b.blur();const s=b.closest('section');
  if(b.dataset.story)overlay('tstory','<div class="card">'+s.querySelector('.storyx[data-k="'+b.dataset.story+'"]').innerHTML+'</div>');
  else if(b.dataset.zoomsvg)overlay('tzoom',s.querySelector(b.dataset.zoomsvg).innerHTML+'<p>לחיצה בכל מקום סוגרת.</p>');
  else{const q=qrcode(0,'M');q.addData(b.dataset.qr);q.make();overlay('tqr','<div class="card"><h3>📱 '+b.dataset.qrt+'</h3><p>סרקו במצלמת הטלפון ובדקו את טביעת הרגל שלכם</p>'+q.createSvgTag({cellSize:4,margin:12,scalable:true})+'<a href="'+b.dataset.qr+'" target="_blank" rel="noopener">'+b.dataset.qr+'</a></div>');}},true);
stage.addEventListener('click',e=>{const f=e.target.closest&&e.target.closest('.zoomable,img.zoomme');if(!f||(D()&&D().editing))return;
  if(f.classList.contains('f')&&!f.classList.contains('on'))return;
  e.stopPropagation();const z=document.createElement('div');z.id='tzoom';z.dataset.runtime='1';
  z.innerHTML='<img src="'+(f.dataset.z||(f.querySelector('img')||f).src)+'" alt=""><p>לחיצה בכל מקום סוגרת.</p>';
  z.onclick=ev=>{ev.stopPropagation();z.remove();};stage.appendChild(z);},true);
window.addEventListener('keydown',e=>{if(document.querySelector('#tzoom,#tstory,#tqr,#twhen')&&['Escape','ArrowLeft','ArrowRight',' ','PageDown','PageUp','Enter'].includes(e.key)){closeZoom();e.preventDefault();e.stopImmediatePropagation();}},true);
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

/* ===== סבב הערות 11.12.2026 ===== */
/* "בואו נלמד על האדם": מעבר לשקף הבא */
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gonext]');if(!b||(D()&&D().editing))return;e.stopPropagation();e.preventDefault();b.blur();D().show(D().cur+1);},true);
/* מחיאות כפיים בשקפי סיום: צליל שנוצר בדפדפן (בלי קובץ ובלי אינטרנט) */
let AC=null;
function applause(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const sr=AC.sampleRate,dur=4.2,buf=AC.createBuffer(2,Math.floor(sr*dur),sr);
  for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);const n=520;
    for(let k=0;k<n;k++){const t=Math.random()*dur;const env=Math.min(1,t/.35)*Math.min(1,(dur-t)/1.6);if(Math.random()>env)continue;
      const i0=Math.floor(t*sr),len=Math.floor(sr*(.012+Math.random()*.02)),amp=.25+Math.random()*.35;
      for(let i=0;i<len&&i0+i<d.length;i++)d[i0+i]+=(Math.random()*2-1)*amp*Math.exp(-i/(len*.28));}}
  const src=AC.createBufferSource();src.buffer=buf;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1700;bp.Q.value=.6;
  const g=AC.createGain();g.gain.value=.9;src.connect(bp);bp.connect(g);g.connect(AC.destination);src.start();}catch(err){}}
stage.addEventListener('deck:slide',()=>requestAnimationFrame(()=>{const s=stage.querySelector('section.slide.active');if(s&&s.querySelector('.applause')&&!(D()&&D().editing))applause();}));
/* מי חי מתי: ציר זמן שאפשר להזיז (במקום מעבדה) */
const SPW=[['ארדיפיתקוס רמידוס',4.5,4.3,'#a16207'],['אוסטרלופיתקוס אפרנסיס',3.9,2.9,'#b45309'],['פארנתרופוס',2.7,1.2,'#78716c'],['הומו הביליס',2.3,1.4,'#c2410c'],
  ['הומו ארקטוס',2.0,.11,'#dc2626'],['ניאנדרטלים',.4,.04,'#7c3aed'],['הומו פלורסיינסיס',.1,.05,'#0891b2'],['הומו סאפיאנס',.3,0,'#15803d']];
function openWhen(){closeZoom();const z=document.createElement('div');z.id='twhen';z.dataset.runtime='1';
  z.innerHTML='<div class="card"><div class="wtop"><h3>⏳ מי חי מתי? גררו את הקו הצהוב</h3><button class="wz">🔍 זום: חצי מיליון השנים האחרונות</button><button class="wx">✕</button></div><svg viewBox="0 0 1180 560"></svg><p class="wnow"></p></div>';
  stage.appendChild(z);const sv=z.querySelector('svg'),now=z.querySelector('.wnow');let max=4.6,t=2.0;const NS='http://www.w3.org/2000/svg';
  const el=(n,a,p,tx)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(tx!=null)e.textContent=tx;(p||sv).appendChild(e);return e;};
  const X0=40,X1=1140,x=m=>X1-(m/max)*(X1-X0),inv=px=>Math.max(0,Math.min(max,(X1-px)/(X1-X0)*max));
  let bars=[],line,lab;
  const draw=()=>{sv.innerHTML='';bars=[];
    el('line',{x1:X0,y1:500,x2:X1,y2:500,stroke:'#475569','stroke-width':3});
    const step=max>1?1:.1;for(let m=0;m<=max+1e-9;m+=step){el('line',{x1:x(m),y1:494,x2:x(m),y2:506,stroke:'#475569','stroke-width':3});el('text',{x:x(m),y:536,'font-size':24,'text-anchor':'middle',fill:'#475569','font-weight':700},null,m===0?'היום':max>1?String(Math.round(m)):String(Math.round(m*1000)));}
    el('text',{x:X1,y:470,'font-size':24,'text-anchor':'end',fill:'#475569','font-weight':700,direction:'rtl'},null,max>1?'לפני מיליוני שנים':'לפני אלפי שנים');
    SPW.forEach(([n,a,b,c],i)=>{if(b>max)return;const y=20+i*54,x1=x(Math.min(a,max)),x2=x(b),w=Math.max(10,x2-x1);const g=el('g',{});
      el('rect',{x:x1,y,width:w,height:38,rx:10,fill:c},g);const left=x2+10>1000;
      el('text',{x:left?x1-10:x2+10,y:y+28,'font-size':26,'text-anchor':left?'start':'end',direction:'rtl',fill:'#0f172a','font-weight':700},g,n);bars.push({g,a,b,n});});
    line=el('g',{style:'cursor:ew-resize'});el('rect',{x:-30,y:0,width:60,height:510,fill:'transparent'},line);el('line',{x1:0,y1:0,x2:0,y2:505,stroke:'#facc15','stroke-width':8},line);el('circle',{cx:0,cy:505,r:16,fill:'#facc15',stroke:'#854d0e','stroke-width':3},line);
    upd();};
  const upd=()=>{t=Math.min(t,max);line.setAttribute('transform',`translate(${x(t)} 0)`);const alive=[];
    bars.forEach(b=>{const on=t<=b.a&&t>=b.b;b.g.style.opacity=on?1:.25;if(on)alive.push(b.n);});
    const when=t<.001?'היום':max>1?`לפני כ-${t.toFixed(1)} מיליון שנה`:`לפני כ-${Math.round(t*1000)} אלף שנה`;
    now.innerHTML=`<b>${when}:</b> ${alive.length?alive.length+' '+(alive.length===1?'מין':'מינים')+' באותו זמן ('+alive.join(', ')+').':'לא ידוע על הומינינים.'}`;};
  let drag=false;const mv=e=>{if(!drag)return;const r=sv.getBoundingClientRect();t=inv((e.clientX-r.left)/r.width*1180);upd();};
  sv.addEventListener('pointerdown',e=>{drag=true;sv.setPointerCapture(e.pointerId);mv(e);});sv.addEventListener('pointermove',mv);sv.addEventListener('pointerup',()=>drag=false);
  z.querySelector('.wz').onclick=e=>{e.stopPropagation();max=max>1?.5:4.6;t=max>1?2:.1;e.target.textContent=max>1?'🔍 זום: חצי מיליון השנים האחרונות':'↩ כל 4.6 מיליון השנים';draw();};
  z.querySelector('.wx').onclick=e=>{e.stopPropagation();z.remove();};z.onclick=e=>e.stopPropagation();draw();}
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-when]');if(!b||(D()&&D().editing))return;if(b.classList.contains('f')&&!b.classList.contains('on'))return;e.stopPropagation();e.preventDefault();b.blur();openWhen();},true);
})();

/* QR גדול על שקף (qrbox): נוצר מהכתובת */
document.querySelectorAll('.qrbox[data-qrurl]').forEach(b=>{if(typeof qrcode!=='function')return;const q=qrcode(0,'M');q.addData(b.dataset.qrurl);q.make();b.querySelector('.qrsvg').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});});

;
/* מבוא לאקולוגיה: מעבדות (אושרו 11.12.2026).
   מה משפיע על מה? (arrows), תנאי או משאב? (condres), מי מגביל? (limit), חוות הזברות של סטנלי (farm),
   ועקומת הסבילות (tolerance) מועתקת כמו שהיא מהתאמות ב' (באישור אורי: "אם יש דברים שקיימים, תשתמש עליהם").
   כללים: שום דבר לא מסומן מראש; טעות = "לא נכון" וניסיון נוסף; הסבר רק אחרי תשובה נכונה; הקליקר לוחץ על כפתור ה-▶ הבא. */
(function(){
'use strict';
if(!window.Kit)return;
const NS='http://www.w3.org/2000/svg';
const S=(tag,a,p,txt)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;if(p)p.appendChild(e);return e;};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function T(p,x,y,str,size,o){o=o||{};const t=S('text',{x,y,'font-size':size,'text-anchor':o.a||'middle','font-weight':o.w||700,fill:o.fill||'#0f172a',direction:o.ltr?'ltr':'rtl'},p);t.textContent=str;return t;}
function tween(api,ms,fn,done){if(api.reduced){fn(1);if(done)done();return;}const t0=performance.now();
  api.frame((dt,now)=>{const p=Math.max(0,Math.min(1,(now-t0)/ms));fn(ease(p));if(p>=1){if(done)done();return false;}});}
function pop(api,el){if(api.reduced||!el.animate)return;el.animate([{opacity:0},{opacity:1}],{duration:420});}
function ask(api,parent,q,opts,onOk){const w=api.el('div','pred');w.innerHTML=`<div class="pq">🤔 ${q}</div>`;const row=api.el('div','popts'),fb=api.el('div','pfb');w.append(row,fb);
  shuffle(opts).forEach(o=>{const b=api.el('button','b',o.t);b.onclick=e=>{e.stopPropagation();b.blur();if(b.disabled)return;
    if(o.ok){row.querySelectorAll('.b').forEach(x=>{x.disabled=true;if(x!==b)x.style.display='none';});b.classList.add('ok');w.classList.add('done');fb.innerHTML='✅ נכון. '+(o.why||'');fb.className='pfb in ok';if(onOk)onOk(w._tries||0);}
    else{w._tries=(w._tries||0)+1;b.disabled=true;b.classList.add('no');fb.innerHTML='❌ לא נכון. נסו שוב.';fb.className='pfb in no';}};row.appendChild(b);});
  parent.appendChild(w);return w;}
function goBtn(api,parent,label,fn,ms){parent.querySelectorAll('.b.go[data-used]').forEach(x=>x.remove());const b=api.btn(parent,label,()=>{if(b.disabled)return;b.disabled=true;b.dataset.used=1;hold(api,ms||1200);fn();},'go');return b;}
function hold(api,ms){api.busyUntil=Math.max(api.busyUntil||0,performance.now()+ms);}
const busy=api=>performance.now()<(api.busyUntil||0);
/* ---------- עזרים של חלק ב' ---------- */
const G=(p,tr)=>S('g',tr?{transform:tr}:{},p);
const R=(p,x,y,w,h,rx,fill,stroke,sw)=>S('rect',{x,y,width:w,height:h,rx:rx||0,fill:fill||'none',stroke:stroke||'none','stroke-width':sw||0},p);
const C=(p,cx,cy,r,fill,stroke,sw)=>S('circle',{cx,cy,r,fill:fill||'none',stroke:stroke||'none','stroke-width':sw||0},p);
const Pp=(p,d,fill,stroke,sw)=>S('path',{d,fill:fill||'none',stroke:stroke||'none','stroke-width':sw||0,'stroke-linecap':'round','stroke-linejoin':'round'},p);
const Ln=(p,x1,y1,x2,y2,col,w)=>S('line',{x1,y1,x2,y2,stroke:col,'stroke-width':w||3,'stroke-linecap':'round'},p);
let AID=0;function Ar(p,x1,y1,x2,y2,col,w){const id='lar'+(++AID);const d=S('defs',{},p);const m=S('marker',{id,markerWidth:10,markerHeight:10,refX:8,refY:5,orient:'auto'},d);S('path',{d:'M0 0L10 5L0 10z',fill:col},m);
  return S('line',{x1,y1,x2,y2,stroke:col,'stroke-width':w||6,'stroke-linecap':'round','marker-end':`url(#${id})`},p);}
const E=(p,x,y,ch,size)=>T(p,x,y+size*.35,ch,size,{ltr:true});
/* בשאלות ברצף נשאר רק ההסבר האחרון, כדי שהצד לא יתארך */
function trimPreds(box){const d=[...box.querySelectorAll('.pred.done')];d.slice(0,-1).forEach(x=>x.remove());}
/* שלבים עם כפתור "הבא": steps = [[שם, טקסט, פעולה]] */
function steps(api,side,list,onEnd){const cap=api.el('div',''),go=api.el('div','gorow');side.append(go,cap);let i=0;
  const step=()=>{const [nm,txt,fn]=list[i];cap.innerHTML='';api.box(cap,txt,i===list.length-1?'g':'y');if(fn)fn();i++;go.innerHTML='';
    if(i<list.length)goBtn(api,go,'▶ '+list[i][0],step,900);else if(onEnd)onEnd(cap);};
  step();api.onNext=()=>busy(api);}

/* ============================ 1. עקומת הסבילות ============================ */
const TOL=[{e:'🐟',n:'דג באנטארקטיקה',c:'#0369a1',pk:2,l:8,r:6,d:'המים סביבו כמעט תמיד בטמפרטורה של בערך 0°C.',why:'האנזימים שלו מותאמים לקור, וכבר בחום מתון הם פועלים הרבה פחות טוב.'},
  {e:'🧑',n:'אדם',c:'#b91c1c',pk:37,l:16,r:7,d:'הומאותרמי: הגוף שומר על בערך 37°C.',why:'האנזימים שלנו פועלים הכי טוב בטמפרטורת הגוף.'},
  {e:'🦠',n:'חיידק ממעיין חם',c:'#a16207',pk:72,l:15,r:6,d:'חי במעיין חם בילוסטון, שהמים בו בערך 70°C.',why:'החלבונים שלו עמידים לחום (תרמופיל).'}];
const tolF=(o,t)=>t<=o.pk?Math.exp(-Math.pow((t-o.pk)/o.l,2)):Math.exp(-Math.pow((t-o.pk)/o.r,2));
Kit.lab('tolerance',{t:'🌡️ עקומת הסבילות',sub:'שלושה יצורים, שלושה בתי גידול. באיזו טמפרטורה האנזימים של כל אחד פועלים הכי טוב?',how:['מכירים את היצור','ניבוי','העקומה','סיכום'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 570','labsvg');
  const gx=70,gy=40,gw=720,gh=400,X=t=>gx+(t+10)/100*gw,Y=v=>gy+gh-v*(gh-30);
  R(sv,gx,gy,gw,gh,0,'#f8fafc');Ln(sv,gx,gy+gh,gx+gw,gy+gh,'#334155',3);Ln(sv,gx,gy+gh,gx,gy,'#334155',3);
  for(let t=0;t<=90;t+=10){Ln(sv,X(t),gy+gh,X(t),gy+gh+8,'#334155',2);T(sv,X(t),gy+gh+36,String(t),26,{ltr:true});}
  T(sv,gx+gw/2,gy+gh+76,'טמפרטורה (°C)',28,{w:800});const yl=T(sv,gx-34,gy+gh/2,'קצב פעילות האנזימים',26,{w:800});yl.setAttribute('transform',`rotate(-90 ${gx-34} ${gy+gh/2})`);
  const cTop=api.el('div',''),cGo=api.el('div','gorow');side.append(cTop,cGo);let i=0,first=0;
  const draw=o=>{const p=S('path',{fill:'none',stroke:o.c,'stroke-width':6},sv);let d='';for(let t=-10;t<=90;t+=.5)d+=(t>-10?'L':'M')+X(t).toFixed(1)+' '+Y(tolF(o,t)).toFixed(1);p.setAttribute('d',d);
    const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;tween(api,1400,k=>{p.style.strokeDashoffset=L*(1-k);},()=>{E(sv,X(o.pk),Y(1)-30,o.e,40);});};
  const next=()=>{cTop.innerHTML='';cGo.innerHTML='';
    if(i>=TOL.length){api.box(cTop,`<b>לכל יצור טווח סבילות משלו,</b> שמותאם לבית הגידול שלו. מחוץ לטווח האנזימים כמעט לא פועלים, ובחום גבוה מדי הם מתפרקים (דנטורציה).`,'g');
      ask(api,cTop,'מעבירים את החיידק מהמעיין החם למים של 37°C. מה יקרה לפעילות האנזימים שלו?',[{t:'תהיה איטית יותר',ok:true,why:'37°C רחוק מהטמפרטורה המיטבית שלו (בערך 72°C), ולכן הפעילות נמוכה.'},{t:'תהיה מהירה יותר',ok:false},{t:'לא תשתנה',ok:false}]);return;}
    const o=TOL[i];api.box(cTop,`<b>${o.e} ${o.n}:</b> ${o.d}`,'y');let tries=0;
    ask(api,cTop,'באיזו טמפרטורה האנזימים שלו יפעלו הכי טוב?',[{t:'בערך 0°C',ok:o.pk<10,why:o.why},{t:'בערך 37°C',ok:o.pk===37,why:o.why},{t:'בערך 72°C',ok:o.pk>60,why:o.why}],n=>{if(!n)first++;draw(o);i++;
      goBtn(api,cGo,i<TOL.length?'▶ היצור הבא':'▶ סיכום',next,1500);});};
  next();api.onNext=()=>busy(api)||!!cTop.querySelector('.pred:not(.done)');}});

/* ============================ 2. מה משפיע על מה? ============================ */
const DIR=['ביוטי משפיע על א־ביוטי','א־ביוטי משפיע על ביוטי','ביוטי משפיע על ביוטי'];
const ARW=[{c:'🌲',ct:'יער צעיר',e:'💨',et:'האוויר',d:'יער צעיר מקטין את ריכוז ה-<bdi>CO₂</bdi> באוויר.',k:0,why:'היער (חי) משנה את הרכב האוויר (דומם).'},
  {c:'☀️',ct:'קרינת השמש',e:'🦎',et:'לטאה',d:'בבוקר קר הלטאה איטית, עד שהשמש מחממת אותה.',k:1,why:'הטמפרטורה (דוממת) משפיעה על קצב הפעילות של הלטאה (חיה).'},
  {c:'🦁',ct:'אריות',e:'🦓',et:'זברות',d:'אריות טורפים זברות.',k:2,why:'שני הצדדים הם יצורים חיים: יחסי גומלין של טריפה.'},
  {c:'🪱',ct:'שלשולים',e:'🟫',et:'הקרקע',d:'שלשולים חופרים מחילות ומאווררים את הקרקע.',k:0,why:'השלשולים (חיים) משנים את מרקם הקרקע (דוממת).'},
  {c:'🧂',ct:'מלח בקרקע',e:'🌱',et:'צמחים',d:'בקרקע מלוחה מאוד רוב הצמחים לא גדלים.',k:1,why:'המליחות (דוממת) פוגעת בצמחים (חיים).'},
  {c:'🐝',ct:'דבורים',e:'🌸',et:'פרחים',d:'דבורים מאביקות את הפרחים.',k:2,why:'שני יצורים חיים: יחסי הדדיות.'},
  {c:'🐄',ct:'פרות',e:'🌡️',et:'האוויר',d:'מתאן שנפלט מפרות תורם להתחממות האוויר.',k:0,why:'הפרות (חיות) משנות את הרכב האוויר ואת הטמפרטורה (דוממים).'}];
const BIO='#15803d',ABIO='#0369a1';
Kit.lab('arrows',{t:'🧭 מה משפיע על מה?',sub:'בכל משפט: מי משפיע ועל מי? ביוטי (חי) או א־ביוטי (דומם)?',how:['קוראים','מחליטים','רואים את החץ'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 470','labsvg');
  const dots=ARW.map((_,i)=>C(sv,410+(i-(ARW.length-1)/2)*44,30,13,'#e2e8f0','#94a3b8',2));
  const gC=G(sv),gE=G(sv),gA=G(sv);
  const card=(g,x,ch,name)=>{g.innerHTML='';R(g,x-150,80,300,250,24,'#fff','#cbd5e1',4);E(g,x,190,ch,110);T(g,x,300,name,30,{w:800});};
  const tag=(g,x,bio)=>{const col=bio?BIO:ABIO;R(g,x-110,350,220,56,28,'#fff',col,4);T(g,x,388,bio?'🌿 ביוטי':'🪨 א־ביוטי',28,{w:800,fill:bio?'#14532d':'#0c4a6e'});};
  const top=api.el('div',''),go=api.el('div','gorow');side.append(top,go);let i=0;
  const next=()=>{top.innerHTML='';go.innerHTML='';gA.innerHTML='';
    if(i>=ARW.length){gC.innerHTML='';gE.innerHTML='';T(gA,410,200,'🌿 ⇄ 🪨',90,{ltr:true});
      api.box(top,'<b>במערכת אקולוגית הכול משפיע על הכול:</b> הגורמים הביוטיים משפיעים על הא־ביוטיים, הא־ביוטיים על הביוטיים, והיצורים החיים גם אלה על אלה.','g');return;}
    const o=ARW[i];card(gC,620,o.c,o.ct);card(gE,200,o.e,o.et);dots[i].setAttribute('fill','#fde68a');
    api.box(top,`<b>${i+1}.</b> ${o.d}`,'y');
    ask(api,top,'מה כאן משפיע על מה?',DIR.map((t,k)=>({t,ok:k===o.k,why:o.why})),()=>{dots[i].setAttribute('fill','#86efac');
      const a=Ar(gA,455,205,375,205,'#334155',10);pop(api,a);tag(gA,620,o.k!==1);tag(gA,200,o.k===2);i++;
      goBtn(api,go,i<ARW.length?'▶ המשפט הבא':'▶ סיכום',next,700);});};
  next();api.onNext=()=>busy(api)||!!top.querySelector('.pred:not(.done)');}});

/* ============================ 3. תנאי או משאב? ============================ */
const CR=[{e:'🌡️',n:'טמפרטורה (לבעל חיים)',s:'טמפרטורה',k:'c',why:'הטמפרטורה משפיעה על הגוף, אבל בעל החיים לא "צורך" אותה.'},
  {e:'💧',n:'כמות המים (לבעל חיים)',s:'מים',k:'r',why:'בעל החיים שותה את המים, וכמותם פוחתת.'},
  {e:'☀️',n:'אור (לצמח)',s:'אור',k:'r',why:'הצמח קולט את האור ומשתמש באנרגיה שלו בפוטוסינתזה. צמח אחד שמצל על אחר לוקח ממנו אור.'},
  {e:'🧂',n:'מליחות הקרקע (לצמח)',s:'מליחות',k:'c',why:'המליחות משפיעה על הצמח, אבל הוא לא צורך אותה.'},
  {e:'🪨',n:'מקומות מחסה (לבעל חיים)',s:'מחסה',k:'r',why:'מחסה שאחד תפס, אחר לא יכול להשתמש בו: הוא נגמר.'},
  {e:'🌬️',n:'עוצמת הרוח',s:'רוח',k:'c',why:'הרוח משפיעה, אבל אף אחד לא "משתמש" בה ומקטין אותה.'},
  {e:'🫁',n:'ריכוז החמצן (לבעל חיים)',s:'חמצן',k:'r',why:'בעל החיים צורך חמצן בנשימה התאית.'}];
const CC='#0891b2',RC='#ca8a04';
function miniGraph(p,x,y,w,h,kind,label){const g=G(p);R(g,x,y,w,h,18,'#fff','#94a3b8',3);const ax=`M${x+40} ${y+30} L${x+40} ${y+h-40} L${x+w-20} ${y+h-40}`;Pp(g,ax,'none','#1e293b',3);
  const d=kind==='bell'?`M${x+50} ${y+h-44} C${x+w*.35} ${y-20} ${x+w*.65} ${y-20} ${x+w-30} ${y+h-44}`:`M${x+44} ${y+h-44} C${x+w*.3} ${y+60} ${x+w*.4} ${y+50} ${x+w*.55} ${y+48} L${x+w-24} ${y+48}`;
  Pp(g,d,'none','#334155',6);T(g,x+w/2,y+h-8,label,28,{w:800});return g;}
Kit.lab('condres',{t:'🎯 תנאי או משאב?',sub:'מיינו כל גורם: תנאי או משאב? ואחר כך: איזו עקומה מתאימה לכל אחד?',how:['מיון','העקומות','סיכום'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 470','labsvg');
  const bins=G(sv);R(bins,430,150,370,300,22,'#fff',CC,4);R(bins,20,150,370,300,22,'#fff',RC,4);
  T(bins,615,192,'תנאי',32,{w:800,fill:'#164e63'});T(bins,615,226,'משפיע, ולא נצרך.',26,{w:600,fill:'#1e293b'});
  T(bins,205,192,'משאב',32,{w:800,fill:'#713f12'});T(bins,205,226,'נצרך, וכמותו פוחתת.',26,{w:600,fill:'#1e293b'});
  const cur=G(sv);let nc=0,nr=0;
  const top=api.el('div',''),go=api.el('div','gorow');side.append(top,go);let i=0;
  const graphs=()=>{bins.innerHTML='';cur.innerHTML='';sv.querySelectorAll('.chip').forEach(c=>c.remove());
    miniGraph(sv,430,40,370,300,'bell','עקומה א');miniGraph(sv,20,40,370,300,'sat','עקומה ב');
    T(sv,615,380,'ציר x: רמת הגורם',26,{w:600,fill:'#475569'});T(sv,615,414,'ציר y: קצב התהליך',26,{w:600,fill:'#475569'});
    api.box(top,'<b>שלב 2:</b> לכל גורם יש עקומה משלו.','y');
    ask(api,top,'איזו עקומה מתאימה לטמפרטורה (תנאי)?',[{t:'עקומה א',ok:true,why:'לתנאי יש טווח מיטבי: מעט מדי או הרבה מדי פוגעים.'},{t:'עקומה ב',ok:false}],()=>{
      ask(api,top,'ואיזו עקומה מתאימה לכמות המים (משאב)?',[{t:'עקומה א',ok:false},{t:'עקומה ב',ok:true,why:'מוסיפים משאב ← הקצב עולה, עד שמשאב אחר הופך למגביל.'}],()=>{trimPreds(top);
        goBtn(api,go,'▶ סיכום',()=>{top.innerHTML='';go.innerHTML='';api.box(top,'<b>תנאי:</b> עקומת פעמון, עם טווח מיטבי.<br><b>משאב:</b> עלייה, ואחר כך מישור. בעלייה הוא הגורם המגביל.','g');},500);});});};
  const next=()=>{top.innerHTML='';go.innerHTML='';cur.innerHTML='';
    if(i>=CR.length){graphs();return;}
    const o=CR[i];R(cur,150,20,520,110,20,'#fff','#334155',3);E(cur,620,75,o.e,52);T(cur,380,88,o.n,30,{w:800});
    api.box(top,`<b>${i+1} מתוך ${CR.length}:</b> ${o.e} ${o.n}`,'y');
    ask(api,top,'תנאי או משאב?',[{t:'תנאי',ok:o.k==='c',why:o.why},{t:'משאב',ok:o.k==='r',why:o.why}],()=>{
      const c=o.k==='c',n=c?nc++:nr++;const x=(c?440:30)+(n%2)*180,y=250+Math.floor(n/2)*52;
      const chip=G(sv);chip.setAttribute('class','chip');R(chip,x,y,170,44,22,'#fff',c?CC:RC,3);T(chip,x+85,y+32,o.e+' '+o.s,25,{w:700});pop(api,chip);i++;
      goBtn(api,go,i<CR.length?'▶ הגורם הבא':'▶ לעקומות',next,600);});};
  next();api.onNext=()=>busy(api)||!!top.querySelector('.pred:not(.done)');}});

/* ============================ 4. מי מגביל? (שדה החוקרים) ============================ */
Kit.lab('limit',{t:'🌾 מי מגביל?',sub:'שדה חיטה צריך מים, אור וחנקן. מה מגביל את הצמיחה, ומה קורה כשמוסיפים?',how:['ניבוי','מוסיפים','מתחלף','סיכום'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 470','labsvg');
  const F={w:1,l:5,n:3};const gr=()=>Math.min(F.w,F.l,F.n);
  R(sv,20,20,470,430,20,'#e0f2fe');R(sv,20,360,470,90,0,'#a16207');Pp(sv,'M20 360 L490 360','none','#713f12',4);
  const plants=[60,120,180,240,300,360,420,470].map(x=>{const g=G(sv);return {g,x};});
  let shown=gr();const drawPlants=v=>plants.forEach(p=>{p.g.innerHTML='';const h=30+v*55;Pp(p.g,`M${p.x} 360 L${p.x} ${360-h}`,'none','#15803d',7);
    for(let k=1;k<=Math.floor(h/36);k++)Pp(p.g,`M${p.x} ${360-k*34} q${k%2?20:-20} -6 ${k%2?26:-26} -22`,'none','#16a34a',6);if(v>=3)E(p.g,p.x,350-h,'🌾',34);});
  drawPlants(shown);
  const gauges=G(sv);gauges.setAttribute('opacity',0);const GA={};
  [['w','💧','מים',ABIO],['l','☀️','אור','#ca8a04'],['n','🧪','חנקן','#7c3aed']].forEach(([k,e,n,col],j)=>{const x=560+j*90;
    R(gauges,x-28,70,56,300,12,'#f1f5f9','#94a3b8',2);const bar=R(gauges,x-28,370,56,0,12,col);E(gauges,x,40,e,36);T(gauges,x,410,n,28,{w:800});GA[k]={bar};});
  T(gauges,650,450,'(כמה יש, ביחס לצורך)',25,{w:600,fill:'#475569'});
  const setG=()=>{for(const k in GA){const h=F[k]/5*300;GA[k].bar.setAttribute('y',370-h);GA[k].bar.setAttribute('height',h);}};setG();
  const grow=()=>{const a=shown,b=gr();tween(api,900,k=>drawPlants(a+(b-a)*k),()=>{shown=b;});setG();};
  const top=api.el('div',''),go=api.el('div','gorow');side.append(top,go);
  const add=(k,lbl,then)=>goBtn(api,go,lbl,()=>{F[k]=Math.min(5,F[k]+1);grow();api.after(1000,then);},1000);
  api.box(top,'<b>השדה בנגב:</b> שמש חזקה כל היום, בקרקע יש לא מעט חנקן, וכמעט לא ירד גשם.','y');
  ask(api,top,'מה מגביל עכשיו את הצמיחה?',[{t:'💧 מים',ok:true,why:'המים הם במחסור הכי גדול ביחס לצורך.'},{t:'☀️ אור',ok:false},{t:'🧪 חנקן',ok:false}],()=>{
    gauges.setAttribute('opacity',1);pop(api,gauges);
    add('w','▶ 💧 משקים: עוד מים',()=>add('w','▶ 💧 עוד מים',()=>add('w','▶ 💧 ועוד מים',()=>{trimPreds(top);
      api.box(top,'הוספנו מים, אבל הצמיחה <b>לא</b> עלתה.','y');
      ask(api,top,'למה הצמיחה לא עלתה?',[{t:'גורם אחר נמצא עכשיו במחסור',ok:true,why:'המים כבר לא במחסור. עכשיו משהו אחר מגביל.'},{t:'עודף מים מזיק לצמחים',ok:false},{t:'הצמחים הגיעו לגובה המרבי',ok:false}],()=>{
        ask(api,top,'מה כדאי להוסיף עכשיו?',[{t:'💧 מים',ok:false},{t:'☀️ אור',ok:false},{t:'🧪 חנקן',ok:true,why:'החנקן הוא עכשיו הגורם המגביל.'}],()=>{trimPreds(top);
          add('n','▶ 🧪 מוסיפים דשן חנקן',()=>{top.innerHTML='';api.box(top,'<b>הגורם המגביל</b> הוא הגורם שנמצא במחסור ביחס לצורך. מוסיפים אותו ← הצמיחה עולה, עד שגורם אחר הופך למגביל. בדיוק כמו בגרף של המשאב: עלייה, ואחר כך מישור.','g');});});});})));});
  api.onNext=()=>busy(api)||!!top.querySelector('.pred:not(.done)');}});

})();

;
/* מבוא לאקולוגיה: הנפשות בקליקר (אושרו 11.12.2026). המסגרת מועתקת מאבולוציה.
   סצנה = <div class="free animscene" data-anim="שם">. סמנים <i class="f stm" data-o="k" data-sst="n"></i> מעלים את המצב בלחיצות. אחורה מחזיר.
   הכול רץ ב-requestAnimationFrame, ולכן כפתור ⏸ של המנוע עוצר (כלל 63).
   כתיבה: T(p,x,y,lines,{anchor:'start'}) = הקצה הימני של הטקסט ב-x (עברית). */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
const REG={};
function E(tag,a,p){const e=document.createElementNS(NS,tag);if(a)for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
function T(p,x,y,lines,o){o=o||{};const t=E('text',{x,y,'text-anchor':o.anchor||'middle','font-size':o.size||30,'font-weight':o.w||700,fill:o.fill||'#0f172a',direction:o.ltr?'ltr':'rtl'},p);
  setLines(t,lines,o.size||30,x);return t;}
function setLines(t,lines,size,x){if(typeof lines==='string')lines=[lines];if(t._l===lines.join('|'))return;t._l=lines.join('|');t.textContent='';
  lines.forEach((l,i)=>{const s=E('tspan',{x:x!=null?x:t.getAttribute('x'),dy:i?size*1.25:0},t);s.textContent=l;});}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
const lerp=(a,b,k)=>a+(b-a)*k;

function stateOf(sc){if(!sc.classList.contains('on'))return 0;let st=1;
  sc.closest('section.slide').querySelectorAll('i.stm.on').forEach(m=>{st=Math.max(st,+m.dataset.sst||1);});return st;}

let last=0;
function frame(now){const dt=Math.min(.05,(now-(last||now))/1000);last=now;
  document.querySelectorAll('section.slide.active .animscene').forEach(sc=>{
    const d=REG[sc.dataset.anim];if(!d)return;
    if(!sc._a){sc._a={};sc.textContent='';try{d.init(sc,sc._a);}catch(e){console.error(e);}}
    const st=stateOf(sc);if(st!==sc._a.st){const prev=sc._a.st;sc._a.st=st;sc._a.t=0;try{d.state&&d.state(sc,sc._a,st,prev||0);}catch(e){console.error(e);}}
    if(st>0){sc._a.t+=dt;sc._a.T=(sc._a.T||0)+dt;try{d.tick&&d.tick(sc,sc._a,dt);}catch(e){console.error(e);}}
  });
  requestAnimationFrame(frame);}
requestAnimationFrame(frame);
window.Deck=window.Deck||{};(window.Deck.cleaners=window.Deck.cleaners||[]).push(root=>{root.querySelectorAll('.animscene').forEach(sc=>{sc.textContent='';});});
document.querySelectorAll('.animscene').forEach(sc=>{sc.textContent='';});
window.ECOANIM={REG};

function svgIn(sc,w,h,bg){const s=E('svg',{viewBox:`0 0 ${w} ${h}`,class:'ansvg'},sc);E('rect',{width:w,height:h,rx:16,fill:bg||'#fff'},s);return s;}
function arrowDef(s,id,col){const d=E('defs',null,s);const m=E('marker',{id,markerWidth:10,markerHeight:10,refX:8,refY:5,orient:'auto'},d);E('path',{d:'M0 0L10 5L0 10z',fill:col},m);}
function emo(p,x,y,ch,size,o){o=o||{};const t=E('text',{x,y,'font-size':size,'text-anchor':'middle','dominant-baseline':'central',style:'font-family:"Segoe UI Emoji","Noto Color Emoji",sans-serif'},p);
  if(o.flip)t.setAttribute('transform',`translate(${2*x} 0) scale(-1 1)`);t.textContent=ch;return t;}

/* =================================================================== */
/* 1. זום ברמות הארגון (n9b): ביוספרה ← מערכת אקולוגית ← חברה ← אוכלוסייה ← אורגניזם. 1240x630 */
/* =================================================================== */
const LV=[['ביוספרה','🌍',['כל המקומות בכדור הארץ','שיש בהם חיים:','יבשה, ים ואוויר.']],
  ['מערכת אקולוגית','🏞️',['הסוואנה: כל היצורים,','וגם השמש, המים והקרקע','(גורמים א־ביוטיים).']],
  ['חברה','🦓🦒🐘',['כל האוכלוסיות','ממינים שונים','שחיות כאן יחד.']],
  ['אוכלוסייה','🦒🦒🦒',['עדר הג\'ירפות:','אותו מין,','באותו אזור.']],
  ['אורגניזם','🦒',['ג\'ירפה אחת.']]];
/* חלונות התצוגה בעולם (x,y,w,h), ביחס 760:600 */
const VW=[[-133,0,1267,1000],[498.5,340,203,160],[560,398,76,60],[598.6,422,27.9,22],[613.5,428.5,8.9,7]];
REG.zoom={
init(sc,a){const s=svgIn(sc,1240,630,'#f8fafc');a.s=s;
  const vp=E('svg',{x:440,y:15,width:780,height:600,viewBox:VW[0].join(' '),preserveAspectRatio:'xMidYMid slice'},s);a.vp=vp;
  const d=E('defs',null,vp);const cp=E('clipPath',{id:'ecoPatch'},d);E('rect',{x:500,y:342,width:200,height:156,rx:10},cp);
  E('rect',{x:-400,y:-100,width:1800,height:1200,fill:'#0b1734'},vp);
  for(let k=0;k<70;k++)E('circle',{cx:(k*137)%1500-300,cy:(k*89)%1150-80,r:2+(k%3),fill:'#e2e8f0',opacity:.7},vp);
  E('circle',{cx:500,cy:500,r:430,fill:'#2563eb'},vp);
  E('path',{d:'M290 260 C380 180 520 200 600 260 C700 320 760 420 720 520 C690 610 600 640 560 720 C520 800 430 780 420 690 C400 600 300 560 270 470 C240 380 230 320 290 260Z',fill:'#16a34a'},vp);
  E('path',{d:'M760 640 C820 600 880 640 870 700 C860 760 790 770 760 730Z',fill:'#16a34a'},vp);
  E('path',{d:'M180 180 C240 130 330 150 330 190 C320 230 230 240 180 180Z',fill:'#e2e8f0'},vp);
  E('ellipse',{cx:500,cy:500,rx:430,ry:430,fill:'none',stroke:'#93c5fd','stroke-width':10,opacity:.5},vp);
  /* הסוואנה */
  const g=E('g',{'clip-path':'url(#ecoPatch)'},vp);
  E('rect',{x:500,y:342,width:200,height:64,fill:'#bae6fd'},g);E('rect',{x:500,y:404,width:200,height:96,fill:'#e7cf7a'},g);
  E('circle',{cx:522,cy:360,r:9,fill:'#facc15'},g);
  E('ellipse',{cx:664,cy:478,rx:28,ry:8,fill:'#38bdf8'},g);
  [[512,396,16],[545,392,12],[688,398,15],[668,392,10],[530,470,13]].forEach(t=>emo(g,t[0],t[1],'🌳',t[2]));
  for(let k=0;k<26;k++)E('path',{d:`M${505+k*7.5} ${488-(k%4)} l1.5 -5 l1.5 5`,stroke:'#65a30d','stroke-width':.8,fill:'none'},g);
  emo(g,690,356,'🦅',5);emo(g,548,486,'🐃',7);emo(g,658,470,'🦩',4);
  /* החברה */
  emo(g,568,448,'🦓',6);emo(g,576,452,'🦓',5,{flip:1});emo(g,583,432,'🐘',9);emo(g,571,412,'🦁',5);emo(g,630,452,'🦓',5);emo(g,596,452,'🐗',4);
  /* עדר הג'ירפות */
  [[603,430,4.2],[608,438,4],[625,440,4.4],[622,430,3.6]].forEach(t=>emo(g,t[0],t[1],'🦒',t[2]));
  emo(g,618,432,'🦒',5.2,{flip:1});
  E('rect',{x:500,y:342,width:200,height:156,rx:10,fill:'none',stroke:'#fff','stroke-width':3},vp);
  /* מסגרת התצוגה */
  E('rect',{x:440,y:15,width:780,height:600,rx:18,fill:'none',stroke:'#334155','stroke-width':4},s);
  /* הלוח: סולם הרמות */
  a.rows=LV.map((L,i)=>{const y=40+i*76;const r=E('rect',{x:20,y,width:400,height:64,rx:14,fill:'#fff',stroke:'#cbd5e1','stroke-width':3},s);
    const t=T(s,400,y+43,L[0],{anchor:'start',size:30,w:700,fill:'#475569'});const ic=emo(s,60,y+32,L[1].slice(0,2),30);return {r,t,ic};});
  a.card=E('g',null,s);E('rect',{x:20,y:430,width:400,height:180,rx:16,fill:'#f0fdfa',stroke:'#0f766e','stroke-width':3},a.card);
  a.body=T(a.card,400,480,'',{anchor:'start',size:30,w:700,fill:'#134e4a'});
  a.cur=VW[0].slice();},
state(sc,a,st){const i=clamp(st,1,5)-1;a.from=a.cur.slice();a.to=VW[i];a.k=0;
  a.rows.forEach((R,j)=>{const on=j===i,done=j<i;R.r.setAttribute('fill',on?'#ccfbf1':'#fff');R.r.setAttribute('stroke',on?'#0f766e':'#cbd5e1');
    R.t.setAttribute('fill',on?'#134e4a':done?'#64748b':'#94a3b8');R.t.setAttribute('font-weight',on?800:600);});
  setLines(a.body,LV[i][2],30,400);if(a.card.animate)a.card.animate([{opacity:.2},{opacity:1}],{duration:500});},
tick(sc,a,dt){if(!a.to||a.k>=1)return;a.k=Math.min(1,a.k+dt/1.8);const k=ease(a.k);
  const w=Math.exp(lerp(Math.log(a.from[2]),Math.log(a.to[2]),k)),h=w*600/760;
  const cx=lerp(a.from[0]+a.from[2]/2,a.to[0]+a.to[2]/2,k),cy=lerp(a.from[1]+a.from[3]/2,a.to[1]+a.to[3]/2,k);
  a.cur=[cx-w/2,cy-h/2,w,h];a.vp.setAttribute('viewBox',a.cur.join(' '));}
};

/* =================================================================== */
/* 2. חמש ההכחדות הגדולות (n10b): הקו מתקדם בזמן, הכחדה בכל לחיצה. 1240x630 */
/* =================================================================== */
const CURVE=[[500,.12],[470,.3],[445,.47],[440,.27],[420,.38],[372,.5],[365,.32],[320,.4],[260,.56],[251,.1],[235,.22],[205,.36],[200,.24],[150,.42],[100,.6],[67,.76],[65,.48],[40,.72],[0,.97]];
const EX=[[440,'1. סוף האורדוביק','לפני כ-440 מיליון שנה: כ-85% מהמינים הימיים נכחדו.','הסיבה: תקופת קרח קצרה וחמורה.'],
  [365,'2. סוף הדבון','לפני כ-365 מיליון שנה: כ-75% מהמינים נכחדו.','הסיבה: מחסור בחמצן באוקיינוסים.'],
  [250,'3. סוף הפרם: "המוות הגדול"','לפני כ-250 מיליון שנה: כ-96% מהמינים הימיים נכחדו.','הסיבה: התפרצויות געש ענקיות בסיביר.'],
  [200,'4. סוף הטריאס','לפני כ-200 מיליון שנה: כ-80% מהמינים נכחדו.','הסיבה: געש, בזמן הפיצול של פנגיאה.'],
  [66,'5. סוף הקרטיקון','לפני כ-66 מיליון שנה: כ-75% מהמינים, וביניהם הדינוזאורים.','הסיבה: פגיעת אסטרואיד.']];
const tx=t=>110+(500-t)/500*1060, ty=v=>520-v*330;
REG.extinct={
init(sc,a){const s=svgIn(sc,1240,630,'#fff');a.s=s;arrowDef(s,'exAx','#1e293b');
  E('path',{d:'M110 535 L110 160',stroke:'#1e293b','stroke-width':4,'marker-end':'url(#exAx)'},s);
  E('path',{d:'M110 535 L1190 535',stroke:'#1e293b','stroke-width':4},s);
  [500,400,300,200,100,0].forEach(t=>{E('path',{d:`M${tx(t)} 535 l0 10`,stroke:'#1e293b','stroke-width':3},s);T(s,tx(t),574,String(t),{size:26,fill:'#1e293b'});});
  T(s,640,616,'מיליוני שנים לפני היום',{size:26,fill:'#1e293b',w:800});
  const yl=T(s,70,350,'מספר המינים',{size:26,fill:'#1e293b',w:800});yl.setAttribute('transform','rotate(-90 70 350)');
  T(s,1185,180,'(הקו סכמטי)',{anchor:'start',size:24,fill:'#64748b',w:600});
  const d=E('defs',null,s);const cp=E('clipPath',{id:'exClip'},d);a.clip=E('rect',{x:100,y:100,width:0,height:460},cp);
  E('path',{d:'M'+CURVE.map(p=>tx(p[0])+' '+ty(p[1])).join(' L')+' L'+tx(0)+' 535 L110 535Z',fill:'#bbf7d0',opacity:.7,'clip-path':'url(#exClip)'},s);
  E('path',{d:'M'+CURVE.map(p=>tx(p[0])+' '+ty(p[1])).join(' L'),fill:'none',stroke:'#15803d','stroke-width':6,'stroke-linejoin':'round','clip-path':'url(#exClip)'},s);
  a.marks=EX.map((x,i)=>{const g=E('g',{opacity:0},s);const X=tx(x[0]);E('path',{d:`M${X} 140 L${X} 535`,stroke:'#dc2626','stroke-width':3,'stroke-dasharray':'8 7'},g);
    E('circle',{cx:X,cy:140,r:22,fill:'#dc2626'},g);T(g,X,150,String(i+1),{size:28,fill:'#fff',w:800});return g;});
  a.card=E('g',{opacity:0},s);a.cr=E('rect',{x:150,y:14,width:1040,height:106,rx:16,fill:'#fff',stroke:'#dc2626','stroke-width':3},a.card);
  a.c1=T(a.card,1166,56,'',{anchor:'start',size:31,w:800,fill:'#7f1d1d'});a.c2=T(a.card,1166,100,'',{anchor:'start',size:28,w:600,fill:'#1e293b'});
  a.cw=110;a.cwT=tx(445);},
state(sc,a,st){const i=st-2;a.cwT=st<=1?tx(445):i<5?tx(Math.max(EX[i][0]-12,0)):tx(0);
  a.marks.forEach((g,j)=>g.setAttribute('opacity',j<=i&&j<5?1:0));
  if(st<=1){a.card.setAttribute('opacity',0);return;}
  a.card.setAttribute('opacity',1);
  if(i<5){a.cr.setAttribute('stroke','#dc2626');setLines(a.c1,EX[i][1],31,1166);a.c1.setAttribute('fill','#7f1d1d');setLines(a.c2,EX[i][2]+' '+EX[i][3],28,1166);}
  else{a.cr.setAttribute('stroke','#7c3aed');setLines(a.c1,'6. והשישית? 🤔',31,1166);a.c1.setAttribute('fill','#4c1d95');
    setLines(a.c2,'היום מינים נכחדים מהר הרבה יותר מהרגיל, בגלל האדם. נלמד בהשפעת האדם.',28,1166);}
  if(a.card.animate)a.card.animate([{opacity:.2},{opacity:1}],{duration:500});},
tick(sc,a,dt){if(a.cw<a.cwT)a.cw=Math.min(a.cwT,a.cw+dt*420);else if(a.cw>a.cwT)a.cw=a.cwT;a.clip.setAttribute('width',Math.max(0,a.cw-100));}
};

/* =================================================================== */
/* 3. הצבאים (שקף 31): רמת יששכר ← ממוצע ← רמת הגולן. 1220x470 */
/* =================================================================== */
const DY=[[1986,1300],[1987,2050],[1988,1480],[1989,1370],[1990,1450],[1991,1430],[1992,1620],[1993,2500],[1994,1450],[1995,1520],[1996,1320],[1997,1520]];
const DG=[[1993,2000],[1994,2000],[1995,1850],[1996,1400],[1997,1000],[1998,720],[1999,700],[2000,300]];
function bars(s,x0,w,data,title,col,every){const g=E('g',null,s);const Y=v=>380-v/2600*290;
  T(g,x0+w/2,34,title,{size:28,w:800,fill:'#14213d'});
  [0,500,1000,1500,2000,2500].forEach(v=>{E('path',{d:`M${x0+70} ${Y(v)} L${x0+w} ${Y(v)}`,stroke:'#e2e8f0','stroke-width':2},g);
    T(g,x0+62,Y(v)+8,String(v),{anchor:'end',size:24,fill:'#475569',w:600,ltr:1});});
  E('path',{d:`M${x0+70} 80 L${x0+70} 380 L${x0+w} 380`,stroke:'#1e293b','stroke-width':3,fill:'none'},g);
  const bw=(w-80)/data.length;const B=data.map((d,i)=>{const x=x0+76+i*bw;const r=E('rect',{x:x+bw*.18,y:380,width:bw*.64,height:0,rx:3,fill:col},g);
    if(i%every===0)T(g,x+bw/2,412,String(d[0]),{size:24,fill:'#1e293b',w:600,ltr:1});return {r,v:d[1],Y};});
  T(g,x0+w/2,452,'שנים',{size:24,w:800,fill:'#1e293b'});return {g,B,Y};}
REG.deer={
init(sc,a){const s=svgIn(sc,1220,470,'#fff');a.s=s;
  a.L=bars(s,10,590,DY,'אוכלוסיית הצבאים ברמת יששכר','#0f766e',2);
  a.R=bars(s,620,590,DG,'אוכלוסיית הצבאים ברמת הגולן','#b45309',1);
  const Y=a.L.Y;a.mean=E('g',{opacity:0},s);E('path',{d:`M80 ${Y(1584)} L600 ${Y(1584)}`,stroke:'#1d4ed8','stroke-width':4,'stroke-dasharray':'12 8'},a.mean);
  E('rect',{x:250,y:52,width:340,height:40,rx:10,fill:'#fff',stroke:'#1d4ed8','stroke-width':2.5},a.mean);
  T(a.mean,575,81,'ממוצע: כ-1,600 צבאים',{anchor:'start',size:26,w:800,fill:'#1e3a8a'});
  a.tag=E('g',{opacity:0},s);E('rect',{x:880,y:60,width:320,height:72,rx:12,fill:'#fff',stroke:'#b45309','stroke-width':2.5},a.tag);
  T(a.tag,1185,90,'ירידה מתמדת:',{anchor:'start',size:26,w:800,fill:'#7c2d12'});T(a.tag,1185,122,'לא בשיווי משקל.',{anchor:'start',size:26,w:700,fill:'#7c2d12'});
  a.R.g.setAttribute('opacity',.15);},
state(sc,a,st){a.mean.setAttribute('opacity',st>=2?1:0);a.R.g.setAttribute('opacity',st>=3?1:.15);a.tag.setAttribute('opacity',st>=3?1:0);
  if(st>=3&&!a.rT)a.rT=a.T;if(st<3)a.rT=null;},
tick(sc,a){const grow=(S,t0)=>S.B.forEach((b,i)=>{const k=ease(clamp((a.T-t0)*1.6-i*.18,0,1));const h=(380-b.Y(b.v))*k;b.r.setAttribute('y',380-h);b.r.setAttribute('height',h);});
  grow(a.L,0);if(a.rT!=null)grow(a.R,a.rT);else a.R.B.forEach(b=>{b.r.setAttribute('height',0);b.r.setAttribute('y',380);});}
};

/* =================================================================== */
/* 4. מפל הזאבים (n34b): כל לחיצה מוסיפה חוליה. 1240x630 */
/* =================================================================== */
const CAS=[['🐺','הזאבים חוזרים','לילוסטון (1995).',0],['🦌','האיילים נעים יותר, נמנעים','מהעמקים, ומספרם קטן.',0],['🌳','עצי ערבה וצפצפה','צומחים שוב בגדות.',0],
  ['🐦🦫','חוזרות ציפורים,','וחוזרים הבונים.',0],['🦆🐟','סכרי הבונים יוצרים בריכות:','דגים, ברווזים ולוטרות.',0],['🏞️','שורשים מייצבים את הגדות:','הנהר זורם אחרת.',1]];
const CP=[[830,30],[430,30],[30,30],[830,270],[430,270],[30,270]];
REG.cascade={
init(sc,a){const s=svgIn(sc,1240,630,'#f8fafc');a.s=s;arrowDef(s,'casA','#334155');
  a.nodes=CAS.map((c,i)=>{const [x,y]=CP[i];const g=E('g',{opacity:0},s);const col=c[3]?'#0369a1':'#15803d';
    E('rect',{x,y,width:380,height:190,rx:18,fill:'#fff',stroke:col,'stroke-width':4},g);
    E('rect',{x:x+330,y:y+14,width:36,height:36,rx:18,fill:col},g);T(g,x+348,y+42,String(i+1),{size:26,fill:'#fff',w:800});
    emo(g,x+190,y+52,c[0],50);T(g,x+190,y+128,c[1],{size:28,w:800,fill:'#0f172a'});T(g,x+190,y+166,c[2],{size:28,w:600,fill:'#1e293b'});return g;});
  const ar=(d)=>E('path',{d,stroke:'#334155','stroke-width':6,fill:'none','marker-end':'url(#casA)',opacity:0},s);
  a.arrows=[ar('M826 125 L818 125 L816 125'),ar('M426 125 L416 125'),ar('M120 224 C120 250 1000 236 1010 262'),ar('M826 365 L816 365'),ar('M426 365 L416 365')];
  a.arrows[0].setAttribute('d','M828 125 L814 125');
  a.sum=E('g',{opacity:0},s);E('rect',{x:30,y:490,width:1180,height:110,rx:18,fill:'#fff',stroke:'#7c3aed','stroke-width':4},a.sum);
  T(a.sum,1185,535,'שינוי בגורם ביוטי אחד (הזאבים) ← שינויים בגורמים ביוטיים וא־ביוטיים רבים.',{anchor:'start',size:28,w:800,fill:'#3b0764'});
  T(a.sum,1185,578,'🟩 מסגרת ירוקה: גורם ביוטי.   🟦 מסגרת כחולה: גורם א־ביוטי.',{anchor:'start',size:26,w:600,fill:'#1e293b'});},
state(sc,a,st){a.nodes.forEach((g,i)=>{const on=i<st;if(on&&g.getAttribute('opacity')==='0'&&g.animate)g.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:600});g.setAttribute('opacity',on?1:0);});
  a.arrows.forEach((p,i)=>p.setAttribute('opacity',i<st-1?1:0));
  a.sum.setAttribute('opacity',st>=7?1:0);if(st>=7&&a.sum.animate)a.sum.animate([{opacity:0},{opacity:1}],{duration:600});}
};

/* =================================================================== */
/* 5. קונפטי לשקף הסיום. 1280x720 */
/* =================================================================== */
/* שני הגרפים של "תנאי" ו"משאב", נבנים בלחיצות. arg=cond: לחות הקרקע וצמיחת צמח. arg=res: עוצמת האור וקצב הפוטוסינתזה. */
REG.rangegraph={
init(sc,a){const s=svgIn(sc,1220,490,'#fff');a.s=s;a.kind=sc.dataset.arg||'cond';const cond=a.kind==='cond';
  const X0=130,X1=1170,YB=415,YT=30,col=cond?'#0891b2':'#ca8a04',dark=cond?'#0e7490':'#854d0e';
  a.X=u=>X0+10+u*(X1-X0-20);a.Y=v=>YB-v*(YB-YT-75);
  a.f=cond?(u=>Math.exp(-Math.pow((u-.5)/.2,2))):(u=>(1-Math.exp(-4.6*u))/(1-Math.exp(-4.6)));
  E('path',{d:`M${X0} ${YT} L${X0} ${YB} L${X1} ${YB}`,fill:'none',stroke:'#1e293b','stroke-width':5,'stroke-linecap':'round'},s);
  const yl=T(s,0,0,cond?['קצב הצמיחה','של הצמח']:['קצב','הפוטוסינתזה'],{size:28,w:800,fill:'#1e293b'});yl.setAttribute('transform','translate(48 230) rotate(-90)');
  T(s,(X0+X1)/2,478,cond?'לחות הקרקע':'עוצמת האור',{size:32,w:800,fill:'#1e293b'});
  T(s,X0+60,447,cond?'מעט מאוד':'חושך',{size:26,w:700,fill:'#475569'});T(s,X1-60,447,cond?'הרבה מאוד':'אור חזק',{size:26,w:700,fill:'#475569'});
  a.dark=dark;a.col=col;a.p=0;a.tp=0;
  if(cond){a.band=E('rect',{x:a.X(.37),y:YT,width:a.X(.63)-a.X(.37),height:YB-YT,fill:col,opacity:0},s);
    a.bandT=T(s,a.X(.5),398,'הטווח המיטבי',{size:30,w:800,fill:dark});a.bandT.setAttribute('opacity',0);}
  else{a.knee=E('path',{d:`M${a.X(.46)} ${YB} L${a.X(.46)} ${a.Y(a.f(.46))}`,stroke:'#64748b','stroke-width':4,'stroke-dasharray':'12 8',opacity:0},s);}
  a.line=E('path',{d:'',fill:'none',stroke:col,'stroke-width':9,'stroke-linecap':'round','stroke-linejoin':'round'},s);
  a.dot=E('circle',{r:12,fill:col,stroke:'#fff','stroke-width':3,opacity:0},s);
  a.tip=emo(s,0,0,cond?'🥀':'🌥️',64);a.tip.setAttribute('opacity',0);
  const bx=(x,y,w,h,lines,ic,st)=>{const g=E('g',{opacity:0},s);E('rect',{x,y,width:w,height:h,rx:16,fill:'#fff',stroke:col,'stroke-width':4},g);
    emo(g,x+w-48,y+h/2,ic,56);T(g,x+w-100,y+h/2-(lines.length-1)*17+9,lines,{anchor:'start',size:28,w:700,fill:'#0f172a'});g.st=st;return g;};
  a.boxes=cond?[bx(150,34,340,128,['מעט מדי לחות:','הצמח קמל,','הצמיחה איטית'],'🥀',2),bx(840,34,340,128,['יותר מדי לחות:','השורשים נחנקים,','הצמיחה יורדת שוב'],'🌊',4)]
   :[bx(150,30,400,104,['האור הוא הגורם המגביל:','יותר אור, יותר פוטוסינתזה'],'☀️',2),bx(620,175,540,142,['יותר אור כבר לא מעלה את הקצב:','משאב אחר (מים, CO₂) הוא','עכשיו הגורם המגביל'],'💧',3)];
  a.tgt=cond?{2:.3,3:.5,4:1}:{2:.46,3:1};},
state(sc,a,st){a.tp=st<2?0:(a.tgt[st]!=null?a.tgt[st]:Math.max(...Object.values(a.tgt)));if(st<2)a.p=0;},
tick(sc,a,dt){const st=a.st,cond=a.kind==='cond';
  a.p+=(a.tp-a.p)*Math.min(1,dt*2.2)+Math.sign(a.tp-a.p)*dt*.02;if(Math.abs(a.tp-a.p)<.004)a.p=a.tp;
  const p=clamp(a.p,0,1),N=140,pts=[];for(let i=0;i<=N;i++){const u=p*i/N;pts.push(a.X(u).toFixed(1)+' '+a.Y(a.f(u)).toFixed(1));}
  a.line.setAttribute('d',p>0.002?'M'+pts.join(' L'):'');
  const show=p>0.002;a.dot.setAttribute('opacity',show?1:0);a.tip.setAttribute('opacity',show?1:0);
  if(show){const x=a.X(p),y=a.Y(a.f(p));a.dot.setAttribute('cx',x);a.dot.setAttribute('cy',y);a.tip.setAttribute('x',x);a.tip.setAttribute('y',y-46);
    a.tip.textContent=cond?(p<.32?'🥀':p<.64?'🌿':'🌊'):(p<.2?'🌥️':p<.46?'🌤️':'☀️');}
  const fade=(el,on)=>{const o=+el.getAttribute('opacity')||0,n=o+((on?1:0)-o)*Math.min(1,dt*5);el.setAttribute('opacity',n.toFixed(3));};
  a.boxes.forEach(g=>fade(g,st>=g.st));
  if(cond){const o=+a.band.getAttribute('opacity')||0,t=(st>=3?.14:0);a.band.setAttribute('opacity',(o+(t-o)*Math.min(1,dt*5)).toFixed(3));fade(a.bandT,st>=3);}
  else fade(a.knee,st>=3);}
};

/* =================================================================== */
/* חוות הזברות של סטנלי: הדגמה בקליקר. בכל אירוע לחיצה אחת לשאלה ("מה לדעתכם יקרה?") ולחיצה לתשובה. */
REG.farm={
init(sc,a){const s=svgIn(sc,1220,490,'#fff');a.s=s;
  const gx=120,gy=30,gw=640,gh=360;a.X=t=>gx+t/55*gw;a.Y=v=>gy+gh-v/800*gh;
  E('path',{d:`M${gx} ${gy} L${gx} ${gy+gh} L${gx+gw} ${gy+gh}`,fill:'none',stroke:'#1e293b','stroke-width':5,'stroke-linecap':'round'},s);
  [0,200,400,600,800].forEach(v=>{E('path',{d:`M${gx-8} ${a.Y(v)} L${gx} ${a.Y(v)}`,stroke:'#1e293b','stroke-width':3},s);T(s,gx-14,a.Y(v)+9,String(v),{anchor:'end',size:24,w:600,ltr:true});});
  [0,10,20,30,40,50].forEach(t=>T(s,a.X(t),gy+gh+32,String(t),{size:24,w:600,ltr:true}));
  T(s,gx+gw/2,gy+gh+72,'שנים',{size:28,w:800});const yl=T(s,0,0,'מספר הזברות',{size:28,w:800});yl.setAttribute('transform',`translate(44 ${gy+gh/2}) rotate(-90)`);
  const KS=[[0,15,300],[15,25,200],[25,55,500]];a.KS=KS;a.kg=E('g',{},s);
  let N=20;const pts=[[0,20]];for(let y=1;y<=55;y++){const K=y<=15?300:y<=25?200:500;
    if(y===41){N=Math.max(20,N-250);pts.push([40.0001,N]);}
    N=N+.55*N*(1-N/K)+Math.sin(y*1.7)*K*.035;N=Math.max(5,N);pts.push([y,N]);}
  a.pts=pts;a.line=E('path',{d:'',fill:'none',stroke:'#b45309','stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round'},s);
  a.tip=emo(s,0,0,'🦓',54);a.tip.setAttribute('opacity',0);
  a.kl=E('g',{opacity:0},s);E('rect',{x:0,y:0,width:250,height:46,rx:10,fill:'#fff',stroke:'#1d4ed8','stroke-width':2.5},a.kl);a.klt=T(a.kl,125,32,'',{size:26,w:800,fill:'#1e3a8a'});
  // לוח הטקסט
  E('rect',{x:800,y:20,width:400,height:450,rx:18,fill:'#f8fafc',stroke:'#cbd5e1','stroke-width':3},s);a.pg=E('g',{},s);
  a.S=[
   {h:['בחווה של סטנלי יש:','🌾 עשב ל-300 זברות','💧 מים ל-500 זברות'],q:'כמה זברות תוכל החווה לקיים לאורך זמן?'},
   {h:['נכנסות 20 זברות.','האוכלוסייה גדלה ומתייצבת סביב 300.'],r:'העשב נגמר ראשון: הוא הגורם המגביל, והוא קובע את כושר הנשיאה.'},
   {h:['☀️ בצורת!','המים מספיקים עכשיו רק ל-200 זברות.'],q:'מה יקרה לכושר הנשיאה?'},
   {h:['האוכלוסייה יורדת ל-200.'],r:'עכשיו המים הם הגורם המגביל, ולכן כושר הנשיאה ירד.'},
   {h:['🌧️ הגשמים חזרו: מים ל-500 זברות.','סטנלי מוסיף חציר: מזון ל-700 זברות.'],q:'מה יהיה כושר הנשיאה עכשיו?'},
   {h:['האוכלוסייה גדלה ומתייצבת סביב 500.'],r:'המזון כבר לא במחסור. המים מגבילים: הגורם המגביל התחלף.'},
   {h:['🎯 ציידים צדו 250 זברות בשנה אחת.','המים והמזון לא השתנו.'],q:'מה יקרה לאוכלוסייה אחרי הציד?'},
   {h:['האוכלוסייה חוזרת לגדול עד 500.'],r:'ציד חד־פעמי מקטין את האוכלוסייה, אבל לא את כושר הנשיאה.'},
   {h:['כושר הנשיאה נקבע לפי הגורם המגביל.','כשהגורם המגביל משתנה, משתנה גם כושר הנשיאה.'],r:'ומיליון זברות? רק עם הרבה יותר מים ומזון 😉'}];
  a.T0=0;a.tt=0;},
state(sc,a,st){const L=a.S[Math.min(st,9)-1];a.pg.textContent='';a.pg.setAttribute('opacity',0);a.pgo=0;
  const wrap=(t,n)=>{const w=t.split(' '),o=[];let c='';w.forEach(x=>{if((c+' '+x).trim().length>n&&c){o.push(c);c=x;}else c=(c+' '+x).trim();});if(c)o.push(c);return o;};
  let y=70;const add=(lines,o)=>{const ls=[];lines.forEach(l=>wrap(l,o.n||23).forEach(x=>ls.push(x)));const t=T(a.pg,1170,y,ls,{anchor:'start',size:o.size||28,w:o.w||700,fill:o.fill||'#0f172a'});y+=ls.length*(o.size||28)*1.25+22;return t;};
  add(L.h,{});
  if(L.q){const n=wrap('❓ '+L.q,23).length;E('rect',{x:818,y:y-6,width:364,height:n*35+34,rx:14,fill:'#fef3c7',stroke:'#d97706','stroke-width':3},a.pg);y+=34;add(['❓ '+L.q],{fill:'#78350f',w:800});}
  if(L.r){const n=wrap(L.r,23).length;E('rect',{x:818,y:y-6,width:364,height:n*35+34,rx:14,fill:'#dcfce7',stroke:'#15803d','stroke-width':3},a.pg);y+=34;add([L.r],{fill:'#14532d',w:800});}
  a.tt=[0,0,15,15,25,25,40,40,55,55][Math.min(st,9)];},
tick(sc,a,dt){a.pgo=Math.min(1,(a.pgo||0)+dt*3);a.pg.setAttribute('opacity',a.pgo);
  const d=a.tt-a.T0;a.T0+=Math.sign(d)*Math.min(Math.abs(d),dt*16);const T0=a.T0;
  const P=a.pts,use=[];for(let i=0;i<P.length;i++){if(P[i][0]<=T0)use.push(P[i]);else{const q=P[i-1];if(q&&P[i][0]-q[0]>.001){const k=(T0-q[0])/(P[i][0]-q[0]);use.push([T0,q[1]+(P[i][1]-q[1])*k]);}break;}}
  a.line.setAttribute('d',use.length>1?'M'+use.map(p=>a.X(p[0]).toFixed(1)+' '+a.Y(p[1]).toFixed(1)).join(' L'):'');
  const last=use[use.length-1];a.tip.setAttribute('opacity',last&&T0>.1?1:0);if(last){a.tip.setAttribute('x',a.X(last[0])+4);a.tip.setAttribute('y',a.Y(last[1])-40);}
  a.kg.textContent='';let cur=null;a.KS.forEach(([t0,t1,K])=>{if(T0>t0+.05){const e=Math.min(T0,t1);E('path',{d:`M${a.X(t0)} ${a.Y(K)} L${a.X(e)} ${a.Y(K)}`,stroke:'#1d4ed8','stroke-width':4,'stroke-dasharray':'12 8'},a.kg);cur=[K,e];}});
  a.kl.setAttribute('opacity',cur?1:0);if(cur){a.kl.setAttribute('transform',`translate(${Math.max(130,Math.min(a.X(cur[1])-250,500))} ${a.Y(cur[0])-(cur[0]===200?-8:56)})`);a.klt.textContent='כושר נשיאה: '+cur[0];}}
};

/* =================================================================== */
REG.confetti={
init(sc,a){const s=E('svg',{viewBox:'0 0 1280 720',class:'ansvg'},sc);a.s=s;sc.style.background='transparent';sc.style.boxShadow='none';sc.style.pointerEvents='none';
  const C=['#f97316','#eab308','#22c55e','#3b82f6','#a855f7','#ec4899','#14b8a6'];a.p=[];
  for(let k=0;k<90;k++){const r=E('rect',{width:12,height:18,rx:3,fill:C[k%7]},s);a.p.push({r,x:Math.random()*1280,y:-Math.random()*720,v:60+Math.random()*90,w:Math.random()*6,ph:Math.random()*6});}},
tick(sc,a,dt){a.p.forEach(q=>{q.y+=q.v*dt;if(q.y>740&&a.T<9)q.y=-20;q.r.setAttribute('transform',`translate(${q.x+Math.sin(a.T*2+q.ph)*20} ${q.y}) rotate(${a.T*90*q.w})`);});}
};
})();
