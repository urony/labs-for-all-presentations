window.__deck={S:function(){return[]},cur:0,editing:false,go:function(){},next:function(){},show:function(){}};window.Deck={cleaners:[],component:function(){}};
;
window.KIT={"labsUrl": "https://urony.github.io/labs-for-all-presentations/ecology-human-impact", "labsLive": "all", "title": "השפעת האדם", "stations": [{"name": "מגוון ביולוגי", "icon": "🦋", "color": "#0f766e"}, {"name": "התחממות, אוזון וטביעת רגל", "icon": "🌡️", "color": "#c2410c"}, {"name": "חקלאות", "icon": "🌾", "color": "#a16207"}, {"name": "מהבגרות באהבה", "icon": "🎓", "color": "#7c3aed"}], "glossary": [["מגוון ביולוגי", "Biodiversity", "מגוון המינים בכל רמות הארגון: מגוון גנטי, מגוון מינים ומגוון מערכות אקולוגיות.", ["המגוון הביולוגי"]], ["מין פולש", "Invasive species", "אורגניזם שהוכנס על ידי האדם לאזור שלא התקיים בו קודם, ומתרבה בו בלי בקרה.", ["מינים פולשים", "פלישה ביולוגית"]], ["מין אנדמי", "Endemic species", "מין שנמצא רק באזור גאוגרפי מסוים.", ["מינים אנדמיים"]], ["מסדרון אקולוגי", "Ecological corridor", "שטח שמחבר בין אוכלוסיות מבודדות ומאפשר מעבר של בעלי חיים.", ["מסדרונות אקולוגיים"]], ["ההכחדה השישית", "Sixth extinction", "ההכחדה ההמונית של מינים בתקופתנו, בגלל פעילות האדם.", []], ["אפקט החממה", "Greenhouse effect", "בליעת חלק מקרינת החום שכדור הארץ פולט בגזי החממה שבאטמוספרה.", []], ["גזי חממה", "Greenhouse gases", "פחמן דו-חמצני, מתאן, אדי מים, תחמוצות חנקן ועוד.", ["גז חממה"]], ["מתאן", "Methane", "גז חממה חזק, נפלט בפירוק אנאירובי (ביצות, אורז, מטמנות) ובמערכת העיכול של מעלי גירה.", []], ["התחממות גלובלית", "Global warming", "עלייה בטמפרטורה הממוצעת של כדור הארץ בגלל עלייה בגזי החממה.", ["ההתחממות הגלובלית"]], ["מדבור", "Desertification", "הפיכת אזור לצחיח, בין היתר בגלל אידוי ודיות מוגברים.", ["מִדבּור", "מידבור"]], ["שכבת האוזון", "Ozone layer", "שכבת גז O₃ בגובה 15-35 ק\"מ שבולעת חלק מקרינת ה-UV.", ["החור באוזון", "אוזון"]], ["טביעת רגל אקולוגית", "Ecological footprint", "השטח על פני כדור הארץ הנחוץ לקיומו של אדם אחד.", ["טביעת הרגל"]], ["קיימות", "Sustainability", "היכולת של המערכות האקולוגיות והמשאבים התומכים בקיום האדם להתקיים לאורך זמן.", ["בר-קיימה", "בת־קיימה", "בר־קיימה"]], ["המהפכה הירוקה", "Green revolution", "תקופה שאפשרה דישון והדברה יעילים, והובילה לחקלאות אינטנסיבית.", []], ["חקלאות אינטנסיבית", "Intensive agriculture", "השקעת עבודה וכסף רבים ביחידת שטח קטנה כדי לקבל תפוקה רבה.", ["באינטנסיביות"]], ["מונוקולטורה", "Monoculture", "שדה שגדל בו בעיקר גידול אחד.", []], ["דישון", "Fertilization", "הוספת חומרי הזנה לקרקע.", ["דשנים", "דשן"]], ["פריחת אצות", "Algal bloom", "ריבוי מהיר של אצות בגלל עודפי דשנים במים.", []], ["הדברה כימית", "Chemical pest control", "פיזור רעלים כימיים בשדה.", []], ["הדברה ביולוגית", "Biological pest control", "שימוש באויב הטבעי (טורף או טפיל) של המזיק.", []], ["הרעלה משנית", "Secondary poisoning", "פגיעה בבעלי חיים שניזונים מבעלי חיים מורעלים.", []], ["מי קולחין", "Treated wastewater", "מי ביוב מטוהרים חלקית, להשקיה ולתעשייה.", ["קולחין"]], ["מים מליחים", "Brackish water", "מים שמליחותם בין מים מתוקים למי ים.", []], ["מים שפירים", "Potable water", "מים באיכות טובה הראויים לשתייה.", []], ["קומפוסט", "Compost", "זבל אורגני מפסולת אורגנית שעברה פירוק חלקי.", []], ["מחזור גידולים", "Crop rotation", "החלפה עונתית בין דגניים לקטניות.", ["מחזורי גידולים"]]]};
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

;
/* השפעת האדם: מעבדות והמחשות (אושרו על ידי אורי, 4.12.2026).
   מעבדות: מטע הבננות (banana), מסדרון אקולוגי (corridor), שמיכת החממה (greenhouse), מי פולט מתאן (methane), מסננת האוזון (ozone),
   חממה או אוזון (sort), שרשרת פריחת האצות (bloom), ריסוס חוזר (spray), מחזור גידולים (rotation).
   המחשות לשאלות: q47, q49, q50, q51 (לשאלה 48: spray).
   כללים: שום דבר לא מסומן מראש; ניבוי לפני תוצאה; טעות = "לא נכון" וניסיון נוסף בלי לגלות; הבחירה משנה את התוצאה;
   הקליקר מתקדם בשלבים (כפתורי .go ו-api.onNext), ובסוף המסלול סוגר וממשיך. בלי מספרים מומצאים: מה שלא ידוע מוצג באיכות. */
(function(){
'use strict';
if(!window.Kit)return;
const NS='http://www.w3.org/2000/svg';
const S=(tag,a,p,txt)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;if(p)p.appendChild(e);return e;};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
/* o.a: 'end' = הקצה הימני של הטקסט ב-x, 'start' = הקצה השמאלי (גם בטקסט מימין לשמאל) */
function T(p,x,y,str,size,o){o=o||{};const an=o.a&&!o.ltr?{end:'start',start:'end'}[o.a]:o.a;const t=S('text',{x,y,'font-size':size,'text-anchor':an||'middle','font-weight':o.w||700,fill:o.fill||'#0f172a',direction:o.ltr?'ltr':'rtl'},p);t.textContent=str;return t;}
function tween(api,ms,fn,done){if(api.reduced){fn(1);if(done)done();return;}const t0=performance.now();
  api.frame((dt,now)=>{const p=Math.max(0,Math.min(1,(now-t0)/ms));fn(ease(p));if(p>=1){if(done)done();return false;}});}
/* ב-SVG רק שקיפות: אנימציית transform דורסת את ה-translate של הקבוצה */
function pop(api,el){if(api.reduced||!el.animate)return;if(el instanceof SVGElement){el.animate([{opacity:0},{opacity:1}],{duration:420});return;}el.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.3,1.4,.6,1)'});}
function fade(api,el,to){if(api.reduced||!el.animate){el.style.opacity=to;return;}el.animate([{opacity:getComputedStyle(el).opacity},{opacity:to}],{duration:600,fill:'forwards'});}
/* ניבוי: אפשרויות מעורבבות; טעות -> "לא נכון" וניסיון נוסף, בלי לגלות. opts=[{t, ok, why}] */
function ask(api,parent,q,opts,onOk){const w=api.el('div','pred');w.innerHTML=`<div class="pq">🤔 ${q}</div>`;const row=api.el('div','popts'),fb=api.el('div','pfb');w.append(row,fb);
  shuffle(opts).forEach(o=>{const b=api.el('button','b',o.t);b.onclick=e=>{e.stopPropagation();b.blur();if(b.disabled)return;
    if(o.ok){row.querySelectorAll('.b').forEach(x=>{x.disabled=true;if(x!==b)x.style.display='none';});b.classList.add('ok');w.classList.add('done');fb.innerHTML='✅ נכון. '+(o.why||'');fb.className='pfb in ok';if(onOk)onOk();}
    else{b.disabled=true;b.classList.add('no');fb.innerHTML='❌ לא נכון. '+(o.why?o.why+' ':'')+'נסו שוב.';fb.className='pfb in no';}};row.appendChild(b);});
  parent.appendChild(w);return w;}
/* כפתור שלב (הקליקר לוחץ עליו): חד-פעמי */
function goBtn(api,parent,label,fn,ms){parent.querySelectorAll('.b.go[data-used]').forEach(x=>x.remove());const b=api.btn(parent,label,()=>{if(b.disabled)return;b.disabled=true;b.dataset.used=1;hold(api,ms||1200);fn();},'go');return b;}
function hold(api,ms){api.busyUntil=Math.max(api.busyUntil||0,performance.now()+ms);}
const busy=api=>performance.now()<(api.busyUntil||0);
function choice(api,parent,label,items,onPick){const row=api.el('div','chrow');row.innerHTML=`<span class="cl">${label}</span>`;parent.appendChild(row);
  const bs=items.map(it=>{const b=api.btn(row,it.t,()=>{bs.forEach(x=>x.classList.toggle('on',x===b));onPick(it.v);});b.dataset.v=it.v;return b;});
  return {set(v){bs.forEach(x=>x.classList.toggle('on',x.dataset.v===v));},row,bs};}
/* הצד של המעבדה גולל אוטומטית אל ההודעה האחרונה */
{const kl=document.getElementById('klab');if(kl)new MutationObserver(ms=>{if(ms.every(m=>m.target.closest&&m.target.closest('.main')))return;const sd=kl.querySelector('.side');if(sd&&sd.scrollHeight>sd.clientHeight)sd.scrollTop=sd.scrollHeight;}).observe(kl,{childList:true,subtree:true});}
const CO2='CO<sub>2</sub>';

/* ---------- ציורים קטנים ---------- */
function tree(p,x,y,s,col){s=s||1;const g=S('g',{transform:`translate(${x},${y}) scale(${s})`},p);S('rect',{x:-6,y:-40,width:12,height:42,rx:3,fill:'#92400e'},g);
  S('circle',{cx:0,cy:-58,r:30,fill:col||'#16a34a'},g);S('circle',{cx:-18,cy:-44,r:20,fill:col||'#15803d'},g);S('circle',{cx:18,cy:-44,r:20,fill:col||'#15803d'},g);return g;}
function therm(p,x,y,h){const g=S('g',{},p);S('rect',{x:x-14,y,width:28,height:h,rx:14,fill:'#fff',stroke:'#475569','stroke-width':3},g);S('circle',{cx:x,cy:y+h+16,r:24,fill:'#dc2626',stroke:'#475569','stroke-width':3},g);
  const m=S('rect',{x:x-7,y:y+h,width:14,height:0,fill:'#dc2626'},g);return {g,set(f){const hh=Math.max(0,Math.min(1,f))*(h-8);m.setAttribute('y',y+h-hh);m.setAttribute('height',hh+8);}};}
function bug(p,x,y,res){const g=S('g',{transform:`translate(${x},${y})`},p);const c=res?'#6d28d9':'#84cc16',st=res?'#3b0764':'#3f6212';
  [-9,0,9].forEach(dx=>{S('line',{x1:dx,y1:-4,x2:dx-8,y2:-16,stroke:st,'stroke-width':2.5},g);S('line',{x1:dx,y1:4,x2:dx-8,y2:16,stroke:st,'stroke-width':2.5},g);});
  S('ellipse',{cx:0,cy:0,rx:17,ry:11,fill:c,stroke:st,'stroke-width':2.5},g);S('circle',{cx:17,cy:0,r:7,fill:st},g);if(res)S('path',{d:'M-6 -6 h12 v6 q0 7 -6 9 q-6 -2 -6 -9z',fill:'#fde047',stroke:'#3b0764','stroke-width':1.5},g);return g;}
function fishG(p,x,y,s){const g=S('g',{transform:`translate(${x},${y}) scale(${s||1})`},p);S('ellipse',{cx:0,cy:0,rx:26,ry:13,fill:'#f97316',stroke:'#9a3412','stroke-width':2},g);
  S('path',{d:'M24 0 L42 -12 L42 12 Z',fill:'#f97316',stroke:'#9a3412','stroke-width':2},g);S('circle',{cx:-14,cy:-3,r:3,fill:'#111'},g);return g;}

/* ============================ 1. מטע הבננות ============================ */
Kit.lab('banana',{t:'🍌 מטע הבננות: מה מציל ממגפה?',sub:'משווים מטע שבו כל העצים זהים גנטית (שיבוטים) למטע מגוון, ושולחים אליהם פטריית מחלה.',
 how:['בחרו מטע','נבאו','הפטרייה מגיעה','משווים למטע השני'],
 build(body,api){
  const side=api.side(),main=api.main();const setup=api.box(side,'','');let kind=null,cells=[],done={};
  const cPred=api.el('div',''),cGo=api.el('div','gorow'),cRes=api.el('div','');side.append(cPred,cGo,cRes);const sv=api.svg(main,'0 0 800 570','labsvg');
  const kC=choice(api,setup,'המטע:',[{t:'🧬 כל העצים זהים',v:'clone'},{t:'🌈 מטע מגוון',v:'mix'}],v=>{kind=v;reset();});
  const R=5,C=8,VAR=[['#16a34a',false],['#65a30d',true],['#0d9488',true],['#15803d',false]];
  function plant(g,col){S('rect',{x:-5,y:-6,width:10,height:34,rx:4,fill:'#a16207'},g);[[-34,-18,-20],[34,-18,20],[-26,-34,-45],[26,-34,45],[0,-40,0]].forEach(([dx,dy,r])=>S('ellipse',{cx:dx*.6,cy:dy*.7,rx:22,ry:8,fill:col,transform:`rotate(${r} ${dx*.6} ${dy*.7})`,class:'lf'},g));}
  function draw(){sv.innerHTML='';cells=[];S('rect',{x:20,y:40,width:760,height:440,rx:20,fill:'#fef3c7'},sv);
    T(sv,400,30,kind==='clone'?'מטע של שיבוטים: כל העצים מאותו זן':kind==='mix'?'מטע מגוון: כמה זנים שונים':'בחרו מטע',28);
    for(let r=0;r<R;r++)for(let c=0;c<C;c++){const v=kind==='mix'?VAR[Math.floor(Math.random()*4)]:VAR[0];const g=S('g',{transform:`translate(${85+c*90},${110+r*84})`},sv);plant(g,v[0]);cells.push({r,c,g,res:kind==='mix'&&v[1],st:0});}
    const lg=S('g',{},sv);S('circle',{cx:740,cy:520,r:12,fill:'#16a34a'},lg);T(lg,720,529,'בריא',28,{a:'end'});S('circle',{cx:560,cy:520,r:12,fill:'#a16207'},lg);T(lg,540,529,'חולה',28,{a:'end'});S('circle',{cx:390,cy:520,r:12,fill:'#9ca3af'},lg);T(lg,370,529,'מת',28,{a:'end'});
    T(sv,180,529,'',28,{a:'middle'}).classList.add('cnt');}
  function reset(){cPred.innerHTML='';cGo.innerHTML='';cRes.innerHTML='';draw();if(!kind)return;
    const ok=kind==='clone'?0:1;const O=['כמעט כל העצים ייפגעו','חלק מהעצים ייפגעו, וההתפשטות תיעצר','אף עץ לא ייפגע'];
    const why=kind==='clone'?['','כל העצים זהים גנטית. אם עץ אחד רגיש לפטרייה, מה ימנע ממנה לעבור לשכנים?','הפטרייה מגיעה לעץ רגיש. מה יקרה לשכנים שלו?']:
      ['האם כל הזנים במטע מגיבים לפטרייה באותה צורה?','','הפטרייה מגיעה לעץ רגיש. מה יקרה לשכנים הרגישים שלו?'];
    ask(api,cPred,'פטריית מחלה מגיעה לעץ אחד במטע. מה יקרה?',O.map((t,i)=>({t,ok:i===ok,why:why[i]})),()=>goBtn(api,cGo,'▶ הפטרייה מגיעה',run,6000));}
  function color(x,col){x.g.querySelectorAll('.lf').forEach(l=>l.setAttribute('fill',col));}
  function run(){let start=cells[Math.floor(Math.random()*cells.length)];if(kind==='mix'){const sus=cells.filter(x=>!x.res);start=sus[Math.floor(Math.random()*sus.length)];}
    start.st=1;color(start,'#a16207');const cnt=sv.querySelector('.cnt');let tick=0;
    const step=()=>{const inf=cells.filter(x=>x.st===1);if(!inf.length){finish();return;}tick++;
      inf.forEach(x=>{cells.filter(y=>y.st===0&&!y.res&&Math.abs(y.r-x.r)+Math.abs(y.c-x.c)===1&&Math.random()<.9).forEach(y=>{y.st=-1;});x.st=2;color(x,'#9ca3af');});
      cells.filter(y=>y.st===-1).forEach(y=>{y.st=1;color(y,'#a16207');pop(api,y.g);});
      cnt.textContent='נפגעו: '+cells.filter(x=>x.st).length+' מתוך '+cells.length;api.after(450,step);};
    api.after(500,step);}
  function finish(){const n=cells.filter(x=>x.st).length;done[kind]=n;hold(api,0);
    const t=kind==='clone'?`נפגעו <b>${n} מתוך ${cells.length}</b> עצים. כל העצים זהים גנטית, ולכן לאף אחד מהם אין עמידות: המחלה עברה מעץ לעץ.<br><span class="sm">כך קרה בשנות ה-50 לזן "גרוס מישל": מחלת פנמה, שגורמת לה פטריית קרקע, כמעט חיסלה אותו. היום רוב הבננות שנמכרות בעולם הן מזן אחד, "קוונדיש", והוא מאוים מזן חדש של אותה פטרייה.</span>`:
      `נפגעו רק <b>${n} מתוך ${cells.length}</b> עצים. לחלק מהזנים יש גנים לעמידות: הם לא נדבקים, ועוצרים את התפשטות המחלה.`;
    api.box(cRes,t,kind==='clone'?'r':'g');
    if(done.clone!=null&&done.mix!=null)api.box(cRes,'<b>המסקנה:</b> מגוון גנטי הוא "ביטוח". כשכל הפרטים זהים, גורם מחלה אחד יכול לפגוע בכולם. כשיש מגוון, חלק מהפרטים שורדים.','y');
    else goBtn(api,cGo,kind==='clone'?'▶ עכשיו במטע מגוון':'▶ עכשיו במטע של שיבוטים',()=>{kind=kind==='clone'?'mix':'clone';kC.set(kind);reset();},300);}
  draw();api.onNext=()=>{if(busy(api))return true;if(!kind){kind='clone';kC.set(kind);reset();return true;}return false;};
 }});

/* ============================ 2. מסדרון אקולוגי ============================ */
Kit.lab('corridor',{t:'🦌 מסדרון אקולוגי: למה לחבר שמורות?',sub:'שתי שמורות טבע וביניהן כביש. שרפה מחסלת את הצבאים בשמורה אחת. מה יקרה אחריה, עם מסדרון ובלעדיו?',
 how:['בחרו: בלי מסדרון או עם מסדרון','נבאו','שרפה','משווים'],
 build(body,api){
  const side=api.side(),main=api.main();const setup=api.box(side,'','');let mode=null,an=[],fire=false,fireT=0,done={};
  const cPred=api.el('div',''),cGo=api.el('div','gorow'),cRes=api.el('div','');side.append(cPred,cGo,cRes);const sv=api.svg(main,'0 0 800 570','labsvg');
  const mC=choice(api,setup,'מה בודקים?',[{t:'🚧 בלי מסדרון',v:'none'},{t:'🌉 עם מסדרון',v:'cor'}],v=>{mode=v;reset();});
  const L={x:30,y:112,w:300,h:390},Rr={x:470,y:112,w:300,h:390},CR={x:330,y:265,w:140,h:50};
  let lay,cntL,cntR,patchR;
  function draw(){sv.innerHTML='';S('rect',{x:L.x,y:L.y,width:L.w,height:L.h,rx:24,fill:'#bbf7d0',stroke:'#15803d','stroke-width':3},sv);
    patchR=S('rect',{x:Rr.x,y:Rr.y,width:Rr.w,height:Rr.h,rx:24,fill:'#bbf7d0',stroke:'#15803d','stroke-width':3},sv);
    T(sv,400,32,mode==='cor'?'עם מסדרון':mode==='none'?'בלי מסדרון':'עם מסדרון / בלי מסדרון',32,{fill:'#0b4a7a'});T(sv,400,66,'(זכרו: בכל שמורה יש משאבים ל-10 צבאים)',28,{fill:'#7c2d12'});
    S('rect',{x:345,y:80,width:110,height:460,fill:'#6b7280'},sv);for(let y=90;y<525;y+=50)S('rect',{x:396,y,width:8,height:26,fill:'#f8fafc'},sv);
    if(mode==='cor'){S('rect',{x:CR.x,y:CR.y,width:CR.w,height:CR.h,fill:'#86efac',stroke:'#15803d','stroke-width':3,'stroke-dasharray':'8 5'},sv);T(sv,400,256,'מעבר',28,{fill:'#14532d'});}
    T(sv,180,102,'שמורה שמאלית',28);T(sv,620,102,'שמורה ימנית',28);cntL=T(sv,180,538,'',30);cntR=T(sv,620,538,'',30);
    lay=S('g',{},sv);an=[];for(let i=0;i<20;i++){const P=i<10?L:Rr;add(P.x+30+Math.random()*(P.w-60),P.y+30+Math.random()*(P.h-60),i<10?'L':'R');}
    counts();}
  function add(x,y,home){const g=T(lay,x,y,'🦌',30,{w:400});const a={x,y,home,tx:x,ty:y,g,via:null};an.push(a);return a;}
  const inP=(P,x,y)=>x>P.x+20&&x<P.x+P.w-20&&y>P.y+20&&y<P.y+P.h-20;
  function counts(){cntL.textContent='צבאים: '+an.filter(a=>a.x<345).length;cntR.textContent='צבאים: '+an.filter(a=>a.x>455).length;}
  function target(a){const left=a.x<400;let P=left?L:Rr;if(mode==='cor'&&!fire&&Math.random()<.12)P=left?Rr:L;
    a.sp=0;a.tx=P.x+30+Math.random()*(P.w-60);a.ty=P.y+30+Math.random()*(P.h-60);a.via=((a.tx<400)!==left)?{x:400,y:290}:null;}
  api.frame(dt=>{an.forEach(a=>{const gx=a.via?a.via.x:a.tx,gy=a.via?a.via.y:a.ty,dx=gx-a.x,dy=gy-a.y,d=Math.hypot(dx,dy);
      if(d<4){if(a.via)a.via=null;else if(Math.random()<.02)target(a);return;}const v=(a.sp||70)*dt;a.x+=dx/d*Math.min(v,d);a.y+=dy/d*Math.min(v,d);a.g.setAttribute('x',a.x);a.g.setAttribute('y',a.y);});
    if(lay)counts();});
  function reset(){fire=false;cPred.innerHTML='';cGo.innerHTML='';cRes.innerHTML='';draw();if(!mode)return;
    const O=['השמורה הימנית תישאר בלי צבאים','בשתי השמורות יהיו שוב 10 צבאים'];const ok=mode==='none'?0:1;
    const why=mode==='none'?['','איך צבאים יגיעו לשמורה הימנית? ומי יתרבה בה?']:['מה מאפשר המסדרון? ומה קורה לאוכלוסייה כשמתפנים משאבים?',''];
    ask(api,cPred,'שרפה תחסל את כל הצבאים בשמורה הימנית, והצמחייה בה תתחדש. מה יקרה אחר כך?',O.map((t,i)=>({t,ok:i===ok,why:why[i]})),()=>goBtn(api,cGo,'▶ 🔥 שרפה בשמורה הימנית',burn,mode==='cor'?9800:7000));}
  function burn(){fire=true;fireT=performance.now();patchR.setAttribute('fill','#78350f');an.filter(a=>a.x>455).forEach(a=>{a.g.remove();a.dead=1;});an=an.filter(a=>!a.dead);
    const fl=S('g',{},sv);for(let i=0;i<9;i++)T(fl,500+Math.random()*240,130+Math.random()*330,'🔥',40,{w:400});
    api.after(1800,()=>{fl.remove();tween(api,1500,p=>patchR.setAttribute('fill',p<1?'#a3a35a':'#bbf7d0'));T(sv,620,300,'הצמחייה מתחדשת',28,{fill:'#14532d'}).classList.add('rg');});
    api.after(3800,()=>{const g=sv.querySelector('.rg');if(g)g.remove();});
    const cor=mode==='cor';
    const note=(x,y,t,col)=>{const n=T(sv,x,y,t,28,{fill:col||'#14532d'});n.classList.add('nt');pop(api,n);};
    const clear=()=>sv.querySelectorAll('.nt').forEach(g=>g.remove());
    if(cor){api.after(4000,()=>{note(180,150,'חלק עוברים במסדרון');an.filter(a=>a.x<345).slice(0,5).forEach(a=>{a.sp=240;a.tx=Rr.x+30+Math.random()*(Rr.w-60);a.ty=Rr.y+60+Math.random()*(Rr.h-90);a.via={x:400,y:290};});});
      api.after(6900,()=>{clear();note(180,150,'מתרבים!');note(620,150,'מתרבים!');[[L,'L',a=>a.x<345],[Rr,'R',a=>a.x>=345]].forEach(([P,h,f])=>{const need=10-an.filter(f).length;
        for(let i=0;i<need;i++)api.after(i*220,()=>{const a=add(P.x+30+Math.random()*(P.w-60),P.y+60+Math.random()*(P.h-90),h);pop(api,a.g);});});});}
    else api.after(4000,()=>{note(180,150,'כל המשאבים תפוסים');note(620,150,'אין מי שיתרבה','#7c2d12');});
    api.after(cor?9200:6500,()=>{done[mode]=1;
      api.box(cRes,cor?'<b>עם מסדרון:</b> חלק מהצבאים עברו לשמורה הימנית, ו<b>בשתי השמורות האוכלוסייה התרבתה</b> וחזרה ל-10. סך הכול <b>20 צבאים</b>.':
        '<b>בלי מסדרון:</b> בשמורה הימנית אין מי שיתרבה, והיא נשארת ריקה. השמאלית לא יכולה להחזיק יותר מ-10, כי אין בה עוד משאבים. סך הכול רק <b>10 צבאים</b>.',cor?'g':'r');
      if(done.none&&done.cor)api.box(cRes,'<b>המסקנה:</b> המסדרון מאפשר לאוכלוסייה להתרבות ולגדול. בלעדיו היא תקועה בשמורה אחת, בלי משאבים נוספים. הוא גם מאפשר מציאת בני זוג ומעבר של גנים.','y');
      else goBtn(api,cGo,cor?'▶ עכשיו בלי מסדרון':'▶ עכשיו עם מסדרון',()=>{mode=cor?'none':'cor';mC.set(mode);reset();},300);});}
  draw();api.onNext=()=>{if(busy(api))return true;if(!mode){mode='none';mC.set(mode);reset();return true;}return false;};
 }});

/* ============================ 3. שמיכת החממה ============================ */
const GH=[{n:'בלי גזי חממה',p:0,t:'כ-‎-18°',f:.12,c:'בלי גזי חממה, כל קרינת החום שכדור הארץ פולט בורחת לחלל. הטמפרטורה הממוצעת הייתה כ-‎-18 מעלות: העולם היה קופא, ולא היו מתאפשרים חיים כמו שאנחנו מכירים.'},
  {n:'גזי חממה טבעיים',p:.5,t:'כ-15°',f:.5,c:'גזי החממה (אדי מים, '+CO2+', מתאן) בולעים חלק מקרינת החום ופולטים אותה לכל הכיוונים, גם חזרה אל כדור הארץ. הממוצע: כ-15 מעלות. זה אפקט החממה הטבעי, והוא חיוני לחיים.'},
  {n:'תוספת מפעילות האדם',p:.66,t:'יותר מ-15°',f:.6,c:'פעילות האדם מוסיפה '+CO2+' ומתאן. יותר קרינת חום נבלעת ומוחזרת, ולכן הממוצע עולה. לפי IPCC, בעשור 2011-2020 הממוצע היה גבוה בכ-1.1 מעלות מלפני המהפכה התעשייתית, והמגמה נמשכת.'},
  {n:'קיצוני: כמו בנוגה',p:.96,t:'כ-465° (נוגה)',f:1,c:'בנוגה האטמוספרה סמיכה מאוד ועשויה בעיקר '+CO2+'. כמעט כל קרינת החום נלכדת, והטמפרטורה כ-465 מעלות. נוגה קרוב יותר לשמש, אבל החום הקיצוני נובע בעיקר מאפקט החממה.'}];
Kit.lab('greenhouse',{t:'🌡️ שמיכת החממה',sub:'קרינת השמש נכנסת, כדור הארץ פולט קרינת חום, וגזי החממה מחזירים חלק ממנה. משנים את כמות הגזים ורואים מה קורה לטמפרטורה.',
 how:['נבאו','בלי גזי חממה','גזים טבעיים','תוספת מהאדם','נוגה'],
 build(body,api){
  const side=api.side(),main=api.main();const cPred=api.el('div',''),cGo=api.el('div','gorow'),cap=api.el('div',''),cLv=api.el('div','');side.append(cPred,cGo,cap,cLv);
  const sv=api.svg(main,'0 0 800 570','labsvg');let lv=-1,ph=[],gas,th,tt,lvC;
  S('rect',{x:0,y:0,width:800,height:570,rx:18,fill:'#1e293b'},sv);
  const sun=S('g',{},sv);S('circle',{cx:70,cy:60,r:46,fill:'#fde047'},sun);
  S('path',{d:'M0 470 Q400 380 800 470 L800 570 L0 570 Z',fill:'#2563eb'},sv);S('path',{d:'M120 452 q60-30 140-14 l20 30 -150 6z M500 430 q70-12 150 10 l-6 26 -140-6z',fill:'#16a34a'},sv);T(sv,400,540,'כדור הארץ',28,{fill:'#fff'});
  const band=S('rect',{x:0,y:200,width:800,height:110,fill:'#93c5fd',opacity:0},sv);T(sv,790,190,'אטמוספרה',28,{a:'end',fill:'#cbd5e1'});
  gas=S('g',{},sv);const pl=S('g',{},sv);th=therm(sv,740,250,170);tt=T(sv,690,505,'',30,{fill:'#fff'});th.g.parentNode.appendChild(tt);
  function setLv(i){lv=i;const L=GH[i];band.setAttribute('opacity',(.12+L.p*.5).toFixed(2));gas.innerHTML='';const n=Math.round(L.p*34);
    for(let k=0;k<n;k++){const x=20+Math.random()*680,y=210+Math.random()*90;S('circle',{cx:x,cy:y,r:7,fill:'#e2e8f0',stroke:'#64748b','stroke-width':2},gas);S('circle',{cx:x+9,cy:y,r:5,fill:'#f87171'},gas);S('circle',{cx:x-9,cy:y,r:5,fill:'#f87171'},gas);}
    th.set(L.f);tt.textContent=L.t;cap.innerHTML='';api.box(cap,`<b>${L.n}:</b> ${L.c}`,i===0?'b2':i===3?'r':i===2?'y':'g');if(lvC)lvC.set(String(i));}
  let acc=0;api.frame(dt=>{if(lv<0)return;acc+=dt;if(acc>.28){acc=0;ph.push({x:110+Math.random()*120,y:90,vx:120,vy:190,k:'sun'});}
    ph.forEach(o=>{o.x+=o.vx*dt;o.y+=o.vy*dt;
      if(o.k==='sun'&&o.y>440){o.k='heat';o.vx=(Math.random()-.5)*90;o.vy=-170;o.x=Math.max(60,Math.min(680,o.x));}
      else if(o.k==='heat'&&o.vy<0&&o.y<300&&!o.tested){o.tested=1;if(Math.random()<GH[lv].p){o.k='back';o.vy=170;o.vx*=-1;}}
      else if(o.k==='back'&&o.y>440)o.dead=1;if(o.y<-10||o.x>820||o.x<-20)o.dead=1;});
    ph=ph.filter(o=>!o.dead);pl.innerHTML='';ph.forEach(o=>{const c=o.k==='sun'?'#fde047':'#f87171',l=Math.hypot(o.vx,o.vy)||1;
      S('line',{x1:o.x,y1:o.y,x2:o.x-o.vx/l*26,y2:o.y-o.vy/l*26,stroke:c,'stroke-width':6,'stroke-linecap':'round'},pl);});});
  const lg=S('g',{},sv);S('line',{x1:312,y1:31,x2:342,y2:31,stroke:'#fde047','stroke-width':6},lg);T(lg,300,40,'קרינת השמש',28,{a:'end',fill:'#fff'});S('line',{x1:712,y1:31,x2:742,y2:31,stroke:'#f87171','stroke-width':6},lg);T(lg,700,40,'קרינת חום מכדור הארץ',28,{a:'end',fill:'#fff'});
  const seq=[0,1,2,3];let si=0;
  function next(){const i=seq[si++];setLv(i);if(si<seq.length)goBtn(api,cGo,'▶ '+GH[seq[si]].n,next,900);else{
      lvC=choice(api,cLv,'כמות הגזים:',GH.map((g,k)=>({t:g.n,v:String(k)})),v=>setLv(+v));lvC.set('3');}}
  ask(api,cPred,'מה הייתה הטמפרטורה הממוצעת על כדור הארץ בלי גזי חממה בכלל?',[{t:'מתחת לאפס, העולם היה קפוא',ok:true},{t:'כמו היום, כ-15 מעלות',why:'מה קורה לקרינת החום שכדור הארץ פולט, כשאין גזים שיבלעו אותה?'},{t:'חם יותר מהיום',why:'גזי החממה מחזירים חום. מה יקרה אם לא יהיו?'}],
    ()=>goBtn(api,cGo,'▶ '+GH[0].n,next,900));
  api.onNext=()=>busy(api);
 }});

/* ============================ 4. מי פולט מתאן? ============================ */
const METH=[{n:'ביצות טבעיות',v:25,l:'כרבע',c:'#0ea5e9',nat:1},{n:'משק חי',v:20,l:'כ-20%',c:'#f97316'},{n:'דלקים מאובנים',v:21,l:'כ-20%',c:'#78716c'},
  {n:'שדות אורז',v:6,l:'כ-6%',c:'#eab308'},{n:'טרמיטים',v:2,l:'כ-2%',c:'#a16207',nat:1},{n:'אחר: מטמנות ופסולת, שריפות, אגמים ועוד',v:26,l:'השאר',c:'#cbd5e1'}];
Kit.lab('methane',{t:'🐄 מי פולט מתאן?',sub:'מתאן הוא גז חממה חזק. מנחשים מאיפה הוא מגיע, ואז בונים את העוגה לפי הנתונים.',
 how:['נבאו','העוגה','הטרמיטים'],
 build(body,api){
  const side=api.side(),main=api.main();const cPred=api.el('div',''),cGo=api.el('div','gorow'),cRes=api.el('div','');side.append(cPred,cGo,cRes);
  const sv=api.svg(main,'0 0 800 570','labsvg');const cx=200,cy=300,r=180;T(sv,400,44,'מקורות המתאן בעולם היום',32);
  const pie=S('g',{},sv),leg=S('g',{},sv);
  const arc=(a0,a1)=>{const p=a=>[cx+r*Math.sin(a),cy-r*Math.cos(a)];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${a1-a0>Math.PI?1:0} 1 ${x1} ${y1}Z`;};
  S('circle',{cx,cy,r,fill:'#f1f5f9',stroke:'#cbd5e1','stroke-width':3},pie);
  function build(){let a=0;METH.forEach((m,i)=>api.after(i*650,()=>{const a0=a*Math.PI*2/100;a+=m.v;const a1=a*Math.PI*2/100;const s=S('path',{d:arc(a0,a1),fill:m.c,stroke:'#fff','stroke-width':3},pie);pop(api,s);
      const y=110+i*66,g=S('g',{},leg);S('rect',{x:742,y:y-24,width:30,height:30,rx:6,fill:m.c},g);
      if(i<5){T(g,728,y,(m.nat?'🌿 ':'👤 ')+m.n+' – '+m.l,27,{a:'end'});}else{T(g,728,y,'אחר: מטמנות ופסולת,',27,{a:'end'});T(g,728,y+32,'שריפות, אגמים ועוד',27,{a:'end'});}pop(api,g);}));
    api.after(METH.length*650+300,()=>{T(sv,560,520,'🌿 מקור טבעי   👤 קשור לאדם',28,{fill:'#475569'});
      api.box(cRes,'המקור הגדול ביותר הוא <b>ביצות טבעיות</b> (כרבע). אחריו <b>משק חי</b> ו<b>דלקים מאובנים</b> (כ-20% כל אחד). <b>שדה אורז</b> מוצף מים, והוא מעין ביצה מלאכותית: בקרקע הבוצית יש מעט חמצן, וחיידקים מפרקים בה חומר אורגני ופולטים מתאן. בסך הכול, כ-60% מהמתאן קשור היום לפעילות האדם.','g');
      goBtn(api,cGo,'▶ ומה עם הטרמיטים?',termites,600);});}
  function termites(){ask(api,cPred,'לפני המהפכה החקלאית טרמיטים פלטו כ-8% מהמתאן, והיום רק כ-2%. למה החלק שלהם קטן?',[
      {t:'מקורות האדם הוסיפו הרבה מתאן, ולכן החלק היחסי של הטרמיטים קטן',ok:true,why:'אחוז הוא חלק מהשלם. כשהשלם גדל מאוד (משק חי, אורז, דלקים ופסולת), החלק של הטרמיטים קטן גם אם הם פולטים בערך אותו דבר.'},
      {t:'רוב הטרמיטים בעולם נכחדו',why:'האם האחוז מספר לנו כמה טרמיטים יש? על מה הוא מחושב?'},{t:'טרמיטים הפסיקו לאכול עץ',why:'טרמיטים עדיין מפרקים עץ (צלולוז) בעזרת מיקרואורגניזמים במעי שלהם.'}],
      ()=>{pie.style.opacity=.25;leg.style.opacity=.25;const g=S('g',{},sv);S('rect',{x:20,y:60,width:760,height:440,rx:20,fill:'#fff',opacity:.94},g);
        T(g,400,120,'החלק של הטרמיטים מכלל המתאן',30);[[560,'לפני המהפכה החקלאית',8],[240,'היום',2]].forEach(([x,n,v],i)=>{const h=v*30;
          const b=S('rect',{x:x-60,y:440,width:120,height:0,rx:8,fill:'#a16207'},g);api.after(i*500,()=>tween(api,900,p=>{b.setAttribute('y',440-h*p);b.setAttribute('height',h*p);}));
          T(g,x,476,n,28);T(g,x,425-h,'כ-'+v+'%',30,{fill:'#7c2d12'});});S('line',{x1:120,y1:440,x2:680,y2:440,stroke:'#475569','stroke-width':3},g);});}
  ask(api,cPred,'מהו המקור הגדול ביותר של מתאן בעולם היום?',[{t:'ביצות טבעיות',ok:true},{t:'משק חי (פרות וכבשים)',why:'משק חי הוא מקור גדול מאוד, אבל יש מקור גדול ממנו.'},{t:'דלקים מאובנים',why:'מקור גדול, אבל לא הגדול ביותר.'},{t:'שדות אורז',why:'שדות אורז הם מקור חשוב, אבל קטן יותר מאחרים.'},{t:'טרמיטים',why:'הטרמיטים הם מקור קטן יחסית היום.'}],
    ()=>goBtn(api,cGo,'▶ בונים את העוגה',build,METH.length*650+600));
  api.onNext=()=>busy(api);
 }});

/* ============================ 5. מסננת האוזון ============================ */
const OZ=[{n:'שכבה רגילה',k:1,b:1,c:'שכבת האוזון בולעת כמעט את כל קרינת UV-C ואת רוב קרינת UV-B. רוב קרינת UV-A עוברת.'},
  {n:'שכבה דלילה',k:.55,b:3,c:'פחות אוזון, ולכן יותר UV-B מגיעה לקרקע. UV-C עדיין נבלעת כמעט כולה, גם בחמצן הרגיל (O<sub>2</sub>) שבאוויר.'},
  {n:'"חור" באוזון',k:.3,b:5,c:'ב"חור" (בעיקר באביב מעל אנטרקטיקה) הרבה יותר UV-B מגיעה לקרקע. UV-B פוגעת ב-DNA וגורמת למוטציות: יותר סרטן עור, נזק לעיניים (קטרקט) ופגיעה במערכת החיסון, וגם בצמחים ובבעלי חיים.'}];
Kit.lab('ozone',{t:'☀️ מסננת האוזון',sub:'שלושה סוגים של קרינה אולטרה-סגולית מגיעים מהשמש. משנים את עובי שכבת האוזון ורואים כמה מכל סוג מגיע לקרקע.',
 how:['נבאו','שכבה רגילה','דלילה','חור','מה מפרק את האוזון?'],
 build(body,api){
  const side=api.side(),main=api.main();const cPred=api.el('div',''),cGo=api.el('div','gorow'),cap=api.el('div',''),cLv=api.el('div','');side.append(cPred,cGo,cap,cLv);
  const sv=api.svg(main,'0 0 800 570','labsvg');S('rect',{x:0,y:0,width:800,height:570,rx:18,fill:'#e0f2fe'},sv);
  S('circle',{cx:300,cy:-10,r:60,fill:'#fde047'},sv);S('rect',{x:0,y:480,width:800,height:90,fill:'#a3e635'},sv);T(sv,400,540,'פני הקרקע',28);
  const layer=S('rect',{x:0,y:200,width:800,height:80,fill:'#38bdf8',opacity:.75},sv);const lt=T(sv,790,248,'שכבת האוזון (O₃)',28,{a:'end',fill:'#0c4a6e'});
  const COLS=[{x:110,n:'UV-C',c:'#7c3aed'},{x:300,n:'UV-B',c:'#c026d3'},{x:490,n:'UV-A',c:'#2563eb'}];COLS.forEach(o=>T(sv,o.x,96,o.n,30,{fill:o.c,ltr:1}));
  const ar=S('g',{},sv),ex=S('g',{},sv);let lvC;
  function setLv(i){const L=OZ[i];layer.setAttribute('height',80*L.k);layer.setAttribute('y',240-40*L.k);ar.innerHTML='';cap.innerHTML='';api.box(cap,`<b>${L.n}:</b> ${L.c}`,i?'r':'g');if(lvC)lvC.set(String(i));
    COLS.forEach((o,j)=>{const pass=j===0?0:j===1?L.b:7;for(let k=0;k<7;k++){const x=o.x-60+k*20,through=k<pass,y2=through?470:225+Math.random()*30;
      const l=S('line',{x1:x,y1:120,x2:x,y2:120,stroke:o.c,'stroke-width':5,'stroke-linecap':'round'},ar);tween(api,700+k*60,p=>l.setAttribute('y2',120+(y2-120)*p));}
      api.after(900,()=>T(ar,o.x,465,j===0?'כמעט כלום':j===1?(i===0?'מעט':i===1?'יותר':'הרבה יותר'):'רובה',28,{fill:'#0f172a'}));});}
  function cfc(){cap.innerHTML='';api.box(cap,'<b>מה מפרק את האוזון?</b> גזי <b>פריאון</b> (CFC) מתרסיסים וממקררים עולים לגובה. קרינת השמש מפרקת אותם ומשחררת <b>אטומי כלור</b>. אטום כלור אחד מפרק מולקולת אוזון, משתחרר וחוזר לפרק עוד ועוד, אלפי מולקולות. לכן האמנה מ-1987 אסרה את הפריאונים, והשכבה משתקמת.','y');
    ex.innerHTML='';const cl=S('g',{},ex);S('circle',{cx:0,cy:0,r:16,fill:'#22c55e',stroke:'#14532d','stroke-width':3},cl);T(cl,0,8,'Cl',20,{ltr:1,fill:'#fff'});
    const pts=[[60,240],[230,226],[420,250],[600,232],[760,244]];pts.forEach(([x,y],i)=>{const o=S('g',{},ex);[-14,0,14].forEach(d=>S('circle',{cx:x+d,cy:y,r:9,fill:'#ef4444',stroke:'#7f1d1d','stroke-width':2},o));
      api.after(600+i*700,()=>{fade(api,o,.15);});});
    pts.forEach(([x,y],i)=>api.after(i*700,()=>tween(api,650,p=>{const [x0,y0]=i?pts[i-1]:[0,150];cl.setAttribute('transform',`translate(${x0+(x-x0)*p},${y0+(y-y0)*p})`);})));}
  const seq=[0,1,2];let si=0;
  function next(){setLv(seq[si++]);if(si<seq.length)goBtn(api,cGo,'▶ '+OZ[seq[si]].n,next,1000);else goBtn(api,cGo,'▶ מה מפרק את האוזון?',()=>{cfc();lvC=choice(api,cLv,'עובי השכבה:',OZ.map((o,k)=>({t:o.n,v:String(k)})),v=>{ex.innerHTML='';setLv(+v);});},3800);}
  ask(api,cPred,'אם שכבת האוזון תידלדל, איזו קרינה תגיע לקרקע הרבה יותר מבעבר?',[{t:'UV-B',ok:true,why:'האוזון בולע את רוב ה-UV-B, ולכן כשהוא מידלדל עוברת הרבה יותר.'},
    {t:'UV-A',why:'האם האוזון עוצר היום את רוב ה-UV-A?'},{t:'UV-C',why:'UV-C נבלעת גם בחמצן הרגיל (O<sub>2</sub>) שבאוויר. מה קורה לה גם כשיש פחות אוזון?'},{t:'אור נראה',why:'האוזון כמעט לא בולע אור נראה.'}],()=>goBtn(api,cGo,'▶ '+OZ[0].n,next,1000));
  api.onNext=()=>busy(api);
 }});

/* ============================ 6. חממה או אוזון? ============================ */
const SORT=[['נגרם בעיקר מעלייה בריכוז הפחמן הדו-חמצני והמתאן באוויר.','g','CO₂ ומתאן באוויר'],['נגרם בעיקר מגזי פריאון (CFC) מתרסיסים וממקררים.','o','פריאונים (CFC)'],['מגביר את הקרינה האולטרה-סגולית שמגיעה לקרקע.','o','יותר UV לקרקע'],
  ['גורם להמסת קרחונים ולעלייה בגובה פני הים.','g','המסת קרחונים'],['מעלה את הסיכון לסרטן העור.','o','סרטן עור'],['קשור לקרינת החום שכדור הארץ פולט.','g','קרינת חום'],['ב-1987 נחתמה אמנה שאסרה את החומרים שגורמים לו, ומאז המצב משתפר.','o','אמנה ב-1987'],
  ['גורם למִדבּור ולאירועי מזג אוויר קיצוניים.','g','מִדבּור וסופות'],['בלעדיו כדור הארץ היה קפוא, בממוצע כ-‎-18 מעלות.','g','בלעדיו ‎-18°'],['מתרחש בשכבה שנמצאת בגובה 15-35 ק"מ, ומסננת קרינה מהשמש.','o','שכבה בגובה 15-35 ק"מ']];
const SWHY={g:'זה עניין של <b>אפקט החממה</b>: גזי חממה בולעים קרינת חום ומחזירים חלק ממנה לכדור הארץ.',o:'זה עניין של <b>החור באוזון</b>: שכבת האוזון מסננת קרינה אולטרה-סגולית, ופריאונים מפרקים אותה.'};
Kit.lab('sort',{t:'🧩 אל תתבלבלו: חממה או אוזון?',sub:'שתי תופעות שונות לגמרי. לכל משפט מחליטים לאיזו תופעה הוא שייך.',how:['קוראים משפט','בוחרים','הבא'],
 build(body,api){
  const side=api.side(),main=api.main();const cGo=api.el('div','gorow'),cRes=api.el('div','');side.append(cGo,cRes);
  /* מעורבב מחדש בכל פתיחה, בלי יותר משני משפטים רצופים מאותה תופעה */
  const key=a=>a.map(x=>x[2]).join();let items;do{items=shuffle(SORT);}while(items.some((x,j)=>j>1&&x[1]===items[j-1][1]&&x[1]===items[j-2][1])||key(items)===window.__sortLast);window.__sortLast=key(items);let i=0,first=0;const sv=api.svg(main,'0 0 800 570','labsvg');
  S('rect',{x:420,y:14,width:360,height:548,rx:20,fill:'#fee2e2',stroke:'#dc2626','stroke-width':3},sv);S('rect',{x:20,y:14,width:360,height:548,rx:20,fill:'#e0f2fe',stroke:'#0284c7','stroke-width':3},sv);
  T(sv,600,54,'🌡️ אפקט החממה',30,{fill:'#991b1b'});T(sv,200,54,'☀️ החור באוזון',30,{fill:'#075985'});const placed={g:0,o:0};
  const show=()=>{cRes.innerHTML='';cGo.innerHTML='';if(i>=items.length){api.box(cRes,`<b>סיימתם!</b> ${first} מתוך ${items.length} נכונים כבר בניסיון הראשון.<br>אפקט החממה: חום שנלכד. החור באוזון: קרינה אולטרה-סגולית שעוברת. שתי תופעות שונות.`,'g');return;}
    const [t,k]=items[i];let tries=0;api.box(cRes,`<b>משפט ${i+1} מתוך ${items.length}:</b><br>${t}`,'y');
    ask(api,cRes,'לאיזו תופעה הוא שייך?',[{t:'🌡️ אפקט החממה',ok:k==='g',why:k==='g'?SWHY.g:''},{t:'☀️ החור באוזון',ok:k==='o',why:k==='o'?SWHY.o:''}],()=>{if(!tries)first++;
      const x=k==='g'?600:200,y=80+placed[k]++*72;const g=S('g',{},sv);S('rect',{x:x-172,y,width:344,height:60,rx:12,fill:'#fff',stroke:k==='g'?'#dc2626':'#0284c7','stroke-width':2},g);T(g,x,y+40,items[i][2],28,{w:700});pop(api,g);i++;goBtn(api,cGo,i<items.length?'▶ המשפט הבא':'▶ סיכום',show,300);});
    cRes.querySelectorAll('.pred .b').forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('no'))tries++;}));};
  show();api.onNext=()=>busy(api);
 }});

/* ============================ 7. שרשרת פריחת האצות ============================ */
Kit.lab('bloom',{t:'🐟 שרשרת פריחת האצות',sub:'עוקבים אחרי עודפי הדשן מהשדה אל האגם, ובודקים בכל שלב מה קורה לאצות, לחמצן ולדגים.',
 how:['דשן נשטף','האצות','מתות ומתפרקות','החמצן','הדגים'],
 build(body,api){
  const side=api.side(),main=api.main();const cPred=api.el('div',''),cGo=api.el('div','gorow'),cap=api.el('div','');side.append(cap,cPred,cGo);
  const sv=api.svg(main,'0 0 800 570','labsvg');
  S('rect',{x:0,y:0,width:800,height:330,fill:'#f0f9ff'},sv);S('path',{d:'M0 90 L250 90 L320 120 L800 120 L800 330 L0 330Z',fill:'#7dd3fc'},sv);S('rect',{x:0,y:40,width:250,height:50,fill:'#a16207'},sv);
  for(let x=20;x<240;x+=34)S('path',{d:`M${x} 40 l8 -30 l8 30`,fill:'#65a30d'},sv);T(sv,125,30,'שדה מדושן',28);
  S('rect',{x:0,y:300,width:800,height:30,fill:'#78716c'},sv);
  const alg=S('g',{},sv),dead=S('g',{},sv),bac=S('g',{},sv),fishL=S('g',{},sv),nut=S('g',{},sv);
  for(let k=0;k<8;k++)S('circle',{cx:330+Math.random()*450,cy:128+Math.random()*16,r:6,fill:'#16a34a'},alg);
  for(let k=0;k<4;k++)S('path',{d:`M${380+k*110} 300 q-10 -40 4 -80 M${386+k*110} 300 q14 -30 0 -64`,stroke:'#15803d','stroke-width':5,fill:'none'},sv).classList.add('wp');
  const fishes=[[420,200],[560,240],[680,190],[500,265]].map(([x,y])=>fishG(fishL,x,y,1));
  /* גרף החמצן */
  const G={x0:80,x1:770,y0:540,y1:370};S('line',{x1:G.x0,y1:G.y0,x2:G.x1,y2:G.y0,stroke:'#475569','stroke-width':3},sv);S('line',{x1:G.x0,y1:G.y0,x2:G.x0,y2:G.y1-10,stroke:'#475569','stroke-width':3},sv);
  T(sv,G.x1,G.y0+30,'זמן',28,{a:'end',fill:'#475569'});S('path',{d:`M${G.x1-4} ${G.y0-8} L${G.x1+10} ${G.y0} L${G.x1-4} ${G.y0+8}Z`,fill:'#475569'},sv);T(sv,G.x0+8,G.y1-14,'חמצן במים',28,{a:'start',fill:'#0369a1'});
  const line=S('polyline',{points:'',fill:'none',stroke:'#0284c7','stroke-width':5,'stroke-linejoin':'round'},sv);let pts=[];
  const xAt=t=>G.x0+(G.x1-G.x0)*t/100,yAt=v=>G.y0-(G.y0-G.y1)*v;   /* ציר זמן משמאל לימין, כמו בגרפים בספר */
  function grow(t1,f){const t0=pts.length?pts[pts.length-1][0]:0;tween(api,1600,p=>{const t=t0+(t1-t0)*p;const arr=pts.slice();for(let s=t0;s<=t;s+=1)arr.push([s,f(s)]);line.setAttribute('points',arr.map(([a,b])=>xAt(a).toFixed(1)+','+yAt(b).toFixed(1)).join(' '));},()=>{for(let s=t0;s<=t1;s+=1)pts.push([s,f(s)]);});}
  grow(14,()=>.7);let st=0;
  const steps=[
   ()=>{api.box(cap,'גשם שוטף את עודפי הדשן מהשדה. הדשנים מסיסים במים, ומגיעים לאגם.','y');for(let k=0;k<16;k++){const c=S('circle',{cx:60+Math.random()*180,cy:80,r:6,fill:'#a855f7'},nut);const tx=330+Math.random()*440,ty=140+Math.random()*120;tween(api,1200+k*60,p=>{c.setAttribute('cx',+c.getAttribute('cx')+(tx-+c.getAttribute('cx'))*p*.2);c.setAttribute('cy',80+(ty-80)*p);});}
     T(sv,520,86,'● דשן (חנקן וזרחן)',28,{fill:'#7e22ce'});grow(26,()=>.7);
     ask(api,cPred,'מה יקרה לאצות באגם?',[{t:'יתרבו מהר מאוד',ok:true,why:'הדשן הוא חומר גלם גם לאצות.'},{t:'ימותו מהדשן',why:'הדשן מזין צמחים. האם אצות זקוקות לאותם יסודות?'},{t:'לא ישתנו',why:'מה קורה לאורגניזם שמקבל יותר מחומר הגלם שהגביל אותו?'}],()=>go('▶ פריחת אצות'));},
   ()=>{cPred.innerHTML='';nut.innerHTML='';for(let k=0;k<120;k++){const c=S('circle',{cx:322+Math.random()*470,cy:124+Math.random()*(k<80?20:60),r:6+Math.random()*3,fill:'#16a34a'},alg);api.after(k*12,()=>pop(api,c));}
     sv.querySelectorAll('.wp').forEach(w=>fade(api,w,.25));
     api.box(cap,'<b>פריחת אצות:</b> השכבה הירוקה מצלה על צמחי המים בעומק. ביום האצות מוסיפות חמצן בפוטוסינתזה, ובלילה נושמות וצורכות חמצן, ולכן החמצן עולה ויורד.','g');
     grow(55,s=>.7+.22*Math.sin((s-26)/3));go('▶ האצות מגיעות לקצה המשאבים');},
   ()=>{api.box(cap,'כמות האצות הגיעה למקסימום שהמשאבים מאפשרים, והן מתות ושוקעות לקרקעית.','y');[...alg.children].forEach((c,k)=>{if(k%2)return;api.after(k*6,()=>{c.setAttribute('fill','#78350f');const y0=+c.getAttribute('cy'),y1=280+Math.random()*16;tween(api,1200,p=>c.setAttribute('cy',y0+(y1-y0)*p));});});
     for(let k=0;k<14;k++){const b=T(bac,330+Math.random()*450,296,'🦠',22,{w:400});api.after(900+k*80,()=>pop(api,b));}T(sv,470,325,'מפרקים (חיידקים) מפרקים את האצות המתות',28,{fill:'#fff'});
     grow(66,s=>.7-.15*(s-55)/11);
     ask(api,cPred,'מה יקרה לכמות החמצן במים בזמן שהמפרקים מפרקים את כל האצות המתות?',[{t:'תרד מאוד',ok:true,why:'המפרקים נושמים נשימה תאית, והנשימה צורכת חמצן. זה הגורם העיקרי לחוסר החמצן.'},{t:'תעלה',why:'האם פירוק דורש חמצן, או מייצר חמצן?'},{t:'לא תשתנה',why:'מה צורכים המפרקים כשהם מפרקים חומר אורגני?'}],()=>go('▶ החמצן במים'));},
   ()=>{cPred.innerHTML='';grow(88,s=>Math.max(.05,.55-.5*(s-66)/14));api.box(cap,'<b>החמצן צונח.</b> המפרקים צורכים אותו בנשימה, והאצות המתות כבר לא מוסיפות חמצן.','r');go('▶ מה קורה לדגים?');},
   ()=>{fishes.forEach((f,k)=>api.after(k*250,()=>{f.querySelectorAll('ellipse,path').forEach(e=>e.setAttribute('fill','#9ca3af'));const tr=f.getAttribute('transform');tween(api,900,p=>f.setAttribute('transform',tr.replace(/scale\([^)]*\)/,'')+` translate(0,${-60*p}) rotate(${180*p})`));}));
     grow(100,()=>.05);api.box(cap,'<b>בלי חמצן הדגים ויצורים אחרים מתים.</b> שרשרת אחת: עודף דשן ← פריחת אצות ← אצות מתות ← מפרקים צורכים חמצן ← דגים מתים. בשם המדעי: אאוטרופיקציה (העשרת יתר).','g');}];
  function go(l){goBtn(api,cGo,l,()=>{cGo.innerHTML='';steps[st++]();},2000);}
  api.box(cap,'שדה מדושן ליד אגם. באגם אצות, צמחי מים ודגים, והחמצן במים יציב.','');go('▶ גשם שוטף את הדשן');
  api.onNext=()=>busy(api);
 }});

/* ============================ 8. ריסוס חוזר ============================ */
Kit.lab('spray',{t:'🪲 ריסוס חוזר: איך נוצרת עמידות?',sub:'מרססים שדה שוב ושוב באותו חומר הדברה, ועוקבים אחרי החלק של המזיקים העמידים באוכלוסייה.',
 how:['נבאו','ריסוס','רבייה','שוב ושוב'],
 build(body,api){
  const side=api.side(),main=api.main();const cPred=api.el('div',''),cGo=api.el('div','gorow'),cap=api.el('div','');side.append(cPred,cGo,cap);
  const sv=api.svg(main,'0 0 800 570','labsvg');S('rect',{x:20,y:20,width:760,height:300,rx:20,fill:'#ecfccb'},sv);const field=S('g',{},sv);
  const lg=S('g',{},sv);bug(lg,760,350,false);T(lg,730,360,'רגיש לחומר',28,{a:'end'});bug(lg,500,350,true);T(lg,470,360,'עמיד (תכונה תורשתית)',28,{a:'end'});
  const G={x0:120,y0:526,h:130};S('line',{x1:60,y1:G.y0,x2:760,y2:G.y0,stroke:'#475569','stroke-width':3},sv);T(sv,780,G.y0-G.h/2,'עמידים',28,{a:'end',fill:'#6d28d9'});
  let pop0=[],gen=0;const N=40;
  function place(){field.innerHTML='';pop0.forEach((p,k)=>{const r=Math.floor(k/10),c=k%10;p.g=bug(field,80+c*70+(r%2)*24,60+r*68,p.res);});}
  function bar(){const f=pop0.filter(p=>p.res).length/pop0.length,x=700-gen*150;const b=S('rect',{x:x-45,y:G.y0,width:90,height:0,fill:'#6d28d9',rx:6},sv);
    tween(api,700,p=>{b.setAttribute('y',G.y0-G.h*f*p);b.setAttribute('height',G.h*f*p);});T(sv,x,G.y0-G.h*f-10,Math.round(f*100)+'%',28,{fill:'#6d28d9',ltr:1});
    T(sv,x,G.y0+30,gen?'ריסוס '+gen:'בהתחלה',28,{fill:'#475569'});}
  function spray(){const sus=pop0.filter(p=>!p.res),res=pop0.filter(p=>p.res);const ks=Math.round(sus.length*.12),kr=Math.max(1,Math.round(res.length*.9));
    const live=new Set([...shuffle(sus).slice(0,ks),...shuffle(res).slice(0,kr)]);const cl=S('rect',{x:20,y:20,width:760,height:300,rx:20,fill:'#a5f3fc',opacity:0},sv);
    tween(api,500,p=>cl.setAttribute('opacity',.5*p),()=>tween(api,600,p=>cl.setAttribute('opacity',.5*(1-p)),()=>cl.remove()));
    api.after(700,()=>pop0.forEach(p=>{if(!live.has(p)){fade(api,p.g,.12);p.dead=1;}}));
    api.after(1500,()=>{const s=pop0.filter(p=>!p.dead);cap.innerHTML='';api.box(cap,`שרדו <b>${s.length}</b>: ${s.filter(p=>p.res).length} עמידים ו-${s.filter(p=>!p.res).length} רגישים. החומר הרג בעיקר את הרגישים.`,'y');
      goBtn(api,cGo,'▶ רבייה',()=>breed(s),1500);});}
  function breed(s){const r=s.filter(p=>p.res).length;const nr=Math.round(N*r/s.length);pop0=Array.from({length:N},(_,k)=>({res:k<nr}));pop0=shuffle(pop0);gen++;place();
    field.querySelectorAll('g').forEach((g,k)=>api.after(k*15,()=>pop(api,g)));bar();cap.innerHTML='';
    api.box(cap,`השורדים מתרבים, והצאצאים יורשים את התכונה. עכשיו <b>${nr} מתוך ${N}</b> עמידים.`,'g');
    if(gen<3)goBtn(api,cGo,'▶ ריסוס '+(gen+1),spray,1600);else api.box(cap,'<b>המסקנה:</b> הריסוס לא <b>יצר</b> עמידות. הפרטים העמידים היו באוכלוסייה מההתחלה, והחומר רק בורר אותם: הם שורדים, מתרבים ומורישים את התכונה. זו ברירה טבעית, ולכן שכיחות העמידים עולה מריסוס לריסוס.','v');}
  pop0=shuffle(Array.from({length:N},(_,k)=>({res:k<4})));place();bar();
  ask(api,cPred,'מרססים את השדה שוב ושוב באותו חומר. מה יקרה לחלק של המזיקים העמידים באוכלוסייה?',[{t:'יעלה',ok:true},{t:'יירד',why:'את מי החומר הורג בעיקר, ומי נשאר להתרבות?'},{t:'לא ישתנה',why:'האם החומר פוגע באותה מידה בעמידים וברגישים?'},
    {t:'יעלה, כי הרגישים יפתחו עמידות',why:'פרט לא מפתח עמידות בתגובה לחומר. מאיפה מגיעים העמידים?'}],()=>goBtn(api,cGo,'▶ ריסוס 1',spray,1600));
  api.onNext=()=>busy(api);
 }});

/* ============================ 9. מחזור גידולים ============================ */
Kit.lab('rotation',{t:'🫘 מחזור גידולים',sub:'עוקבים אחרי החנקן הזמין בקרקע לאורך ארבע עונות: בשדה של חיטה בלבד, ובשדה שבו חיטה וקטניות מתחלפות.',
 how:['נבאו','חיטה בלבד','נבאו שוב','חיטה וקטניות'],
 build(body,api){
  const side=api.side(),main=api.main();const cPred=api.el('div',''),cGo=api.el('div','gorow'),cap=api.el('div','');side.append(cPred,cGo,cap);
  const sv=api.svg(main,'0 0 800 570','labsvg');let row;
  const PLAN={w:[['w',.75],['w',.55],['w',.4],['w',.3]],r:[['w',.75],['l',.95],['w',.7],['l',.92]]};
  function frame(mode){sv.innerHTML='';T(sv,400,40,mode==='w'?'שדה: חיטה בלבד, בלי דשן':'שדה: חיטה וקטניות לסירוגין',30);S('line',{x1:40,y1:500,x2:760,y2:500,stroke:'#475569','stroke-width':3},sv);
    T(sv,400,82,'העמודה הכחולה: החנקן הזמין בקרקע',28,{fill:'#0369a1'});row=S('g',{},sv);col(0,'w0',1,'בהתחלה');}
  const X=i=>690-i*150;
  function crop(g,x,kind,f){if(kind==='w')for(let k=0;k<5;k++){const h=40+60*f;S('line',{x1:x-40+k*20,y1:220,x2:x-40+k*20,y2:220-h,stroke:'#ca8a04','stroke-width':4},g);S('ellipse',{cx:x-40+k*20,cy:220-h,rx:5,ry:11,fill:'#eab308'},g);}
    else{for(let k=0;k<3;k++){S('path',{d:`M${x-30+k*30} 220 q-6 -40 0 -80`,stroke:'#15803d','stroke-width':4,fill:'none'},g);S('ellipse',{cx:x-30+k*30,cy:150,rx:12,ry:7,fill:'#22c55e'},g);S('circle',{cx:x-26+k*30,cy:238,r:6,fill:'#f472b6',stroke:'#9d174d','stroke-width':2},g);}}}
  function col(i,kind,v,lab){const g=S('g',{},row),x=X(i);S('rect',{x:x-65,y:220,width:130,height:30,fill:'#92400e'},g);if(kind!=='w0')crop(g,x,kind,v);
    const b=S('rect',{x:x-40,y:500,width:80,height:0,fill:'#0284c7',rx:6},g);tween(api,800,p=>{b.setAttribute('y',500-220*v*p);b.setAttribute('height',220*v*p);});
    const [l1,l2]=lab.split(': ');T(g,x,534,l1,28,{fill:'#475569'});if(l2)T(g,x,566,l2,28,{fill:'#475569'});pop(api,g);}
  function season(mode,i){const [k,v]=PLAN[mode][i];col(i+1-(i>=4?1:0),k,v,'עונה '+(i+1)+': '+(k==='w'?'חיטה':'קטניות'));}
  /* 4 עמודות: התחלה + 3 עונות נראות; העונה הרביעית מחליפה את ההתחלה כדי לשמור על כתב גדול */
  function run(mode,after){frame(mode);let i=0;const nx=()=>{if(i===3){row.firstChild.remove();[...row.children].forEach(g=>g.setAttribute('transform','translate(150,0)'));}
      const [k,v]=PLAN[mode][i];col(Math.min(i+1,3),k,v,'עונה '+(i+1)+': '+(k==='w'?'חיטה':'קטניות'));
      cap.innerHTML='';api.box(cap,k==='w'?'החיטה קולטת חנקן מהקרקע, והיבול <b>מוּצא מהשדה</b>. החנקן הזמין בקרקע יורד.':'בשורשי הקטניות יש <b>גושים</b> (פקעיות) ובהם <b>חיידקים קושרי חנקן</b>, שהופכים חנקן מהאוויר (N<sub>2</sub>) לחנקן זמין. כשמשאירים את שאריות הצמחים בשדה, הקרקע מתעשרת בחנקן.',k==='w'?'y':'g');
      i++;if(i<4)goBtn(api,cGo,'▶ עונה '+(i+1),nx,900);else after();};goBtn(api,cGo,'▶ עונה 1',nx,900);}
  ask(api,cPred,'מגדלים באותו שדה חיטה שנה אחרי שנה, בלי דשן. מה יקרה לחנקן הזמין בקרקע?',[{t:'יירד',ok:true},{t:'יעלה',why:'מאיפה יגיע חנקן חדש לקרקע, אם היבול יוצא מהשדה?'},{t:'לא ישתנה',why:'מה החיטה לוקחת מהקרקע כדי לבנות חלבונים?'}],
    ()=>run('w',()=>{api.box(cap,'עם השנים יש פחות חנקן זמין, והיבול קטן. בלי מחזור גידולים צריך להוסיף דשן.','r');
      goBtn(api,cGo,'▶ עכשיו עם קטניות',()=>{cPred.innerHTML='';cap.innerHTML='';ask(api,cPred,'בעונה השנייה מגדלים קטניות ומשאירים את שאריותיהן בשדה. מה יקרה לחנקן הזמין?',
        [{t:'יעלה',ok:true},{t:'יירד, כמו אחרי חיטה',why:'מה מיוחד בשורשי הקטניות?'},{t:'לא ישתנה',why:'מה עושים החיידקים שבגושים על השורשים?'}],()=>run('r',()=>api.box(cap,'<b>המסקנה:</b> מחזור גידולים מחזיר חנקן לקרקע בדרך טבעית, ולכן צריך פחות דשן, ופחות דשן נשטף למים.','v')));},600);}));
  frame('w');api.onNext=()=>busy(api);
 }});

/* ============================ המחשות לשאלות 47, 49-51 ============================ */
const wrapQ=(api,def)=>{const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 800 570','labsvg');
  const cap=api.el('div',''),go=api.el('div','gorow');side.append(go,cap);let i=0;def.base(sv,api);
  const step=()=>{const st=def.steps[i];cap.innerHTML='';api.box(cap,st.c,i===def.steps.length-1?'g':'y');st.d(sv,api);i++;go.innerHTML='';
    if(i<def.steps.length)goBtn(api,go,'▶ שלב '+(i+1)+' מתוך '+def.steps.length,step,1300);};
  api.box(cap,def.intro,'');goBtn(api,go,'▶ שלב 1 מתוך '+def.steps.length,step,1300);api.onNext=()=>busy(api);};
function mol(p,x,y){const g=S('g',{},p);S('circle',{cx:x,cy:y,r:10,fill:'#334155'},g);S('circle',{cx:x-15,cy:y,r:8,fill:'#ef4444'},g);S('circle',{cx:x+15,cy:y,r:8,fill:'#ef4444'},g);return g;}

Kit.lab('q47',{t:'🌳 פחות יערות ← ?',sub:'עוקבים אחרי הפחמן הדו-חמצני, מהאוויר אל העצים, ובחזרה.',how:['יער','כריתה','שריפה','באוויר'],
 build(body,api){let trees=[],ms=S('g',{}),th;wrapQ(api,{intro:'יער גדול. מה עושים העצים עם ה-'+CO2+' שבאוויר?',
  base(sv){S('rect',{x:0,y:0,width:800,height:570,fill:'#e0f2fe'},sv);S('rect',{x:0,y:460,width:800,height:110,fill:'#86efac'},sv);ms=S('g',{},sv);
    for(let k=0;k<8;k++)mol(ms,60+k*80,70+(k%2)*40);for(let k=0;k<8;k++)trees.push(tree(sv,70+k*82,470,1.15));th=therm(sv,740,90,170);th.set(.45);},
  steps:[{c:'העצים קולטים '+CO2+' מהאוויר בפוטוסינתזה ומשחררים חמצן. היער מוציא '+CO2+' מהאטמוספרה.',d(sv,api){const g=S('g',{},sv);trees.forEach((t,k)=>{const x=70+k*82;const l=S('line',{x1:x,y1:170,x2:x,y2:170,stroke:'#16a34a','stroke-width':5,'stroke-dasharray':'10 7'},g);const h=S('path',{d:`M${x-11} 0 L${x+11} 0 L${x} 16Z`,fill:'#16a34a',opacity:0},g);tween(api,900,p=>{l.setAttribute('y2',170+150*p);h.setAttribute('transform',`translate(0,${170+150*p})`);h.setAttribute('opacity',p);});});g.classList.add('arw');}},
   {c:'כורתים את היער: פחות עצים ← פחות פוטוסינתזה ← פחות '+CO2+' נקלט מהאוויר.',d(sv,api){const keep=[0,7];trees.forEach((t,k)=>{if(keep.includes(k))return;fade(api,t,0);S('rect',{x:70+k*82-10,y:452,width:20,height:16,fill:'#92400e'},sv);});
     sv.querySelectorAll('.arw line').forEach((l,k)=>{if(!keep.includes(k))fade(api,l,0);});}},
   {c:'לעתים קרובות שורפים את העצים הכרותים, והשריפה משחררת עוד '+CO2+' לאוויר.',d(sv,api){for(let k=0;k<5;k++){const x=200+k*90;T(sv,x,450,'🔥',40,{w:400});const m=mol(ms,x,420);tween(api,1300+k*100,p=>m.setAttribute('transform',`translate(0,${-260*p})`));}}},
   {c:'ריכוז ה-'+CO2+' באוויר עולה. '+CO2+' הוא גז חממה, ולכן <b>אפקט החממה מתגבר</b> והטמפרטורה עולה. לכן התשובה: עלייה באפקט החממה.',d(sv,api){for(let k=0;k<6;k++){const m=mol(ms,90+k*100,130+(k%2)*30);pop(api,m);}tween(api,1000,p=>th.set(.45+.3*p));}}]});}});

Kit.lab('q49',{t:'📈 מה גורם למה?',sub:'קוראים את הגרף לפי הצירים, ושואלים מה נמדד קודם.',how:['הצירים','מה קודם','המגמה','מסקנה'],
 build(body,api){let ptsG;wrapQ(api,{intro:'בכל נקודה בגרף: חלקה אחת. מה נמדד בכל ציר?',
  base(sv){const X0=120,Y0=470;S('line',{x1:X0,y1:Y0,x2:740,y2:Y0,stroke:'#0f172a','stroke-width':4},sv);S('line',{x1:X0,y1:Y0,x2:X0,y2:70,stroke:'#0f172a','stroke-width':4},sv);
    T(sv,430,520,'מספר המינים הפולשים בחלקה',28);const yl=T(sv,0,0,'מגוון המינים המקוריים',28);yl.setAttribute('transform',`translate(72 270) rotate(-90)`);
    ptsG=S('g',{},sv);[[160,110],[210,150],[250,140],[300,200],[350,230],[390,260],[450,300],[500,330],[560,370],[620,390],[680,420]].forEach(([x,y])=>S('circle',{cx:x+(Math.random()-.5)*14,cy:y+(Math.random()-.5)*14,r:11,fill:'#2563eb'},ptsG));},
  steps:[{c:'<b>הציר האופקי:</b> כמה מינים פולשים הצליחו להיכנס לחלקה. <b>הציר האנכי:</b> מגוון המינים המקוריים, שנמדד <b>לפני הפלישה</b>.',d(sv,api){const g=S('g',{class:'arw'},sv);T(g,290,60,'נמדד לפני הפלישה',28,{fill:'#b45309'});S('rect',{x:96,y:66,width:48,height:410,rx:10,fill:'none',stroke:'#f59e0b','stroke-width':5},g);}},
   {c:'מה מגיע קודם? המגוון המקורי נמדד <b>לפני</b> שהפולשים הגיעו. לכן הוא לא יכול להיות התוצאה של הפלישה: הוא יכול להיות רק הגורם.',d(sv,api){const g=S('g',{class:'s2'},sv);S('rect',{x:420,y:70,width:330,height:120,rx:16,fill:'#fff7ed',stroke:'#f59e0b','stroke-width':3},g);
     T(g,690,118,'1. מגוון מקורי',28,{a:'end'});T(g,690,166,'2. פלישה',28,{a:'end'});T(g,470,145,'⬇',40,{w:400});pop(api,g);}},
   {c:'<b>המגמה:</b> בחלקות שבהן המגוון המקורי גבוה, נכנסו <b>מעט</b> מינים פולשים. ככל שהמגוון נמוך יותר, נכנסו יותר.',d(sv,api){[...ptsG.children].forEach((c,k)=>api.after(k*90,()=>{c.setAttribute('fill',k<3?'#16a34a':'#2563eb');pop(api,c);}));
     const l=S('line',{x1:150,y1:105,x2:150,y2:105,stroke:'#dc2626','stroke-width':5,'stroke-dasharray':'12 8'},sv);tween(api,1100,p=>{l.setAttribute('x2',150+540*p);l.setAttribute('y2',105+325*p);});}},
   {c:'<b>מסקנה:</b> ככל שמגוון המינים המקורי גבוה יותר, פחות מינים פולשים לבית הגידול. הסבר אפשרי: כשהנישות במערכת תפוסות, קשה לפולש למצוא משאבים. התשובה שמינים פולשים מקטינים את המגוון המקורי הופכת סיבה ותוצאה.',d(sv,api){const o=sv.querySelector('.s2');if(o)fade(api,o,0);const g=S('g',{},sv);S('rect',{x:360,y:80,width:390,height:90,rx:16,fill:'#dcfce7',stroke:'#16a34a','stroke-width':3},g);
     T(g,555,120,'מגוון מקורי גבוה ←',28);T(g,555,156,'פחות פולשים',28);pop(api,g);}}]});}});

Kit.lab('q50',{t:'💨 CO ו-CO₂: שתי סיבות שונות',sub:'כל גז מזיק בדרך אחרת: אחד בדם, והשני באטמוספרה.',how:['המוגלובין','CO','CO₂','סיכום'],
 build(body,api){let cell,o2=[];wrapQ(api,{intro:'מתחילים בדם: כדורית אדומה ובה המוגלובין שנושא חמצן.',
  base(sv){T(sv,200,50,'בדם',30);T(sv,600,50,'באטמוספרה',30);S('line',{x1:400,y1:30,x2:400,y2:540,stroke:'#cbd5e1','stroke-width':3,'stroke-dasharray':'10 8'},sv);
    cell=S('ellipse',{cx:200,cy:280,rx:150,ry:110,fill:'#ef4444',stroke:'#991b1b','stroke-width':4},sv);S('ellipse',{cx:200,cy:280,rx:80,ry:55,fill:'#dc2626'},sv);T(sv,200,430,'כדורית דם אדומה',28);},
  steps:[{c:'<b>המוגלובין</b> קושר חמצן (O<sub>2</sub>) בריאות ומוסר אותו לרקמות.',d(sv,api){[[120,220],[280,220],[110,330],[290,330],[200,190],[200,370]].forEach(([x,y])=>{const g=S('g',{},sv);S('circle',{cx:x,cy:y,r:27,fill:'#bfdbfe',stroke:'#1d4ed8','stroke-width':3},g);T(g,x,y+9,'O₂',28,{ltr:1});o2.push(g);pop(api,g);});}},
   {c:'<b>CO נקשר להמוגלובין במקום החמצן</b>, וחזק ממנו בהרבה. פחות חמצן מגיע לרקמות, ולכן <b>CO רעיל לאדם</b>.',d(sv,api){o2.slice(0,4).forEach((g,k)=>api.after(k*250,()=>{fade(api,g,0);const [x,y]=[[120,220],[280,220],[110,330],[290,330]][k];const c=S('g',{},sv);S('circle',{cx:x,cy:y,r:27,fill:'#4b5563',stroke:'#111827','stroke-width':3},c);T(c,x,y+9,'CO',28,{ltr:1,fill:'#fff'});pop(api,c);}));}},
   {c:'<b>'+CO2+' הוא גז חממה:</b> הוא בולע קרינת חום שכדור הארץ פולט ומחזיר חלק ממנה. עלייה בריכוזו מחממת את האטמוספרה.',d(sv,api){S('path',{d:'M410 520 Q600 470 790 520 L790 560 L410 560Z',fill:'#2563eb'},sv);S('rect',{x:410,y:220,width:380,height:90,fill:'#93c5fd',opacity:.6},sv);
     for(let k=0;k<5;k++)mol(sv,450+k*75,265);[[480,500],[600,490],[720,500]].forEach(([x,y],k)=>{const l=S('line',{x1:x,y1:y,x2:x,y2:y,stroke:'#f87171','stroke-width':6},sv);tween(api,800,p=>l.setAttribute('y2',y-(y-300)*p),()=>{const b=S('line',{x1:x,y1:300,x2:x,y2:300,stroke:'#f87171','stroke-width':6},sv);tween(api,800,p=>{b.setAttribute('x2',x+40*p);b.setAttribute('y2',300+150*p);});});});}},
   {c:'שני מזהמים, שתי סיבות: <b>CO רעיל לאדם</b>, ו-<b>'+CO2+' גורם להתחממות האטמוספרה</b>.',d(sv,api){const g=S('g',{},sv);S('rect',{x:60,y:470,width:280,height:60,rx:14,fill:'#fee2e2'},g);T(g,200,510,'CO: רעיל',28);S('rect',{x:460,y:90,width:280,height:60,rx:14,fill:'#fef9c3'},g);T(g,600,130,'CO₂: התחממות',28);pop(api,g);}}]});}});

Kit.lab('q51',{t:'💧 למה משקים במי קולחין?',sub:'עוקבים אחרי המים השפירים: מי משתמש בהם, ומה קורה כשהחקלאות עוברת לקולחין.',how:['המים השפירים','קולחין','מה התפנה'],
 build(body,api){let bars;wrapQ(api,{intro:'יש כמות מוגבלת של מים שפירים, הראויים לשתייה. שני צרכנים גדולים: הבית והחקלאות.',
  base(sv){T(sv,400,50,'המים השפירים',32);bars=S('g',{},sv);},
  steps:[{c:'בלי קולחין, החקלאות משתמשת בחלק גדול מהמים השפירים.',d(sv,api){S('rect',{x:150,y:100,width:500,height:120,rx:14,fill:'#bfdbfe',stroke:'#1d4ed8','stroke-width':3},bars);
     S('rect',{x:150,y:100,width:280,height:120,rx:14,fill:'#86efac'},bars);T(bars,290,170,'🚜 חקלאות',30);T(bars,540,170,'🏠 שתייה ובית',30);}},
   {c:'מי ביוב עוברים טיהור חלקי והופכים ל<b>מי קולחין</b>. הם לא ראויים לשתייה, אבל מתאימים להשקיית חלק מהגידולים, <b>במקום</b> מים שפירים.',d(sv,api){const g=S('g',{},sv);S('rect',{x:150,y:300,width:280,height:100,rx:14,fill:'#d6d3d1',stroke:'#57534e','stroke-width':3},g);T(g,290,360,'🏭 מי קולחין',30);
     const a=S('line',{x1:290,y1:300,x2:290,y2:300,stroke:'#57534e','stroke-width':8},g);tween(api,800,p=>a.setAttribute('y2',300-70*p));pop(api,g);}},
   {c:'החקלאות צריכה פחות מים שפירים, ולכן <b>נשארים יותר מים שפירים לשתייה</b>. זו מטרת ההשקיה בקולחין. זה גם מפחית הזרמת ביוב לנחלים, אבל זו תועלת נוספת ולא המטרה.',d(sv,api){const r=bars.children[1];tween(api,1000,p=>r.setAttribute('width',280-150*p));
     bars.children[2].setAttribute('x',225);const t=bars.children[3];api.after(1000,()=>{t.setAttribute('x',470);t.textContent='🏠 שתייה ובית: יותר';});}}]});}});
})();
