window.__deck={S:function(){return[]},cur:0,editing:false,go:function(){},next:function(){},show:function(){}};window.Deck={cleaners:[],component:function(){}};
;
window.KIT={"labsUrl": "https://urony.github.io/labs-for-all-presentations/gynecology-pregnancy", "labsLive": [], "title": "גניקולוגיה ג - הריון וסביבו", "stations": [{"name": "תזכורת: המחזור", "icon": "🔄", "color": "#9d174d"}, {"name": "אמצעי מניעה", "icon": "🛡️", "color": "#0369a1"}, {"name": "הפסקת הריון", "icon": "⚖️", "color": "#6d28d9"}, {"name": "הריון", "icon": "🤰", "color": "#be123c"}, {"name": "לידה", "icon": "👶", "color": "#b45309"}, {"name": "אי פוריות", "icon": "🧪", "color": "#0f766e"}], "glossary": [["גופיף צהוב", "Corpus luteum", "מה שנשאר מהזקיק אחרי הביוץ. מפריש פרוגסטרון (ומעט אסטרוגן). בלי הריון מתנוון אחרי כ-12 יום.", ["הגופיף הצהוב"]], ["hCG", "human chorionic gonadotropin", "הורמון שהשליה מפרישה מאז ההשרשה. שומר על הגופיף הצהוב, ומזוהה בבדיקת ההריון.", []], ["משוב שלילי", "Negative feedback", "התוצאה מדכאת את הגורם שיצר אותה, וכך המערכת נשמרת יציבה.", []], ["משוב חיובי", "Positive feedback", "התוצאה מגבירה את הגורם, עד אירוע שעוצר את הלולאה (כמו בלידה).", []], ["זיגוטה", "Zygote", "ביצית מופרית: התא הראשון של העובר.", []], ["מורולה", "Morula", "כדור של 16 עד 64 תאים, כ-4 ימים אחרי ההפריה.", []], ["בלסטוציסט", "Blastocyst", "שק הנבט: כדור חלול עם גוש תאים פנימי, כ-5 ימים אחרי ההפריה. הוא שמושרש ברירית.", ["שק הנבט"]], ["השרשה", "Implantation", "חדירת הבלסטוציסט לרירית הרחם, ביום 6 עד 7 אחרי ההפריה.", []], ["שליה", "Placenta", "איבר משותף לעובר ולאם. דרכו עוברים חמצן, מזון ופסולת, והוא מפריש הורמונים.", ["השליה"]], ["רעלת הריון", "Pre-eclampsia", "לחץ דם 140/90 ומעלה אחרי שבוע 20, עם חלבון בשתן או פגיעה באיבר.", []], ["סוכרת הריונית", "Gestational diabetes", "סוכרת שמאובחנת לראשונה בהריון, בגלל הורמוני שליה שפועלים נגד האינסולין.", []], ["אוקסיטוצין", "Oxytocin", "הורמון מההיפופיזה האחורית: צירים בלידה ושחרור חלב בהנקה.", []], ["פרולקטין", "Prolactin", "הורמון מההיפופיזה הקדמית שמפעיל ייצור חלב.", []], ["אי פוריות", "Infertility", "חוסר יכולת להיכנס להריון אחרי שנה של ניסיונות.", []], ["תסמונת שחלות פוליציסטיות", "PCOS", "הפרעה הורמונלית: עודף אנדרוגנים, ביוץ לא סדיר והרבה זקיקים קטנים. הסיבה השכיחה לאי ביוץ.", ["PCOS"]], ["הפריה חוץ גופית", "IVF", "הפריה של ביצית בזרע במעבדה, והחזרת העובר לרחם.", ["IVF"]], ["וזקטומיה", "Vasectomy", "קשירה או חיתוך של צינור הזרע אצל הגבר, לצורך מניעה קבועה.", []]]};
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

;
/* גניקולוגיה ג, הריון וסביבו: מעבדות (אושרו 11.12.2026).
   קלקלו את המשוב (feedback), מקלון בדיקת הריון (ptest), מה האבחנה? (preec), מה אומר ה-FSH? (fsh),
   מוניטור חדר הלידה (dilate), חדר האבחון (room). העזרים מועתקים ממבוא לאקולוגיה.
   כללים: שום דבר לא מסומן מראש; טעות = "לא נכון" וניסיון נוסף; הסבר רק אחרי תשובה נכונה; הקליקר לוחץ על כפתור ה-▶ הבא. */
(function(){
'use strict';
if(!window.Kit)return;
const NS='http://www.w3.org/2000/svg';
const S=(tag,a,p,txt)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;if(p)p.appendChild(e);return e;};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function T(p,x,y,str,size,o){o=o||{};size=Math.max(size,26);const t=S('text',{x,y,'font-size':size,'text-anchor':o.a||'middle','font-weight':o.w||700,fill:o.fill||'#0f172a',direction:o.ltr?'ltr':'rtl'},p);t.textContent=str;return t;}
function tween(api,ms,fn,done){if(api.reduced){fn(1);if(done)done();return;}const t0=performance.now();
  api.frame((dt,now)=>{const p=Math.max(0,Math.min(1,(now-t0)/ms));fn(ease(p));if(p>=1){if(done)done();return false;}});}
function pop(api,el){if(api.reduced||!el.animate)return;el.animate([{opacity:0},{opacity:1}],{duration:420});}
function ask(api,parent,q,opts,onOk){const w=api.el('div','pred');w.innerHTML=`<div class="pq">🤔 ${q}</div>`;const row=api.el('div','popts'),fb=api.el('div','pfb');w.append(row,fb);
  shuffle(opts).forEach(o=>{const b=api.el('button','b',o.t);b.onclick=e=>{e.stopPropagation();b.blur();if(b.disabled)return;
    if(o.ok){row.querySelectorAll('.b').forEach(x=>{x.disabled=true;if(x!==b)x.style.display='none';});b.classList.add('ok');w.classList.add('done');fb.innerHTML='✅ נכון. '+(o.why||'');fb.className='pfb in ok';if(onOk)onOk(w._tries||0);}
    else{w._tries=(w._tries||0)+1;b.disabled=true;b.classList.add('no');fb.innerHTML='❌ לא נכון. נסו שוב.';fb.className='pfb in no';}};row.appendChild(b);});
  parent.appendChild(w);reveal(w);return w;}
function reveal(el){requestAnimationFrame(()=>{const sd=el.closest('.side')||el.parentElement;if(sd&&sd.scrollHeight>sd.clientHeight)sd.scrollTo({top:sd.scrollHeight,behavior:'smooth'});});}
function goBtn(api,parent,label,fn,ms){parent.querySelectorAll('.b.go[data-used]').forEach(x=>x.remove());const b=api.btn(parent,label,()=>{if(b.disabled)return;b.disabled=true;b.dataset.used=1;hold(api,ms||1200);fn();},'go');reveal(b);return b;}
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
const lerp=(a,b,k)=>a+(b-a)*k;

/* ============================ 1. קלקלו את המשוב (שקף 24) ============================ */
/* הציר: היפותלמוס ← GnRH ← היפופיזה ← FSH/LH ← שחלה ← אסטרוגן ופרוגסטרון ← משוב שלילי. מקלקלים חוליה ורואים מה קורה. */
Kit.lab('feedback',{t:'🔧 קלקלו את המשוב',sub:'מה קורה לציר ההורמונים, לביוץ ולרירית, כשמשנים חוליה אחת?',how:['התרחיש','ניבוי','רואים','סיכום'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 470','labsvg');
  const BOX=[[410,40,'🧠 היפותלמוס','#6d28d9'],[410,150,'🫘 היפופיזה','#0369a1'],[410,260,'🥚 שחלה','#b45309'],[410,370,'🛏️ רירית הרחם','#be123c']];
  BOX.forEach(([x,y,t,c])=>{R(sv,x-130,y,260,64,18,'#fff',c,4);T(sv,x,y+42,t,28,{w:800});});
  Ar(sv,410,104,410,146,'#475569',5);Ar(sv,410,214,410,256,'#475569',5);Ar(sv,410,324,410,366,'#475569',5);
  T(sv,428,134,'GnRH',22,{ltr:true,a:'start',w:800,fill:'#4c1d95'});T(sv,428,244,'FSH, LH',22,{ltr:true,a:'start',w:800,fill:'#075985'});T(sv,426,338,'אסטרוגן,',22,{a:'end',w:800,fill:'#7c2d12'});T(sv,426,363,'פרוגסטרון',22,{a:'end',w:800,fill:'#7c2d12'});
  // לולאת המשוב השלילי
  Pp(sv,'M280 292 C170 292 170 72 276 72','none','#b91c1c',5).setAttribute('stroke-dasharray','12 8');Pp(sv,'M280 292 C190 292 190 182 276 182','none','#b91c1c',5).setAttribute('stroke-dasharray','12 8');
  T(sv,150,190,'➖',40,{ltr:true});T(sv,150,240,'משוב',24,{w:800,fill:'#7f1d1d'});T(sv,150,268,'שלילי',24,{w:800,fill:'#7f1d1d'});
  // מדי רמה
  const gauge=(x,lbl,col)=>{R(sv,x-26,60,52,300,12,'#f1f5f9','#94a3b8',2);const b=R(sv,x-26,360,52,0,12,col);T(sv,x,400,lbl,22,{w:800,ltr:/[A-Z]/.test(lbl)});return b;};
  const gF=gauge(660,'FSH/LH','#2563eb'),gS=gauge(750,'E, P','#db2777');T(sv,705,440,'רמה בדם',22,{w:700,fill:'#475569'});
  const set=(b,v)=>tween(api,700,k=>{const cur=+b.getAttribute('height')||0,h=cur+(v*300-cur)*k;b.setAttribute('y',360-h);b.setAttribute('height',h);});
  const flag=G(sv);
  const SC=[{t:'<b>מצב רגיל:</b> באמצע המחזור יש שיא של LH, וביוץ. אחרי הביוץ הגופיף הצהוב מפריש פרוגסטרון.',f:.55,s:.55,mark:'',
     q:'אישה מתחילה לקחת גלולה משולבת (אסטרוגן ופרוגסטרון סינתטיים) כל יום. מה יקרה ל-FSH ול-LH?',o:[{t:'ירדו',ok:true,why:'הרמה הגבוהה והקבועה של ההורמונים מפעילה משוב שלילי על ההיפותלמוס וההיפופיזה.'},{t:'יעלו',ok:false},{t:'לא ישתנו',ok:false}],F:.12,S:.85,
     q2:'ומה יקרה לביוץ?',o2:[{t:'לא יהיה ביוץ',ok:true,why:'בלי FSH הזקיק לא מבשיל, ובלי שיא LH אין ביוץ. זה המנגנון העיקרי של הגלולה.'},{t:'יהיו שני ביוצים',ok:false},{t:'הביוץ יוקדם',ok:false}],m2:'ov'},
    {t:'<b>אין הריון:</b> הגופיף הצהוב מתנוון ביום 25 בערך.',q:'מה יקרה לפרוגסטרון ולרירית?',o:[{t:'הפרוגסטרון יורד, והרירית נושרת (וסת)',ok:true,why:'הפרוגסטרון הוא שמחזיק את הרירית. כשהוא יורד, היא נושרת.'},{t:'הפרוגסטרון עולה, והרירית מתעבה',ok:false},{t:'שום דבר לא משתנה',ok:false}],F:.3,S:.1,m2:'ut'},
    {t:'<b>כן הריון:</b> השליה מפרישה hCG.',q:'מה יקרה לגופיף הצהוב?',o:[{t:'יישמר וימשיך להפריש פרוגסטרון',ok:true,why:'hCG פועל כמו LH ושומר על הגופיף הצהוב, ולכן אין וסת.'},{t:'יתנוון מהר יותר',ok:false},{t:'יהפוך לזקיק חדש',ok:false}],F:.05,S:.95,m2:'ok'},
    {t:'<b>השחלה מפסיקה להגיב</b> (למשל, אין בה כמעט ביציות).',q:'מה יקרה ל-FSH?',o:[{t:'יעלה מאוד',ok:true,why:'אין אסטרוגן ופרוגסטרון, ולכן אין משוב שלילי: ההיפופיזה "צועקת" חזק יותר. כך מאבחנים בעיה בשחלה.'},{t:'יירד',ok:false},{t:'לא ישתנה',ok:false}],F:.98,S:.05,m2:'ov'}];
  set(gF,.55);set(gS,.55);
  const top=api.el('div',''),go=api.el('div','gorow');side.append(top,go);let i=0;
  const mark=m=>{flag.innerHTML='';if(m==='ov'){R(flag,560,262,60,60,30,'#fee2e2','#b91c1c',3);T(flag,590,302,'✖',30,{ltr:true,fill:'#991b1b'});}
    if(m==='ut'){T(flag,590,412,'🩸',34,{ltr:true});}if(m==='ok'){T(flag,590,302,'🟡',34,{ltr:true});T(flag,590,412,'✔',30,{ltr:true,fill:'#166534'});}};
  const next=()=>{top.innerHTML='';go.innerHTML='';
    if(i>=SC.length){mark('');set(gF,.55);set(gS,.55);api.box(top,'<b>משוב שלילי שומר על איזון:</b> הרבה אסטרוגן ופרוגסטרון ← פחות FSH ו-LH. הגלולה "מרמה" את המשוב. hCG עוקף אותו בהריון. ושחלה שלא מגיבה ← FSH גבוה.','g');return;}
    const o=SC[i];api.box(top,o.t,'y');mark('');
    ask(api,top,o.q,o.o,()=>{set(gF,o.F);set(gS,o.S);
      const fin=()=>{mark(o.m2);i++;goBtn(api,go,i<SC.length?'▶ התרחיש הבא':'▶ סיכום',next,800);};
      if(o.q2){ask(api,top,o.q2,o.o2,()=>{trimPreds(top);fin();});}else fin();});};
  next();api.onNext=()=>busy(api)||!!top.querySelector('.pred:not(.done)');}});

/* ============================ 2. מקלון בדיקת הריון (nhcg) ============================ */
Kit.lab('ptest',{t:'🧪 מקלון בדיקת הריון',sub:'איך מקלון של בית מרקחת מזהה hCG? ומה אומרת כל תוצאה?',how:['מבנה המקלון','קוראים תוצאות','מתי לבדוק?','סיכום'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 470','labsvg');
  R(sv,40,170,740,110,55,'#fff','#94a3b8',4);R(sv,640,180,130,90,40,'#e0f2fe','#0369a1',3);T(sv,705,310,'אזור הטבילה',22,{w:700});
  R(sv,260,190,240,70,12,'#f8fafc','#cbd5e1',3);const liq=R(sv,640,180,0,90,40,'#fde68a');liq.setAttribute('opacity',.6);
  const lineT=R(sv,420,196,12,58,4,'#fbcfe8'),lineC=R(sv,330,196,12,58,4,'#fbcfe8');T(sv,426,310,'T',28,{ltr:true,w:800});T(sv,336,310,'C',28,{ltr:true,w:800});
  T(sv,426,346,'פס בדיקה',22,{w:700});T(sv,336,346,'פס ביקורת',22,{w:700});
  T(sv,410,80,'נוגדנים צבועים ← נקשרים ל-hCG ← נתפסים בפס T.',24,{w:700,fill:'#334155'});T(sv,410,118,'נוגדנים שלא נקשרו נתפסים בפס C (המקלון עבד).',24,{w:700,fill:'#334155'});
  const run=(t,c,done)=>{lineT.setAttribute('fill','#fbcfe8');lineC.setAttribute('fill','#fbcfe8');tween(api,1300,k=>{liq.setAttribute('x',640-k*600);liq.setAttribute('width',k*600+130);},()=>{
    if(c)lineC.setAttribute('fill','#be185d');if(t)lineT.setAttribute('fill','#be185d');if(done)done();});};
  const top=api.el('div',''),go=api.el('div','gorow');side.append(top,go);
  const R1=[{t:true,c:true,a:'חיובי: יש hCG, בהריון.'},{t:false,c:true,a:'שלילי: אין hCG (או שעוד מוקדם מדי).'},{t:true,c:false,a:'לא תקין: פס הביקורת לא הופיע, צריך לבדוק שוב.'}];
  const opts=R1.map(r=>r.a);let i=0;
  const step=()=>{top.innerHTML='';go.innerHTML='';
    if(i<3){const r=R1[i];api.box(top,`<b>מקלון ${i+1} מתוך 3:</b> טובלים בשתן...`,'y');
      run(r.t,r.c,()=>ask(api,top,'מה התוצאה אומרת?',opts.map(a=>({t:a,ok:a===r.a,why:''})),()=>{i++;goBtn(api,go,i<3?'▶ המקלון הבא':'▶ ומתי לבדוק?',step,1500);}));return;}
    if(i===3){api.box(top,'<b>נועה</b> בדקה 3 ימים אחרי יחסי מין, והתוצאה שלילית. אחרי שבועיים היא בדקה שוב, והתוצאה חיובית.','y');run(false,true);
      ask(api,top,'למה הבדיקה הראשונה יצאה שלילית?',[{t:'עוד לא הייתה השרשה, ולכן עוד לא היה hCG',ok:true,why:'hCG מופרש רק אחרי ההשרשה (יום 6 עד 7 אחרי ההפריה), והרמה צריכה לעלות. לכן בודקים סביב מועד הווסת הצפוי.'},{t:'המקלון היה פגום',ok:false},{t:'hCG מופרש רק בשליש השני',ok:false}],()=>{run(true,true);i++;goBtn(api,go,'▶ סיכום',step,1500);});return;}
    api.box(top,'<b>המקלון מזהה hCG</b>, הורמון שמופרש רק בהריון. פס C אומר שהבדיקה עבדה, ופס T אומר שיש hCG. תשובה שלילית מוקדמת מדי לא מספיקה: בודקים שוב אחרי כמה ימים.','g');};
  step();api.onNext=()=>busy(api)||!!top.querySelector('.pred:not(.done)');}});

/* ============================ 4. מה האבחנה? לחץ דם בהריון (p71) ============================ */
const DX=['תקין','יתר לחץ דם הריוני','רעלת הריון','רעלת הריון קשה','יתר לחץ דם כרוני'];
const PCASE=[{w:12,s:105,d:65,p:'אין חלבון בשתן.',k:0,why:'בשליש הראשון לחץ הדם נוטה לרדת. זה תקין.'},
  {w:32,s:145,d:92,p:'אין חלבון בשתן. לפני ההריון לחץ הדם היה תקין.',k:1,why:'140/90 ומעלה אחרי שבוע 20, בלי חלבון ובלי פגיעה באיבר.'},
  {w:30,s:150,d:95,p:'יש חלבון בשתן, ובצקות ברגליים.',k:2,why:'140/90 ומעלה אחרי שבוע 20, ועוד חלבון בשתן.'},
  {w:34,s:165,d:112,p:'חלבון בשתן, כאבי ראש קשים והפרעות ראייה.',k:3,why:'160/110 ומעלה, עם תסמינים של פגיעה במוח. מצב חירום: לרוב מיילדים.'},
  {w:10,s:146,d:94,p:'גם לפני ההריון לחץ הדם שלה היה גבוה.',k:4,why:'היה לפני ההריון (ונמדד לפני שבוע 20).'}];
Kit.lab('preec',{t:'🩺 מה האבחנה?',sub:'חמש נשים הרות במרפאה. לפי השבוע, לחץ הדם והשתן: מה האבחנה?',how:['מודדים','מאבחנים','סיכום'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 470','labsvg');
  R(sv,40,40,740,390,24,'#fff','#cbd5e1',3);const wk=T(sv,410,100,'',34,{w:800,fill:'#701a4a'});
  const bp=T(sv,410,230,'',96,{w:800,ltr:true});T(sv,410,280,'מ"מ כספית',24,{w:700,fill:'#475569'});const ur=T(sv,410,360,'',28,{w:700});
  const top=api.el('div',''),go=api.el('div','gorow');side.append(top,go);let i=0;const order=shuffle(PCASE);
  const next=()=>{top.innerHTML='';go.innerHTML='';
    if(i>=order.length){wk.textContent='';bp.textContent='';ur.textContent='';api.box(top,'<b>הכלל:</b> 140/90 ומעלה אחרי שבוע 20 = יתר לחץ דם הריוני. ועוד חלבון בשתן או פגיעה באיבר = רעלת הריון. 160/110 ומעלה = קשה. ואם היה לפני ההריון = כרוני.','g');return;}
    const o=order[i];wk.textContent='שבוע '+o.w;ur.textContent=o.p;tween(api,900,k=>{bp.textContent=Math.round(o.s*k)+'/'+Math.round(o.d*k);});
    api.box(top,`<b>מטופלת ${i+1} מתוך ${order.length}</b>`,'y');
    ask(api,top,'מה האבחנה?',DX.map((t,j)=>({t,ok:j===o.k,why:o.why})),()=>{i++;goBtn(api,go,i<order.length?'▶ המטופלת הבאה':'▶ סיכום',next,900);});};
  next();api.onNext=()=>busy(api)||!!top.querySelector('.pred:not(.done)');}});

/* ============================ 5. מה אומר ה-FSH? (p84) ============================ */
const FC=[{n:'מיכל, 38',d:'כבר שנה אין וסת. גלי חום, הזעות לילה.',lvl:.95,lv:'גבוה',k:0,
   dx:[{t:'בעיה בשחלה: כמעט אין ביציות',ok:true,why:'השחלה לא מפרישה אסטרוגן, אין משוב שלילי, וה-FSH מטפס.'},{t:'בעיה בהיפופיזה',ok:false},{t:'שחלות פוליציסטיות',ok:false}],
   tx:[{t:'תרומת ביצית',ok:true,why:'השחלה לא תגיב להורמונים, אבל הרחם תקין: עובר מביצית של תורמת.'},{t:'זריקות FSH',ok:false},{t:'ירידה במשקל',ok:false}]},
  {n:'דנה, 24',d:'רצת מרתון, ירדה הרבה במשקל בשנה האחרונה, ובלחץ גדול לפני מבחנים. אין וסת.',lvl:.1,lv:'נמוך',k:1,
   dx:[{t:'בעיה בבקרה: ההיפותלמוס מדוכא',ok:true,why:'לחץ (קורטיזול), מאמץ קיצוני ומשקל נמוך מדכאים את ה-GnRH, ולכן FSH ו-LH נמוכים.'},{t:'השחלות לא מגיבות',ok:false},{t:'שחלות פוליציסטיות',ok:false}],
   tx:[{t:'לטפל בגורם, ולתת את ההורמונים החסרים',ok:true,why:'השחלות תקינות: כשמחזירים את האות, הן חוזרות לעבוד.'},{t:'תרומת ביצית',ok:false},{t:'כריתת חצוצרות',ok:false}]},
  {n:'רוני, 27',d:'מחזורים כל 45 עד 60 יום, אקנה, שעירות יתר, עלייה במשקל. בעל־שמע: הרבה זקיקים קטנים.',lvl:.45,lv:'תקין יחסית',k:2,
   dx:[{t:'שחלות פוליציסטיות (PCOS)',ok:true,why:'תנגודת לאינסולין ← אנדרוגנים ← יחס LH:FSH גבוה. הרבה זקיקים מתחילים, אף אחד לא מבשיל.'},{t:'השחלות לא מגיבות',ok:false},{t:'בעיה בהיפופיזה',ok:false}],
   tx:[{t:'שינוי אורח חיים, ואם צריך מטפורמין והשראת ביוץ',ok:true,why:'ירידה של 5% עד 10% במשקל משפרת את התנגודת לאינסולין ולעיתים מחזירה ביוץ.'},{t:'תרומת ביצית',ok:false},{t:'שום טיפול לא יעזור',ok:false}]}];
Kit.lab('fsh',{t:'🧪 מה אומר ה-FSH?',sub:'שלוש נשים לא מבייצות. בודקים FSH: איפה הבעיה, ואיך מטפלים?',how:['המקרה','ה-FSH','אבחנה','טיפול'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 470','labsvg');
  R(sv,560,40,80,360,16,'#f1f5f9','#94a3b8',3);const bar=R(sv,560,400,80,0,16,'#2563eb');T(sv,600,440,'FSH',28,{ltr:true,w:800});
  R(sv,560,40+360*.2,80,360*.4,0,'#dcfce7');T(sv,690,40+360*.42,'טווח תקין',22,{w:700,fill:'#166534',a:'start'});
  const nm=T(sv,280,110,'',34,{w:800,fill:'#701a4a'});const dsc=S('text',{x:280,y:170,'font-size':25,'text-anchor':'middle','font-weight':600,fill:'#0f172a',direction:'rtl'},sv);
  const lvl=T(sv,280,380,'',34,{w:800});
  const wrap=(t)=>{dsc.textContent='';const w=t.split(' ');let L=[],c='';w.forEach(x=>{if((c+' '+x).length>28){L.push(c);c=x;}else c=c?c+' '+x:x;});L.push(c);L.forEach((l,i)=>{S('tspan',{x:280,dy:i?32:0},dsc,l);});};
  const top=api.el('div',''),go=api.el('div','gorow');side.append(top,go);let i=0;
  const next=()=>{top.innerHTML='';go.innerHTML='';
    if(i>=FC.length){nm.textContent='';dsc.textContent='';lvl.textContent='';api.box(top,'<b>FSH גבוה</b> = הבעיה בשחלה (אין משוב). <b>FSH נמוך</b> = הבעיה בבקרה (היפותלמוס או היפופיזה). <b>FSH תקין</b> עם סימני אנדרוגנים = PCOS.','g');return;}
    const o=FC[i];nm.textContent=o.n;wrap(o.d);lvl.textContent='';bar.setAttribute('height',0);bar.setAttribute('y',400);
    api.box(top,`<b>מקרה ${i+1} מתוך ${FC.length}</b>`,'y');
    ask(api,top,'מה תהיה כנראה רמת ה-FSH?',[{t:'גבוהה',ok:o.k===0,why:''},{t:'נמוכה',ok:o.k===1,why:''},{t:'תקינה יחסית',ok:o.k===2,why:''}],()=>{
      tween(api,900,k=>{const h=o.lvl*360*k;bar.setAttribute('y',400-h);bar.setAttribute('height',h);},()=>{lvl.textContent='FSH '+o.lv;});
      ask(api,top,'איפה הבעיה?',o.dx,()=>{trimPreds(top);ask(api,top,'מה הטיפול המתאים?',o.tx,()=>{trimPreds(top);i++;goBtn(api,go,i<FC.length?'▶ המקרה הבא':'▶ סיכום',next,900);});});});};
  next();api.onNext=()=>busy(api)||!!top.querySelector('.pred:not(.done)');}});

/* ============================ 6. מוניטור חדר הלידה (nlabor) ============================ */
Kit.lab('dilate',{t:'📏 מוניטור חדר הלידה',sub:'עוקבים אחרי הצירים ואחרי פתיחת צוואר הרחם. באיזה שלב אנחנו?',how:['קוראים את המוניטור','מזהים שלב','אוקסיטוצין','סיכום'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 470','labsvg');
  R(sv,30,30,760,250,16,'#f8fafc','#94a3b8',3);T(sv,770,62,'צירים (עוצמה)',24,{a:'start',w:800});
  const line=Pp(sv,'','none','#be123c',5);const cm=T(sv,410,360,'',44,{w:800,fill:'#701a4a'});const fr=T(sv,410,420,'',28,{w:700});
  let per=5,amp=.4,ph=0;const draw=()=>{let d='';for(let x=0;x<=740;x+=4){const t=(x/740)*30+ph;const c=Math.pow(Math.max(0,Math.sin(t/per*Math.PI)),6)*amp;d+=(x?'L':'M')+(780-x)+' '+(260-c*200).toFixed(1);}line.setAttribute('d',d);};
  api.frame(dt=>{ph+=dt*1.5;draw();});
  const top=api.el('div',''),go=api.el('div','gorow');side.append(top,go);
  const ST=['שלב 1: פתיחה','שלב 2: יציאת התינוck','שלב 3: יציאת השליה','עוד לא בלידה'].map(s=>s.replace('ck','ק'));
  const C=[{cm:'צוואר הרחם: 4 ס"מ',fr:'ציר כל 5 דקות, שנמשך כדקה.',per:5,amp:.6,k:0,why:'צירים סדירים פותחים את צוואר הרחם, ועוד לא הגענו ל-10 ס"מ.'},
    {cm:'צוואר הרחם: 0 ס"מ, סגור',fr:'התכווצויות חלשות ולא סדירות, שנעלמות במנוחה.',per:9,amp:.25,k:3,why:'התכווצויות "אימון" לא פותחות את צוואר הרחם.'},
    {cm:'צוואר הרחם: 10 ס"מ',fr:'ציר כל 2 דקות. היולדת מרגישה צורך ללחוץ.',per:2.2,amp:1,k:1,why:'פתיחה מלאה: עכשיו לוחצים, והתינוק יוצא.'},
    {cm:'👶 התינוק נולד!',fr:'עדיין יש כמה צירים חלשים.',per:4,amp:.35,k:2,why:'הצירים מפרידים את השליה מהדופן ומוציאים אותה.'}];
  let i=0;const next=()=>{top.innerHTML='';go.innerHTML='';
    if(i<C.length){const o=C[i];per=o.per;amp=o.amp;cm.textContent=o.cm;fr.textContent=o.fr;api.box(top,`<b>מדידה ${i+1} מתוך ${C.length}</b>`,'y');
      ask(api,top,'באיזה שלב אנחנו?',ST.map((t,j)=>({t,ok:j===o.k,why:o.why})),()=>{i++;goBtn(api,go,i<C.length?'▶ המדידה הבאה':'▶ ועכשיו: אוקסיטוצין',next,700);});return;}
    if(i===C.length){per=5;amp=.35;cm.textContent='צוואר הרחם: 5 ס"מ';fr.textContent='הצירים נחלשו, והלידה "נתקעה".';
      api.box(top,'הרופאה נותנת עירוי של אוקסיטוצין סינתטי (פיטוצין).','y');
      ask(api,top,'מה יקרה לצירים?',[{t:'יתחזקו ויתקרבו',ok:true,why:'אוקסיטוצין גורם לשריר הרחם להתכווץ. זה ההורמון של המשוב החיובי.'},{t:'ייחלשו',ok:false},{t:'ייעצרו',ok:false}],()=>{per=2.5;amp=.95;fr.textContent='הצירים חזרו: חזקים וסדירים.';i++;goBtn(api,go,'▶ סיכום',next,700);});return;}
    cm.textContent='';fr.textContent='';api.box(top,'<b>שלב 1:</b> פתיחה עד 10 ס"מ (הארוך). <b>שלב 2:</b> לחיצות ויציאת התינוק. <b>שלב 3:</b> יציאת השליה. את כולם מניע האוקסיטוצין, במשוב חיובי.','g');};
  next();api.onNext=()=>busy(api)||!!top.querySelector('.pred:not(.done)');}});

/* ============================ 7. חדר האבחון (nivf) ============================ */
const RM=[{n:'🩺 שירה, 34',d:'מחזור סדיר כל 28 יום. לפני כמה שנים: דלקת חמורה באגן. בדיקת הזרע של בן הזוג תקינה.',
   t:[{t:'צילום רחם וחצוצרות (HSG)',ok:true,why:'הסיפור (דלקת באגן) מכוון לחסימת חצוצרות.'},{t:'בדיקת FSH',ok:false},{t:'בדיקת זרע חוזרת',ok:false}],
   r:'בצילום: שתי החצוצרות חסומות.',
   x:[{t:'הפריה חוץ גופית (IVF)',ok:true,why:'עוקפים את החצוצרות: ההפריה במעבדה, והעובר מוחזר ישר לרחם.'},{t:'השראת ביוץ',ok:false},{t:'הזרעה תוך רחמית',ok:false}]},
  {n:'🩺 מאיה, 29',d:'מחזורים כל 45 עד 60 יום, אקנה ושעירות יתר.',
   t:[{t:'בדיקות הורמונים ועל־שמע של השחלות',ok:true,why:'מחזורים לא סדירים וסימני אנדרוגנים מכוונים לבעיית ביוץ.'},{t:'צילום רחם (HSG)',ok:false},{t:'לפרוסקופיה',ok:false}],
   r:'LH:FSH גבוה, טסטוסטרון גבוה, הרבה זקיקים קטנים: PCOS.',
   x:[{t:'שינוי אורח חיים, ואחר כך השראת ביוץ',ok:true,why:'הבעיה היא שאין ביוץ: קודם ירידה במשקל, ואחר כך תרופות שמביאות להבשלת זקיק.'},{t:'הפריה חוץ גופית מיד',ok:false},{t:'תרומת ביצית',ok:false}]},
  {n:'🩺 יעל ועומר',d:'אצל יעל הכול תקין. עומר: בגיל 15 עבר דלקת באשכים.',
   t:[{t:'בדיקת זרע',ok:true,why:'בכשליש מהזוגות הבעיה אצל הגבר, ויש כאן רמז.'},{t:'צילום רחם (HSG)',ok:false},{t:'בדיקת FSH ליעל',ok:false}],
   r:'בבדיקה: 4 מיליון תאי זרע למ"ל (תקין: 16 ומעלה), ומעט מאוד נעים.',
   x:[{t:'IVF עם הזרקת תא זרע לביצית (ICSI)',ok:true,why:'כשיש מעט מאוד זרע, מזריקים תא זרע אחד ישר לביצית.'},{t:'השראת ביוץ ליעל',ok:false},{t:'אין מה לעשות',ok:false}]}];
Kit.lab('room',{t:'🩺 חדר האבחון',sub:'זוגות מגיעים למרפאת הפוריות. איזו בדיקה, ומה הטיפול?',how:['המקרה','בדיקה','תוצאה','טיפול'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 470','labsvg');
  R(sv,40,30,740,410,24,'#fff','#cbd5e1',3);const nm=T(sv,410,90,'',36,{w:800,fill:'#701a4a'});
  const tx=S('text',{x:410,y:150,'font-size':27,'text-anchor':'middle','font-weight':600,fill:'#0f172a',direction:'rtl'},sv);
  const res=G(sv);
  const wrap=(el,t,y0,n)=>{el.textContent='';const w=t.split(' ');let L=[],c='';w.forEach(x=>{if((c+' '+x).length>n){L.push(c);c=x;}else c=c?c+' '+x:x;});L.push(c);L.forEach((l,i)=>S('tspan',{x:410,dy:i?36:0},el,l));};
  const top=api.el('div',''),go=api.el('div','gorow');side.append(top,go);let i=0;
  const next=()=>{top.innerHTML='';go.innerHTML='';res.innerHTML='';
    if(i>=RM.length){nm.textContent='';tx.textContent='';api.box(top,'<b>קודם מבינים איפה הבעיה,</b> ורק אחר כך בוחרים טיפול: חסימה ← עוקפים (IVF). אין ביוץ ← משרים ביוץ. בעיה בזרע ← מקרבים או מזריקים את הזרע (IUI, ICSI).','g');return;}
    const o=RM[i];nm.textContent=o.n;wrap(tx,o.d,150,34);api.box(top,`<b>מקרה ${i+1} מתוך ${RM.length}</b>`,'y');
    ask(api,top,'איזו בדיקה הכי כדאי לעשות קודם?',o.t,()=>{R(res,80,300,660,110,18,'#fef9c3','#a16207',3);const rt=S('text',{x:410,y:345,'font-size':26,'text-anchor':'middle','font-weight':700,fill:'#0f172a',direction:'rtl'},res);wrap(rt,'🔍 '+o.r,345,40);pop(api,res);
      ask(api,top,'מה הטיפול המתאים?',o.x,()=>{trimPreds(top);i++;goBtn(api,go,i<RM.length?'▶ המקרה הבא':'▶ סיכום',next,600);});});};
  next();api.onNext=()=>busy(api)||!!top.querySelector('.pred:not(.done)');}});
})();

;
/* גניקולוגיה ג, הריון וסביבו: הנפשות בקליקר (אושרו 11.12.2026). המסגרת מועתקת ממבוא לאקולוגיה.
   סצנה = <div class="free animscene" data-anim="שם">. סמנים <i class="f stm" data-o="k" data-sst="n"></i> מעלים את המצב בלחיצות. אחורה מחזיר.
   הכול רץ ב-requestAnimationFrame, ולכן כפתור ⏸ של המנוע עוצר (כלל 63).
   כתיבה: T(p,x,y,lines,{anchor:'start'}) = הקצה הימני של הטקסט ב-x (עברית).
   ההיגיון של כל הנפשה: בהערות המגיש של השקף, וב-ניתוח-והצעות.md. */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
const REG={};
function E(tag,a,p){const e=document.createElementNS(NS,tag);if(a)for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
function T(p,x,y,lines,o,o2){if(typeof o==='number'){o2=Object.assign({},o2||{});o2.size=o;o=o2;}o=o||{};const t=E('text',{x,y,'text-anchor':o.anchor||'middle','font-size':o.size||30,'font-weight':o.w||700,fill:o.fill||'#0f172a',direction:o.ltr?'ltr':'rtl'},p);
  setLines(t,lines,o.size||30,x);return t;}
function setLines(t,lines,size,x){if(typeof lines==='string')lines=[lines];if(t._l===lines.join('|'))return;t._l=lines.join('|');t.textContent='';
  lines.forEach((l,i)=>{const s=E('tspan',{x:x!=null?x:t.getAttribute('x'),dy:i?size*1.25:0},t);s.textContent=l;});}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
const lerp=(a,b,k)=>a+(b-a)*k;
const gs=(x,m,s)=>Math.exp(-Math.pow((x-m)/s,2)/2);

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
window.Deck=window.Deck||{};(window.Deck.cleaners=window.Deck.cleaners||[]).push(root=>{root.querySelectorAll('.animscene').forEach(sc=>{sc.textContent='';delete sc._a;});});
document.querySelectorAll('.animscene').forEach(sc=>{sc.textContent='';});
window.ECOANIM={REG};

function svgIn(sc,bg){const w=sc.offsetWidth||+sc.style.width.replace('px',''),h=sc.offsetHeight||+sc.style.height.replace('px','');
  const s=E('svg',{viewBox:`0 0 ${w} ${h}`,class:'ansvg'},sc);s.style.fontFamily="Assist,'Segoe UI',Calibri,sans-serif";E('rect',{width:w,height:h,rx:16,fill:bg||'#fff'},s);s._w=w;s._h=h;return s;}
let AID=0;
function arrowDef(s,col){const id='gar'+(++AID);const d=E('defs',null,s);const m=E('marker',{id,markerWidth:10,markerHeight:10,refX:8,refY:5,orient:'auto',markerUnits:'strokeWidth'},d);E('path',{d:'M0 0L10 5L0 10z',fill:col},m);return `url(#${id})`;}
function emo(p,x,y,ch,size,o){o=o||{};const t=E('text',{x,y,'font-size':size,'text-anchor':'middle','dominant-baseline':'central',style:'font-family:"Segoe UI Emoji","Noto Color Emoji",sans-serif'},p);
  if(o.flip)t.setAttribute('transform',`translate(${2*x} 0) scale(-1 1)`);t.textContent=ch;return t;}
const G=(p,tr)=>E('g',tr?{transform:tr}:{},p);
const show=(el,on)=>{el.style.transition='opacity .5s';el.style.opacity=on?1:0;};
/* כרטיס כיתוב בתחתית/בצד: מלבן לבן עם מסגרת וכתב כהה */
function card(p,x,y,w,h,col,lines,size,o){o=o||{};const g=G(p);E('rect',{x,y,width:w,height:h,rx:18,fill:'#fff',stroke:col,'stroke-width':4},g);
  const t=T(g,o.anchor==='start'?x+w-20:x+w/2,y+size*1.15+(o.pad||8),lines,{size,w:o.w||700,anchor:o.anchor});g._t=t;return g;}
function setCard(g,lines,size){setLines(g._t,lines,size);}
/* נקודות שזורמות על קו (חלקיקי הורמון, דם וכו') */
function flow(p,pts,col,n,r){const g=G(p),L=[];for(let i=0;i<n;i++)L.push(E('circle',{r:r||7,fill:col},g));g._pts=pts;g._L=L;g._k=0;return g;}
function flowTick(g,dt,speed){g._k=(g._k+dt*(speed||.35))%1;const P=g._pts,n=g._L.length;
  const seg=[];let tot=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);seg.push(d);tot+=d;}
  g._L.forEach((c,i)=>{let s=((g._k+i/n)%1)*tot,j=0;while(j<seg.length-1&&s>seg[j]){s-=seg[j];j++;}const k=seg[j]?s/seg[j]:0;
    c.setAttribute('cx',lerp(P[j][0],P[j+1][0],k));c.setAttribute('cy',lerp(P[j][1],P[j+1][1],k));});}

/* =================================================================== קונפטי (שקף סיום) */
REG.confetti={init(sc,a){const s=E('svg',{viewBox:'0 0 1280 720',class:'ansvg'},sc);a.s=s;sc.style.background='transparent';sc.style.boxShadow='none';sc.style.pointerEvents='none';const C=['#f97316','#eab308','#22c55e','#3b82f6','#a855f7','#ec4899','#14b8a6'];a.p=[];for(let k=0;k<90;k++){const r=E('rect',{width:12,height:18,rx:3,fill:C[k%7]},s);a.p.push({r,x:Math.random()*1280,y:-Math.random()*720,v:60+Math.random()*90,w:Math.random()*6,ph:Math.random()*6});}},
tick(sc,a,dt){a.p.forEach(q=>{q.y+=q.v*dt;if(q.y>740&&a.T<9)q.y=-20;q.r.setAttribute('transform',`translate(${q.x+Math.sin(a.T*2+q.ph)*20} ${q.y}) rotate(${a.T*90*q.w})`);});}};

/* =================================================================== שרטוט מערכת הרבייה הנקבית (חזית) */
function tract(p,cx,top,k){k=k||1;const g=G(p,`translate(${cx} ${top}) scale(${k})`);
  // חצוצרות
  E('path',{d:'M-70 40 C-150 0 -210 10 -250 60',fill:'none',stroke:'#f9a8d4','stroke-width':22,'stroke-linecap':'round'},g);
  E('path',{d:'M70 40 C150 0 210 10 250 60',fill:'none',stroke:'#f9a8d4','stroke-width':22,'stroke-linecap':'round'},g);
  E('path',{d:'M-70 40 C-150 0 -210 10 -250 60',fill:'none',stroke:'#fdf2f8','stroke-width':8,'stroke-linecap':'round'},g);
  E('path',{d:'M70 40 C150 0 210 10 250 60',fill:'none',stroke:'#fdf2f8','stroke-width':8,'stroke-linecap':'round'},g);
  // פימבריות
  [[-262,64],[262,64]].forEach(([x,y])=>{for(let i=-2;i<=2;i++)E('path',{d:`M${x} ${y} l${x<0?-14:14} ${i*9+6}`,stroke:'#f472b6','stroke-width':6,'stroke-linecap':'round'},g);});
  // שחלות
  const ovL=E('ellipse',{cx:-240,cy:130,rx:52,ry:34,fill:'#fde68a',stroke:'#b45309','stroke-width':4},g);
  const ovR=E('ellipse',{cx:240,cy:130,rx:52,ry:34,fill:'#fde68a',stroke:'#b45309','stroke-width':4},g);
  // רחם
  E('path',{d:'M-90 30 Q0 -10 90 30 Q100 170 40 250 L35 300 L-35 300 L-40 250 Q-100 170 -90 30Z',fill:'#fecdd3',stroke:'#be123c','stroke-width':6},g);
  E('path',{d:'M-55 55 Q0 35 55 55 Q55 160 15 230 L-15 230 Q-55 160 -55 55Z',fill:'#fff1f2',stroke:'#fb7185','stroke-width':3},g);
  // צוואר ונרתיק
  E('path',{d:'M-30 300 L-38 470 L38 470 L30 300',fill:'#fbcfe8',stroke:'#be123c','stroke-width':5},g);
  E('rect',{x:-12,y:300,width:24,height:170,fill:'#fff1f2'},g);
  g._ov=[ovL,ovR];return g;}

/* =================================================================== 1. איפה כל אמצעי חוסם? (nblock) */
const BL=[{e:'🛡️',n:'קונדום',w:'מחסום: הזרע לא נכנס בכלל.',c:'#0369a1',stop:'vag'},
  {e:'🌀',n:'התקן נחושת',w:'ברחם: נחושת פוגעת בזרע (וגם בהשרשה).',c:'#b45309',stop:'ut'},
  {e:'💜',n:'התקן הורמונלי',w:'בצוואר: ריר עבה, וגם רירית דקה.',c:'#86198f',stop:'cx'},
  {e:'💊',n:'גלולה / מדבקה',w:'בשחלה: אין ביוץ (משוב שלילי).',c:'#be123c',stop:'ov'},
  {e:'🌅',n:'היום שאחרי',w:'בשחלה: דוחה את הביוץ.',c:'#c2410c',stop:'ovd'},
  {e:'✂️',n:'וזקטומיה',w:'אצל הגבר: צינור הזרע חתוך.',c:'#334155',stop:'vas'}];
REG.block={init(sc,a){const s=svgIn(sc);a.s=s;const W=s._w;
  a.tr=tract(s,400,70,1);
  a.sp=G(s);a.sperm=[];for(let i=0;i<9;i++){const g=G(a.sp);E('ellipse',{cx:0,cy:0,rx:6,ry:9,fill:'#0f172a'},g);E('path',{d:'M0 9 q6 10 0 20 q-6 10 0 20',fill:'none',stroke:'#0f172a','stroke-width':2.5},g);a.sperm.push({g,ph:i/9});}
  a.egg=E('circle',{r:14,fill:'#fef3c7',stroke:'#d97706','stroke-width':4},s);
  a.mk=G(s);
  // מקרא בצד שמאל (הרשימה נבנית בלחיצות)
  a.list=G(s);T(s,1030,54,'איפה כל אמצעי חוסם?',32,{w:800});
  a.cap=card(s,40,560,720,52,'#94a3b8','תאי הזרע עולים מהנרתיק, והביצית יוצאת מהשחלה לחצוצרה.',26);
  a.items=BL.map((b,i)=>{const g=G(a.list);g.style.opacity=0;const y=78+i*79;E('rect',{x:700,y,width:520,height:72,rx:16,fill:'#fff',stroke:b.c,'stroke-width':4},g);
    emo(g,1185,y+37,b.e,38);T(g,1155,y+32,b.n,27,{anchor:'start',w:800});T(g,1155,y+63,'',24,{anchor:'start',w:600,fill:'#334155'});return g;});
  // וזקטומיה: שרטוט קטן של צינור הזרע
  a.vas=G(s);a.vas.style.opacity=0;a.vas.setAttribute('transform','translate(-560 0)');E('rect',{x:600,y:330,width:210,height:210,rx:18,fill:'#f8fafc',stroke:'#cbd5e1','stroke-width':3},a.vas);
  T(a.vas,705,364,'אצל הגבר',24,{w:800});E('ellipse',{cx:705,cy:470,rx:34,ry:40,fill:'#fde68a',stroke:'#b45309','stroke-width':4},a.vas);
  E('path',{d:'M705 430 C705 390 650 400 650 380',fill:'none',stroke:'#60a5fa','stroke-width':8,'stroke-linecap':'round'},a.vas);
  E('path',{d:'M640 372 l20 16 M660 372 l-20 16',stroke:'#b91c1c','stroke-width':6,'stroke-linecap':'round'},a.vas);T(a.vas,705,530,'האשך',24,{w:700});},
 state(sc,a,st){const k=st-2;a.mk.textContent='';
  a.items.forEach((g,i)=>{show(g,i<=k);g.querySelectorAll('text')[2].textContent=i<=k?BL[i].w:'';g.querySelector('rect').setAttribute('stroke-width',i===k?7:3);});
  a.cur=k>=0?BL[k]:null;a.vas.style.opacity=(a.cur&&a.cur.stop==='vas')?1:0;
  const ring=(x,y,r,c)=>{const e=E('circle',{cx:x,cy:y,r,fill:'none',stroke:c,'stroke-width':6,'stroke-dasharray':'10 8'},a.mk);return e;};
  if(!a.cur){setCard(a.cap,'תאי הזרע עולים מהנרתיק, והביצית יוצאת מהשחלה לחצוצרה.',26);return;}
  const c=a.cur.c;setCard(a.cap,a.cur.e+' '+a.cur.n+': '+a.cur.w,26);
  if(a.cur.stop==='vag'){E('path',{d:'M352 500 q48 -30 96 0',fill:'none',stroke:c,'stroke-width':10,'stroke-linecap':'round'},a.mk);}
  if(a.cur.stop==='ut'){ring(400,220,80,c);emo(a.mk,400,220,'🌀',44);}
  if(a.cur.stop==='cx'){ring(400,390,40,c);E('rect',{x:388,y:372,width:24,height:36,fill:'#e879f9',opacity:.8},a.mk);}
  if(a.cur.stop==='ov'||a.cur.stop==='ovd'){ring(160,200,62,c);ring(640,200,62,c);emo(a.mk,160,200,a.cur.stop==='ov'?'✖':'⏳',40);emo(a.mk,640,200,a.cur.stop==='ov'?'✖':'⏳',40);}
  if(a.cur.stop==='vas'){}},
 tick(sc,a,dt){const stop=a.cur?a.cur.stop:'';
  // מסלול הזרע: מתחתית הנרתיק, דרך הצוואר והרחם, לחצוצרה הימנית
  const P=[[400,545],[400,380],[400,200],[470,110],[600,90],[640,125]];
  const lim={vag:0.06,cx:0.3,ut:0.55,vas:-1}[stop];
  a.sperm.forEach((q,i)=>{let k=(q.ph+a.T*.09)%1;if(stop==='vas'){q.g.style.opacity=0;return;}q.g.style.opacity=1;
    if(lim!=null&&k>lim){k=lim-.01*(i%3);if(stop==='ut')q.g.style.opacity=.35;}
    const L=P.length-1,f=k*L,j=Math.min(L-1,Math.floor(f)),u=f-j;const x=lerp(P[j][0],P[j+1][0],u)+Math.sin(a.T*6+i)*6,y=lerp(P[j][1],P[j+1][1],u);
    const ang=Math.atan2(P[j+1][1]-P[j][1],P[j+1][0]-P[j][0])*180/Math.PI+90;q.g.setAttribute('transform',`translate(${x} ${y}) rotate(${ang+180})`);});
  // הביצית: יוצאת מהשחלה הימנית לחצוצרה (בלי ביוץ: נשארת)
  const ov=stop==='ov'||stop==='ovd';const e=(a.T*.12)%1;
  const ex=ov?640:lerp(640,560,ease(e)),ey=ov?200:lerp(200,92,ease(e));a.egg.setAttribute('cx',ex);a.egg.setAttribute('cy',ey);a.egg.style.opacity=ov?.4:1;}};

/* =================================================================== 3. שרשרת hCG (nhcg) */
const HCG=[{e:'🫘',c:'#15803d',t:['השרשה','הבלסטוציסט ברירית']},{e:'🧪',c:'#6d28d9',t:['השליה מפרישה','hCG']},
  {e:'🟡',c:'#a16207',t:['הגופיף הצהוב','נשמר']},{e:'📈',c:'#b45309',t:['פרוגסטרון','נשאר גבוה']},{e:'🛏️',c:'#be123c',t:['הרירית נשמרת:','אין וסת']}];
REG.hcg={init(sc,a){const s=svgIn(sc);a.s=s;a.mk=arrowDef(s,'#475569');const xs=[1110,860,620,380,140],y=170;a.xs=xs;
  a.nodes=HCG.map((n,i)=>{const g=G(s);g.style.opacity=0;E('circle',{cx:xs[i],cy:y,r:66,fill:'#fff',stroke:n.c,'stroke-width':6},g);emo(g,xs[i],y,n.e,62);T(g,xs[i],y+104,n.t,27,{w:800});return g;});
  a.arr=[];for(let i=0;i<4;i++){const g=G(s);g.style.opacity=0;E('line',{x1:xs[i]-78,y1:y,x2:xs[i+1]+82,y2:y,stroke:'#475569','stroke-width':6,'marker-end':a.mk},g);
    g._f=flow(g,[[xs[i]-80,y-18],[xs[i+1]+84,y-18]],i===0?'#7c3aed':i===2?'#d97706':'#94a3b8',4,6);a.arr.push(g);}
  a.side=G(s);a.side.style.opacity=0;E('rect',{x:60,y:330,width:1120,height:100,rx:18,fill:'#f8fafc',stroke:'#94a3b8','stroke-width':3,'stroke-dasharray':'10 8'},a.side);
  T(a.side,1150,370,['בלי הריון: אין hCG ← הגופיף הצהוב מתנוון (הופך ל"גופיף לבן")','← הפרוגסטרון יורד ← הרירית נושרת = וסת.'],26,{anchor:'start',w:700,fill:'#334155'});
  a.test=card(s,60,450,1120,70,'#6d28d9','🧪 ובונוס: hCG מגיע לשתן. מקלון בדיקת ההריון מזהה אותו.',28);a.test.style.opacity=0;},
 state(sc,a,st){a.nodes.forEach((g,i)=>show(g,i<st));a.arr.forEach((g,i)=>show(g,i<st-1));show(a.side,st>=3);show(a.test,st>=5);},
 tick(sc,a,dt){a.arr.forEach(g=>{if(g.style.opacity>0)flowTick(g._f,dt,.5);});}};

/* =================================================================== 4. המסע: ביוץ עד השרשה (njourney) */
const JR=[{d:'יום 0',t:'ביוץ: הביצית יוצאת מהשחלה, הפימבריות "אוספות" אותה, והיא נעה לבדה בחצוצרה.',at:.27},
  {d:'יום 0 עד 1',t:'הפריה: תאי הזרע שוחים מהרחם דרך החצוצרה, ופוגשים את הביצית בשליש החיצוני. רק אחד חודר.',at:.27},
  {d:'יום 1 עד 2',t:'זיגוטה ← מיטוזה ראשונה: 2 תאים, ואז 4.',at:.42},
  {d:'יום 4',t:'מורולה: כדור של 16 עד 32 תאים. מגיעה לרחם.',at:.68},
  {d:'יום 5',t:'בלסטוציסט (שק הנבט): כדור חלול עם גוש תאים פנימי (העובר העתידי).',at:.84},
  {d:'יום 6 עד 7',t:'השרשה: הבלסטוציסט חודר לרירית העבה. השליה העתידית מתחילה להפריש hCG.',at:1}];
REG.journey={init(sc,a){const s=svgIn(sc,'#fffafc');a.s=s;
  // רחם (שמאל) וחצוצרה (מימין לשמאל) ושחלה (ימין)
  E('path',{d:'M60 120 Q60 60 150 60 L330 60 Q380 60 390 120 L400 300 Q405 430 300 500 L210 560 L130 560 Q60 520 60 420Z',fill:'#fecdd3',stroke:'#be123c','stroke-width':6},s);
  E('path',{d:'M110 120 L330 115 Q345 200 335 300 Q320 420 230 480 L150 480 Q110 430 110 330Z',fill:'#fff1f2',stroke:'#fb7185','stroke-width':4},s);
  E('path',{d:'M335 300 Q320 420 230 480',fill:'none',stroke:'#f43f5e','stroke-width':14,opacity:.5},s); // רירית עבה
  E('path',{d:'M380 150 C520 110 640 120 760 160 C880 200 960 180 1040 150',fill:'none',stroke:'#f9a8d4','stroke-width':46,'stroke-linecap':'round'},s);
  E('path',{d:'M380 150 C520 110 640 120 760 160 C880 200 960 180 1040 150',fill:'none',stroke:'#fdf2f8','stroke-width':24,'stroke-linecap':'round'},s);
  for(let i=-3;i<=3;i++)E('path',{d:`M1050 150 l${30+Math.abs(i)*4} ${i*16}`,stroke:'#f472b6','stroke-width':9,'stroke-linecap':'round'},s);
  E('ellipse',{cx:1100,cy:330,rx:95,ry:62,fill:'#fde68a',stroke:'#b45309','stroke-width':5},s);T(s,1100,430,'שחלה',26,{w:800});
  T(s,700,90,'חצוצרה',26,{w:800});T(s,230,600,'רחם',26,{w:800});
  a.path=E('path',{d:'M1060 290 C1080 220 1070 170 1040 150 C960 180 880 200 760 160 C640 120 520 110 380 150 C350 200 340 260 330 330',fill:'none',stroke:'none'},s);
  a.trail=E('path',{d:'',fill:'none',stroke:'#c084fc','stroke-width':4,'stroke-dasharray':'6 10'},s);
  a.emb=G(s);a.sperm=G(s);
  a.lbl=card(s,460,470,740,120,'#6d28d9','',27);a.dayL=T(s,560,458,'',28,{w:800,fill:'#5b21b6'});},
 draw(a,stage){const g=a.emb;g.textContent='';
  if(stage<=1){E('circle',{r:26,fill:'#fff7ed',stroke:'#c2410c','stroke-width':4},g);E('circle',{r:34,fill:'none',stroke:'#fdba74','stroke-width':5,'stroke-dasharray':'4 5'},g);E('circle',{r:7,fill:'#9a3412'},g);}
  else if(stage===2){E('circle',{r:30,fill:'#fff7ed',stroke:'#7c3aed','stroke-width':4},g);[[-10,0],[10,0]].forEach(([x,y])=>E('circle',{cx:x,cy:y,r:12,fill:'#ede9fe',stroke:'#6d28d9','stroke-width':3},g));}
  else if(stage===3){E('circle',{r:32,fill:'#fff7ed',stroke:'#7c3aed','stroke-width':4},g);for(let i=0;i<9;i++){const an=i/9*6.28;E('circle',{cx:Math.cos(an)*14,cy:Math.sin(an)*14,r:9,fill:'#ede9fe',stroke:'#6d28d9','stroke-width':2},g);}E('circle',{r:8,fill:'#ede9fe',stroke:'#6d28d9','stroke-width':2},g);}
  else{E('circle',{r:34,fill:'#f5f3ff',stroke:'#6d28d9','stroke-width':5},g);E('circle',{r:25,fill:'#fff',stroke:'#c4b5fd','stroke-width':2},g);E('ellipse',{cx:-12,cy:-6,rx:13,ry:16,fill:'#a78bfa'},g);}},
 state(sc,a,st){const i=clamp(st-1,0,5),o=JR[i];a.i=i;a.from=a.k==null?0:a.k;a.to=o.at;a.t=0;REG.journey.draw(a,i);
  setCard(a.lbl,'',27);const words=o.t.split(' ');const L=[];let cur='';words.forEach(w=>{if((cur+' '+w).length>44){L.push(cur);cur=w;}else cur=cur?cur+' '+w:w;});L.push(cur);setCard(a.lbl,L,27);
  setLines(a.dayL,o.d,26);a.sperm.textContent='';
  if(i===1){for(let k=0;k<6;k++){const s2=G(a.sperm);E('ellipse',{rx:6,ry:10,fill:'#0f172a'},s2);E('path',{d:'M0 10 q6 9 0 18 q-6 9 0 18',fill:'none',stroke:'#0f172a','stroke-width':2.5},s2);s2._a=k/6*6.28;}}},
 tick(sc,a,dt){const L=a.path.getTotalLength();a.k=lerp(a.from,a.to,ease(a.t/2.2));const p=a.path.getPointAtLength(a.k*L);
  let sc2=a.i>=4&&a.k>.99?'scale(1.1)':'';a.emb.setAttribute('transform',`translate(${p.x} ${p.y}) ${sc2}`);
  let d='';for(let u=0;u<=a.k;u+=.01){const q=a.path.getPointAtLength(u*L);d+=(u?'L':'M')+q.x.toFixed(1)+' '+q.y.toFixed(1);}a.trail.setAttribute('d',d);
  [...a.sperm.children].forEach((s2,k)=>{ /* מהרחם אל הביצית, לאורך החצוצרה, ושם מקיפים אותה */
    const u=ease(clamp((a.t-k*.18)/2.6,0,1)),pos=lerp(.93,a.to,u),q=a.path.getPointAtLength(pos*L),n=a.path.getPointAtLength(Math.max(0,pos-.02)*L);
    const near=clamp((u-.75)/.25,0,1),an=s2._a+a.T*.8,R=k===0?lerp(40,14,clamp((a.t-3)/1,0,1)):44;
    const x=lerp(q.x,p.x+Math.cos(an)*R,near),y=lerp(q.y+(k%3-1)*9,p.y+Math.sin(an)*R,near);
    const head=near>.5?Math.atan2(p.y-y,p.x-x):Math.atan2(n.y-q.y,n.x-q.x);
    s2.setAttribute('transform',`translate(${x} ${y}) rotate(${head*57.3+90})`);});}};

/* =================================================================== 5. ציר 40 השבועות (ngrow) */
const GW=[{w:4,f:'🌱',fr:'גרגר פרג',L:'כ-1 מ"מ',m:'',t:'הבלסטוציסט הושרש. בדיקת ההריון כבר חיובית.'},
  {w:8,f:'🫐',fr:'פטל',L:'כ-1.6 ס"מ',m:'כ-1 גרם',t:'הלב פועם (משבוע 6). עדיין Embryo: האיברים נוצרים. השלב נגמר בשבוע 10.'},
  {w:12,f:'🍋',fr:'לימון קטן',L:'כ-6 ס"מ',m:'כ-15 גרם',t:'סוף השליש הראשון: רוב האיברים נוצרו. שקיפות עורפית (11 עד 14).'},
  {w:20,f:'🍌',fr:'בננה',L:'כ-25 ס"מ',m:'כ-300 גרם',t:'אמצע ההריון: האם מרגישה תנועות. סקירת מערכות.'},
  {w:28,f:'🍆',fr:'חציל',L:'כ-37 ס"מ',m:'כ-1 ק"ג',t:'תחילת השליש השלישי. העיניים נפתחות, השומן מצטבר.'},
  {w:34,f:'🍈',fr:'מלון',L:'כ-45 ס"מ',m:'כ-2.1 ק"ג',t:'הריאות מבשילות (שבוע 34).'},
  {w:40,f:'🍉',fr:'אבטיח',L:'כ-50 ס"מ',m:'כ-3.3 ק"ג',t:'לידה במועד! מוכן לחיים עצמאיים.'}];
REG.grow={init(sc,a){const s=svgIn(sc);a.s=s;const x0=60,x1=1180;a.X=w=>lerp(x0,x1,w/40);
  [[0,13,'#fce7f3','שליש ראשון'],[13,27,'#ede9fe','שליש שני'],[27,40,'#e0f2fe','שליש שלישי']].forEach(([u,v,c,n])=>{E('rect',{x:a.X(u),y:40,width:a.X(v)-a.X(u),height:56,fill:c},s);T(s,(a.X(u)+a.X(v))/2,77,n,26,{w:800});});
  E('line',{x1:x0,y1:110,x2:x1,y2:110,stroke:'#334155','stroke-width':4},s);
  for(let w=0;w<=40;w+=4){E('line',{x1:a.X(w),y1:104,x2:a.X(w),y2:120,stroke:'#334155','stroke-width':3},s);T(s,a.X(w),146,String(w),22,{ltr:true,w:700});}
  T(s,620,176,'שבועות הריון (מהווסת האחרונה)',22,{w:700,fill:'#334155'});
  a.dot=E('circle',{cx:x0,cy:110,r:14,fill:'#db2777',stroke:'#fff','stroke-width':4},s);
  // מסך: עובר מצויר בקנה מידה, ופרי להשוואה
  E('rect',{x:60,y:200,width:520,height:320,rx:20,fill:'#fff7fb',stroke:'#f9a8d4','stroke-width':3},s);
  a.fet=G(s);a.fruit=emo(s,500,290,'',70);
  a.wk=T(s,1160,250,'',40,{anchor:'start',w:800,fill:'#701a4a'});a.sz=T(s,1160,310,'',30,{anchor:'start',w:700});
  a.txt=T(s,1160,380,'',28,{anchor:'start',w:600});},
 state(sc,a,st){const o=GW[clamp(st-1,0,6)];a.o=o;a.from=a.cw==null?0:a.cw;a.t=0;
  setLines(a.wk,'שבוע '+o.w,40);setLines(a.sz,o.f+' בגודל '+o.fr+': '+o.L+(o.m?', '+o.m:'')+'.',30);
  const words=o.t.split(' ');const L=[];let cur='';words.forEach(w=>{if((cur+' '+w).length>34){L.push(cur);cur=w;}else cur=cur?cur+' '+w:w;});L.push(cur);setLines(a.txt,L,28);a.fruit.textContent=o.f;},
 tick(sc,a){const w=lerp(a.from,a.o.w,ease(a.t/1.4));a.cw=w;a.dot.setAttribute('cx',a.X(w));
  const k=clamp(Math.pow(w/40,1.3),.04,1);const g=a.fet;g.textContent='';const cx=300,cy=370,R=130*k;
  E('ellipse',{cx:cx+R*.15,cy:cy+R*.25,rx:R*.7,ry:R*.85,fill:'#fecaca',stroke:'#e11d48','stroke-width':3},g);
  E('circle',{cx:cx-R*.25,cy:cy-R*.45,r:R*.5,fill:'#fecaca',stroke:'#e11d48','stroke-width':3},g);
  if(w>7){E('circle',{cx:cx-R*.42,cy:cy-R*.5,r:Math.max(1.5,R*.05),fill:'#7f1d1d'},g);E('path',{d:`M${cx+R*.1} ${cy+R*.6} q${-R*.5} ${R*.1} ${-R*.6} ${-R*.3}`,fill:'none',stroke:'#e11d48','stroke-width':Math.max(2,R*.12),'stroke-linecap':'round'},g);}
  E('path',{d:`M${cx+R*.8} ${cy+R*.2} C${cx+R*1.4} ${cy+R*.2} ${cx+180} ${cy-60} ${cx+200} ${cy-100}`,fill:'none',stroke:'#c084fc','stroke-width':5},g);}};

/* =================================================================== 6. השליה (nplacenta) */
REG.placenta={init(sc,a){const s=svgIn(sc);a.s=s;
  // צד האם (למעלה): דופן הרחם ומאגר הדם
  E('rect',{x:300,y:30,width:900,height:90,rx:14,fill:'#fca5a5'},s);T(s,750,86,'דופן הרחם: עורקי האם',28,{w:800,fill:'#450a0a'});
  E('rect',{x:300,y:120,width:900,height:200,fill:'#fee2e2'},s);T(s,1180,160,'דם האם',28,{anchor:'start',w:800,fill:'#7f1d1d'});
  // סיסי השליה (מהעובר) שטובלים בדם האם
  for(let i=0;i<6;i++){const x=380+i*140;E('path',{d:`M${x} 330 C${x-30} 250 ${x-20} 170 ${x} 150 C${x+20} 170 ${x+30} 250 ${x+20} 330`,fill:'#ddd6fe',stroke:'#6d28d9','stroke-width':4},s);
    E('path',{d:`M${x+2} 320 C${x-10} 250 ${x-6} 190 ${x+4} 170`,fill:'none',stroke:'#2563eb','stroke-width':4},s);E('path',{d:`M${x+12} 320 C${x+16} 250 ${x+10} 190 ${x+6} 170`,fill:'none',stroke:'#dc2626','stroke-width':4},s);}
  E('rect',{x:300,y:330,width:900,height:40,rx:10,fill:'#c4b5fd'},s);T(s,750,360,'לוחית השליה (צד העובר)',24,{w:800,fill:'#2e1065'});
  // חבל הטבור והעובר
  E('path',{d:'M750 370 C740 450 500 430 330 480',fill:'none',stroke:'#a78bfa','stroke-width':22,'stroke-linecap':'round'},s);
  E('path',{d:'M750 370 C740 450 500 430 330 480',fill:'none',stroke:'#fef08a','stroke-width':6,'stroke-dasharray':'14 10'},s);
  emo(s,220,470,'👶',120);T(s,540,520,'חבל הטבור',24,{w:800});
  a.note=card(s,840,400,380,96,'#334155',['🚫 הדם של האם והדם','של העובר לא מתערבבים.'],26);
  a.inG=G(s);a.outG=G(s);a.badG=G(s);
  a.inF=flow(a.inG,[[1100,200],[945,230],[945,320],[750,420],[540,450],[330,480]],'#2563eb',10,8);
  a.outF=flow(a.outG,[[330,470],[540,440],[750,410],[805,320],[805,230],[650,190]],'#9ca3af',8,8);
  a.badF=flow(a.badG,[[1150,240],[1085,320],[750,425],[330,485]],'#6b4f1d',6,10);
  [a.inG,a.outG,a.badG].forEach(g=>g.style.opacity=0);
  a.cap=card(s,40,540,1160,70,'#6d28d9','',27);a.kd=E('circle',{cx:68,cy:575,r:13,fill:'none'},s);},
 state(sc,a,st){a.kd.setAttribute('fill',[,'none','#2563eb','#9ca3af','#6b4f1d'][st]||'none');show(a.inG,st>=2);show(a.outG,st>=3);show(a.badG,st>=4);
  setCard(a.cap,st<=1?'סיסי השליה (של העובר) טובלים בדם האם. כאן עוברים החומרים, דרך דפנות דקות.':st===2?'מהאם לעובר: חמצן, גלוקוז, חומצות אמינו, ונוגדנים (IgG).':st===3?'מהעובר לאם: פחמן דו־חמצני ושתנן (פסולת).':'⚠️ עלולים לעבור ולפגוע: אלכוהול, ניקוטין, תרופות מסוימות, ונגיפים (כמו אדמת).',27);},
 tick(sc,a,dt){if(a.st>=2)flowTick(a.inF,dt,.12);if(a.st>=3)flowTick(a.outF,dt,.12);if(a.st>=4)flowTick(a.badF,dt,.1);}};

/* =================================================================== 7. הורמוני ההריון (nhorm) */
const PH={hCG:w=>clamp(gs(w,10,3.2)+.18*(w>14?1:gs(w,14,2)),0,1),P4:w=>.12+.85*Math.pow(w/40,1.25),E2:w=>.05+.85*Math.pow(w/40,1.8),PRL:w=>.1+.6*Math.pow(w/40,1.4)};
REG.horm={init(sc,a){const s=svgIn(sc);a.s=s;const gx=110,gy=40,gw=1060,gh=380;a.X=w=>gx+w/40*gw;a.Y=v=>gy+gh-v*gh*.92;
  E('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#f8fafc',rx:10},s);E('line',{x1:gx,y1:gy+gh,x2:gx+gw,y2:gy+gh,stroke:'#334155','stroke-width':3},s);
  for(let w=0;w<=40;w+=5)T(s,a.X(w),gy+gh+34,String(w),22,{ltr:true});T(s,gx+gw/2,gy+gh+70,'שבועות הריון',24,{w:800});
  E('rect',{x:a.X(8),y:gy,width:a.X(12)-a.X(8),height:gh,fill:'#fef3c7',opacity:.8},s);
  const ln=(k,col,name,lx,ly)=>{let d='';for(let w=0;w<=40;w+=.25)d+=(w?'L':'M')+a.X(w).toFixed(1)+' '+a.Y(PH[k](w)).toFixed(1);const g=G(s);const p=E('path',{d,fill:'none',stroke:col,'stroke-width':6},g);
    const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;g._p=p;g._L=L;T(g,lx,ly,name,26,{w:800,fill:col==='#ca8a04'?'#713f12':col});g.style.opacity=0;return g;};
  a.l=[ln('hCG','#7c3aed','hCG',a.X(10),a.Y(1)-14),ln('P4','#b45309','פרוגסטרון',a.X(33),a.Y(PH.P4(33))-30),ln('E2','#db2777','אסטרוגן',a.X(37),a.Y((PH.E2(37)+PH.PRL(37))/2)+10),ln('PRL','#0f766e','פרולקטין',a.X(22),a.Y(PH.PRL(22))+40)];
  a.cap=card(s,40,505,1160,100,'#6d28d9','',26);},
 state(sc,a,st){const vis=[1,2,2,3];a.l.forEach((g,i)=>{const on=vis[i]<=st;g.style.opacity=on?1:0;if(on&&!g._done){g._done=1;g._t0=a.T||0;}});
  setCard(a.cap,st===1?['hCG עולה מהר, בשיא סביב שבוע 10, ואז יורד. הוא שומר על הגופיף הצהוב.']:
   st===2?['פרוגסטרון ואסטרוגן עולים עד הלידה. בשבועות 8 עד 12 (בצהוב) השליה עצמה','לוקחת על עצמה את ייצורם, ולכן כבר לא צריך כל כך hCG.']:
   ['פרולקטין עולה בהדרגה: מכין את השדיים לייצור חלב.','החלב "מחכה" ללידה, כי האסטרוגן והפרוגסטרון הגבוהים מעכבים אותו.'],26);},
 tick(sc,a){a.l.forEach(g=>{if(g._done){const k=clamp(((a.T||0)-g._t0)/1.8,0,1);g._p.style.strokeDashoffset=g._L*(1-ease(k));}});}};

/* =================================================================== 8. הבדיקות על ציר השבועות (ntests) */
const TS=[[11,14,'שקיפות עורפית','#0369a1',0],[10,13,'סיסי שליה','#6d28d9',1],[14,16,'סקירה מוקדמת','#0f766e',2],[16,22,'מי שפיר','#7c3aed',3],[22,23,'סקירה מאוחרת','#0f766e',4],[24,28,'העמסת סוכר','#b45309',5]];
REG.tests={init(sc,a){const s=svgIn(sc);a.s=s;const X=w=>lerp(60,1180,w/40);
  [[0,13,'#fce7f3'],[13,27,'#ede9fe'],[27,40,'#e0f2fe']].forEach(([u,v,c])=>E('rect',{x:X(u),y:40,width:X(v)-X(u),height:520,fill:c,opacity:.6},s));
  E('line',{x1:60,y1:520,x2:1180,y2:520,stroke:'#334155','stroke-width':4},s);for(let w=0;w<=40;w+=4){E('line',{x1:X(w),y1:512,x2:X(w),y2:528,stroke:'#334155','stroke-width':3},s);T(s,X(w),560,String(w),24,{ltr:true});}
  T(s,620,600,'שבועות הריון',24,{w:800});
  a.bars=TS.map(([u,v,n,c,i])=>{const g=G(s);g.style.opacity=0;const y=84+i*70;E('rect',{x:X(u),y,width:Math.max(14,X(v)-X(u)),height:50,rx:12,fill:c},g);
    T(g,X(v)+14,y+35,n+' ('+u+(u!==v?' עד '+v:'')+')',26,{anchor:'end',w:800});return g;});
  T(s,1170,66,'🩸 בדיקות דם, שתן, לחץ דם ומשקל: לאורך כל ההריון.',24,{anchor:'start',w:700,fill:'#334155'});},
 tick(sc,a){a.bars.forEach((g,i)=>{const k=clamp((a.T-i*.45)/.5,0,1);g.style.opacity=k;});}};

/* =================================================================== 9. סוכרת הריונית (ngdm) */
const GD=[{e:'🧪',c:'#6d28d9',t:['השליה מפרישה','הורמונים נגד אינסולין']},{e:'🔒',c:'#b45309',t:['תנגודת לאינסולין','אצל האם']},{e:'🍬',c:'#be123c',t:['סוכר גבוה','בדם האם']},
  {e:'👶',c:'#0369a1',t:['הגלוקוז עובר לעובר.','העובר מייצר עודף אינסולין']},{e:'⚖️',c:'#15803d',t:['עובר גדול','(מעל 4 ק"ג)']}];
REG.gdm={init(sc,a){const s=svgIn(sc);a.s=s;a.mk=arrowDef(s,'#475569');const xs=[1110,860,620,380,140],y=170;
  a.nodes=GD.map((n,i)=>{const g=G(s);g.style.opacity=0;E('circle',{cx:xs[i],cy:y,r:66,fill:'#fff',stroke:n.c,'stroke-width':6},g);emo(g,xs[i],y,n.e,60);T(g,xs[i],y+104,n.t,25,{w:800});return g;});
  a.arr=[];for(let i=0;i<4;i++){const g=G(s);g.style.opacity=0;E('line',{x1:xs[i]-78,y1:y,x2:xs[i+1]+82,y2:y,stroke:'#475569','stroke-width':6,'marker-end':a.mk},g);g._f=flow(g,[[xs[i]-80,y-18],[xs[i+1]+84,y-18]],'#f59e0b',4,6);a.arr.push(g);}
  a.pla=G(s);a.pla.style.opacity=0;E('rect',{x:300,y:330,width:640,height:56,rx:14,fill:'#fff',stroke:'#94a3b8','stroke-width':3,'stroke-dasharray':'10 8'},a.pla);
  T(a.pla,620,367,'השליה: גלוקוז עובר ✔  אינסולין של האם כמעט לא עובר ✘',25,{w:700,fill:'#334155'});
  a.after=card(s,60,420,1120,100,'#b91c1c',['אחרי הלידה: אספקת הסוכר מהאם נפסקת, אבל האינסולין של הילוד עדיין גבוה','← סוכר נמוך בילוד (היפוגליקמיה). לכן מודדים לו סוכר מיד אחרי הלידה.'],26);a.after.style.opacity=0;},
 state(sc,a,st){a.nodes.forEach((g,i)=>show(g,i<st));a.arr.forEach((g,i)=>show(g,i<st-1));show(a.pla,st>=4);show(a.after,st>=5);},
 tick(sc,a,dt){a.arr.forEach(g=>{if(g.style.opacity>0)flowTick(g._f,dt,.5);});}};

/* =================================================================== 10. הלידה בשלבים (nlabor) */
const wrapW=(t,n)=>{const L=[];let c='';t.split(' ').forEach(w=>{if((c+' '+w).length>n&&c){L.push(c);c=w;}else c=c?c+' '+w:w;});L.push(c);return L;};
const LB=['לפני הלידה: צוואר הרחם סגור וארוך. העובר במנח ראש (ראש למטה), והשליה צמודה לדופן הרחם.',
  'שלב 1, פתיחה (הארוך ביותר, שעות): צירים סדירים לוחצים את הראש על צוואר הרחם, והוא נפתח עד 10 ס"מ.',
  'שלב 2, יציאת התינוק: פתיחה מלאה. היולדת לוחצת יחד עם הצירים, והתינוק יוצא דרך תעלת הלידה. 👶',
  'שלב 3, יציאת השליה: עוד כמה צירים מפרידים את השליה מהדופן, והיא יוצאת. הרחם מתכווץ ועוצר את הדימום.'];
REG.labor={init(sc,a){const s=svgIn(sc,'#fffafc');a.s=s;const cx=330;a.cx=cx;
  // תעלת הלידה (נרתיק) ומחוץ לגוף
  E('rect',{x:40,y:452,width:600,height:4,rx:2,fill:'#e2e8f0'},s);T(s,600,500,'מחוץ לגוף',22,{w:700,fill:'#64748b'});
  a.canal=E('path',{d:'',fill:'#fecdd3',stroke:'#be123c','stroke-width':5},s);
  a.uw=E('path',{d:'',fill:'#fda4af',stroke:'#be123c','stroke-width':6},s);a.cav=E('path',{d:'',fill:'#fff1f2'},s);
  a.lipL=E('rect',{rx:12,fill:'#f43f5e'},s);a.lipR=E('rect',{rx:12,fill:'#f43f5e'},s);
  a.pl=E('ellipse',{rx:66,ry:22,fill:'#c4b5fd',stroke:'#6d28d9','stroke-width':4},s);
  a.cord=E('path',{d:'',fill:'none',stroke:'#a78bfa','stroke-width':9,'stroke-linecap':'round'},s);
  a.baby=G(s);E('ellipse',{cx:6,cy:-108,rx:52,ry:74,fill:'#fed7aa',stroke:'#c2410c','stroke-width':4},a.baby);
  E('path',{d:'M-30 -130 q-30 40 0 70 M40 -150 q30 40 4 80',fill:'none',stroke:'#c2410c','stroke-width':8,'stroke-linecap':'round'},a.baby);
  E('circle',{cx:0,cy:0,r:46,fill:'#fed7aa',stroke:'#c2410c','stroke-width':4},a.baby);E('path',{d:'M-14 14 q14 10 28 0',fill:'none',stroke:'#c2410c','stroke-width':3},a.baby);
  a.push=G(s);for(let k=0;k<3;k++){E('path',{d:`M${cx-80+k*80} 76 v34`,stroke:'#be123c','stroke-width':4,'stroke-linecap':'round','marker-end':arrowDef(s,'#be123c')},a.push);}
  a.born=emo(s,120,470,'👶',70);a.born.style.opacity=0;
  T(s,cx,20,'רחם',24,{w:800,fill:'#9f1239'});a.cxL=T(s,cx+150,392,'צוואר הרחם',22,{anchor:'end',w:800,fill:'#9f1239'});
  // לוח מימין
  E('rect',{x:760,y:24,width:440,height:104,rx:16,fill:'#fff',stroke:'#94a3b8','stroke-width':3},s);T(s,1180,62,'פתיחת צוואר הרחם',26,{anchor:'start',w:800});
  E('line',{x1:800,y1:100,x2:1160,y2:100,stroke:'#cbd5e1','stroke-width':14,'stroke-linecap':'round'},s);a.bar=E('line',{x1:1160,y1:100,x2:1160,y2:100,stroke:'#db2777','stroke-width':14,'stroke-linecap':'round'},s);
  a.cm=T(s,790,64,'0 ס"מ',28,{anchor:'end',w:800});
  a.stg=[];['שלב 1: פתיחה','שלב 2: יציאת התינוק','שלב 3: יציאת השליה'].forEach((n,i)=>{const g=G(s);const y=146+i*68;E('rect',{x:760,y,width:440,height:58,rx:14,fill:'#fff',stroke:'#cbd5e1','stroke-width':3},g);T(g,1180,y+39,n,27,{anchor:'start',w:800});a.stg.push(g);});
  a.cap=card(s,760,354,440,176,'#9d174d','',25,{anchor:'start'});},
 state(sc,a,st){a.stg.forEach((g,i)=>{const r=g.querySelector('rect');r.setAttribute('stroke',i===st-2?'#db2777':'#cbd5e1');r.setAttribute('stroke-width',i===st-2?6:3);g.style.opacity=i<st-1?1:.45;});
  setCard(a.cap,wrapW(LB[clamp(st-1,0,3)],30),25);a.t=0;},
 tick(sc,a){const t=a.t,st=a.st,cx=a.cx;
  const contr=st>=2?Math.pow(Math.max(0,Math.sin(a.T*2)),3):0;a.push.style.opacity=contr;
  const dil=st===1?0:st===2?clamp(t/6,0,1)*10:10;
  a.bar.setAttribute('x2',1160-dil/10*360);setLines(a.cm,Math.round(dil)+' ס"מ',28);
  const k=(st===4?lerp(1,.8,ease(clamp(t/3,0,1))):1)-.05*contr;
  const gap=6+dil*5.6,lipH=st===1?44:lerp(44,18,dil/10),cy0=340;
  a.uw.setAttribute('d',`M${cx-190*k} 150 C${cx-190*k} 36 ${cx+190*k} 36 ${cx+190*k} 150 C${cx+190*k} 250 ${cx+110} 300 ${cx+gap+30} ${cy0} L${cx-gap-30} ${cy0} C${cx-110} 300 ${cx-190*k} 250 ${cx-190*k} 150Z`);
  a.cav.setAttribute('d',`M${cx-166*k} 150 C${cx-166*k} 60 ${cx+166*k} 60 ${cx+166*k} 150 C${cx+166*k} 240 ${cx+90} 290 ${cx+gap} ${cy0} L${cx-gap} ${cy0} C${cx-90} 290 ${cx-166*k} 240 ${cx-166*k} 150Z`);
  [[a.lipL,cx-gap-34],[a.lipR,cx+gap]].forEach(([r,x])=>{r.setAttribute('x',x);r.setAttribute('y',cy0-6);r.setAttribute('width',34);r.setAttribute('height',lipH);});
  const ce=cy0-6+lipH,w2=Math.max(gap+14,58);
  a.canal.setAttribute('d',`M${cx-gap-34} ${ce} L${cx-w2-20} 452 L${cx+w2+20} 452 L${cx+gap+34} ${ce}Z`);
  a.cxL.setAttribute('y',cy0+lipH/2+8);
  // התינוק: הראש על צוואר הרחם, ובשלב 2 יוצא
  let hy=st===1?282:st===2?lerp(282,300,dil/10):lerp(300,520,ease(clamp(t/4,0,1)));const out=st>=3&&t>3.6;
  a.baby.setAttribute('transform',`translate(${cx} ${hy}) scale(${k})`);a.baby.style.opacity=st>=4?0:1;a.born.style.opacity=st>=4?1:0;
  const pd=st===4?ease(clamp((t-.6)/3,0,1)):0;const px=lerp(cx+70,cx,pd),py=lerp(64,500,pd);
  a.pl.setAttribute('cx',px);a.pl.setAttribute('cy',py);a.pl.setAttribute('transform',`rotate(${lerp(18,0,pd)} ${px} ${py})`);a.pl.style.opacity=pd>.97?0:1;
  a.cord.setAttribute('d',st>=4?'':`M${px} ${py+18} C${px+60} ${py+90} ${cx+70} ${hy-160} ${cx+20} ${hy-120}`);}};

/* =================================================================== 11. אוקסיטוצין: משוב חיובי (noxy) */
REG.oxy={init(sc,a){const s=svgIn(sc);a.s=s;a.mk=arrowDef(s,'#475569');
  const N=[[620,70,'🧠','היפותלמוס','#6d28d9'],[1000,250,'🫘','היפופיזה אחורית','#7c3aed'],[780,470,'🤰','הרחם מתכווץ','#be123c'],[440,470,'👶','ראש העובר לוחץ','#b45309'],[240,250,'⚡','עצבים: "יש לחץ!"','#0369a1']];
  a.N=N.map(([x,y,e,t,c])=>{const g=G(s);E('circle',{cx:x,cy:y,r:56,fill:'#fff',stroke:c,'stroke-width':6},g);emo(g,x,y,e,54);T(g,x,y+90,t,26,{w:800});return g;});
  a.edges=[];for(let i=0;i<5;i++){const [x1,y1]=N[i],[x2,y2]=N[(i+1)%5];const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);const u=[dx/L,dy/L];
    const g=G(s);E('line',{x1:x1+u[0]*66,y1:y1+u[1]*66,x2:x2-u[0]*70,y2:y2-u[1]*70,stroke:'#475569','stroke-width':6,'marker-end':a.mk},g);g._f=flow(g,[[x1+u[0]*66,y1+u[1]*66],[x2-u[0]*70,y2-u[1]*70]],i===1?'#7c3aed':'#f59e0b',3,7);a.edges.push(g);}
  a.oxyT=T(s,900,140,'אוקסיטוצין',28,{w:800,fill:'#5b21b6'});
  a.ring=E('circle',{cx:620,cy:290,r:70,fill:'none',stroke:'#db2777','stroke-width':8},s);a.ringT=T(s,620,300,'',30,{w:800,fill:'#9d174d'});
  a.milk=G(s);a.milk.style.opacity=0;E('rect',{x:0,y:0,width:1240,height:625,rx:16,fill:'#fff'},a.milk);
  T(a.milk,620,90,'אחרי הלידה: הנקה 🍼',36,{w:800,fill:'#701a4a'});
  const M=[[1020,260,'👶','התינוק יונק','#b45309'],[680,260,'🧠','היפותלמוס','#6d28d9'],[300,170,'🥛','','#0f766e'],[300,380,'💧','','#7c3aed']];
  M.forEach(([x,y,e,t,c])=>{E('circle',{cx:x,cy:y,r:50,fill:'#fff',stroke:c,'stroke-width':6},a.milk);emo(a.milk,x,y,e,48);});
  T(a.milk,1020,345,'התינוק יונק',26,{w:800});T(a.milk,680,345,'היפותלמוס',26,{w:800});T(a.milk,300,250,['פרולקטין (היפופיזה קדמית):','ייצור חלב'],25,{w:800,fill:'#134e4a'});T(a.milk,300,460,['אוקסיטוצין (היפופיזה אחורית):','שחרור החלב'],25,{w:800,fill:'#4c1d95'});
  E('line',{x1:960,y1:260,x2:744,y2:260,stroke:'#475569','stroke-width':6,'marker-end':a.mk},a.milk);E('line',{x1:625,y1:235,x2:362,y2:185,stroke:'#475569','stroke-width':6,'marker-end':a.mk},a.milk);E('line',{x1:625,y1:285,x2:362,y2:365,stroke:'#475569','stroke-width':6,'marker-end':a.mk},a.milk);
  T(a.milk,800,470,'כל עוד התינוק יונק, החלב ממשיך להיווצר.',28,{w:700});
  a.cap=card(s,40,560,1160,52,'#9d174d','',25);},
 state(sc,a,st){a.edges.forEach((g,i)=>g.style.opacity=st>=2?1:.25);show(a.milk,st>=5);
  setCard(a.cap,st===1?'הגורמים בלולאה: מה קורה כשראש העובר לוחץ על צוואר הרחם?':st===2?'כל סיבוב מגביר את הבא: יותר לחץ ← יותר אוקסיטוצין ← צירים חזקים יותר. משוב חיובי!':st===3?'הלולאה נעצרת רק כשהתינוק נולד, ואין יותר לחץ. (ופרוסטגלנדינים מרככים את צוואר הרחם.)':st===4?'הבדל: משוב שלילי מרגיע את המערכת (כמו הגלולות). משוב חיובי מגביר, עד אירוע שעוצר אותו.':'',25);a.cap.style.opacity=st>=5?0:1;},
 tick(sc,a,dt){const st=a.st;if(st>=2&&st<3){const g=1+Math.min(3,a.t*.4);a.edges.forEach(e=>flowTick(e._f,dt,.25*g));a.ring.setAttribute('r',60+10*Math.sin(a.T*g*2));setLines(a.ringT,'עוצמה ×'+g.toFixed(1),30);}
  else if(st===4||st===3){if(st===3){a.edges.forEach(e=>{e.style.opacity=.25;});setLines(a.ringT,'👶 נולד!',30);a.ring.setAttribute('r',70);}else{a.edges.forEach(e=>{flowTick(e._f,dt,.3);});setLines(a.ringT,'➕ חיובי',30);}}
  else setLines(a.ringT,'',30);}};

/* =================================================================== 12. טבעת הסיבות לאי פוריות (p77) */
REG.donut={init(sc,a){const s=svgIn(sc);a.s=s;const D=[[30,'#b91c1c','מכני (חצוצרות, רחם)'],[30,'#6d28d9','בעיות ביוץ'],[28,'#0369a1','בעיות בזרע'],[12,'#64748b','בלי סיבה ידועה']];
  a.cx=140;a.cy=125;a.r=88;a.D=D;a.arcs=D.map(d=>E('path',{d:'',fill:'none',stroke:d[1],'stroke-width':46},s));
  D.forEach((d,i)=>{E('rect',{x:585,y:30+i*50,width:24,height:24,rx:5,fill:d[1]},s);T(s,570,50+i*50,(i<3?'כשליש: ':'10% עד 15%: ')+d[2],24,{anchor:'start',w:700});});
  T(s,580,236,'ולפעמים יותר מסיבה אחת אצל אותו זוג.',24,{anchor:'start',w:600,fill:'#334155'});},
 tick(sc,a){const k=ease(clamp(a.T/1.6,0,1));let s0=-Math.PI/2;a.D.forEach((d,i)=>{const sw=d[0]/100*2*Math.PI*k;const e=s0+sw;
  const p=(an)=>[a.cx+a.r*Math.cos(an),a.cy+a.r*Math.sin(an)];const [x1,y1]=p(s0),[x2,y2]=p(e);
  a.arcs[i].setAttribute('d',sw>0.001?`M${x1} ${y1} A${a.r} ${a.r} 0 ${sw>Math.PI?1:0} 1 ${x2} ${y2}`:'');s0=e;});}};

/* =================================================================== 13. הפריה חוץ גופית (nivf) */
const IV=[{e:'💉',n:'גירוי שחלתי',t:'זריקות הורמונים כ-10 ימים: הרבה זקיקים מבשילים יחד (במקום אחד).'},
  {e:'🪡',n:'שאיבת ביציות',t:'מחט דרך הנרתיק, בהנחיית על־שמע, שואבת את הביציות מהזקיקים.'},
  {e:'🧫',n:'הפריה בצלוחית',t:'הביציות פוגשות זרע במעבדה. ואם הזרע חלש: מזריקים תא זרע אחד לביצית (ICSI).'},
  {e:'🔬',n:'גידול 2 עד 5 ימים',t:'העוברים מתחלקים בחממה, עד בלסטוציסט.'},
  {e:'🎯',n:'החזרה לרחם',t:'מחזירים עובר אחד (מעדיפים, כדי להימנע מהריון מרובה עוברים). את השאר אפשר להקפיא.'},
  {e:'🧪',n:'בדיקת הריון',t:'כשבועיים אחרי ההחזרה: בודקים hCG בדם.'}];
REG.ivf={init(sc,a){const s=svgIn(sc);a.s=s;const xs=IV.map((_,i)=>1140-i*200);
  a.stp=IV.map((o,i)=>{const g=G(s);E('rect',{x:xs[i]-94,y:20,width:188,height:140,rx:18,fill:'#fff',stroke:'#cbd5e1','stroke-width':4},g);emo(g,xs[i],62,o.e,44);T(g,xs[i],116,o.n.length>14?[o.n.split(' ')[0],o.n.split(' ').slice(1).join(' ')]:o.n,24,{w:800});return g;});
  a.stage=G(s);a.cap=card(s,40,440,1160,80,'#6d28d9','',27);},
 state(sc,a,st){const i=clamp(st-1,0,5);a.i=i;a.stp.forEach((g,j)=>{const r=g.querySelector('rect');r.setAttribute('stroke',j===i?'#7c3aed':j<i?'#86efac':'#cbd5e1');r.setAttribute('stroke-width',j===i?7:4);g.style.opacity=j<=i?1:.5;});
  setCard(a.cap,IV[i].t,27);const g=a.stage;g.textContent='';
  if(i===0){E('ellipse',{cx:620,cy:290,rx:200,ry:120,fill:'#fde68a',stroke:'#b45309','stroke-width':6},g);a.fol=[];for(let k=0;k<9;k++){const an=k/9*6.28;a.fol.push(E('circle',{cx:620+Math.cos(an)*110,cy:290+Math.sin(an)*60,r:8,fill:'#fef3c7',stroke:'#d97706','stroke-width':4},g));}}
  if(i===1){E('ellipse',{cx:520,cy:290,rx:200,ry:120,fill:'#fde68a',stroke:'#b45309','stroke-width':6},g);for(let k=0;k<9;k++){const an=k/9*6.28;E('circle',{cx:520+Math.cos(an)*110,cy:290+Math.sin(an)*60,r:26,fill:'#fef3c7',stroke:'#d97706','stroke-width':4},g);}
    a.ndl=E('line',{x1:1000,y1:400,x2:1000,y2:400,stroke:'#475569','stroke-width':6,'stroke-linecap':'round'},g);a.tube=E('circle',{cx:1060,cy:250,r:0,fill:'#fff7ed',stroke:'#c2410c','stroke-width':3},g);}
  if(i===2){E('ellipse',{cx:620,cy:300,rx:220,ry:90,fill:'#f0f9ff',stroke:'#0369a1','stroke-width':5},g);E('circle',{cx:620,cy:300,r:40,fill:'#fff7ed',stroke:'#c2410c','stroke-width':4},g);
    a.sp=[];for(let k=0;k<7;k++){const q=G(g);E('ellipse',{rx:5,ry:8,fill:'#0f172a'},q);E('path',{d:'M0 8 q5 8 0 16',fill:'none',stroke:'#0f172a','stroke-width':2},q);q._a=k/7*6.28;a.sp.push(q);}}
  if(i===3){E('circle',{cx:620,cy:290,r:110,fill:'#f5f3ff',stroke:'#6d28d9','stroke-width':5},g);a.cells=G(g);}
  if(i===4){E('path',{d:'M420 180 Q620 120 820 180 Q810 330 690 400 L550 400 Q430 330 420 180Z',fill:'#fecdd3',stroke:'#be123c','stroke-width':6},g);a.emb=E('circle',{cx:620,cy:150,r:16,fill:'#ede9fe',stroke:'#6d28d9','stroke-width':4},g);}
  if(i===5){emo(g,620,290,'🧪',120);a.plus=T(g,780,300,'',60,{w:800,fill:'#15803d'});}},
 tick(sc,a){const i=a.i,t=a.t;
  if(i===0&&a.fol)a.fol.forEach((c,k)=>c.setAttribute('r',8+Math.min(1,t/3)*20+Math.sin(a.T*2+k)*1.5));
  if(i===1){const k=(t%3)/3;a.ndl.setAttribute('x2',1000-Math.min(1,k*2)*360);a.ndl.setAttribute('y2',400-Math.min(1,k*2)*100);a.tube.setAttribute('r',Math.min(24,t*4));}
  if(i===2&&a.sp)a.sp.forEach((q,k)=>{const r=k===0?Math.max(0,130-t*45):130+Math.sin(a.T+k)*10;const an=q._a+a.T*.8;q.setAttribute('transform',`translate(${620+Math.cos(an)*r*1.4} ${300+Math.sin(an)*r*.55}) rotate(${an*57+90})`);});
  if(i===3&&a.cells){const n=Math.min(5,Math.floor(t/1.1)),c=[1,2,4,8,16,32][n];a.cells.textContent='';
    if(n<5){for(let k=0;k<c;k++){const an=k/c*6.28,rr=c>1?Math.min(70,14+c*3.5):0;E('circle',{cx:620+Math.cos(an)*rr,cy:290+Math.sin(an)*rr,r:Math.max(14,60/Math.sqrt(c)),fill:'#ede9fe',stroke:'#6d28d9','stroke-width':3},a.cells);}T(a.cells,880,300,'יום '+[1,2,3,3,4][n],32,{w:800});}
    else{E('circle',{cx:620,cy:290,r:95,fill:'#fff',stroke:'#c4b5fd','stroke-width':3},a.cells);E('ellipse',{cx:570,cy:260,rx:40,ry:48,fill:'#a78bfa'},a.cells);T(a.cells,880,300,'יום 5: בלסטוציסט',32,{w:800});}}
  if(i===4&&a.emb)a.emb.setAttribute('cy',lerp(150,330,ease(clamp(t/2,0,1))));
  if(i===5&&a.plus)setLines(a.plus,t>1.2?'➕ hCG':'',60);}};
})();

;
/* מחזור הווסת: הועתק מ"גניקולוגיה א" (anim.js), לבקשת אורי 12.12.2026. */
/* גניקולוגיה א: הנפשות בקליקר. המסגרת מהמבוא לאקולוגיה. הכול ב-requestAnimationFrame, ולכן ⏸ של המנוע עוצר (כלל 63). */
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
window.GYNANIM={REG};

function svgIn(sc,w,h,bg){const s=E('svg',{viewBox:`0 0 ${w} ${h}`,class:'ansvg'},sc);E('rect',{width:w,height:h,rx:16,fill:bg||'#fff'},s);return s;}
function arrowDef(s,id,col){const d=E('defs',null,s);const m=E('marker',{id,markerWidth:10,markerHeight:10,refX:8,refY:5,orient:'auto'},d);E('path',{d:'M0 0L10 5L0 10z',fill:col},m);}
function emo(p,x,y,ch,size,o){o=o||{};const t=E('text',{x,y,'font-size':size,'text-anchor':'middle','dominant-baseline':'central',style:'font-family:"Segoe UI Emoji","Noto Color Emoji",sans-serif'},p);
  if(o.flip)t.setAttribute('transform',`translate(${2*x} 0) scale(-1 1)`);t.textContent=ch;return t;}
/* ===================================================================
   מחזור הווסת, הכול ביחד (שקף חדש אחרי 86). הסדר לפי הלוח השחור בשקף 79:
   רחם לבד ← מי אחראי (אסטרוגן ופרוגסטרון) ← שחלה לבד ← היפופיזה לבד ← הכול ביחד,
   ואחר כך חלון השלב שעובר על הגרף כמו בשקפים 91-94. חלק לא פעיל נשאר סטטי וחיוור.
   =================================================================== */
(function(){
const W=1280,H=600,CX0=40,CX1=1010,CW=CX1-CX0,LX=1262;
const X=d=>CX0+d/28*CW;
const g=(d,m,s)=>Math.exp(-((d-m)*(d-m))/(2*s*s));
const G=(d,m,s)=>g(d,m,s)+g(d,m-28,s)+g(d,m+28,s);
const FSH=d=>.26+.2*G(d,1.5,3)+.3*G(d,13.6,.9);
const LH=d=>.14+.84*G(d,13.7,.75);
const EST=d=>.12+.74*G(d,12.4,2)+.36*G(d,21,3);
const PRO=d=>.05+.88*G(d,21,3.2);
function seg(d,a,b,va,vb){return va+(vb-va)*ease((d-a)/(b-a));}
function MM(d){if(d<5)return seg(d,0,5,5.5,1);if(d<14)return seg(d,5,14,1,3);if(d<21)return seg(d,14,21,3,5.6);return 5.6;}
const BASE={A:{y:64,h:112},B:{y:184,h:100},C:{y:292,h:112},D:{y:412,h:112}};
let ROWS=BASE,BOT=530,CNT=0;   /* ROWS ו-BOT מוחלפים לכל סצנה (a.R, a.BOT) בתחילת init ו-tick */
/* data-arg: 'all' = מתחילים ב"הכול ביחד" ואחר כך חלונות השלבים. אותיות (D, B, BD, A) = רק השורות האלה, גבוהות, בלי כפתורים (בניית המחזור בהדרגה, הערת אורי) */
function layout(arg){if(!arg||arg==='all')return {R:BASE,BOT:530,fix:null};
  const ks=arg.split(''),hh=ks.length===1?300:150,R={};let y=64;
  for(const k of ['A','B','C','D']){if(ks.includes(k)){R[k]={y,h:hh};y+=hh+8;}else R[k]={y:-2000,h:100};}
  const fix={t:''};ks.forEach(k=>fix[k]=1);return {R,BOT:y-2,fix};}
const PH=[[0,5,'וסת','#b91c1c'],[5,13,'שלב הזקיק','#be185d'],[13,15,'ביוץ','#047857'],[15,28,'שלב הגופיף הצהוב','#a16207']];
const MODES=[null,
 {A:0,B:0,C:0,D:1,t:'1. רירית הרחם'},
 {A:0,B:0,C:1,D:0,t:'2. מי אחראי? הורמוני השחלה'},
 {A:0,B:1,C:0,D:0,t:'3. מה קורה בשחלה?'},
 {A:1,B:0,C:0,D:0,t:'4. ההיפופיזה'},
 {A:1,B:1,C:1,D:1,t:'5. הכול ביחד'}];

for(let i=0;i<4;i++)MODES[6+i]={A:1,B:1,C:1,D:1,win:PH[i],t:(6+i)+'. '+PH[i][2]};
const CAP={
 A:d=>d<10.5?['FSH ← הזקיקים','מתחילים לגדול.']:d<15.3?['פרץ LH ← ביוץ!','']:d<25.5?['FSH ו-LH נמוכים','(משוב שלילי).']:['FSH עולה שוב:','מחזור חדש.'],
 B:d=>d<13.3?['זקיק גדל,','הביצית מבשילה.']:d<14.8?['ביוץ:','הביצית יוצאת!']:d<24?['גופיף צהוב','מפריש פרוגסטרון.']:['הגופיף הצהוב','הופך לבן.'],
 C:d=>d<7?['אסטרוגן נמוך.','']:d<13.3?['הזקיק מפריש','אסטרוגן.']:d<16?['אסטרוגן יורד','אחרי הביוץ.']:d<25?['פרוגסטרון גבוה','(מהגופיף הצהוב).']:['שניהם יורדים.',''],
 D:d=>d<5?['וסת:','הרירית נושרת.']:d<14?['הרירית','מתעבה.']:d<26.5?['הרירית עבה ומוכנה','לקליטת עובר.']:['כלי הדם','מתכווצים.']};
const NAME={A:['🧠','היפופיזה'],B:['🥚','שחלה'],C:['🧪','הורמוני השחלה'],D:['🩸','רירית הרחם']};
function curvePath(f,r){let s='';for(let i=0;i<=280;i++){const d=i/10;s+=(i?'L':'M')+X(d).toFixed(1)+' '+(r.y+r.h-8-f(d)*(r.h-22)).toFixed(1);}return s;}
function liningPath(){const r=ROWS.D,b=r.y+r.h-6;let s=`M${X(0)} ${b}`;for(let i=0;i<=280;i++){const d=i/10;s+=`L${X(d).toFixed(1)} ${(b-MM(d)/6*(r.h-16)).toFixed(1)}`;}return s+`L${X(28)} ${b}Z`;}
function vessels(){const r=ROWS.D,b=r.y+r.h-6;let s='';for(let d=6;d<27.5;d+=1.4){const top=b-MM(d)/6*(r.h-16),x=X(d);let p=`M${x} ${b}`;const n=Math.max(2,Math.round((b-top)/9));
  for(let k=1;k<=n;k++){const y=b-(b-top-4)*k/n;p+=`Q${x+(k%2?7:-7)} ${y+((b-top)/n)/2} ${x} ${y}`;}s+=p;}return s;}

function follicle(p,d,big){ /* ציור השחלה ביום d. big: true/false או קנה מידה. מחזיר את קבוצת ה-SVG */
  const gg=E('g',null,p);const sc=big===true?1:big===false?.62:big;
  if(d<13.3){const k=ease(d/13.3),r=(11+29*k)*sc;
    E('circle',{r,fill:'#fde2e4',stroke:'#db2777','stroke-width':2.5},gg);
    if(d>4){E('circle',{cx:-r*.12,cy:-r*.1,r:r*.55*ease((d-4)/6),fill:'#fff7ed',stroke:'#f9a8d4','stroke-width':1.5},gg);}
    E('circle',{cx:r*.38,cy:r*.32,r:Math.max(4,r*.2),fill:'#1d4ed8'},gg);}
  else if(d<14.8){const k=(d-13.3)/1.5,r=40*sc;
    E('path',{d:`M${-r} 0A${r} ${r} 0 1 1 ${r*.7} ${-r*.7}`,fill:'#fde2e4',stroke:'#db2777','stroke-width':2.5},gg);
    E('circle',{cx:r*.7+k*44*sc,cy:-r*.7-k*44*sc,r:7*sc,fill:'#1d4ed8',opacity:1-k*.6},gg);
    if(big)T(gg,0,6,'💥',{size:26});}
  else{const r=d<21?seg(d,14.8,21,26,36)*sc:d<24?36*sc:seg(d,24,28,36,16)*sc;const w=d<24?0:ease((d-24)/3);
    const col=`rgb(${Math.round(lerp(250,241,w))},${Math.round(lerp(204,245,w))},${Math.round(lerp(21,249,w))})`;
    E('circle',{r,fill:col,stroke:w>.5?'#94a3b8':'#a16207','stroke-width':2.5},gg);
    for(let k=0;k<6;k++){const a=k*1.05;E('circle',{cx:Math.cos(a)*r*.5,cy:Math.sin(a)*r*.5,r:r*.16,fill:'none',stroke:w>.5?'#cbd5e1':'#ca8a04','stroke-width':1.5},gg);}}
  return gg;}

REG.cyc={
 init(sc,a){const L=layout(sc.dataset.arg);a.R=ROWS=L.R;a.BOT=BOT=L.BOT;a.FIX=L.fix;a.id='c'+(++CNT);
  a.fs=a.FIX&&a.FIX.B?Math.min(2.2,ROWS.B.h/112):1;
  const s=svgIn(sc,W,BOT+70,'#fff');a.s=s;
  const d0=E('defs',null,s);
  for(const k in ROWS){const r=ROWS[k];const cp=E('clipPath',{id:'cyc'+k+a.id},d0);a['cr'+k]=E('rect',{x:0,y:r.y-4,width:0,height:r.h+8},cp);}
  const gr=E('linearGradient',{id:'cycL'+a.id,x1:0,y1:0,x2:0,y2:1},d0);E('stop',{offset:0,'stop-color':'#fb7185'},gr);E('stop',{offset:1,'stop-color':'#be123c'},gr);
  /* רקע שורות ותוויות */
  a.lab={};a.cap={};a.g={};
  for(const k in ROWS){const r=ROWS[k];
    E('rect',{x:CX0-8,y:r.y,width:CW+16,height:r.h,rx:12,fill:k==='B'?'#fff7fb':'#f8fafc',stroke:'#e2e8f0'},s);
    const lg=E('g',null,s);a.lab[k]=lg;
    E('rect',{x:1022,y:r.y,width:250,height:r.h,rx:14,fill:'#fff',stroke:'#e2e8f0','stroke-width':2},lg);
    emo(lg,1244,r.y+26,NAME[k][0],28);T(lg,1222,r.y+36,NAME[k][1],{size:28,w:800,anchor:'start',fill:'#1e1b4b'});
    a.cap[k]=T(lg,LX-6,r.y+68,['',''],{size:24,w:600,anchor:'start',fill:'#334155'});
    a.g[k]=E('g',null,s);}
  /* עקומות: רפאים מלאים (סטטי) ומצוירים עד הסמן (פעיל) */
  const cur=(k,f,col,dash)=>{const r=ROWS[k];const ghost=E('path',{d:curvePath(f,r),fill:'none',stroke:col,'stroke-width':3,'stroke-dasharray':dash||'',opacity:.3},a.g[k]);
    const live=E('path',{d:curvePath(f,r),fill:'none',stroke:col,'stroke-width':4.5,'stroke-dasharray':dash||'','clip-path':`url(#cyc${k}${a.id})`,'stroke-linecap':'round'},a.g[k]);
    const dot=E('circle',{r:7,fill:col,stroke:'#fff','stroke-width':2},a.g[k]);return {f,r,ghost,live,dot};};
  a.cv={A:[cur('A',FSH,'#2563eb'),cur('A',LH,'#059669')],C:[cur('C',EST,'#db2777'),cur('C',PRO,'#d97706')]};
  /* מקרא בתוך השורה */
  const leg=(k,items)=>{let x=CX0+8;items.forEach(([t,c])=>{E('rect',{x,y:ROWS[k].y+8,width:24,height:6,rx:3,fill:c},a.g[k]);T(a.g[k],x+30,ROWS[k].y+22,t,{size:24,w:800,anchor:/[A-Z]/.test(t)?'start':'end',fill:c,ltr:/[A-Z]/.test(t)});x+=t.length*14+70;});};
  leg('A',[['FSH','#2563eb'],['LH','#047857']]);leg('C',[['אסטרוגן','#be185d'],['פרוגסטרון','#b45309']]);
  /* רירית */
  const rD=ROWS.D;a.lg=E('path',{d:liningPath(),fill:`url(#cycL${a.id})`,opacity:.28},a.g.D);
  a.ll=E('g',{'clip-path':`url(#cycD${a.id})`},a.g.D);E('path',{d:liningPath(),fill:`url(#cycL${a.id})`},a.ll);
  E('path',{d:vessels(),fill:'none',stroke:'#7f1d1d','stroke-width':2,opacity:.55},a.ll);
  a.drops=E('g',null,a.g.D);a.dl=[];
  a.mm=T(a.g.D,0,0,'',{size:24,w:800,fill:'#7f1d1d'});
  /* שחלה: רצועת חותמות (עבר) וציור חי בסמן */
  a.stamps=[1,4.5,8,11.5,13.9,17,20.5,24,27.2].map(d=>{const h=E('g',{transform:`translate(${X(d)} ${ROWS.B.y+ROWS.B.h/2})`},a.g.B);follicle(h,d,a.fs*.62);return {d,h};});
  a.live=E('g',null,a.g.B);
  /* ציר ימים ושלבים */
  for(const dd of [1,7,14,21,28])T(s,X(dd-.5),BOT+18,String(dd),{size:24,w:700,fill:'#475569'});
  a.ph=E('g',{class:'widget cycph'},s);a.phr=[];
  PH.forEach(([p0,p1,t,c],i)=>{const g2=E('g',{'data-ph':i,style:'cursor:pointer;pointer-events:auto'},a.ph);
    const rr=E('rect',{x:X(p0)+2,y:BOT+28,width:X(p1)-X(p0)-4,height:38,rx:10,fill:'#fff',stroke:c,'stroke-width':2.5},g2);
    T(g2,(X(p0)+X(p1))/2,BOT+55,t,{size:24,w:800,fill:c});a.phr.push(rr);
    g2.addEventListener('click',e=>{e.stopPropagation();if(a.FIX)return;a.ov=6+i;a.mode=-1;});});
  /* חלון השלב וסמן הזמן */
  a.win=E('g',null,s);a.wl=E('rect',{x:CX0-8,y:58,height:BOT-58,fill:'#64748b',opacity:.38},a.win);a.wr=E('rect',{y:58,height:BOT-58,fill:'#64748b',opacity:.38},a.win);
  a.cur=E('line',{y1:58,y2:BOT,stroke:'#0f172a','stroke-width':2.5,'stroke-dasharray':'7 5',opacity:.7},s);
  /* כותרת מצב, יום ומחזור */
  a.title=T(s,LX,40,'',{size:28,w:800,anchor:'start',fill:'#831843'});
  E('circle',{cx:860,cy:30,r:22,fill:'none',stroke:'#fce7f3','stroke-width':7},s);
  a.ring=E('circle',{cx:860,cy:30,r:22,fill:'none',stroke:'#be185d','stroke-width':7,'stroke-dasharray':'0 999',transform:'rotate(-90 860 30)'},s);
  a.day=T(s,826,40,'',{size:26,w:800,anchor:'start',fill:'#0f172a'});
  /* כפתורי הצגה לחוד */
  const bw=document.createElement('div');bw.className='widget cycbtns';sc.appendChild(bw);
  [['🩸 רחם',1],['🧪 הורמונים',2],['🥚 שחלה',3],['🧠 היפופיזה',4],['✨ הכול',5]].forEach(([t,m])=>{const b=document.createElement('button');b.textContent=t;b.dataset.m=m;
    b.onclick=e=>{e.stopPropagation();a.ov=m;a.mode=-1;};bw.appendChild(b);});
  a.bw=bw;a.d=0;a.cyc=1;if(a.FIX){bw.style.display='none';for(const k in ROWS)if(!a.FIX[k]){a.g[k].style.display='none';a.lab[k].style.display='none';}}},
 state(sc,a,st){a.ov=0;a.mode=-1;},
 tick(sc,a,dt){ROWS=a.R;BOT=a.BOT;
  const m=a.FIX?99:a.ov||(sc.dataset.arg==='all'?(a.st<=1?5:Math.min(9,4+a.st)):Math.min(9,a.st));
  if(m!==a.mode){a.mode=m;const M=a.FIX||MODES[m];a.M=M;a.d=M.win?M.win[0]:0;a.cyc=1;a.dl.forEach(o=>o.el.remove());a.dl=[];
    setLines(a.title,M.t,28,LX);
    for(const k in ROWS){const on=!!M[k];a.g[k].style.opacity=on?1:.55;a.lab[k].style.opacity=on?1:.45;}
    a.win.style.display=M.win?'':'none';
    if(M.win){a.wl.setAttribute('width',X(M.win[0])-CX0+8);a.wr.setAttribute('x',X(M.win[1]));a.wr.setAttribute('width',CX1+8-X(M.win[1]));}
    a.bw.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.m===m));
    a.phr.forEach((r,i)=>r.setAttribute('fill',M.win&&M.win===PH[i]?'#fef3c7':'#fff'));}
  const M=a.M;
  /* זמן */
  if(M.win){a.d+=dt*1.4;if(a.d>M.win[1])a.d=M.win[0];}
  else{a.d+=dt*2;if(a.d>=28){a.d-=28;a.cyc++;a.dl.forEach(o=>o.el.remove());a.dl=[];}}
  const d=a.d,x=X(d);
  a.cur.setAttribute('x1',x);a.cur.setAttribute('x2',x);
  a.ring.setAttribute('stroke-dasharray',`${(d/28*138.2).toFixed(1)} 999`);
  setLines(a.day,`יום ${Math.floor(d)+1}  ·  מחזור ${a.cyc}`,26,826);
  /* כל שורה: פעילה = מצוירת עד הסמן; לא פעילה = כל המחזור, סטטי */
  for(const k in ROWS){const on=!!M[k];const w=on?(M.win?CW+20:x-CX0+8):CW+20;a['cr'+k].setAttribute('x',M.win&&on?CX0-8:CX0-8);a['cr'+k].setAttribute('width',Math.max(0,w));
    const c=on?CAP[k](d):['',''];setLines(a.cap[k],c,24,LX-6);}
  for(const k of ['A','C'])a.cv[k].forEach(c=>{const on=!!M[k];c.dot.style.display=on?'':'none';c.live.setAttribute('stroke-width',M.win?6:4.5);
    if(on){c.dot.setAttribute('cx',x);c.dot.setAttribute('cy',c.r.y+c.r.h-8-c.f(d)*(c.r.h-22));}});
  /* רירית */
  const b=ROWS.D.y+ROWS.D.h-6,top=b-MM(d)/6*(ROWS.D.h-16);
  if(M.D){a.mm.style.display='';a.mm.setAttribute('x',x+(d>20?-58:58));a.mm.setAttribute('y',top-8>ROWS.D.y+22?top-8:ROWS.D.y+24);setLines(a.mm,`≈${MM(d).toFixed(1)} מ"מ`,24);
    if(d<5&&Math.random()<dt*9){const el=E('circle',{r:4+Math.random()*3,fill:'#b91c1c'},a.drops);a.dl.push({el,x:x+(Math.random()-.5)*18,y:top+4,v:40+Math.random()*40});}}
  else a.mm.style.display='none';
  a.dl=a.dl.filter(o=>{o.v+=dt*260;o.y+=o.v*dt;if(o.y>b+40){o.el.remove();return false;}o.el.setAttribute('cx',o.x);o.el.setAttribute('cy',o.y);o.el.setAttribute('opacity',clamp(1-(o.y-b)/40,0,1));return true;});
  /* שחלה */
  a.live.textContent='';
  if(M.B){const h=E('g',{transform:`translate(${x} ${ROWS.B.y+ROWS.B.h/2})`},a.live);follicle(h,d,a.fs);
    a.stamps.forEach(t=>t.h.style.opacity=M.win?.3:(t.d<d?.28:0));}
  else a.stamps.forEach(t=>t.h.style.opacity=.75);
 }};
})();


})();
