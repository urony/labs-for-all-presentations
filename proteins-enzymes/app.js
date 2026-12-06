window.__deck={S:function(){return[]},cur:0,editing:false,go:function(){},next:function(){},show:function(){}};window.Deck={cleaners:[],component:function(){}};
;
window.KIT={"labsUrl": "https://urony.github.io/labs-for-all-presentations/proteins-enzymes", "labsLive": ["bakery", "catalase", "denat", "detective", "factory", "fit", "fold", "golden", "hill", "lactose", "limiters", "parking", "peptide", "prot3d", "shape", "site3d", "whichgraph"], "title": "חלבונים ואנזימים", "stations": [{"name": "פתיחה", "icon": "🏭", "color": "#4338ca"}, {"name": "מבנה החלבון", "icon": "🧱", "color": "#c2410c"}, {"name": "דנטורציה", "icon": "🍳", "color": "#b91c1c"}, {"name": "מהו אנזים", "icon": "⚙️", "color": "#1d4ed8"}, {"name": "מה משפיע על האנזים", "icon": "🎛️", "color": "#7e22ce"}, {"name": "גרפים וגורם מגביל", "icon": "📈", "color": "#047857"}, {"name": "החידון", "icon": "🏆", "color": "#be185d"}], "glossary": [["חלבון", "Protein", "מולקולת ענק הבנויה משרשרת של חומצות אמינו. המבנה המרחבי שלה קובע את התפקוד.", ["חלבונים", "החלבון"]], ["חומצת אמינו", "Amino acid", "יחידת הבניין של החלבון. יש 20 סוגים, הנבדלים בקבוצה הצדדית.", ["חומצות אמינו", "חומצות האמינו"]], ["קשר פפטידי", "Peptide bond", "הקשר הקוולנטי בין שתי חומצות אמינו. כשהוא נוצר יוצאת מולקולת מים.", ["הקשר הפפטידי"]], ["הידרוליזה", "Hydrolysis", "פירוק קשר כימי בעזרת כניסה של מולקולת מים (למשל פירוק חלבון בידי אנזים).", []], ["מבנה ראשוני", "Primary structure", "רצף חומצות האמינו בשרשרת.", []], ["מבנה שניוני", "Secondary structure", "סליל (או משטח) שנוצר בגלל קשרי מימן בין חלקי השרשרת.", []], ["מבנה שלישוני", "Tertiary structure", "הקיפול של כל השרשרת לפקעת, בגלל משיכה ודחייה בין הקבוצות הצדדיות.", []], ["מבנה רבעוני", "Quaternary structure", "כמה שרשראות קשורות זו לזו (למשל המוגלובין).", []], ["פריון", "Prion", "חלבון שהתקפל בצורה לא תקינה, ו\"מלמד\" חלבונים תקינים להתקפל כמוהו.", ["פריונים"]], ["דנטורציה", "Denaturation", "שינוי המבנה המרחבי של חלבון, כך שהוא מאבד את פעילותו. בגלל חום, pH, קרינה או חומרים.", ["הדנטורציה"]], ["אנזים", "Enzyme", "חלבון שמזרז תהליך ביולוגי, לרוב פירוק או בנייה, ולא נצרך בתגובה.", ["אנזימים", "האנזים", "האנזימים"]], ["מצע", "Substrate", "החומר שעליו פועל האנזים (סובסטרט).", ["סובסטרט", "המצע"]], ["תוצר", "Product", "החומר שמתקבל בסוף פעולת האנזים.", ["התוצר", "תוצרים"]], ["אתר פעיל", "Active site", "שקע באנזים שמתאים בצורתו ובתכונותיו הכימיות למצע.", ["האתר הפעיל"]], ["אנרגיית שפעול", "Activation energy", "האנרגיה שצריך כדי שתגובה תתחיל. אנזים מוריד אותה.", ["אנרגיית השפעול"]], ["קטלאז", "Catalase", "אנזים שמפרק מי חמצן (H₂O₂) למים ולחמצן.", ["הקטלאז"]], ["גורם מגביל", "Limiting factor", "הגורם שנמצא בחוסר, ולכן הוספה שלו מגבירה את קצב התהליך או את כמות התוצר.", ["הגורם המגביל"]], ["מעכב תחרותי", "Competitive inhibitor", "מולקולה הדומה למצע, שנקשרת לאתר הפעיל ומתחרה במצע.", []], ["מעכב לא תחרותי", "Non-competitive inhibitor", "מולקולה שנקשרת למקום אחר באנזים ומשנה את צורת האתר הפעיל.", []], ["pH", "pH", "מדד לחומציות: מתחת ל-7 חומצי, 7 ניטרלי, מעל 7 בסיסי.", []], ["בופר", "Buffer", "מערכת ששומרת על pH יציב.", []]]};
;
window.LABMEDIA={};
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
/* פוטוסינתזה ונשימה תאית: התנהגויות בשקפים. אף אחת מהן לא מקדמת שקף.
   .pick (שקף 9): לחיצה על מילה מסמנת אותה, ורק אחת בכל זוג.
   .storybtn/.storybox (כלל 50): סיפור מההערות נפתח ונסגר.
   [data-qviz]: המחשה מתוך חלונית ההסבר של שאלה (לא בארגז המעבדות, כדי לא לגלות תשובות). */
(function(){
'use strict';
const stage=document.getElementById('stage');
const editing=()=>window.__deck&&__deck.editing;
stage.addEventListener('click',e=>{
  const t=e.target.closest&&e.target;if(!t)return;
  const p=t.closest('.pick');
  if(p){e.stopPropagation();if(editing())return;
    p.closest('section').querySelectorAll(`.pick[data-pk="${p.dataset.pk}"]`).forEach(x=>x.classList.toggle('sel',x===p&&!x.classList.contains('sel')));return;}
  const s=t.closest('.storybtn');
  if(s){e.stopPropagation();s.blur();if(editing())return;
    const b=s.closest('section').querySelector(`.storybox[data-story="${s.dataset.story}"]`);if(b){b.classList.toggle('open');s.textContent=b.classList.contains('open')?'✕ סגירת הסיפור':s.dataset.label;}return;}
  const sb=t.closest('.storybox');
  if(sb){e.stopPropagation();return;}
  const q=t.closest('[data-qviz]');
  if(q){e.stopPropagation();q.blur();if(window.Kit&&!editing())Kit.openLab(q.dataset.qviz,q.dataset.c||'');}
},true);
const clean=root=>{root.querySelectorAll('.pick.sel').forEach(x=>x.classList.remove('sel'));
  root.querySelectorAll('.storybox.open').forEach(x=>x.classList.remove('open'));
  root.querySelectorAll('.storybtn').forEach(b=>b.textContent=b.dataset.label);};
stage.addEventListener('deck:slide',e=>stage.querySelectorAll('section.slide').forEach(s=>{if(s!==e.detail.slide)clean(s);}));
if(window.Deck&&Deck.cleaners)Deck.cleaners.push(clean);
})();
/* כלל 53 (הגדלה): לחיצה על תרשים (.zoomable) מציגה אותו בגדול; לחיצה נוספת, Escape או הקליקר סוגרים */
(function(){
const stage=document.getElementById('stage');
function closeZoom(){const z=document.getElementById('tzoom');if(z){z.remove();return true;}return false;}
stage.addEventListener('click',e=>{const f=e.target.closest&&e.target.closest('.zoomable');if(!f||(window.__deck&&__deck.editing))return;
  if(f.classList.contains('f')&&!f.classList.contains('on'))return;
  e.stopPropagation();const z=document.createElement('div');z.id='tzoom';z.dataset.runtime='1';
  const w=f.offsetWidth,h=f.offsetHeight,k=Math.min(1220/w,620/h);
  const c=f.cloneNode(true);c.classList.remove('free','zoomable','f','up','zoom','on');c.removeAttribute('data-o');c.removeAttribute('data-mk');
  c.style.cssText=`position:relative;left:auto;top:auto;width:${w}px;height:${h}px;transform:scale(${k});transform-origin:center`;
  const box=document.createElement('div');box.className='zb';box.style.cssText=`width:${w*k}px;height:${h*k}px`;box.appendChild(c);
  z.appendChild(box);z.insertAdjacentHTML('beforeend','<p>לחיצה בכל מקום סוגרת.</p>');
  z.onclick=ev=>{ev.stopPropagation();z.remove();};stage.appendChild(z);},true);
window.addEventListener('keydown',e=>{if(document.getElementById('tzoom')&&['Escape','ArrowLeft','ArrowRight',' ','PageDown','PageUp','Enter'].includes(e.key)){closeZoom();e.preventDefault();e.stopImmediatePropagation();}},true);
stage.addEventListener('deck:slide',closeZoom);
})();
/* חלבונים ואנזימים: QR לסימולציות (.qrbox[data-qr]) ונכון/לא נכון (.tfc). אף אחד מהם לא מקדם שקף. */
(function(){
const stage=document.getElementById('stage');if(!stage)return;
const editing=()=>window.__deck&&__deck.editing;
function drawQrs(root){(root||document).querySelectorAll('.qrbox[data-qr]').forEach(b=>{if(b.firstChild||typeof qrcode!=='function')return;
  try{const q=qrcode(0,'M');q.addData(b.dataset.qr);q.make();b.innerHTML=q.createSvgTag({cellSize:4,margin:4,scalable:true});}catch(e){b.textContent='QR';}});}
drawQrs(stage);document.addEventListener('DOMContentLoaded',()=>drawQrs(stage));
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.tfc button');const c=e.target.closest&&e.target.closest('.tfc');
  if(c)e.stopPropagation();if(!b||editing())return;b.blur();if(c.classList.contains('done'))return;
  const ok=c.dataset.ok==='1',pickYes=b.classList.contains('tfy'),w=c.querySelector('.tfw');
  if(ok===pickYes){c.classList.add('done');b.classList.add('ok');c.querySelectorAll('button').forEach(x=>{if(x!==b)x.style.display='none';});w.className='tfw';w.innerHTML='✅ נכון. '+(w.dataset.t||w.innerHTML);}
  else{b.classList.add('no');b.disabled=true;if(!w.dataset.t)w.dataset.t=w.innerHTML;w.className='tfw no';w.textContent='❌ לא נכון. נסו שוב.';}},true);
stage.querySelectorAll('.tfc .tfw').forEach(w=>w.dataset.t=w.innerHTML);
const clean=root=>root.querySelectorAll('.tfc').forEach(c=>{c.classList.remove('done');const w=c.querySelector('.tfw');w.className='tfw';w.innerHTML=w.dataset.t;
  c.querySelectorAll('button').forEach(x=>{x.className=x.classList.contains('tfy')?'tfy':'tfn';x.disabled=false;x.style.display='';});});
stage.addEventListener('deck:slide',e=>stage.querySelectorAll('section.slide').forEach(s=>{if(s!==e.detail.slide)clean(s);}));
})();
/* ===== סבב 1 (5.12.2026) =====
   סעיף 14: כל חלון שנפתח (סיפור, QR מוגדל, תמונה מוגדלת) נסגר בלחיצה עליו, וגם קדימה/קליקר סוגרים אותו במקום לקדם שקף.
   סעיף 12: הגדלת QR. סעיף 17: כפתור שמסתיר את הפנים הפגועות. סעיף 50: עט שמצייר על השקף.
   [data-anim]: הנפשה בתוך שקף (anim.js) שמתחילה כשהפריט נחשף, ומתאפסת ביציאה מהשקף. */
(function(){
const stage=document.getElementById('stage');if(!stage)return;
const editing=()=>window.__deck&&__deck.editing;
const curSlide=()=>window.__deck?__deck.S()[__deck.cur]:null;
const NAV=['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','PageDown','PageUp',' ','Enter'];
function closePops(){let did=false;const s=curSlide();
  const q=document.getElementById('bigqr2');if(q){q.remove();did=true;}
  if(s)s.querySelectorAll('.storybox.open').forEach(b=>{b.classList.remove('open');did=true;const btn=s.querySelector(`.storybtn[data-story="${b.dataset.story}"]`);if(btn)btn.textContent=btn.dataset.label;});
  return did;}
window.addEventListener('keydown',e=>{if(editing()||!NAV.includes(e.key))return;if(closePops()){e.preventDefault();e.stopImmediatePropagation();}},true);
stage.addEventListener('click',e=>{if(editing())return;const t=e.target;
  if(t.closest&&t.closest('a[href]')){e.stopPropagation();return;}
  const sb=t.closest&&t.closest('.storybox.open');
  if(sb){e.stopPropagation();sb.classList.remove('open');const btn=sb.closest('section').querySelector(`.storybtn[data-story="${sb.dataset.story}"]`);if(btn)btn.textContent=btn.dataset.label;return;}
  const z=t.closest&&t.closest('.qrz,.qrbox[data-qr]');
  if(z){e.stopPropagation();z.blur&&z.blur();const url=z.dataset.qr||z.closest('[data-qr]').dataset.qr;const d=document.createElement('div');d.id='bigqr2';d.dataset.runtime='1';
    d.innerHTML='<div class="qb"></div><p>סרקו את הקוד בטלפון. לחיצה או קדימה סוגרים.</p>';
    try{const q=qrcode(0,'M');q.addData(url);q.make();d.querySelector('.qb').innerHTML=q.createSvgTag({cellSize:8,margin:2,scalable:true});}catch(err){}
    d.onclick=ev=>{ev.stopPropagation();d.remove();};stage.appendChild(d);return;}
  const f=t.closest&&t.closest('.facehide');
  if(f){e.stopPropagation();f.blur();const c=f.closest('section').querySelector(`.facecover[data-face="${f.dataset.face}"]`);if(c){c.classList.toggle('on');f.textContent=c.classList.contains('on')?'👁 הצגת התמונה':f.dataset.label;}return;}
},true);
stage.addEventListener('deck:slide',()=>{const q=document.getElementById('bigqr2');if(q)q.remove();
  stage.querySelectorAll('.facecover.on').forEach(c=>c.classList.remove('on'));stage.querySelectorAll('.facehide').forEach(f=>f.textContent=f.dataset.label);});

/* ---- עט ---- */
const bar=document.createElement('div');bar.id='kpen';bar.className='float-tool';bar.dataset.runtime='1';
bar.innerHTML='<button class="pt" title="עט: ציור על השקף">✏️</button><button class="pc sel" data-c="#c4161c" title="אדום"><i style="background:#c4161c"></i></button><button class="pc" data-c="#1d4ed8" title="כחול"><i style="background:#1d4ed8"></i></button><button class="pc" data-c="#111827" title="שחור"><i style="background:#111827"></i></button><button class="pc" data-x="1" title="ניקוי">🧽</button>';
stage.appendChild(bar);
const cv=document.createElement('canvas');cv.id='pencv';cv.width=1280;cv.height=720;cv.dataset.runtime='1';stage.appendChild(cv);
const g=cv.getContext('2d');let col='#c4161c',down=false,last=null;
const clear=()=>g.clearRect(0,0,1280,720);
const pos=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*720/r.height};};
bar.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;b.blur();
  if(b.classList.contains('pt')){const on=!bar.classList.contains('on');bar.classList.toggle('on',on);cv.classList.toggle('on',on);b.classList.toggle('sel',on);if(!on)clear();return;}
  if(b.dataset.x){clear();return;}col=b.dataset.c;bar.querySelectorAll('.pc').forEach(x=>x.classList.toggle('sel',x===b));});
cv.addEventListener('pointerdown',e=>{e.stopPropagation();down=true;last=pos(e);cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!down)return;const p=pos(e);g.strokeStyle=col;g.lineWidth=7;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(last.x,last.y);g.lineTo(p.x,p.y);g.stroke();last=p;});
cv.addEventListener('pointerup',()=>{down=false;});
cv.addEventListener('click',e=>e.stopPropagation());
stage.addEventListener('deck:slide',()=>{clear();});
['pointerdown','mousedown'].forEach(ev=>bar.addEventListener(ev,e=>e.stopPropagation()));

/* ---- הנפשות בתוך שקף ---- */
window.SlideAnim=window.SlideAnim||{};
const running=new Map();
function check(el){const name=el.dataset.anim,fn=window.SlideAnim[name];if(!fn)return;
  const host=el.closest('.f')||el;const shown=!host.classList.contains('f')||host.classList.contains('on');
  const sl=el.closest('section');const cur=sl===curSlide();
  if(shown&&cur&&!running.has(el)){running.set(el,fn(el)||{});}
  else if((!shown||!cur)&&running.has(el)){const r=running.get(el);running.delete(el);if(r.stop)r.stop();}}
const all=()=>stage.querySelectorAll('[data-anim]').forEach(check);
new MutationObserver(ms=>{if(ms.some(m=>m.target.classList&&(m.target.classList.contains('f')||m.target.matches('section'))))all();}).observe(stage,{subtree:true,attributes:true,attributeFilter:['class']});
stage.addEventListener('deck:slide',()=>setTimeout(all,30));
document.addEventListener('DOMContentLoaded',()=>setTimeout(all,100));
})();

;
/* חלבונים ואנזימים: הנפשות בתוך שקפים (סבב 1, 5.12.2026). כל הנפשה נרשמת ב-window.SlideAnim[name](el) ומחזירה {stop}.
   topic.js מפעיל אותה כשהפריט [data-anim] נחשף בשקף הנוכחי, ועוצר ביציאה. */
(function(){
'use strict';
const A=window.SlideAnim=window.SlideAnim||{};
const ease=t=>t<0?0:t>1?1:t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function loop(el,draw){let raf=0,t0=performance.now(),dead=false;
  const f=now=>{if(dead)return;draw((now-t0)/1000);raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);
  const rb=el.querySelector('.replay');if(rb)rb.onclick=e=>{e.stopPropagation();rb.blur();t0=performance.now();};
  return {stop(){dead=true;cancelAnimationFrame(raf);}};}

/* ---- סעיף 7: מהשרשרת לסליל α (מבנה שניוני). קשר מימן בין C=O של חוליה i ל-N-H של חוליה i+4, כ-3.6 חוליות לסיבוב ---- */
A.helix=function(el){const cv=el.querySelector('canvas'),g=cv.getContext('2d'),W=cv.width,H=cv.height,cap=el.querySelector('.cap');
  const COL=['#facc15','#f59e0b','#dc2626','#be185d','#be185d','#facc15','#1d4ed8','#ea580c','#be185d','#dc2626','#be185d','#334155'];
  const N=19,R=64,RISE=40,STR=60,TURN=100*Math.PI/180;
  const CAP=['שרשרת ישרה: רצף חומצות האמינו.','החלקים הקוטביים נמשכים: <b class="red">δ−</b> של C=O אל <b class="blu">δ+</b> של N–H, ארבע חוליות קדימה.','נוצר <b>סליל α</b>: כ-3.6 חומצות אמינו בכל סיבוב. זה <b>המבנה השניוני</b>.'];
  let lastCap=-1;
  return loop(el,t=>{const p=ease((t-1.4)/4.2),rot=t*.45,tilt=-.22;
    const ci=t<1.4?0:p<1?1:2;if(ci!==lastCap&&cap){cap.innerHTML=CAP[ci];lastCap=ci;}
    const cy=Math.cos(rot),sy=Math.sin(rot),ct=Math.cos(tilt),st=Math.sin(tilt);
    const pos=s=>{const sx=(s-(N-1)/2)*STR,hx=(s-(N-1)/2)*RISE,a=s*TURN;
      const x=sx+(hx-sx)*p,y=Math.cos(a)*R*p,z=Math.sin(a)*R*p;
      const y2=y*cy-z*sy,z2=y*sy+z*cy;                 // סיבוב סביב ציר הסליל
      const x3=x*ct+z2*st,z3=-x*st+z2*ct;              // הטיה קלה לתחושת עומק
      const k=700/(700+z3);return {x:W/2+x3*k,y:H/2+y2*k,z:z3,k};};
    const P=[];for(let i=0;i<N;i++)P.push(Object.assign(pos(i),{c:COL[i%COL.length],i}));
    g.clearRect(0,0,W,H);g.direction='ltr';g.lineCap='round';
    // סרט השלד (חלק, כמו באיורי סליל) וחרוזים, מצוירים מהרחוק לקרוב
    const items=[];const STEP=.125;
    for(let s=0;s<N-1-1e-6;s+=STEP){const a=pos(s),b=pos(s+STEP);items.push({z:(a.z+b.z)/2,d(){const sh=Math.max(0,Math.min(1,.5-(a.z+b.z)/2/160));
      g.strokeStyle=`rgb(${Math.round(120+80*sh)},${Math.round(110+80*sh)},${Math.round(220+25*sh)})`;g.lineWidth=16*a.k;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}});}
    P.forEach(q=>items.push({z:q.z-1,d(){const r=16*q.k;g.beginPath();g.arc(q.x,q.y,r,0,7);g.fillStyle=q.c;g.fill();g.lineWidth=2.5;g.strokeStyle='#0f172a';g.stroke();
      g.beginPath();g.arc(q.x-r*.32,q.y-r*.35,r*.3,0,7);g.fillStyle='rgba(255,255,255,.45)';g.fill();}}));
    items.sort((a,b)=>b.z-a.z).forEach(it=>it.d());
    // קשרי מימן
    const nb=N-4;for(let i=0;i<nb;i++){const show=p-.25-(i/nb)*.6;if(show<=0)continue;const al=Math.min(1,show*6);
      const a=P[i],b=P[i+4];g.save();g.globalAlpha=al;g.setLineDash([9,8]);g.strokeStyle='#0f766e';g.lineWidth=4;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();g.restore();
      if(i===6&&al>.5){g.font='800 26px Assist,Segoe UI';g.textAlign='center';g.fillStyle='#b91c1c';g.fillText('δ−',a.x,a.y-30);g.fillStyle='#1d4ed8';g.fillText('δ+',b.x,b.y-30);}}
    if(p>.9){g.save();g.globalAlpha=Math.min(1,(p-.9)*10);g.setLineDash([9,8]);g.strokeStyle='#0f766e';g.lineWidth=4;g.beginPath();g.moveTo(W-250,H-26);g.lineTo(W-190,H-26);g.stroke();g.setLineDash([]);
      g.font='700 24px Assist,Segoe UI';g.fillStyle='#0f172a';g.textAlign='right';g.fillText('קשר מימן',W-262,H-18);g.restore();}
  });};
/* ---- סעיף 31: המצע נכנס לאתר הפעיל, נקשר, ומתפרק לשני תוצרים. האנזים נשאר כמו שהיה ---- */
A.bind=function(el){const pa=el.querySelector('.pa'),pb=el.querySelector('.pb'),cap=el.querySelector('.cap');
  const CAP=['המצע מגיע לאתר הפעיל...','נקשר: התאמה כימית ומרחבית.','מתפרק לשני תוצרים. האנזים לא השתנה.','מוכן למצע הבא!'];
  const L=(a,b,p)=>a+(b-a)*p;
  return loop(el,t0=>{const t=t0%8;let ax,ay,bx,by,ci,op=1,glow=0;
    if(t<1.8){const p=ease(t/1.8);ax=bx=L(-20,152,p);ay=by=L(30,200,p);ci=0;op=Math.min(1,t*3);}
    else if(t<3){ax=bx=152;ay=by=200;ci=1;glow=1;}
    else if(t<5){const p=ease((t-3)/1.6);ax=L(152,10,p);ay=L(200,96,p);bx=L(152,60,p);by=L(200,-4,p);ci=2;}
    else{ax=10;ay=96;bx=60;by=-4;ci=3;op=Math.max(0,1-(t-7)*1.5);}
    pa.setAttribute('transform',`translate(${ax.toFixed(1)} ${ay.toFixed(1)})`);pb.setAttribute('transform',`translate(${bx.toFixed(1)} ${by.toFixed(1)})`);
    pa.style.opacity=pb.style.opacity=op;pa.style.filter=pb.style.filter=glow?'drop-shadow(0 0 8px #22c55e)':'';
    if(cap.textContent!==CAP[ci])cap.textContent=CAP[ci];});};

/* ---- סעיף 26: זוג טבעות. ניעור אקראי לא משחרר; בתנוחה הנכונה (מול הפתח) הטבעת יוצאת כמעט לבד ---- */
A.rings=function(el){const sv=el.querySelector('svg');const NS='http://www.w3.org/2000/svg';
  const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||sv).appendChild(e);return e;};
  sv.innerHTML='';const CX=230,CY=180,R=92,GAP=16*Math.PI/180;
  const arc=(a0,a1)=>{const p=a=>`${(CX+R*Math.cos(a)).toFixed(1)} ${(CY+R*Math.sin(a)).toFixed(1)}`;return `M${p(a0)}A${R} ${R} 0 ${(a1-a0)>Math.PI?1:0} 1 ${p(a1)}`;};
  const ST={fill:'none','stroke-linecap':'round'};
  mk('path',Object.assign({d:arc(GAP,2*Math.PI-GAP),stroke:'#64748b','stroke-width':16},ST));
  mk('path',Object.assign({d:arc(GAP,2*Math.PI-GAP),stroke:'#cbd5e1','stroke-width':7},ST));
  const gB=mk('g',{});const eB=mk('ellipse',{cx:0,cy:0,rx:18,ry:62,fill:'none',stroke:'#1d4ed8','stroke-width':15},gB);mk('ellipse',{cx:0,cy:0,rx:18,ry:62,fill:'none',stroke:'#93c5fd','stroke-width':6},gB);
  const front=mk('path',Object.assign({stroke:'#64748b','stroke-width':16},ST)),front2=mk('path',Object.assign({stroke:'#cbd5e1','stroke-width':7},ST));
  const cap=mk('text',{x:285,y:34,'text-anchor':'middle','font-size':28,'font-weight':800,fill:'#1a2238','font-family':'Assist,Segoe UI'});
  const CAP=['מנערים באקראי... לא יוצא.','מסובבים בדיוק לתנוחה הנכונה, מול הפתח...','ויוצא כמעט לבד!'];
  const eB2=gB.children[1];
  return loop(el,t0=>{const t=t0%8.5;let ang,rx,ox=0,ci,jit=0;
    if(t<2.6){ci=0;ang=40*Math.PI/180;rx=18;jit=1;}
    else if(t<4.6){ci=1;const p=ease((t-2.6)/2);ang=(40-40*p)*Math.PI/180;rx=18+38*p;}
    else{ci=2;const p=ease((t-4.6)/1.6);ang=0;rx=56;ox=p*200;}
    const jx=jit?Math.sin(t0*23)*7:0,jy=jit?Math.cos(t0*17)*7:0,jr=jit?Math.sin(t0*13)*14:0;
    const bx=CX+R*Math.cos(ang)+ox+jx,by=CY+R*Math.sin(ang)+jy;
    gB.setAttribute('transform',`translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${(ang*180/Math.PI+jr).toFixed(1)})`);
    eB.setAttribute('rx',rx);eB2.setAttribute('rx',rx);
    if(ox<40){const a0=Math.max(GAP,ang-.16),a1=ang+.01;const d=a1>a0?arc(a0,a1):'';front.setAttribute('d',d);front2.setAttribute('d',d);}else{front.setAttribute('d','');front2.setAttribute('d','');}
    cap.textContent=CAP[ci];});};
})();

;
/* חלבונים ואנזימים: עזרים משותפים למעבדות (labs1-3.js). אושר 5.12.2026.
   כללים: שום דבר לא מסומן מראש; ניבוי לפני תוצאה; טעות = "לא נכון" וניסיון נוסף בלי לגלות; הבחירה משנה את התוצאה;
   הקליקר מתקדם בשלבים (כפתורי .go), ובסוף המסלול סוגר וממשיך. כתב 24px ומעלה. */
(function(){
'use strict';
if(!window.Kit)return;
const NS='http://www.w3.org/2000/svg';
const S=(tag,a,p,txt)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;if(p)p.appendChild(e);return e;};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* טקסט ב-SVG: עברית RTL כברירת מחדל; o.ltr לנוסחאות */
function T(p,x,y,str,size,o){o=o||{};const t=S('text',{x,y,'font-size':size,'text-anchor':o.a||'middle','font-weight':o.w||700,fill:o.fill||'#0f172a',direction:o.ltr?'ltr':'rtl'},p);
  if(o.html)t.innerHTML=str;else t.textContent=str;return t;}
function tween(api,ms,fn,done){if(api.reduced){fn(1);if(done)done();return;}const t0=performance.now();
  api.frame((dt,now)=>{const p=clamp((now-t0)/ms,0,1);fn(ease(p));if(p>=1){if(done)done();return false;}});}
function wait(api,ms,fn){const t0=performance.now();api.frame((dt,now)=>{if(now-t0>=ms){fn();return false;}});}
function pop(api,el){if(api.reduced||!el.animate)return;el.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.3,1.4,.6,1)'});}
/* ניבוי: אפשרויות מעורבבות; טעות -> "לא נכון" וניסיון נוסף, בלי לגלות. opts=[{t, ok, why}] */
function ask(api,parent,q,opts,onOk){const w=api.el('div','pred');w.innerHTML=`<div class="pq">🤔 ${q}</div>`;const row=api.el('div','popts'),fb=api.el('div','pfb');w.append(row,fb);
  shuffle(opts).forEach(o=>{const b=api.el('button','b',o.t);b.onclick=e=>{e.stopPropagation();b.blur();if(b.disabled)return;
    if(o.ok){row.querySelectorAll('.b').forEach(x=>{x.disabled=true;if(x!==b)x.style.display='none';});b.classList.add('ok');w.classList.add('done');fb.innerHTML='✅ נכון. '+(o.why||'');fb.className='pfb in ok';if(onOk)onOk();}
    else{b.disabled=true;b.classList.add('no');fb.innerHTML='❌ לא נכון. '+(o.why?o.why+' ':'')+'נסו שוב.';fb.className='pfb in no';}};row.appendChild(b);});
  parent.appendChild(w);return w;}
function hold(api,ms){api.busyUntil=Math.max(api.busyUntil||0,performance.now()+ms);}
/* כפתור שלב (הקליקר לוחץ עליו): חד-פעמי */
function goBtn(api,parent,label,fn,ms){const b=api.btn(parent,label,()=>{if(b.disabled)return;b.disabled=true;b.dataset.used=1;hold(api,ms||1200);fn();},'go');return b;}
function choice(api,parent,label,items,onPick){const row=api.el('div','chrow');row.innerHTML=label?`<span class="cl">${label}</span>`:'';parent.appendChild(row);
  const bs=items.map(it=>{const b=api.btn(row,it.t,()=>{bs.forEach(x=>x.classList.toggle('on',x===b));onPick(it.v,b);});b.dataset.v=it.v;return b;});
  return {set(v){bs.forEach(x=>x.classList.toggle('on',x.dataset.v===String(v)));},row,bs};}
function slider(api,parent,label,min,max,step,val,fmt,on){const l=api.el('label','sl');l.innerHTML=`<span class="sll">${label}: <b></b></span>`;const i=document.createElement('input');i.type='range';i.min=min;i.max=max;i.step=step;i.value=val;
  const sh=()=>{l.querySelector('b').innerHTML=fmt(+i.value);};i.oninput=()=>{sh();on(+i.value);};i.onclick=e=>e.stopPropagation();l.appendChild(i);parent.appendChild(l);sh();return i;}
function chip(p,x,y,txt,fill,col,fs){const g=S('g',{transform:`translate(${x},${y})`},p);fs=fs||24;const w=Math.max(54,txt.length*fs*.58+22);
  S('rect',{x:-w/2,y:-fs*.85,width:w,height:fs*1.55,rx:fs*.75,fill:fill||'#fff',stroke:col||'#334155','stroke-width':3},g);T(g,0,fs*.36,txt,fs,{fill:col||'#334155',ltr:/^[A-Za-z0-9 +⁺₂→←.]+$/.test(txt)});return g;}
function moveG(api,g,x0,y0,x1,y1,ms,done,arc){tween(api,ms,p=>g.setAttribute('transform',`translate(${x0+(x1-x0)*p},${y0+(y1-y0)*p-(arc||0)*Math.sin(p*Math.PI)})`),done);}
/* גרף קטן ב-SVG: מחזיר {g, X(u), Y(v), path(fn,col,w,dash), dot(u,v,col)} בתוך מלבן (x,y,w,h) */
function axes(p,x,y,w,h,xl,yl,o){o=o||{};const g=S('g',{},p);
  S('path',{d:`M${x} ${y-8}V${y+h}H${x+w+8}`,fill:'none',stroke:'#1e293b','stroke-width':4},g);
  S('path',{d:`M${x-8} ${y}L${x} ${y-16}L${x+8} ${y}z`,fill:'#1e293b'},g);S('path',{d:`M${x+w} ${y+h-8}L${x+w+16} ${y+h}L${x+w} ${y+h+8}z`,fill:'#1e293b'},g);
  T(g,x+w/2,y+h+(o.xo||36),xl,o.fs||24);const yt=T(g,0,0,yl,o.fs||24);yt.setAttribute('transform',`translate(${x-(o.yo||18)} ${y+h/2}) rotate(-90)`);
  const X=u=>x+u*w,Y=v=>y+(1-v)*h;
  return {g,X,Y,path(fn,col,sw,dash,a,b){a=a||0;b=b==null?1:b;let d='';for(let i=0;i<=80;i++){const u=a+(b-a)*i/80;d+=(i?'L':'M')+X(u).toFixed(1)+' '+Y(clamp(fn(u),-.02,1.04)).toFixed(1);}
      const e=S('path',{d,fill:'none',stroke:col,'stroke-width':sw||6,'stroke-linecap':'round','stroke-linejoin':'round'},g);if(dash)e.setAttribute('stroke-dasharray',dash);return e;},
    dot(u,v,col,r){return S('circle',{cx:X(u),cy:Y(v),r:r||9,fill:col||'#dc2626',stroke:'#fff','stroke-width':3},g);}};}
/* ציור הדרגתי של מסלול */
function drawIn(api,path,ms,done){const L=path.getTotalLength?path.getTotalLength():1000;path.style.strokeDasharray=L;path.style.strokeDashoffset=L;tween(api,ms||1200,p=>{path.style.strokeDashoffset=L*(1-p);},()=>{path.style.strokeDasharray='';path.style.strokeDashoffset='';if(done)done();});}
/* מודל קצב משותף (יחסי, 0..1) */
const M={sat:(s,K)=>s/((K||.25)+s),
  temp:(t)=>{const pk=37;if(t<=pk)return .06+.94*Math.pow(clamp(t,0,pk)/pk,2.1);return Math.max(0,1-Math.pow((t-pk)/(48-pk),1.3));},
  ph:(ph,opt,w)=>Math.exp(-Math.pow((ph-opt)/(w||1.1),2)/2)};
/* אנזים מצויר (SVG): צורת "פקמן" עם שקע. kind: 'ok' | 'bent' | 'closed'. */
function enzymeShape(p,x,y,s,col,kind){const g=S('g',{transform:`translate(${x},${y}) scale(${s||1})`},p);
  const d={ok:'M0-70C55-70 80-35 80 0C80 38 55 70 0 70C-45 70-70 45-74 22L-36 22L-36-22L-74-22C-70-45-45-70 0-70z',
           bent:'M0-70C55-70 80-35 80 0C80 38 55 70 0 70C-45 70-70 45-74 22L-46 8L-30-4L-50-26L-74-22C-70-45-45-70 0-70z',
           closed:'M0-70C55-70 80-35 80 0C80 38 55 70 0 70C-45 70-72 40-76 10L-60 4L-60-4L-76-10C-72-40-45-70 0-70z'}[kind||'ok'];
  g._p=S('path',{d,fill:col||'#facc15',stroke:'#92400e','stroke-width':4,'stroke-linejoin':'round'},g);g._d=d;return g;}
/* כלל 47: מה שנוסף לעמודת הצד (שאלה, משוב, כפתור) נגלל לתוך התצוגה, כדי שלא יוסתר מתחת לקו */
const klab=document.getElementById('klab');
if(klab&&window.MutationObserver)new MutationObserver(ms=>{let last=null;ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.parentElement&&n.parentElement.closest('.side')&&!n.closest('.popts'))last=n;}));
  if(last)setTimeout(()=>{if(last.isConnected){const s=last.closest('.side');const r=last.getBoundingClientRect(),q=s.getBoundingClientRect();if(r.bottom>q.bottom||r.top<q.top)s.scrollTo({top:s.scrollTop+(r.bottom-q.bottom)+12,behavior:'smooth'});}},80);}).observe(klab,{childList:true,subtree:true});
window.__LH={S,T,shuffle,ease,clamp,tween,wait,pop,ask,hold,goBtn,choice,slider,chip,moveG,axes,drawIn,M,enzymeShape,NS};
})();

;
/* חלבונים ואנזימים, מעבדות חלק 1: מבנה החלבון ודנטורציה.
   peptide (קשר פפטידי והידרוליזה), fold (בונים חלבון), prot3d / q20 (ארבע הרמות בתלת-ממד), denat (מה הורס חלבון?). */
(function(){
'use strict';
if(!window.Kit||!window.__LH)return;
const {S,T,shuffle,clamp,tween,wait,pop,ask,goBtn,choice,chip,moveG}=window.__LH;

/* ============================ קשר פפטידי והידרוליזה (13-14) ============================ */
/* סעיף 5: נוסחת מבנה מלאה, אטום-אטום, עם קווי קשר (כולל C=O כפול). */
const ATC={C:['#334155','#fff'],O:['#dc2626','#fff'],N:['#2563eb','#fff'],H:['#e2e8f0','#0f172a']};
function atom(p,x,y,el,lab,r){const c=ATC[el];S('circle',{cx:x,cy:y,r:r||22,fill:c[0],stroke:'#0f172a','stroke-width':2.5},p);T(p,x,y+9,lab||el,lab&&lab.length>1?22:26,{ltr:true,fill:c[1],w:800});}
function bondL(p,x1,y1,x2,y2,dbl,col,w){if(dbl){const dx=y2-y1,dy=x1-x2,l=Math.hypot(dx,dy)||1,ox=dx/l*5,oy=dy/l*5;
    [-1,1].forEach(s=>S('line',{x1:x1+ox*s,y1:y1+oy*s,x2:x2+ox*s,y2:y2+oy*s,stroke:col||'#475569','stroke-width':w||4.5,'stroke-linecap':'round'},p));}
  else S('line',{x1,y1,x2,y2,stroke:col||'#475569','stroke-width':w||5,'stroke-linecap':'round'},p);}
/* חומצת אמינו: H2N-CαH(R)-COOH. מחזיר את הקבוצה, ואת החלקים שעוזבים כמים: OH (מהקרבוקסיל) ו-H (מהאמין) */
function aaFull(p,x,y,R,name,col){const g=S('g',{transform:`translate(${x},${y})`},p);
  const bg=S('g',{},g),fg=S('g',{},g),oh=S('g',{},g),hN=S('g',{},g);
  bondL(bg,-100,0,0,0);bondL(bg,0,0,100,0);bondL(bg,-100,0,-148,40);bondL(bg,0,0,0,-62);bondL(bg,0,0,0,62);bondL(bg,100,0,140,-50,true);
  bondL(oh,100,0,140,48);bondL(oh,140,48,198,48);bondL(hN,-100,0,-148,-40);
  atom(fg,-100,0,'N');atom(fg,-148,40,'H');atom(fg,0,0,'C');atom(fg,0,-62,'H');atom(fg,100,0,'C');atom(fg,140,-50,'O');
  if(R==='CH3')atom(fg,0,68,'C','CH₃',30);else atom(fg,0,62,'H');
  atom(oh,140,48,'O');atom(oh,198,48,'H');atom(hN,-148,-40,'H');
  T(g,0,-100,name,28,{fill:col,w:800});
  return {g,oh,hN};}
Kit.lab('peptide',{t:'🔗 קשר פפטידי והידרוליזה',sub:'מחברים שתי חומצות אמינו, ורואים מה יוצא. אחר כך מפרקים, ורואים מה צריך להיכנס.',
 how:['נבאו','חברו','פרקו'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 60 840 350','labsvg');
  const pb=S('g',{},sv);
  const A=aaFull(sv,180,210,'CH3','אלאנין','#c2410c'),B=aaFull(sv,610,210,'H','גליצין','#6d28d9');
  const ring=(x,y,rx,ry)=>S('ellipse',{cx:x,cy:y,rx,ry,fill:'none',stroke:'#f59e0b','stroke-width':5,'stroke-dasharray':'10 7',opacity:0},sv);
  const r1=ring(349,258,66,34),r2=ring(462,170,34,34);
  const water=S('g',{opacity:0},sv);bondL(water,-56,24,0,0);bondL(water,0,0,56,24);atom(water,-56,24,'H');atom(water,56,24,'H');atom(water,0,0,'O');
  T(water,0,-34,'H₂O',26,{ltr:true,fill:'#0369a1',w:800});water.setAttribute('transform','translate(410,330)');
  const lab=T(sv,330,122,'',26,{fill:'#b91c1c',w:800});let bx=610;
  const ctl=api.el('div','');
  const hi=on=>[r1,r2].forEach(r=>r.setAttribute('opacity',on?1:0));
  ask(api,side,'כשמחברים שתי חומצות אמינו בקשר פפטידי, משהו יוצא מהן. מה?',
   [{t:'מולקולת מים',ok:true,why:'OH מהקצה של אחת ו-H מהקצה של השנייה יוצאים יחד כמולקולת מים.'},{t:'פחמן דו-חמצני',why:'אין כאן פירוק של פחמן.'},{t:'שום דבר',why:'הסתכלו על ה-OH ועל ה-H בקצוות.'}],
   ()=>{side.appendChild(ctl);join.disabled=false;hi(1);api.box(side,'המסומנים בכתום: <b>OH</b> מהקרבוקסיל של האלאנין ו-<b>H</b> מהאמין של הגליצין.','');});
  const join=goBtn(api,ctl,'🔗 חברו (נוצר קשר פפטידי)',()=>{
    tween(api,900,p=>{A.oh.setAttribute('transform',`translate(${70*p},${70*p})`);A.oh.style.opacity=1-p;B.hN.setAttribute('transform',`translate(${-40*p},${120*p})`);B.hN.style.opacity=1-p;
      r1.setAttribute('opacity',1-p);r2.setAttribute('opacity',1-p);water.setAttribute('opacity',p);},
     ()=>{pop(api,water);tween(api,800,p=>{bx=610-130*p;B.g.setAttribute('transform',`translate(${bx},210)`);},()=>{
       pb.innerHTML='';bondL(pb,280,210,380,210,false,'#dc2626',9);S('rect',{x:262,y:132,width:140,height:102,rx:18,fill:'#fef3c7',stroke:'#f59e0b','stroke-width':3},pb);
       lab.textContent='קשר פפטידי';
       api.box(side,'✅ נוצר <b>קשר פפטידי</b> (קוולנטי) בין ה-C של האחת ל-N של השנייה, ויצאה <b>מולקולת מים</b>. זה תהליך של בנייה.','g');split.disabled=false;});});});
  join.disabled=true;
  const split=goBtn(api,ctl,'✂️ פרקו (הידרוליזה)',()=>{
    tween(api,700,p=>water.setAttribute('transform',`translate(410,${330-80*p})`),()=>{pb.innerHTML='';lab.textContent='';
      tween(api,800,p=>{bx=480+130*p;B.g.setAttribute('transform',`translate(${bx},210)`);water.setAttribute('opacity',1-p);
        A.oh.setAttribute('transform','');A.oh.style.opacity=p;B.hN.setAttribute('transform','');B.hN.style.opacity=p;});
      api.box(side,'✂️ בפירוק נכנסת מולקולת מים: OH חוזר לאחת ו-H לשנייה, והקשר נשבר. זו <b>הידרוליזה</b> ("פירוק במים"), והיא נעשית בעזרת <b>אנזים</b>.','g');
      ask(api,side,'שרשרת של 100 חומצות אמינו. כמה מולקולות מים יצאו כשנבנתה?',[{t:'99',ok:true,why:'יש 99 קשרים בין 100 חוליות, ובכל קשר יצאה מולקולת מים אחת.'},{t:'100',why:'ספרו את הקשרים בין החוליות, לא את החוליות.'},{t:'50',why:'כל קשר משחרר מולקולת מים אחת.'}]);});});
  split.disabled=true;}});
/* ============================ בונים חלבון (15-18) ============================ */
/* סעיף 6: 20 חרוזים. המשיכה (קו ירוק) והדחייה (קו אדום) נראות בזמן הקיפול. לחיצה על חרוז מחליפה את צבעו, והצורה הקודמת נשארת באפור להשוואה. */
const BEAD={b:{n:'כחול',c:'#2563eb'},r:{n:'אדום',c:'#dc2626'},g:{n:'ירוק',c:'#16a34a'},y:{n:'צהוב',c:'#eab308'}};
const PAIR=(a,b)=>{const k=[a,b].sort().join('');return k==='br'||k==='gy'?1:k==='ry'?-1:0;};
Kit.lab('fold',{t:'🧵 בונים חלבון',sub:'בונים שרשרת של 20 חרוזים (חומצות אמינו), ומקפלים. כחול ואדום נמשכים, ירוק וצהוב נמשכים, אדום וצהוב נדחים.',
 how:['בנו שרשרת של 20','קפלו וצפו במשיכות','החליפו חרוז וקפלו שוב'],
 build(body,api){const N=20,side=api.side(),main=api.main();let seq=[],pts=[],run=false,folds=0,changed=-1;
  api.box(side,'<b>החוקים:</b> 🔵 ו-🔴 נמשכים. 🟢 ו-🟡 נמשכים. 🔴 ו-🟡 נדחים.<br>בקיפול: <b style="color:#15803d">- - - קו ירוק = משיכה</b>, <b style="color:#b91c1c">····· קו אדום = דחייה</b>.','');
  const pal=api.el('div','gorow');side.appendChild(pal);
  Object.keys(BEAD).forEach(k=>api.btn(pal,`<span class="dot" style="background:${BEAD[k].c}"></span>${BEAD[k].n}`,()=>{if(seq.length<N&&!run&&!folds){seq.push(k);draw();}}));
  const row=api.el('div','gorow');side.appendChild(row);
  api.btn(row,'🎲 השלימו באקראי',()=>{if(run||folds)return;const ks=Object.keys(BEAD);while(seq.length<N)seq.push(ks[Math.floor(Math.random()*4)]);draw();});
  api.btn(row,'↺ ניקוי',()=>{if(run)return;seq=[];pts=[];folds=0;changed=-1;gG.innerHTML='';draw();});
  const info=api.box(side,'','');
  api.btn(side,'🧲 קפלו',()=>{if(run)return;if(seq.length<N){info.className='box r';info.innerHTML=`חסרים חרוזים: יש ${seq.length}, צריך ${N}.`;return;}fold();},'go');
  const sv=api.svg(main,'0 0 800 560','labsvg');sv.onclick=e=>e.stopPropagation();
  const gG=S('g',{opacity:.28},sv),gF=S('g',{},sv),gL=S('g',{},sv),gB=S('g',{},sv);let vb=[0,0,800,560];
  function line(){pts=seq.map((k,i)=>({x:400+(i-(seq.length-1)/2)*37,y:280,vx:0,vy:0,k}));}
  function zoom(){let tv=[0,0,800,560];if((run||folds)&&pts.length){const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);const bx=Math.min(...xs),by=Math.min(...ys),bw=Math.max(...xs)-bx,bh=Math.max(...ys)-by;
    const w=Math.min(800,Math.max(380,bw+130,(bh+130)*800/560)),h=w*560/800;tv=[bx+bw/2-w/2,by+bh/2-h/2,w,h];}
    vb=vb.map((v,i)=>v+(tv[i]-v)*.12);sv.setAttribute('viewBox',vb.map(v=>v.toFixed(1)).join(' '));}
  function draw(){if(!run&&!folds)line();zoom();gL.innerHTML='';gB.innerHTML='';gF.innerHTML='';
    if(run||folds)for(let i=0;i<pts.length;i++)for(let j=i+3;j<pts.length;j++){const a=pts[i],b=pts[j],k=PAIR(a.k,b.k),d=Math.hypot(a.x-b.x,a.y-b.y);
      if(k===1&&d<140)S('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:'#16a34a','stroke-width':3.5,'stroke-dasharray':'10 6',opacity:Math.min(1,(140-d)/40)},gF);
      if(k===-1&&d<190)S('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:'#dc2626','stroke-width':4,'stroke-dasharray':'3 7',opacity:Math.min(1,(190-d)/50)},gF);}
    for(let i=1;i<pts.length;i++)S('line',{x1:pts[i-1].x,y1:pts[i-1].y,x2:pts[i].x,y2:pts[i].y,stroke:'#64748b','stroke-width':6},gL);
    pts.forEach((p,i)=>{if(i===changed)S('circle',{cx:p.x,cy:p.y,r:25,fill:'none',stroke:'#0f172a','stroke-width':3,'stroke-dasharray':'5 4'},gB);
      const c=S('circle',{cx:p.x,cy:p.y,r:17,fill:BEAD[p.k].c,stroke:'#0f172a','stroke-width':3},gB);
      c.style.cursor=run?'default':'pointer';c.onclick=e=>{e.stopPropagation();if(run)return;const ks=Object.keys(BEAD);p.k=ks[(ks.indexOf(p.k)+1)%4];seq[i]=p.k;changed=i;draw();
        if(folds){info.className='box y';info.innerHTML=`החלפתם את חרוז ${i+1} (מסומן בעיגול). עכשיו לחצו <b>"קפלו"</b> שוב, והשוו לצורה הקודמת (באפור).`;}};});
    if(!run&&!folds){info.className='box';info.innerHTML=seq.length<N?`יש ${seq.length} חרוזים. הוסיפו עוד ${N-seq.length} (או "השלימו באקראי").`:'השרשרת מוכנה: זה <b>המבנה הראשוני</b>. לחצו "קפלו".';}}
  function fold(){if(folds){gG.innerHTML='';let d='';pts.forEach((p,i)=>d+=(i?'L':'M')+p.x.toFixed(0)+' '+p.y.toFixed(0));S('path',{d,fill:'none',stroke:'#475569','stroke-width':10,'stroke-linejoin':'round'},gG);
      pts.forEach(p=>S('circle',{cx:p.x,cy:p.y,r:13,fill:'#94a3b8'},gG));}
    line();run=true;pts.forEach((p,i)=>{p.x+=Math.sin(i*1.7)*6;p.y+=Math.cos(i*2.3)*6;});let t=0;
    info.className='box';info.innerHTML='🧲 המשיכה והדחייה מקפלות את השרשרת...';
    api.frame(dt=>{t+=dt;for(let it=0;it<3;it++)step(.016);draw();if(t>3.6){run=false;done();for(let z=0;z<25;z++)zoom();draw();return false;}});}
  function step(h){const n=pts.length;
    for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){const a=pts[i],b=pts[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,k=PAIR(a.k,b.k);
      let f=0;if(d<56)f=-(56-d)*30;else if(k===1)f=Math.min(190,10000/d);else if(k===-1)f=-Math.min(300,700000/(d*d));else f=2;
      const fx=f*dx/d,fy=f*dy/d;a.vx+=fx*h;a.vy+=fy*h;b.vx-=fx*h;b.vy-=fy*h;}
    for(let i=1;i<n;i++){const a=pts[i-1],b=pts[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-46)*16;a.vx+=f*dx/d*h;a.vy+=f*dy/d*h;b.vx-=f*dx/d*h;b.vy-=f*dy/d*h;}
    pts.forEach(p=>{p.vx*=.86;p.vy*=.86;p.x=clamp(p.x+p.vx*h,30,770);p.y=clamp(p.y+p.vy*h,70,500);});}
  function done(){folds++;
    if(folds===1){info.className='box g';info.innerHTML='זו הצורה של החלבון שלכם (<b>מבנה שלישוני</b>). 👆 עכשיו <b>לחצו על חרוז אחד</b> כדי להחליף את צבעו, ואז לחצו "קפלו" שוב.';
      ask(api,side,'אם נחליף חרוז אחד בלבד ונקפל שוב, מה יקרה לצורה?',[{t:'היא עשויה להשתנות',ok:true,why:'חרוז אחר נמשך או נדחה מחרוזים אחרים, וכל הקיפול משתנה. נסו!'},{t:'היא תישאר זהה בדיוק',why:'המשיכה והדחייה תלויות בכל חרוז.'}]);}
    else{info.className='box y';info.innerHTML='<b>השוו לאפור:</b> שינוי של חרוז אחד ברצף (מבנה ראשוני) שינה משיכות ודחיות, ולכן את כל הקיפול, וגם את התפקוד. כך בדיוק באנמיה חרמשית.';}}
  draw();}});
/* ============================ ארבע הרמות בתלת-ממד (16-21, q20) ============================ */
/* מודל נקודות בתלת-ממד, מוקרן ל-SVG. גוררים כדי לסובב. */
function prot3d(key){Kit.lab(key,{t:'🧊 ארבע רמות המבנה בתלת-ממד',sub:'אותו חלבון, רמה אחרי רמה. גררו כדי לסובב.',how:['ראשוני','שניוני','שלישוני','רבעוני'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'-400 -300 800 600','labsvg spin3');sv.style.background='#0b1220';sv.style.borderRadius='18px';
  const g=S('g',{},sv);let rx=-.35,ry=.5,level=0,cur=[],target=[],auto=true;const N=48;
  const COL=['#f59e0b','#ef4444','#3b82f6','#22c55e','#a855f7','#eab308','#06b6d4','#f97316'];
  function lineP(){return Array.from({length:N},(_,i)=>({x:(i-N/2)*13,y:0,z:0,c:COL[i%8],ch:0}));}
  function helixP(){return Array.from({length:N},(_,i)=>{const a=i*1.75;return {x:(i-N/2)*5.2,y:Math.cos(a)*38,z:Math.sin(a)*38,c:COL[i%8],ch:0};});}
  function tertP(){return Array.from({length:N},(_,i)=>{const seg=Math.floor(i/12),k=i%12,a=k*1.75,cx=[-60,40,60,-40][seg],cy=[-40,-50,40,50][seg],dir=seg%2?-1:1;
      return {x:cx+Math.cos(a)*26,y:cy+dir*(k-6)*7,z:Math.sin(a)*26+[0,30,-20,10][seg],c:COL[i%8],ch:0};});}
  function quatP(){const t=tertP(),off=[[-95,-80,0],[95,-80,30],[-95,80,30],[95,80,0]],out=[];
    off.forEach((o,c)=>t.forEach((p,i)=>{if(i%2)return;out.push({x:p.x*.75+o[0],y:p.y*.75+o[1],z:p.z*.75+o[2],c:['#ef4444','#f59e0b','#3b82f6','#22c55e'][c],ch:c});}));
    off.forEach(o=>out.push({x:o[0]*.7,y:o[1]*.7,z:o[2]+40,c:'#fde047',heme:1}));return out;}
  const LV=[{f:lineP,t:'<b>מבנה ראשוני</b>: רצף חומצות האמינו, חרוז אחרי חרוז. עוד אין צורה במרחב.'},
    {f:helixP,t:'<b>מבנה שניוני</b>: השרשרת מתלפפת לסליל, בגלל <b>קשרי מימן</b> בין חלקים של השרשרת.'},
    {f:tertP,t:'<b>מבנה שלישוני</b>: הסלילים מתקפלים לפקעת, בגלל משיכה ודחייה בין הקבוצות הצדדיות.'},
    {f:quatP,t:'<b>מבנה רבעוני</b>: ארבע שרשראות (2 אלפא, 2 בטא) בהמוגלובין. בכל שרשרת <b>ברזל</b> (צהוב) שקושר חמצן.'}];
  const info=api.box(side,LV[0].t,'');cur=lineP();target=cur;
  const row=api.el('div','gorow');side.appendChild(row);
  const bs=['ראשוני','שניוני','שלישוני','רבעוני'].map((n,i)=>api.btn(row,(i+1)+'. '+n,()=>go(i)));bs[0].classList.add('on');
  function go(i){level=i;bs.forEach((b,k)=>b.classList.toggle('on',k===i));info.innerHTML=LV[i].t;const from=cur.map(p=>Object.assign({},p)),to=LV[i].f();
    const n=Math.max(from.length,to.length);while(from.length<n)from.push(Object.assign({},from[from.length-1]));
    tween(api,1100,p=>{cur=to.map((q,k)=>{const a=from[k]||q;return {x:a.x+(q.x-a.x)*p,y:a.y+(q.y-a.y)*p,z:a.z+(q.z-a.z)*p,c:q.c,heme:q.heme,ch:q.ch};});});
    if(i===3&&!api._asked){api._asked=1;ask(api,side,'מה יקרה לפעילות של ההמוגלובין אם רק המבנה הראשוני של שרשרת אחת ישתנה?',
      [{t:'הקיפול עלול להשתנות, והתפקוד ייפגע',ok:true,why:'כך באנמיה חרמשית: החלפה של חומצת אמינו אחת בשרשרת בטא.'},{t:'לא יקרה כלום, כי זו רק שרשרת אחת',why:'כל רמה בנויה על הקודמת לה.'}]);}}
  api.onNext=()=>{if(level<3){go(level+1);return true;}return false;};api.onPrev=()=>{if(level>0){go(level-1);return true;}return false;};
  let drag=null;sv.onpointerdown=e=>{e.stopPropagation();drag={x:e.clientX,y:e.clientY,rx,ry};auto=false;sv.setPointerCapture(e.pointerId);};
  sv.onpointermove=e=>{if(!drag)return;ry=drag.ry+(e.clientX-drag.x)/120;rx=drag.rx+(e.clientY-drag.y)/120;};sv.onpointerup=()=>{drag=null;};sv.onclick=e=>e.stopPropagation();
  api.frame(dt=>{if(auto)ry+=dt*.5;const cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx);
    const P=cur.map((p,i)=>{let x=p.x*cy+p.z*sy,z=-p.x*sy+p.z*cy,y=p.y*cx-z*sx;z=p.y*sx+z*cx;const k=600/(600+z);return {x:x*k*1.25,y:y*k*1.25,z,k,c:p.c,heme:p.heme,i,ch:p.ch};});
    let h='';for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];if(a.heme||b.heme||a.ch!==b.ch)continue;h+=`<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="#94a3b8" stroke-width="${(4*a.k).toFixed(1)}" opacity=".7"/>`;}
    P.slice().sort((a,b)=>b.z-a.z).forEach(p=>{const r=(p.heme?13:11)*p.k;h+=`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r.toFixed(1)}" fill="${p.c}" stroke="${p.heme?'#a16207':'#0f172a'}" stroke-width="2" opacity="${(.55+.45*clamp(1-p.z/300,0,1)).toFixed(2)}"/>`;});
    g.innerHTML=h;});}});}
prot3d('prot3d');prot3d('q20');

/* ============================ מה הורס חלבון? (24-26) ============================ */
/* סעיף 18: בלי ניבויים. לוחצים על גורם, רואים מה הוא עושה לחלבון בתלת-ממד (הקשר שנשבר מהבהב עם שם), ואז מופיע ההסבר. */
const DEN={heat:{n:'🔥 חום',why:'החום מגביר את תנועת המולקולות. <b>קשרי המימן</b> והמשיכות בין הקבוצות הצדדיות נשברים, החלבון נפרש, והמולקולה נופלת מהכיס. כך מתבשלת ביצה. גם אחרי קירור זה לא חוזר.'},
  acid:{n:'🍋 חומצה',why:'יוני <b>H⁺</b> נקשרים לקבוצות הצדדיות ומשנים את <b>המטענים</b>. המשיכות בין מטענים הפוכים נשברות, הצורה מתעוותת, והכיס כבר לא מחזיק את המולקולה.'},
  chem:{n:'⚗️ החלקה כימית',why:'החומר חותך את <b>קשרי הגופרית (S-S)</b>, והם נבנים מחדש <b>במקום אחר</b>. החלבון מתקפל בצורה חדשה ונשאר בה. לכן החלקה כימית מחזיקה זמן רב.'},
  cold:{n:'❄️ מקרר',why:'קור רק <b>מאט</b> את תנועת המולקולות. אף קשר לא נשבר, והמבנה נשמר. כשמחממים בחזרה לטמפרטורת הגוף, החלבון חוזר לפעול.'}};
Kit.lab('denat',{t:'🍳 מה הורס חלבון?',sub:'חלבון מקופל מחזיק מולקולה בתוך "כיס". לחצו על גורם, וצפו מה קורה לקשרים, לצורה ולמולקולה. גררו כדי לסובב.',
 how:['לחצו על גורם','צפו בקשרים ובצורה','קראו למה'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'-400 -300 800 600','labsvg spin3');sv.style.background='#0b1220';sv.style.borderRadius='18px';
  const g=S('g',{},sv);const msg=T(sv,0,-262,'',28,{fill:'#fde68a',w:800});const N=24;
  const bowl=()=>Array.from({length:N},(_,i)=>{const t=i/(N-1),th=Math.PI*(1-t*.72),ph=t*4*Math.PI*2;return [95*Math.cos(th),95*Math.sin(th)*Math.cos(ph),95*Math.sin(th)*Math.sin(ph)];});
  const flat=()=>Array.from({length:N},(_,i)=>[(i-(N-1)/2)*27,Math.sin(i*.9)*34,Math.cos(i*.7)*30]);
  const alt=()=>Array.from({length:N},(_,i)=>{const a=i*.75;return [Math.cos(a)*(40+i*3.2),(i-(N-1)/2)*11,Math.sin(a)*(40+i*3.2)];});
  const B0=bowl();let cur=B0.map(p=>p.slice());
  const HB=[];for(let i=0;i<N-6;i+=2)HB.push([i,i+6]);
  const ION=[[3,13,'+','−'],[8,19,'−','+'],[11,22,'+','−']],SS1=[[1,17],[6,21]],SS2=[[2,11],[14,23]];
  const COL=['#f59e0b','#3b82f6','#22c55e','#a855f7','#06b6d4','#f97316'];
  let st={h:1,io:1,s1:1,s2:0,flash:'',jit:.25,spin:.45,lig:[18,0,0],ligA:1,hplus:0},rx=-.3,ry=.9,drag=null,auto=true,last=null,busy=false;
  function reset(){cur=B0.map(p=>p.slice());st={h:1,io:1,s1:1,s2:0,flash:'',jit:.25,spin:.45,lig:[18,0,0],ligA:1,hplus:0};msg.textContent='';}
  function morph(to,ms,done){const from=cur.map(p=>p.slice());tween(api,ms,p=>{cur=from.map((a,i)=>a.map((v,k)=>v+(to[i][k]-v)*p));},done);}
  function mix(a,b,m){return a.map((p,i)=>p.map((v,k)=>v+(b[i][k]-v)*m));}
  function fall(){const l0=st.lig.slice();tween(api,1400,p=>{st.lig=[l0[0]+60*p,l0[1]+150*p*p,l0[2]];st.ligA=1-p*.6;});}
  const say=(t,c)=>{msg.textContent=t;msg.setAttribute('fill',c||'#fde68a');};
  const info=api.box(side,'לחצו על גורם, וצפו בחלבון.','');
  const ch=choice(api,side,'',Object.keys(DEN).map(k=>({t:DEN[k].n,v:k})),v=>apply(v));
  const back=api.btn(side,'↺ מחזירים לתנאים רגילים',()=>{if(!last||busy)return;
    if(last==='cold'){st.jit=.25;st.spin=.45;say('החלבון חזר לפעול','#86efac');info.className='box g';info.innerHTML='✅ חזר לפעול: בקור אף קשר לא נשבר, ולכן הוא לא הרס את המבנה.';}
    else{say('הצורה לא חוזרת','#fca5a5');info.className='box r';info.innerHTML=(last==='acid'?'בדרך כלל ':'')+'החלבון <b>לא</b> חוזר לצורה המקורית: הקשרים שנשברו לא נבנים מחדש באותו מקום. זו <b>דנטורציה</b>. שימו לב: הקשרים הפפטידיים (השרשרת עצמה) לא נקרעו.';}});
  function apply(k){if(busy)return;busy=true;reset();last=k;info.className='box';info.innerHTML=`<b>${DEN[k].n}</b>: צפו...`;
    const end=()=>{busy=false;info.className='box g';info.innerHTML=DEN[k].why+(k!=='cold'?' <b>השרשרת עצמה לא נקרעה</b>: זו דנטורציה, לא פירוק.':'');};
    if(k==='heat'){tween(api,900,p=>st.jit=.25+p*5);wait(api,700,()=>{st.flash='h';say('קשרי מימן נשברים!','#fca5a5');
      tween(api,900,p=>{st.h=1-p;st.io=1-p;},()=>{st.flash='';fall();morph(mix(B0,flat(),.8),1600,()=>{say('החלבון נפרש');end();});});});}
    if(k==='acid'){tween(api,1000,p=>st.hplus=p,()=>{st.flash='io';say('המשיכות בין המטענים נשברות!','#fca5a5');
      tween(api,900,p=>{st.io=1-p;st.h=1-p*.6;},()=>{st.flash='';fall();morph(mix(B0,flat(),.55),1500,()=>{say('הצורה התעוותה');end();});});});}
    if(k==='chem'){st.flash='s1';say('קשרי S-S נחתכים!','#fca5a5');
      tween(api,1100,p=>st.s1=1-p,()=>{st.flash='';fall();morph(alt(),1700,()=>{say('נבנים קשרי S-S במקום אחר','#fde047');tween(api,900,p=>st.s2=p,end);});});}
    if(k==='cold'){tween(api,1400,p=>{st.jit=.25*(1-p);st.spin=.45*(1-p*.85);},()=>{say('הכול מאט. המבנה נשמר','#93c5fd');end();});}}
  sv.onpointerdown=e=>{e.stopPropagation();drag={x:e.clientX,y:e.clientY,rx,ry};auto=false;sv.setPointerCapture(e.pointerId);};
  sv.onpointermove=e=>{if(!drag)return;ry=drag.ry+(e.clientX-drag.x)/120;rx=drag.rx+(e.clientY-drag.y)/120;};sv.onpointerup=()=>{drag=null;};sv.onclick=e=>e.stopPropagation();
  let tt=0;api.frame(dt=>{tt+=dt;if(auto)ry+=dt*st.spin;const cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx);
    const pr=(p)=>{let x=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy,y=p[1]*cx-z*sx;z=p[1]*sx+z*cx;const k=600/(600+z);return {X:x*k*1.6,Y:y*k*1.6,Z:z,k};};
    const P=cur.map((p,i)=>{const j=st.jit;return pr([p[0]+Math.sin(tt*31+i*7)*j,p[1]+Math.cos(tt*29+i*5)*j,p[2]+Math.sin(tt*23+i*3)*j]);});
    const fl=Math.sin(tt*18)>0;let h='';
    const ln=(a,b,col,w,dash,op)=>{if(op<=.02)return;h+=`<line x1="${a.X.toFixed(1)}" y1="${a.Y.toFixed(1)}" x2="${b.X.toFixed(1)}" y2="${b.Y.toFixed(1)}" stroke="${col}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:''} opacity="${op.toFixed(2)}"/>`;};
    HB.forEach(([a,b])=>ln(P[a],P[b],st.flash==='h'&&fl?'#f87171':'#67e8f9',3,'6 6',st.h*.9));
    ION.forEach(([a,b])=>ln(P[a],P[b],st.flash==='io'&&fl?'#f87171':'#fb923c',3.5,'2 6',st.io));
    SS1.forEach(([a,b])=>ln(P[a],P[b],st.flash==='s1'&&fl?'#f87171':'#facc15',7,'',st.s1));
    SS2.forEach(([a,b])=>ln(P[a],P[b],'#facc15',7,'',st.s2));
    for(let i=1;i<N;i++)ln(P[i-1],P[i],'#94a3b8',5*P[i].k,'',.85);
    const ch={};ION.forEach(([a,b,qa,qb])=>{ch[a]=qa;ch[b]=qb;});
    const L=pr(st.lig);const items=P.map((p,i)=>({p,i})).concat([{p:L,lig:1}]);
    items.sort((a,b)=>b.p.Z-a.p.Z).forEach(o=>{const p=o.p;
      if(o.lig){const r=24*p.k;h+=`<circle cx="${p.X.toFixed(1)}" cy="${p.Y.toFixed(1)}" r="${r.toFixed(1)}" fill="#4ade80" stroke="#14532d" stroke-width="3" opacity="${st.ligA.toFixed(2)}"/>`;return;}
      const r=13*p.k,q=ch[o.i],neg=q==='−';let c=COL[o.i%COL.length];if(q)c=neg&&st.hplus>.9?'#94a3b8':neg?'#ef4444':'#3b82f6';
      h+=`<circle cx="${p.X.toFixed(1)}" cy="${p.Y.toFixed(1)}" r="${r.toFixed(1)}" fill="${c}" stroke="#0f172a" stroke-width="2"/>`;
      if(q){const lab=neg&&st.hplus>.9?'H':q;h+=`<text x="${p.X.toFixed(1)}" y="${(p.Y+7).toFixed(1)}" font-size="20" font-weight="800" fill="#fff" text-anchor="middle">${lab}</text>`;}
      if(neg&&st.hplus>0&&st.hplus<1){const a=1-st.hplus;h+=`<text x="${(p.X+120*a).toFixed(1)}" y="${(p.Y-120*a).toFixed(1)}" font-size="24" font-weight="800" fill="#fca5a5" text-anchor="middle">H⁺</text>`;}});
    g.innerHTML=h;});
  /* מקרא */
  const lgd=[['#67e8f9','6 6','קשר מימן'],['#fb923c','2 6','משיכת מטענים'],['#facc15','','קשר S-S'],['#4ade80','','מולקולה בכיס']];
  lgd.forEach(([c,d,n],i)=>{const x=360-i*185;if(i===3)S('circle',{cx:x-12,cy:268,r:11,fill:c,stroke:'#14532d','stroke-width':2},sv);else{const l=S('line',{x1:x-30,y1:268,x2:x,y2:268,stroke:c,'stroke-width':i===2?7:4},sv);if(d)l.setAttribute('stroke-dasharray',d);}
    T(sv,x-40,276,n,22,{a:'start',fill:'#e2e8f0',w:700});});
 }});})();

;
/* חלבונים ואנזימים, מעבדות חלק 2: האנזים.
   fit (מי נכנס לאתר הפעיל?), shape (משנים צורה, מה קורה?), site3d (אנזים ומעכב בתלת-ממד), golden (האנזים הזהוב),
   catalase (מבחנת הקטלאז), hill (אנרגיית השפעול), lactose (מסלול הלקטוז), parking / q76 (מעכבים: מודדים בעצמנו). */
(function(){
'use strict';
if(!window.Kit||!window.__LH)return;
const {S,T,shuffle,clamp,tween,wait,pop,ask,goBtn,choice,slider,chip,moveG,axes,drawIn,M,enzymeShape}=window.__LH;

/* ============================ מי נכנס לאתר הפעיל? (31) ============================ */
/* סעיף 28: שני אנזימים ושישה מצעים דומים. כל אנזים מפרק רק את המצע שמתאים לו בצורה, בגודל, בכיוון ובמטען (ספציפיות). */
const SUBS=[{k:'t-',sh:'tri',q:'-',col:'#dc2626'},{k:'t+',sh:'tri',q:'+',col:'#f97316'},{k:'T-',sh:'tri',q:'-',col:'#be123c',big:1},
  {k:'s+',sh:'sq',q:'+',col:'#2563eb'},{k:'s-',sh:'sq',q:'-',col:'#0891b2'},{k:'c-',sh:'ci',q:'-',col:'#16a34a'}];
const ENZF={a:{n:"אנזים א'",sh:'tri',q:'+',fill:'#facc15',st:'#92400e',tx:'#713f12',
    d:'M-90-150C60-170 170-80 170 0C170 90 80 160-20 160C-80 160-120 130-130 80L-130 40L-60 0L-130-40L-130-80C-120-120-110-140-90-150z',tx0:480},
  b:{n:"אנזים ב'",sh:'sq',q:'-',fill:'#bfdbfe',st:'#1e3a8a',tx:'#1e3a8a',
    d:'M-90-150C60-170 170-80 170 0C170 90 80 160-20 160C-80 160-120 130-130 80L-130 34L-62 34L-62-34L-130-34L-130-80C-120-120-110-140-90-150z',tx0:494}};
function subDraw(p,s){const o=S('g',{},p),g=S('g',{transform:s.big?'scale(1.4)':''},o);
  if(s.sh==='tri')S('path',{d:'M-34 -36L34 0L-34 36z',fill:s.col,stroke:'#0f172a','stroke-width':3},g);
  else if(s.sh==='sq')S('rect',{x:-32,y:-32,width:64,height:64,rx:6,fill:s.col,stroke:'#0f172a','stroke-width':3},g);
  else S('circle',{r:30,fill:s.col,stroke:'#0f172a','stroke-width':3},g);
  T(g,s.sh==='tri'?-8:0,11,s.q==='+'?'+':'−',32,{fill:'#fff',ltr:true});return o;}
Kit.lab('fit',{t:'🔑 מי נכנס לאתר הפעיל?',sub:'שני אנזימים ושישה מצעים דומים. רק מצע שמתאים לאתר הפעיל בצורה, בגודל ובמטען נקשר ומתפרק. מצאו לכל אנזים את המצע שלו.',
 how:['בחרו אנזים','בחרו מצע וסובבו','נסו לקשור'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');
  const E=S('g',{transform:'translate(590,270)'},sv);const eP=S('path',{d:'','stroke-width':5},E);const eQ=T(E,-100,13,'',40,{ltr:true,w:800});
  const eN=T(E,60,-60,'',30,{w:800});T(E,-150,-66,'אתר פעיל ⬇',24,{fill:'#334155',w:800});
  let ek='a',sel=null,rot=0,busy=false;const won={};const gS=S('g',{},sv),tray=[];
  function setE(k){ek=k;const F=ENZF[k];eP.setAttribute('d',F.d);eP.setAttribute('fill',F.fill);eP.setAttribute('stroke',F.st);eQ.textContent=F.q==='+'?'+':'−';eQ.setAttribute('fill',F.q==='+'?'#1d4ed8':'#b91c1c');
    eQ.setAttribute('x',F.sh==='tri'?-108:-96);eN.textContent=F.n;eN.setAttribute('fill',F.tx);if(sel)back();}
  shuffle(SUBS).forEach((s,i)=>{const g=subDraw(gS,s);const x=70+(i%2)*120,y=100+Math.floor(i/2)*150;g.setAttribute('transform',`translate(${x},${y})`);g.style.cursor='pointer';g._x=x;g._y=y;g._s=s;tray.push(g);
    g.onclick=e=>{e.stopPropagation();if(busy||g._used)return;if(sel&&sel!==g)back();sel=g;rot=0;tray.forEach(t=>{if(!t._used)t.style.opacity=t===g?1:.45;});place();
      info.className='box';info.innerHTML='נבחר מצע. סובבו אותו כך שיתאים לשקע, ולחצו "נסו לקשור".';};});
  function place(){if(sel)sel.setAttribute('transform',`translate(300,270) rotate(${rot})`);}
  function back(){if(!sel)return;sel.setAttribute('transform',`translate(${sel._x},${sel._y})`);sel=null;tray.forEach(t=>{if(!t._used)t.style.opacity=1;});}
  const ch=choice(api,side,'האנזים:',[{t:"🟡 אנזים א'",v:'a'},{t:"🔵 אנזים ב'",v:'b'}],v=>setE(v));ch.set('a');setE('a');
  const info=api.box(side,'לחצו על אחד המצעים משמאל.','');
  const row=api.el('div','gorow');side.appendChild(row);
  api.btn(row,'↻ סובבו',()=>{if(!sel||busy)return;rot=(rot+90)%360;place();});
  api.btn(row,'🔗 נסו לקשור',()=>{if(!sel||busy)return;busy=true;const s=sel._s,F=ENZF[ek];
    const shapeOk=s.sh===F.sh,dirOk=s.sh!=='tri'||rot===0,sizeOk=!s.big,qOk=s.q!==F.q,ok=shapeOk&&dirOk&&sizeOk&&qOk,x1=F.tx0;
    tween(api,700,p=>sel.setAttribute('transform',`translate(${300+(x1-300)*p*(ok?1:.6)},270) rotate(${rot})`),()=>{
      if(ok){const g=sel;g._used=1;sel=null;won[ek]=1;info.className='box g';info.innerHTML=`✅ נכון. ${F.n} ומצע זה מתאימים <b>בצורה</b>, <b>בגודל</b> וגם <b>בכימיה</b> (מטענים הפוכים נמשכים). נוצר תצמיד אנזים-מצע, והמצע מתפרק.`;
        wait(api,500,()=>{g.innerHTML='';const a=S('path',{d:s.sh==='tri'?'M-34 -36L34 0L0 0z':'M-32-32H32V0H-32z',fill:'#16a34a',stroke:'#0f172a','stroke-width':3},g),b=S('path',{d:s.sh==='tri'?'M-34 36L34 0L0 0z':'M-32 0H32V32H-32z',fill:'#16a34a',stroke:'#0f172a','stroke-width':3},g);
          tween(api,900,p=>{a.setAttribute('transform',`translate(${-150*p},${-110*p})`);b.setAttribute('transform',`translate(${-150*p},${110*p})`);g.style.opacity=1-p*.6;},()=>{g.style.display='none';busy=false;
            tray.forEach(t=>{if(!t._used)t.style.opacity=1;});
            if(won.a&&won.b&&!api._fin){api._fin=1;api.box(side,'🏆 <b>ספציפיות:</b> כל אנזים פירק רק את המצע שמתאים לאתר הפעיל שלו. לכן בגוף יש אלפי אנזימים שונים, ולכל אחד תפקיד משלו. <b>האנזים נשאר כמו שהיה</b>, ומוכן למצע הבא.','y');
              ask(api,side,'מצע במשולש בדיוק, אבל עם מטען <b>חיובי</b>. למה אנזים א\' לא קושר אותו?',[{t:'פלוס דוחה פלוס באתר הפעיל',ok:true,why:'ההתאמה היא גם כימית: מטענים זהים נדחים.'},{t:'הוא גדול מדי',why:'הצורה והגודל זהים.'},{t:'האנזים כבר "נגמר"',why:'אנזים לא נגמר בתגובה.'}]);}
            else if(!won.a||!won.b)api.box(side,`עכשיו החליפו ל${won.a?"אנזים ב'":"אנזים א'"}, ומצאו את המצע שלו.`,'');});});}
      else{info.className='box r';info.innerHTML='❌ לא נכון. '+(!shapeOk?'הצורה לא מתאימה לשקע של האנזים הזה.':!sizeOk?'הצורה דומה, אבל המצע גדול מדי לשקע.':!dirOk?'הצורה מתאימה, אבל הכיוון לא. סובבו.':'הצורה מתאימה, אבל המטען דוחה (זהה למטען באתר הפעיל).')+' נסו שוב.';
        tween(api,500,p=>sel.setAttribute('transform',`translate(${300+(x1-300)*.6*(1-p)},270) rotate(${rot})`),()=>{busy=false;});}});});
 }});
/* ============================ משנים צורה, מה קורה? (31, q71) ============================ */
const CH=[{k:'warm',n:'🌡️ חימום מתון (37 ← 30)',shape:'ok',rate:.75,txt:'המבנה נשמר. מולקולות נעות מהר יותר, יותר מפגשים, והקצב עולה.',rev:true},
  {k:'hot',n:'🔥 חום גבוה (42)',shape:'bent',rate:.35,txt:'חלק מקשרי המימן נשברים, האתר הפעיל מתעוות, ופחות מצע נקשר.',rev:true},
  {k:'boil',n:'♨️ רתיחה',shape:'closed',rate:0,txt:'דנטורציה: המבנה המרחבי נהרס, האתר הפעיל לא מתאים יותר, והקצב יורד לאפס.',rev:false},
  {k:'ph',n:'🍋 pH קיצוני',shape:'closed',rate:.05,txt:'המטענים בקבוצות הצדדיות משתנים, המבנה מתעוות, והאתר הפעיל נהרס.',rev:false},
  {k:'mut',n:'🧬 מוטציה באתר הפעיל',shape:'bent',rate:.1,txt:'חומצת אמינו אחרת ברצף משנה את הקיפול של האתר הפעיל. המצע כמעט לא נקשר.',rev:false}];
const CHAIN=['שינוי בתנאים או ברצף','שינוי בצורת האתר הפעיל','המצע נקשר פחות (או בכלל לא)','קצב התגובה יורד'];
Kit.lab('shape',{t:'🔧 משנים צורה, מה קורה?',sub:'מפעילים שינוי ורואים את האנזים מתעוות. אחר כך בונים את שרשרת ההסבר, שחוזרת כמעט בכל שאלה בבגרות.',
 how:['בחרו שינוי','צפו באתר הפעיל ובקצב','בנו את השרשרת'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');let lastK=null,boiled=false;
  const E=enzymeShape(sv,470,230,1.9,'#facc15','ok');const sub=S('g',{transform:'translate(180,230)'},sv);S('rect',{x:-30,y:-36,width:60,height:72,rx:8,fill:'#dc2626',stroke:'#0f172a','stroke-width':3},sub);T(sub,0,-50,'מצע',26,{fill:'#991b1b'});
  S('rect',{x:120,y:440,width:580,height:44,rx:22,fill:'#e2e8f0'},sv);const bar=S('rect',{x:120,y:440,width:435,height:44,rx:22,fill:'#16a34a'},sv);T(sv,410,520,'קצב התגובה',26);
  const info=api.box(side,'בחרו שינוי.','');
  function apply(c){const D={ok:'M0-70C55-70 80-35 80 0C80 38 55 70 0 70C-45 70-70 45-74 22L-36 22L-36-22L-74-22C-70-45-45-70 0-70z',
      bent:'M0-70C55-70 80-35 80 0C80 38 55 70 0 70C-45 70-70 45-74 22L-46 8L-30-4L-50-26L-74-22C-70-45-45-70 0-70z',
      closed:'M0-70C55-70 80-35 80 0C80 38 55 70 0 70C-45 70-72 40-76 10L-60 4L-60-4L-76-10C-72-40-45-70 0-70z'};
    E._p.setAttribute('d',D[c.shape]);E._p.setAttribute('fill',c.shape==='ok'?'#facc15':c.shape==='bent'?'#fdba74':'#fca5a5');
    tween(api,800,p=>bar.setAttribute('width',(580*Math.max(.02,c.rate)*p+580*.02*(1-p)).toFixed(0)));
    const fits=c.shape==='ok';moveG(api,sub,180,230,fits?345:290,230,700,()=>{if(!fits)moveG(api,sub,290,230,180,230,500);});
    info.className='box '+(c.rate>.5?'g':'r');info.innerHTML=c.txt;}
  const ch=choice(api,side,'',CH.map(c=>({t:c.n,v:c.k})),v=>{const c=CH.find(x=>x.k===v);lastK=v;if(v==='boil')boiled=true;apply(c);
    if(!api._chain&&lastK!=='warm'){api._chain=1;wait(api,900,chain);}});
  const cool=api.btn(side,'❄️ קררו חזרה ל-37',()=>{if(!lastK)return;const c=CH.find(x=>x.k===lastK);
    if(c.rev&&!boiled){apply({k:'ok',shape:'ok',rate:.75,txt:'הקשרים נוצרו מחדש, והאנזים חזר לפעול: השינוי היה הפיך.'});}
    else{info.className='box r';info.innerHTML='האנזים <b>לא</b> חזר לפעול. אחרי דנטורציה (או מוטציה) המבנה לא חוזר.';}});
  function chain(){const w=api.el('div','chainb');w.innerHTML='<div class="pq">🔗 לחצו על החוליות לפי הסדר, מהסיבה לתוצאה:</div>';const row=api.el('div','popts'),out=api.el('div','chout');w.append(out,row);side.appendChild(w);let i=0;
    shuffle(CHAIN.map((t,k)=>({t,k}))).forEach(o=>{const b=api.el('button','b',o.t);b.onclick=e=>{e.stopPropagation();b.blur();
      if(o.k===i){b.disabled=true;b.style.display='none';out.insertAdjacentHTML('beforeend',(i?' ← ':'')+`<b>${o.t}</b>`);i++;if(i===CHAIN.length){const o2=side.querySelector('.box.chx');if(o2)o2.remove();out.insertAdjacentHTML('beforeend','.');api.box(side,'✅ זו השרשרת. כתבו אותה במחברת, והשתמשו בה בכל שאלה על שינוי בתנאים.','g');
        ask(api,side,'אחרי <b>רתיחה</b> מקררים את האנזים. האם יחזור לפעול?',[{t:'לא',ok:true,why:'דנטורציה ברתיחה היא בלתי הפיכה, כמו בביצה מבושלת.'},{t:'כן, כמו בקירור מחום מתון',why:'בחום מתון המבנה לא נהרס. ברתיחה כן.'}]);}}
      else{b.classList.add('no');setTimeout(()=>b.classList.remove('no'),600);const old=side.querySelector('.box.chx');if(old)old.remove();api.box(side,'❌ לא נכון. איזו חוליה באה עכשיו? נסו שוב.','r chx');}};row.appendChild(b);});}
  if(api.c==='q71'){wait(api,300,()=>{ch.set('hot');lastK='hot';apply(CH[1]);});}
 }});

/* ============================ אנזים ומעכב בתלת-ממד ============================ */
Kit.lab('site3d',{t:'🧊 אתר פעיל בתלת-ממד',sub:'גררו כדי לסובב. הכניסו מצע, ונסו את שני סוגי המעכבים: תחרותי, שנכנס לאתר הפעיל עצמו, ולא תחרותי, שנקשר מאחור ומשנה את צורת השקע.',how:['סובבו','הכניסו מצע','נסו את שני המעכבים'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'-400 -300 800 600','labsvg spin3');sv.style.background='#0b1220';sv.style.borderRadius='18px';
  const g=S('g',{},sv);let rx=-.25,ry=.6,auto=true,pocket=1,subZ=0,subOn=0,inhOn=0,compOn=0,compZ=1;
  /* כדור נקודות עם שקע בכיוון x שלילי */
  const P=[];const n=300;for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.399963;P.push({x:Math.cos(a)*r,y,z:Math.sin(a)*r});}
  function pts(){const out=[];P.forEach(p=>{const d=Math.hypot(p.x+1,p.y,p.z);let x=p.x,y=p.y,z=p.z;const w=.62*pocket;
      if(d<w+.08){const k=(w+.08-d)/(w+.08);x+=k*.9*pocket;}
      if(pocket<1&&d<.9){const s=(1-pocket)*.55*(1-d/.9);y*=1-s;z*=1-s;}
      out.push({x:x*150,y:y*150,z:z*150,c:d<w+.15?'#f97316':'#fde68a',r:d<w+.15?11:9});});
    if(subOn)out.push({x:(-80-subZ*220),y:0,z:0,c:'#dc2626',r:30,lab:'מצע'});
    if(compOn)out.push({x:(-80-compZ*220),y:0,z:0,c:'#f472b6',r:28,lab:'מעכב תחרותי'});
    if(inhOn)out.push({x:150,y:20,z:-10,c:'#a855f7',r:28,lab:'מעכב לא תחרותי'});return out;}
  const info=api.box(side,'השקע הכתום הוא <b>האתר הפעיל</b>.','');
  const row=api.el('div','gorow');side.appendChild(row);
  const blocked=()=>compOn&&compZ<.2;
  goBtn(api,row,'🔴 הכניסו מצע',()=>{subOn=1;subZ=1;const ok=pocket>.8&&!blocked();tween(api,1200,p=>{subZ=1-p*(ok?1:blocked()?.1:.25);},()=>{info.className='box '+(ok?'g':'r');
    info.innerHTML=ok?'✅ המצע נכנס לשקע: התאמה מרחבית.':blocked()?'❌ האתר הפעיל <b>תפוס</b> על ידי המעכב התחרותי, והמצע לא נכנס.':'❌ השקע התעוות, והמצע לא נכנס עד הסוף.';});});
  goBtn(api,row,'🩷 מעכב תחרותי',()=>{compOn=1;compZ=1;tween(api,1300,p=>{compZ=1-p;if(subOn)subZ=Math.max(subZ,.9*p);},()=>{info.className='box y';
    info.innerHTML='המעכב התחרותי <b>דומה למצע</b>, ונכנס <b>לאתר הפעיל עצמו</b>. כל עוד הוא שם, המצע לא יכול להיכנס. הוא נקשר ומשתחרר, ולכן כשיש הרבה מצע, הסיכוי שהמצע יתפוס את האתר גדל.';});});
  goBtn(api,row,'🟣 מעכב לא תחרותי',()=>{inhOn=1;compOn=0;tween(api,1300,p=>{pocket=1-.6*p;if(subOn)subZ=.75*p;},()=>{info.className='box y';info.innerHTML='המעכב נקשר <b>מאחור</b>, רחוק מהאתר הפעיל, אבל השקע התכווץ והמצע נדחק החוצה. כך "מקום אחר" פוגע באתר הפעיל.';});});
  api.btn(row,'↺ מההתחלה',()=>{pocket=1;subOn=0;inhOn=0;compOn=0;compZ=1;info.className='box';info.innerHTML='השקע הכתום הוא <b>האתר הפעיל</b>.';row.querySelectorAll('.go').forEach(b=>{b.disabled=false;delete b.dataset.used;});});
  let drag=null;sv.onpointerdown=e=>{e.stopPropagation();drag={x:e.clientX,y:e.clientY,rx,ry};auto=false;sv.setPointerCapture(e.pointerId);};
  sv.onpointermove=e=>{if(!drag)return;ry=drag.ry+(e.clientX-drag.x)/120;rx=drag.rx+(e.clientY-drag.y)/120;};sv.onpointerup=()=>{drag=null;};sv.onclick=e=>e.stopPropagation();
  api.frame(dt=>{if(auto)ry+=dt*.4;const cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx);
    const Q=pts().map(p=>{let x=p.x*cy+p.z*sy,z=-p.x*sy+p.z*cy,y=p.y*cx-z*sx;z=p.y*sx+z*cx;const k=600/(600+z);return Object.assign({},p,{X:x*k*1.3,Y:y*k*1.3,Z:z,k});});
    let h='';Q.sort((a,b)=>b.Z-a.Z).forEach(p=>{const r=(p.r||9)*p.k;h+=`<circle cx="${p.X.toFixed(1)}" cy="${p.Y.toFixed(1)}" r="${r.toFixed(1)}" fill="${p.c}" stroke="#0f172a" stroke-width="1.5" opacity="${(.5+.5*clamp(1-p.Z/220,0,1)).toFixed(2)}"/>`;
      if(p.lab)h+=`<text x="${p.X.toFixed(1)}" y="${(p.Y-r-8).toFixed(1)}" font-size="24" font-weight="800" fill="#fff" text-anchor="middle">${p.lab}</text>`;});g.innerHTML=h;});
 }});

/* ============================ האנזים הזהוב (33, 34, 41) ============================ */
/* סעיף 32: אחרי שרואים שהאנזים לא נגמר, משווים מעט מצע מול הרבה מצע (מחזורים ב-10 שניות), ואפשר גם פי 2 אנזים. */
const ENZ_D='M0-30C24-30 34-15 34 0C34 16 24 30 0 30C-18 30-28 20-30 10L-14 10L-14-10L-30-10C-28-20-18-30 0-30z';
const ENZ_BENT='M0-30C24-30 34-15 34 0C34 16 24 30 0 30C-18 30-28 20-30 10L-20 4L-14-4L-22-12L-30-10C-28-20-18-30 0-30z';
Kit.lab('golden',{t:'⭐ עקבו אחרי האנזים הזהוב',sub:'שישה אנזימים ומולקולות מצע. אחד האנזימים מסומן בזהב. מה קורה לו אחרי כל מחזור? ומה קורה למספר המחזורים כשיש יותר מצע?',
 how:['נבאו','עקבו אחרי הזהוב','השוו: מעט מצע מול הרבה מצע'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');sv.onclick=e=>e.stopPropagation();
  S('rect',{x:10,y:10,width:800,height:440,rx:24,fill:'#f0f9ff',stroke:'#bae6fd','stroke-width':4},sv);
  const cnt=S('g',{},sv);
  const cT=[['מצע','#b91c1c',690],['תוצר','#15803d',470],['אנזים','#1e3a8a',250],['מחזורים של הזהוב','#7c3aed',60]].map(([n,c,x])=>{T(cnt,x+60,488,n,24,{fill:c,w:800});return T(cnt,x+60,530,'',34,{fill:c,ltr:true,w:800});});
  let E=[],Sb=[],Pr=[],run=false,ended=false,meas=null,keep=0,clk=0,cyc=[],freeKeep=0,rateEl=null;const res=[];
  const R=()=>Math.random();
  const mkE=(gold)=>({x:100+R()*620,y:60+R()*340,vx:(R()-.5)*90,vy:(R()-.5)*90,busy:0,gold,cyc:0});
  for(let i=0;i<6;i++)E.push(mkE(i===0));
  function addSub(n){for(let i=0;i<n;i++)Sb.push({x:40+R()*740,y:40+R()*380,vx:(R()-.5)*40,vy:(R()-.5)*40});}
  addSub(20);
  const lay=S('g',{},sv);
  function draw(){let h='';Sb.forEach(s=>h+=`<rect x="${(s.x-11).toFixed(0)}" y="${(s.y-11).toFixed(0)}" width="22" height="22" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>`);
    Pr.forEach(s=>h+=`<circle cx="${s.x.toFixed(0)}" cy="${s.y.toFixed(0)}" r="9" fill="#16a34a" stroke="#14532d" stroke-width="2"/>`);
    E.forEach(e=>{h+=`<path transform="translate(${e.x.toFixed(0)} ${e.y.toFixed(0)})" d="${ENZ_D}" fill="${e.gold?'#fbbf24':'#93c5fd'}" stroke="${e.gold?'#92400e':'#1e3a8a'}" stroke-width="${e.gold?5:3}"/>`;
      if(e.busy>0)h+=`<rect x="${(e.x-34).toFixed(0)}" y="${(e.y-11).toFixed(0)}" width="22" height="22" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>`;
      if(e.gold)h+=`<text x="${e.x.toFixed(0)}" y="${(e.y-38).toFixed(0)}" font-size="26" text-anchor="middle">⭐</text>`;});
    if(meas)h+=`<text x="410" y="50" font-size="28" font-weight="800" text-anchor="middle" fill="#0f172a">⏱️ ${Math.max(0,10-meas.t).toFixed(1)} שניות</text>`;
    lay.innerHTML=h;cT[0].textContent=Sb.length+E.filter(e=>e.busy>0).length;cT[1].textContent=Pr.length;cT[2].textContent=E.length;cT[3].textContent=E[0].cyc;
    if(rateEl&&clk>0){const w=Math.min(5,clk);rateEl.innerHTML='⚡ קצב: <b>'+(cyc.filter(c=>c>clk-5).length/w).toFixed(1)+'</b> מחזורים בשנייה, בכל האנזימים יחד.';}}
  draw();
  const info=api.box(side,'','');info.style.display='none';
  ask(api,side,'בהתחלה יש 6 אנזימים. אחרי שכל 20 מולקולות המצע יפורקו, כמה אנזימים יהיו?',
   [{t:'6',ok:true,why:'בואו נראה את זה קורה.'},{t:'0',why:'האם האנזים "נבלע" בתגובה?'},{t:'פחות מ-6',why:'מה קורה לאנזים אחרי שהוא משחרר את התוצרים?'},{t:'יותר מ-6',why:'האם תגובה יוצרת אנזים?'}],()=>{go.disabled=false;});
  const row=api.el('div','gorow');side.appendChild(row);
  const go=goBtn(api,row,'▶ הפעילו',()=>{run=true;info.style.display='';info.className='box';info.innerHTML='עקבו אחרי ⭐: נקשר למצע, מפרק אותו, משחרר שני תוצרים, וחוזר להיות פנוי.';});
  const fr=api.el('div','');side.appendChild(fr);
  api.box(fr,'<b>🎛️ שנו כל דבר, בכל רגע.</b> אפשר להפעיל גם בלי לענות על השאלה.','');
  rateEl=api.box(fr,'⚡ קצב: יופיע אחרי ההפעלה.','y');
  const f1=api.el('div','gorow');fr.appendChild(f1);const f2=api.el('div','gorow');fr.appendChild(f2);
  const revive=()=>{if(ended){run=true;ended=false;}};
  const addS=d=>{if(freeKeep)freeKeep=Math.max(0,freeKeep+d);if(d>0)addSub(d);else Sb.splice(0,-d);revive();draw();};
  api.btn(f1,'➕ מצע',()=>addS(8));api.btn(f1,'➖ מצע',()=>addS(-8));
  api.btn(f1,'➕ אנזים',()=>{if(E.length<14){E.push(mkE(false));revive();draw();}});
  api.btn(f1,'➖ אנזים',()=>{if(E.length>1){E.pop();draw();}});
  const kb=api.btn(f2,'♾️ מצע קבוע',()=>{freeKeep=freeKeep?0:Math.max(Sb.length,12);kb.classList.toggle('on',!!freeKeep);revive();});
  api.btn(f2,'⏯️ עצירה והמשך',()=>{if(!ended)run=!run;});
  api.btn(f2,'🔄 מההתחלה',()=>{E=[];for(let i=0;i<6;i++)E.push(mkE(i===0));Sb=[];Pr=[];addSub(20);cyc=[];clk=0;run=false;ended=false;meas=null;freeKeep=0;kb.classList.remove('on');ebtn.classList.remove('on');info.style.display='none';rateEl.innerHTML='⚡ קצב: יופיע אחרי ההפעלה.';draw();});
  side.insertBefore(fr,side.firstChild);side.insertBefore(row,fr.nextSibling);
  const cmp=api.el('div','');side.appendChild(cmp);
  const rbox=api.box(cmp,'<b>מה קורה למספר המחזורים כשיש יותר מצע?</b><br>בחרו כמות מצע, וספרו כמה מחזורים עוברים כל האנזימים ב-10 שניות. בזמן המדידה כמות המצע נשמרת קבועה.','');
  const crow=api.el('div','gorow');cmp.appendChild(crow);
  const LV=[[8,'🔴 מעט מצע'],[30,'🔴🔴 הרבה מצע'],[120,'🔴🔴🔴 המון מצע']];
  LV.forEach(([n,lab])=>api.btn(crow,lab,()=>startMeas(n,lab)));
  const ebtn=api.btn(crow,'⚙️ פי 2 אנזים',()=>{if(meas)return;const two=E.length===6;if(two){for(let i=0;i<6;i++)E.push(mkE(false));}else E=E.slice(0,6);ebtn.classList.toggle('on',two);draw();});
  const rl=api.el('div','box');rl.style.display='none';cmp.appendChild(rl);
  function startMeas(n,lab){if(meas)return;Sb=[];Pr=[];E.forEach(e=>{e.busy=0;e.cyc0=e.cyc;});keep=n;addSub(n);meas={t:0,n,lab:lab.replace(/^\S+ /,''),ne:E.length};run=true;ended=true;
    rbox.className='box';rbox.innerHTML=`מודדים: <b>${meas.lab}</b>, ${E.length} אנזימים...`;}
  function endMeas(){const cyc=E.reduce((s,e)=>s+e.cyc-e.cyc0,0);res.push([meas.lab,meas.ne,cyc,meas.n]);meas=null;run=false;
    rl.style.display='';rl.innerHTML='<b>מחזורים ב-10 שניות:</b><br>'+res.map(r=>`${r[0]}, ${r[1]} אנזימים: <b>${r[2]}</b>`).join('<br>');
    rbox.innerHTML='נמדד. נסו כמות אחרת של מצע, והשוו.';
    const few=res.find(r=>r[3]===8&&r[1]===6),many=res.find(r=>r[3]>=30&&r[1]===6);
    if(few&&many&&!api._msg){api._msg=1;api.box(cmp,'⭐ <b>שימו לב:</b> ככל שיש יותר מצע, יש יותר התנגשויות אנזים-מצע, ולכן נוצר יותר תוצר בכל שנייה. זה נכון עד שכל האנזימים תפוסים כל הזמן: אז עוד מצע כבר לא מוסיף.','y big');}
    if(res.some(r=>r[1]===12)&&!api._msg2){api._msg2=1;api.box(cmp,'⚙️ <b>ופי 2 אנזים?</b> יותר אנזימים פוגשים יותר מצע בכל שנייה, ולכן המצע מתפרק מהר יותר. כמות התוצר הסופית תלויה רק בכמות המצע.','g');}}
  api.frame(dt=>{if(!run)return;clk+=dt;if(freeKeep&&Sb.length<freeKeep)addSub(freeKeep-Sb.length);const W=800,H=440;
    E.forEach(e=>{if(e.busy>0){e.busy-=dt;if(e.busy<=0){Pr.push({x:e.x-30,y:e.y-14,vx:-30,vy:-20,a:0},{x:e.x-30,y:e.y+14,vx:-30,vy:20,a:0});e.cyc++;cyc.push(clk);e.vx=(R()-.5)*90;e.vy=(R()-.5)*90;}return;}
      e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.x<50||e.x>W-30)e.vx*=-1;if(e.y<50||e.y>H-20)e.vy*=-1;
      for(let i=0;i<Sb.length;i++){const s=Sb[i];if(Math.hypot(s.x-(e.x-24),s.y-e.y)<34){Sb.splice(i,1);e.busy=e.gold?1.1:.8;break;}}
      e.vx+=(R()-.5)*40*dt;e.vy+=(R()-.5)*40*dt;});
    [Sb,Pr].forEach(A=>A.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.x<25||s.x>W-5)s.vx*=-1;if(s.y<25||s.y>H)s.vy*=-1;}));
    if(meas){meas.t+=dt;if(Sb.length<keep)addSub(keep-Sb.length);if(Pr.length>60)Pr.splice(0,Pr.length-60);if(meas.t>=10)endMeas();}
    draw();
    if(!ended&&Sb.length===0&&E.every(e=>e.busy<=0)){ended=true;run=false;info.className='box g';
      info.innerHTML=`✅ המצע נגמר. נוצרו ${Pr.length} תוצרים, ו<b>עדיין יש ${E.length} אנזימים</b>. הזהוב לבדו עבר ${E[0].cyc} מחזורים, ונשאר בדיוק כמו שהיה.`;
      if(!api._q2){api._q2=1;ask(api,side,'התגובה נעצרה. מה צריך להוסיף כדי לקבל עוד תוצר?',[{t:'עוד מצע',ok:true,why:'האנזימים פנויים ומחכים למצע.'},{t:'עוד אנזים',why:'יש 6 אנזימים פנויים. מה חסר להם?'}],()=>{side.appendChild(cmp);});}}});
 }});
/* ============================ מבחנת הקטלאז: מעבדה מרכזית א (27, 38, 41) ============================ */
/* סעיף 24: "עוד קטלאז" פעיל מההתחלה. בלי מי חמצן מופיע הסבר. "ריצה חדשה" שומרת את הריצה הקודמת בגרף (מקווקו) להשוואה. */
Kit.lab('catalase',{t:'🧪 מבחנת הקטלאז',sub:'קטלאז (מחתיכת כבד) מפרק מי חמצן: 2H₂O₂ ← 2H₂O + O₂. סופרים בועות חמצן, ומשרטטים גרף של מצע, תוצר ואנזים.',
 how:['הוסיפו מי חמצן','הוסיפו קטלאז בכל רגע','ריצה חדשה: השוו'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');sv.onclick=e=>e.stopPropagation();
  S('path',{d:'M90 60V420C90 470 210 470 210 420V60',fill:'#f8fafc',stroke:'#334155','stroke-width':5},sv);
  const liq=S('path',{d:'M94 200V420C94 464 206 464 206 420V200z',fill:'#e0f2fe'},sv);
  S('path',{d:'M110 420c10-24 70-30 84 0c-8 22-70 24-84 0z',fill:'#7f1d1d'},sv);
  const foam=S('g',{},sv);T(sv,150,40,'מבחנה',24,{fill:'#334155'});const eT=T(sv,150,92,'',24,{fill:'#1e3a8a',w:800});
  const A=axes(sv,320,60,440,330,'זמן','כמות',{fs:24});
  const ghost=S('g',{opacity:.4},sv),gp=S('g',{},sv);const legend=[['מצע (מי חמצן)','#dc2626'],['תוצר (חמצן)','#16a34a'],['אנזים (קטלאז)','#2563eb']];
  legend.forEach(([n,c],i)=>{S('rect',{x:725-i*200,y:478,width:30,height:8,rx:4,fill:c},sv);T(sv,715-i*200,490,n,24,{fill:c,a:'start'});});
  const gl=T(sv,540,525,'',22,{fill:'#475569'});
  let s=0,p=0,e=1,t=0,run=false,hist=[],stage=0,old=null;const Tmax=60;
  const info=api.box(side,'במבחנה יש חתיכת כבד (קטלאז), עדיין בלי מי חמצן. אפשר להוסיף מי חמצן או עוד קטלאז, בכל רגע.','');
  const row=api.el('div','gorow');side.appendChild(row);
  const level=()=>liq.setAttribute('d',`M94 ${s>.01?140:200}V420C94 464 206 464 206 420V${s>.01?140:200}z`);
  api.btn(row,'💧 מי חמצן',()=>{s=Math.min(1.2,s+.6);run=true;level();if(stage===1)check('s');});
  api.btn(row,'🟤 עוד קטלאז',()=>{e+=1;eT.textContent=`קטלאז: פי ${e}`;
    if(stage===1){check('e');return;}
    if(s<.01){info.className='box y';info.innerHTML='🟤 הוספתם קטלאז, אבל <b>אין מי חמצן</b> במבחנה, ולכן לאנזים אין מה לפרק. אין בועות.';}
    else{info.className='box';info.innerHTML='🟤 הוספתם קטלאז באמצע התגובה: יותר אתרים פעילים, יותר בועות בכל שנייה, והקו של התוצר <b>תלול יותר</b>.';}});
  api.btn(row,'↺ ריצה חדשה (משווים לקודמת)',()=>{if(!hist.length)return;old=hist;s=0;p=0;e=1;t=0;hist=[];run=false;level();foam.innerHTML='';eT.textContent='';if(stage<3)stage=3;
    drawRun(ghost,old,'6 6');gp.innerHTML='';gl.textContent='מקווקו: הריצה הקודמת';
    info.className='box';info.innerHTML='הריצה הקודמת נשמרה בגרף (מקווקו). נסו עכשיו מי חמצן ועוד קטלאז, והשוו: תלול יותר? כמה תוצר בסוף?';});
  function check(k){if(k==='s'){info.className='box g';info.innerHTML='✅ הבועות חזרו! המצע נגמר קודם, והאנזים חיכה. <b>אנזים לא נגמר בתגובה.</b>';stage=2;
      ask(api,side,'ומה יקרה אם נוסיף רק עוד קטלאז, בלי מי חמצן?',[{t:'כמעט לא יהיו בועות',ok:true,why:'אין מצע לפרק. נסו בעצמכם אחרי שהבועות ייגמרו.'},{t:'הרבה בועות',why:'מה הקטלאז מפרק?'}]);}
    else{info.className='box r';info.innerHTML='❌ הוספתם אנזים, אבל לא חזרו בועות: אין מי חמצן לפרק. נסו שוב.';}}
  function drawRun(g,H,dash){g.innerHTML='';const mx=2;
    [[1,'#dc2626'],[2,'#16a34a'],[3,'#2563eb']].forEach(([k,c])=>{let d='';H.forEach((h,i)=>{d+=(i?'L':'M')+A.X(h[0]/Tmax).toFixed(1)+' '+A.Y(Math.min(1.02,(k===3?h[3]*.2:h[k])/mx)).toFixed(1);});
      const e=S('path',{d,fill:'none',stroke:c,'stroke-width':5,'stroke-linejoin':'round'},g);if(dash)e.setAttribute('stroke-dasharray',dash);});}
  api.frame(dt=>{if(!run)return;t+=dt*2;const rate=Math.min(.3,.9*e*s/(.25+s))*dt*.3;s=Math.max(0,s-rate);p+=rate;if(s<=.01)level();
    if(Math.random()<rate*260){const b=S('circle',{cx:110+Math.random()*80,cy:410,r:4+Math.random()*5,fill:'#fff',stroke:'#0284c7','stroke-width':2},foam);b._v=80+Math.random()*60;}
    [...foam.children].forEach(b=>{const y=+b.getAttribute('cy')-b._v*dt;b.setAttribute('cy',y);if(y<150)b.remove();});
    if(t<Tmax){hist.push([t,s,p,e]);drawRun(gp,hist);}
    if(stage===0&&s<.01&&p>.5){stage=1;info.className='box y';info.innerHTML='הבועות נעצרו.';
      ask(api,side,'הבועות נעצרו. מה נוסיף כדי לחדש אותן?',[{t:'עוד מי חמצן',ok:true,why:'בדקו: לחצו "מי חמצן".'},{t:'עוד קטלאז',why:'האם האנזים נגמר? בדקו בגרף את הקו הכחול.'},{t:'מים',why:'מים הם תוצר, לא מצע.'}]);}
    if(t>=Tmax&&!api._end){api._end=1;api.box(side,'<b>בגרף:</b> המצע יורד, התוצר עולה, ו<b>כמות האנזים לא משתנה</b> (אלא אם הוספתם בעצמכם). עכשיו לחצו "ריצה חדשה", הוסיפו מי חמצן ופי 2 קטלאז, והשוו: השיפוע תלול יותר, וכמות התוצר בסוף זהה.','g');}});
 }});
/* ============================ כדור וגבעה: אנרגיית השפעול (35, q75) ============================ */
Kit.lab('hill',{t:'⛰️ אנרגיית השפעול',sub:'כדי שתגובה תתחיל צריך "לדחוף את הכדור מעל הגבעה". מה האנזים משנה, ומה לא?',
 how:['נבאו','דחפו בלי אנזים','דחפו עם אנזים'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');let enz=false;
  const hp=h=>`M40 300C140 300 200 300 260 ${300-h}C320 ${300-h} 360 ${300-h} 420 ${300-h*.6}C480 420 560 420 780 420`;
  const path=S('path',{d:hp(220),fill:'none',stroke:'#a16207','stroke-width':8},sv);
  const ball=S('circle',{cx:60,cy:280,r:20,fill:'#7c3aed',stroke:'#3b0764','stroke-width':3},sv);
  const br=S('g',{},sv);
  function brackets(){br.innerHTML='';const h=enz?90:220;S('path',{d:`M60 300H300M300 300V${300-h}`,stroke:'#dc2626','stroke-width':4,'stroke-dasharray':'8 6'},br);T(br,160,300-h-18,'אנרגיית שפעול',26,{fill:'#dc2626'});
    S('path',{d:'M700 300V420',stroke:'#16a34a','stroke-width':4},br);S('path',{d:'M690 300H720',stroke:'#16a34a','stroke-width':4},br);T(br,700,280,'אנרגיה נטו',26,{fill:'#15803d'});
    T(br,150,470,enz?'עם אנזים: הגבעה נמוכה':'בלי אנזים: הגבעה גבוהה',28,{fill:'#334155'});}
  brackets();
  const info=api.box(side,'','');info.style.display='none';
  let push=null;
  ask(api,side,'אנזים מוריד את הגבעה. האם הוא משנה גם את כמות האנרגיה נטו שמשתחררת בסוף?',
   [{t:'לא, היא נשארת אותו דבר',ok:true,why:'נקודת ההתחלה ונקודת הסוף לא זזות. משתנה רק הדרך.'},{t:'כן, משתחררת יותר אנרגיה',why:'התחלה וסוף זהים.'},{t:'כן, משתחררת פחות',why:'התחלה וסוף זהים.'}],()=>{side.appendChild(ctl);});
  const ctl=api.el('div','');
  const en=choice(api,ctl,'',[{t:'בלי אנזים',v:'0'},{t:'עם אנזים',v:'1'}],v=>{enz=v==='1';path.setAttribute('d',hp(enz?90:220));brackets();ball.setAttribute('cx',60);ball.setAttribute('cy',280);});en.set('0');ctl.remove();
  push=slider(api,ctl,'💪 כוח הדחיפה',0,100,1,30,v=>v+'%',()=>{});
  api.btn(ctl,'▶ דחפו',()=>{const need=enz?42:100,f=+push.value;const L=path.getTotalLength();const goal=f>=need?L:L*(.18+.17*f/100);
    let a=0;tween(api,1400,p=>{const k=f>=need?p:Math.sin(p*Math.PI)*1;const pt=path.getPointAtLength(Math.min(goal,goal*k));ball.setAttribute('cx',pt.x);ball.setAttribute('cy',pt.y-20);},()=>{
      info.style.display='';if(f>=need){info.className='box g';info.innerHTML='✅ הכדור עבר את הגבעה, והתגובה התרחשה.'+(enz?' עם אנזים הספיקה דחיפה קטנה.':'');}
      else{info.className='box r';info.innerHTML='הכדור לא עבר את הגבעה וחזר. '+(enz?'':'נסו עם אנזים, או דחיפה חזקה יותר.');ball.setAttribute('cx',60);ball.setAttribute('cy',280);}});});
 }});

/* ============================ מסלול הלקטוז (40) ============================ */
Kit.lab('lactose',{t:'🥛 מסלול הלקטוז',sub:'שתיתם כוס חלב. מה קורה ללקטוז לאורך מערכת העיכול, עם האנזים לקטאז ובלעדיו?',
 how:['בחרו: עם לקטאז או בלי','צפו במסלול','ענו'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');let has=true,run=false;
  const ST=[[100,80,'פה'],[200,190,'קיבה'],[420,290,'מעי דק'],[650,330,'מעי גס']];
  S('path',{d:'M100 80C120 140 170 160 200 190C260 250 330 240 420 290C500 330 560 300 650 330C700 350 720 400 720 470',fill:'none',stroke:'#fecaca','stroke-width':46,'stroke-linecap':'round'},sv);
  const route=S('path',{d:'M100 80C120 140 170 160 200 190C260 250 330 240 420 290C500 330 560 300 650 330C700 350 720 400 720 470',fill:'none',stroke:'#f87171','stroke-width':4,'stroke-dasharray':'6 8'},sv);
  ST.forEach(([x,y,n])=>chip(sv,x+ (n==='מעי גס'?-10:0),y-50,n,'#fff','#9f1239',24));
  const lacT=S('g',{opacity:0},sv);chip(lacT,420,380,'לקטאז ✂️','#dbeafe','#1d4ed8',24);
  const parts=S('g',{},sv);const msg=T(sv,410,510,'',26,{fill:'#334155'});
  const info=api.box(side,'','');info.style.display='none';
  const c=choice(api,side,'',[{t:'✅ יש לקטאז',v:'1'},{t:'❌ אין לקטאז',v:'0'}],v=>{has=v==='1';lacT.setAttribute('opacity',has?1:.25);});c.set('1');lacT.setAttribute('opacity',1);
  api.btn(side,'▶ שתו חלב',()=>{if(run)return;run=true;parts.innerHTML='';msg.textContent='';const L=route.getTotalLength();const ms=[];
    for(let i=0;i<8;i++){const g=S('g',{},parts);S('rect',{x:-14,y:-10,width:28,height:20,rx:5,fill:'#f59e0b',stroke:'#92400e','stroke-width':2},g);ms.push(g);}
    let t=0;api.frame(dt=>{t+=dt*.25;ms.forEach((g,i)=>{const q=clamp(t-i*.03,0,1);const stopAt=has?.56:1;const pt=route.getPointAtLength(L*Math.min(q,stopAt));g.setAttribute('transform',`translate(${pt.x},${pt.y})`);
        if(has&&q>=.56&&!g._d){g._d=1;g.innerHTML='<circle r="8" cx="-9" fill="#16a34a"/><circle r="8" cx="9" fill="#0ea5e9"/>';tween(api,800,p=>g.style.opacity=1-p);}});
      if(t>1.3){run=false;info.style.display='';
        if(has){info.className='box g';info.innerHTML='במעי הדק הלקטאז פירק את הלקטוז לגלוקוז ולגלקטוז, והם נספגו לדם. הכול בסדר.';msg.textContent='';}
        else{info.className='box r';info.innerHTML='הלקטוז הגיע למעי הגס בלי פירוק. שם חיידקים מפרקים אותו (תסיסה): נוצרים <b>גזים</b> וחומצות. הלקטוז והחומצות מושכים <b>מים</b> למעי באוסמוזה. מכאן: נפיחות, כאבים ושלשול.';msg.textContent='💨💨 גזים ומים במעי הגס';
          if(!api._q){api._q=1;ask(api,side,'מה עוזר לאדם עם אי-סבילות ללקטוז?',[{t:'כדור לקטאז עם החלב, או חלב דל לקטוז',ok:true,why:'כך הלקטוז מפורק לפני שהוא מגיע למעי הגס.'},{t:'לשתות יותר חלב כדי "להתרגל"',why:'בלי האנזים, יותר לקטוז הוא יותר תסיסה.'},{t:'לשתות חלב חם',why:'חום לא מפרק לקטוז.'}]);}}
        return false;}});});
 }});

/* ============================ מעכבים: מודדים בעצמנו (סעיפים 43 + 61, ו-q76) ============================ */
/* שפה של האנזים הזהוב: אנזימים, מצע ומעכבים נעים ומתנגשים. מצע ב-10% בכל צעד, מדידת נקודה (כמו במפעל), ו"סיימתי" מצייר את העקומות ומסביר. */
Kit.lab('parking',{t:'🅿️ מעכבים: מודדים בעצמנו',sub:'האתר הפעיל הוא "חניה". מעכב תחרותי מתחרה במצע על החניה. מעכב לא תחרותי נקשר מאחור ומעקם אותה. מה קורה כשמעלים את ריכוז המצע?',
 how:['בחרו מצב','מצע +10%, מדדו נקודה','סיימתי: משווים'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 560','labsvg');sv.onclick=e=>e.stopPropagation();
  const COL={none:'#2563eb',comp:'#dc2626',non:'#7e22ce'},NAME={none:'בלי מעכב',comp:'מעכב תחרותי',non:'מעכב לא תחרותי'};
  /* מודל: S יחסי (10%..100% → 0.3..3). תחרותי: Km גדל פי 3 (המצע "מנצח" בריכוז גבוה). לא תחרותי: חצי מהאנזימים מחוץ לפעולה */
  const rate=(k,s,ne)=>{const S0=s*3,K=k==='comp'?.75:.25;return (ne/6)*(k==='non'?.5:1)*S0/(K+S0);};
  S('rect',{x:10,y:10,width:800,height:240,rx:22,fill:'#f0f9ff',stroke:'#bae6fd','stroke-width':4},sv);
  const lay=S('g',{},sv);
  const lg=S('g',{},sv);[[0,'מצע','#dc2626','r'],[1,'מעכב תחרותי','#f472b6','r'],[2,'מעכב לא תחרותי','#a855f7','c'],[3,'תוצר','#16a34a','c']].forEach(([i,n,c,sh])=>{const x=760-i*190;
    if(sh==='r')S('rect',{x:x-11,y:260,width:20,height:20,rx:4,fill:c,stroke:'#0f172a','stroke-width':2},lg);else S('circle',{cx:x-1,cy:270,r:10,fill:c,stroke:'#0f172a','stroke-width':2},lg);T(lg,x-20,279,n,22,{a:'start',fill:'#1a2238',w:700});});
  const A=axes(sv,110,316,600,166,'ריכוז המצע','קצב',{fs:24,xo:34,yo:26});
  [[1,'100%']].forEach(([u,s])=>{S('path',{d:`M${A.X(u)} 482v8`,stroke:'#1e293b','stroke-width':3},A.g);T(A.g,A.X(u),508,s,22,{ltr:true});});
  const crvG=S('g',{},sv),ptG=S('g',{},sv);
  let mode='none',ne=6,s=.1,fin=false;const pts={};
  const R=()=>Math.random();let E=[],Sb=[],Ci=[],Ni=[],Pr=[];
  const mkE=()=>({x:70+R()*680,y:50+R()*170,vx:(R()-.5)*80,vy:(R()-.5)*80,st:'free',tm:0,non:false});
  const mkP=()=>({x:30+R()*760,y:30+R()*200,vx:(R()-.5)*50,vy:(R()-.5)*50});
  function reset(){E=[];for(let i=0;i<ne;i++)E.push(mkE());Ci=[];Ni=[];Pr=[];
    if(mode==='comp')for(let i=0;i<14;i++)Ci.push(mkP());if(mode==='non')for(let i=0;i<ne/2;i++)Ni.push(mkP());}
  reset();
  api.box(side,'בחרו מצב. העלו את המצע <b>10% בכל פעם</b> ומדדו נקודה. חזרו על זה בשלושת המצבים, ולחצו "סיימתי".','');
  const mc=choice(api,side,'',[{t:'בלי מעכב',v:'none'},{t:'⛔ תחרותי',v:'comp'},{t:'↪️ לא תחרותי',v:'non'}],v=>{mode=v;reset();});mc.set('none');
  const ec=choice(api,side,'האנזים:',[{t:'6 אנזימים',v:6},{t:'פי 2 (12)',v:12}],v=>{ne=+v;reset();});ec.set(6);
  const srow=api.el('div','gorow');side.appendChild(srow);const sval=api.el('span','sval');
  const setS=v=>{s=Math.round(clamp(v,.1,1)*10)/10;sval.innerHTML=`🔴 מצע: <b>${Math.round(s*100)}%</b>`;};
  api.btn(srow,'➖',()=>setS(s-.1));srow.appendChild(sval);api.btn(srow,'➕',()=>setS(s+.1));setS(.1);
  const brow=api.el('div','gorow');side.appendChild(brow);
  const res=api.box(side,'עוד לא מדדתם.','');
  const key=()=>mode+'|'+ne;let ymax=1;
  function redots(){ymax=Object.values(pts).some(c=>c._n===12)?2:1;Object.values(pts).forEach(c=>c.setAttribute('cy',A.Y(c._v/ymax)));}
  api.btn(brow,'📏 מדדו נקודה',()=>{if(fin)return;const v=rate(mode,s,ne),k=key()+'|'+s;if(pts[k])pts[k].remove();
    const c=A.dot(s,v,COL[mode],ne===12?11:9);c._v=v;c._n=ne;if(ne===12){c.setAttribute('fill','#fff');c.setAttribute('stroke',COL[mode]);c.setAttribute('stroke-width',4);}
    c.dataset.k=key();ptG.appendChild(c);pop(api,c);pts[k]=c;redots();res.className='box';res.innerHTML=`${NAME[mode]}, מצע ${Math.round(s*100)}%: <b>${Math.round(v*60)} תוצרים בדקה</b>.`;},'go');
  api.btn(brow,'✔ סיימתי',()=>{const cnt={};Object.values(pts).forEach(c=>cnt[c.dataset.k]=(cnt[c.dataset.k]||0)+1);
    const ready=Object.keys(cnt).filter(k=>cnt[k]>=4),modes=new Set(ready.map(k=>k.split('|')[0]));
    if(modes.size<3){const miss=['none','comp','non'].filter(m=>!modes.has(m)).map(m=>NAME[m]).join(', ');res.className='box y';res.innerHTML=`כדי להשוות, מדדו לפחות 4 נקודות בכל מצב. חסר: <b>${miss}</b>.`;return;}
    fin=true;crvG.innerHTML='';ready.forEach(k=>{const [m,n]=k.split('|');const p=A.path(u=>rate(m,u,+n)/ymax,COL[m],5,n==='12'?'10 7':null,.02,1);crvG.appendChild(p);drawIn(api,p,1300);
      const LP={none:[.2,-16],comp:[.55,30],non:[.85,-14]}[m],lb=T(crvG,A.X(LP[0]),A.Y(rate(m,LP[0],+n)/ymax)+LP[1],NAME[m]+(n==='12'?' (×2)':''),22,{fill:COL[m],w:800});pop(api,lb);});
    res.className='box';res.innerHTML='<b>מה רואים?</b><br>🔵 <b>בלי מעכב:</b> הקצב עולה ומתיישר. בעלייה המצע מגביל, ובמישור כל האנזימים תפוסים.<br>🔴 <b>תחרותי:</b> בריכוז מצע נמוך הקצב נמוך, אבל כשמוסיפים הרבה מצע, המצע "מנצח" בתחרות על האתר הפעיל, והקצב מתקרב לקצב בלי מעכב.<br>🟣 <b>לא תחרותי:</b> חלק מהאנזימים מעוותים ולא עובדים בכלל, ולכן גם הרבה מצע לא עוזר: המישור נמוך יותר.'+
      (ready.some(k=>k.endsWith('|12'))?'<br>⚙️ <b>פי 2 אנזים:</b> המישור גבוה יותר, כי במישור האנזים הוא הגורם המגביל.':'');});
  const NP=()=>Math.round(4+s*36);
  api.frame(dt=>{const W=800,H=240;
    while(Sb.length<NP())Sb.push(mkP());if(Sb.length>NP())Sb.length=NP();
    E.forEach(e=>{if(e.st!=='free'){e.tm-=dt;if(e.tm<=0){if(e.st==='sub')Pr.push({x:e.x-30,y:e.y-12,vx:-30,vy:-20,a:1.6},{x:e.x-30,y:e.y+12,vx:-30,vy:20,a:1.6});else if(e.st==='comp'){const c=mkP();c.x=e.x-40;c.y=e.y;Ci.push(c);}e.st='free';}return;}
      e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.x<50||e.x>W-30)e.vx*=-1;if(e.y<45||e.y>H-15)e.vy*=-1;e.vx+=(R()-.5)*40*dt;e.vy+=(R()-.5)*40*dt;
      if(!e.non)for(let i=0;i<Ni.length;i++){const q=Ni[i];if(Math.hypot(q.x-(e.x+30),q.y-(e.y+18))<26){Ni.splice(i,1);e.non=true;break;}}
      if(e.non)return;
      for(let i=0;i<Sb.length;i++){const q=Sb[i];if(Math.hypot(q.x-(e.x-24),q.y-e.y)<30){Sb.splice(i,1);e.st='sub';e.tm=.8;return;}}
      for(let i=0;i<Ci.length;i++){const q=Ci[i];if(Math.hypot(q.x-(e.x-24),q.y-e.y)<30){Ci.splice(i,1);e.st='comp';e.tm=1.4;return;}}});
    [Sb,Ci,Ni,Pr].forEach(L=>L.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.x<25||q.x>W-5)q.vx*=-1;if(q.y<25||q.y>H)q.vy*=-1;}));
    Pr.forEach(q=>q.a-=dt);Pr=Pr.filter(q=>q.a>0);
    let h='';Sb.forEach(q=>h+=`<rect x="${(q.x-11).toFixed(0)}" y="${(q.y-11).toFixed(0)}" width="22" height="22" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>`);
    Ci.forEach(q=>h+=`<rect x="${(q.x-11).toFixed(0)}" y="${(q.y-11).toFixed(0)}" width="22" height="22" rx="4" fill="#f472b6" stroke="#831843" stroke-width="2"/>`);
    Ni.forEach(q=>h+=`<circle cx="${q.x.toFixed(0)}" cy="${q.y.toFixed(0)}" r="11" fill="#a855f7" stroke="#3b0764" stroke-width="2"/>`);
    Pr.forEach(q=>h+=`<circle cx="${q.x.toFixed(0)}" cy="${q.y.toFixed(0)}" r="8" fill="#16a34a" stroke="#14532d" stroke-width="2" opacity="${Math.min(1,q.a).toFixed(2)}"/>`);
    E.forEach(e=>{h+=`<g transform="translate(${e.x.toFixed(0)} ${e.y.toFixed(0)})"><path d="${e.non?ENZ_BENT:ENZ_D}" fill="${e.non?'#fdba74':'#93c5fd'}" stroke="${e.non?'#9a3412':'#1e3a8a'}" stroke-width="3"/>`;
      if(e.st==='sub')h+='<rect x="-34" y="-11" width="22" height="22" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>';
      if(e.st==='comp')h+='<rect x="-34" y="-11" width="22" height="22" rx="4" fill="#f472b6" stroke="#831843" stroke-width="2"/>';
      if(e.non)h+='<circle cx="30" cy="18" r="11" fill="#a855f7" stroke="#3b0764" stroke-width="2"/>';h+='</g>';});
    lay.innerHTML=h;});
  if(api.c==='q76'){mc.set('comp');mode='comp';reset();api.box(side,'<b>שאלה 8:</b> מצע דומה מאוד, בכמות קטנה, מתנהג כמו מעכב תחרותי: התגובה ממשיכה, אבל לאט יותר.','y');}
 }});})();

;
/* חלבונים ואנזימים, מעבדות חלק 3: גרפים וגורם מגביל, והמחשות לשאלות החידון.
   graphs (+q74), ph, bakery, limiters, factory, whichgraph, detective; q69, q70, q72, q77, q78; q76 = parking. */
(function(){
'use strict';
if(!window.Kit||!window.__LH)return;
const {S,T,shuffle,clamp,tween,wait,pop,ask,goBtn,choice,slider,chip,moveG,axes,drawIn,M,enzymeShape}=window.__LH;
const L='⁦',R='⁩';
const sat=(K,v)=>u=>v*M.sat(u,K)/M.sat(1,K);
const tshape=u=>.9*M.temp(u*60);
const bell=(c,s)=>u=>.9*Math.exp(-Math.pow((u-c)/s,2)/2);
function svgPt(sv,e){const m=sv.getScreenCTM().inverse();return new DOMPoint(e.clientX,e.clientY).matrixTransform(m);}
function ticks(A,list,y){list.forEach(([u,s])=>{S('path',{d:`M${A.X(u)} ${y}v10`,stroke:'#1e293b','stroke-width':3},A.g);T(A.g,A.X(u),y+34,s,24,{ltr:true});});}
/* כרטיס HTML בתוך main */
function card(api,parent,html,cls){const d=api.el('div','lcardx'+(cls?' '+cls:''),html);parent.appendChild(d);return d;}

/* ============================ מעבדת הגרפים (48-63, q74) ============================ */
const FAC={
 temp:{n:'🌡️ טמפרטורה',xl:`טמפרטורה (${L}°C${R})`,fn:tshape,tk:[[0,'0'],[37/60,'37'],[1,'60']],
  segs:[[0,.5,'🔼 העלייה','החום מוסיף אנרגיית תנועה: המולקולות נעות מהר יותר, נפגשות יותר, ונוצרים יותר תצמידי אנזים-מצע. הקצב עולה.'],
        [.52,.68,'⭐ השיא','הטמפרטורה המיטבית (באנזימים של האדם, בערך 37 מעלות): הרבה מפגשים, והמבנה עדיין שלם.'],
        [.7,1,'🔽 הירידה','מעל האופטימום קשרי מימן נשברים (דנטורציה). האתר הפעיל משנה צורה, המצע לא נקשר, והקצב יורד מהר.']],
  q:['למה אחרי השיא הגרף יורד מהר יותר משעלה?',[{t:'דנטורציה הורסת את האתר הפעיל',ok:1,why:'זו לא רק האטה: האנזים מאבד את הצורה שלו.'},{t:'המצע נגמר',why:'כמות המצע זהה בכל הטמפרטורות.'},{t:'האנזים נצרך בתגובה',why:'אנזים לא נצרך בתגובה.'}]]},
 ph:{n:'🍋 pH',xl:`${L}pH${R}`,fn:u=>.9*M.ph(u*14,7,1.3),tk:[[0,'0'],[.5,'7'],[1,'14']],
  segs:[[0,.4,'🔼 מתקרבים לאופטימום','ככל שה-pH מתקרב לאופטימום, המטענים באתר הפעיל מתאימים יותר למצע, והקצב עולה.'],
        [.42,.58,'⭐ השיא','ה-pH המיטבי. לעמילאז מהרוק בערך 7, ולכל אנזים יש pH מיטבי משלו.'],
        [.6,1,'🔽 מתרחקים מהאופטימום','המטענים של הקבוצות הצדדיות משתנים, המבנה מתעוות, והאתר הפעיל לא מתאים יותר.']],
  q:['פפסין פועל בקיבה, ב-pH של 2. איך ייראה הגרף שלו?',[{t:'אותה צורה, והשיא ב-2',ok:1,why:'הנה הוא, בקו המקווקו.'},{t:'השיא ב-7, כמו לכל האנזימים',why:'לכל אנזים pH מיטבי משלו, לפי המקום שבו הוא פועל.'},{t:'קו ישר: pH לא משפיע עליו',why:'pH משפיע על כל אנזים.'}],'pep']},
 sub:{n:'🔴 ריכוז המצע',xl:'ריכוז המצע',fn:sat(.18,.9),tk:[],
  segs:[[0,.3,'🔼 העלייה','יותר מצע ← יותר מפגשים עם אתרים פעילים פנויים ← הקצב עולה. כאן המצע הוא הגורם המגביל.'],
        [.45,1,'➖ המישור','כל האתרים הפעילים תפוסים כל הזמן. עוד מצע לא יעזור: האנזים הוא הגורם המגביל.']],
  q:['במישור, מה יעלה את הקצב?',[{t:'עוד אנזים',ok:1,why:'יותר אתרים פעילים, והמישור עולה.'},{t:'עוד מצע',why:'כל האתרים הפעילים כבר תפוסים.'},{t:'שום דבר',why:'מה מגביל את הקצב במישור?'}]]},
 enz:{n:'⚙️ ריכוז האנזים',xl:'ריכוז האנזים',fn:sat(.3,.9),tk:[],
  segs:[[0,.35,'🔼 העלייה','יותר אנזים ← יותר אתרים פעילים ← יותר מצע מתפרק בכל רגע. כאן האנזים הוא הגורם המגביל.'],
        [.5,1,'➖ המישור','יש כל כך הרבה אנזים, שאין מספיק מצע לכולם. עכשיו המצע הוא הגורם המגביל.']],
  q:['במישור, מה יעלה את הקצב?',[{t:'עוד מצע',ok:1,why:'האנזימים מחכים למצע.'},{t:'עוד אנזים',why:'כבר יש אנזימים פנויים.'},{t:'חימום ל-90 מעלות',why:'זה יגרום לדנטורציה.'}]]}};
Kit.lab('graphs',{t:'📈 מעבדת הגרפים',sub:'בחרו גורם, ולחצו על כל קטע בגרף (או על הכפתורים) כדי לקרוא מה קורה בו ולמה.',
 how:['בחרו גורם','לחצו על קטע בגרף','ענו על השאלה'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');
  /* סעיף 46: בלי ציור ניבוי. רק הגרף, וקטעים שאפשר ללחוץ עליהם להסבר */
  const lay=S('g',{},sv);sv.onclick=e=>e.stopPropagation();
  function reset(k){const F=FAC[k];lay.innerHTML='';const seen=new Set();let qW=0;
    const A=axes(lay,100,40,660,380,F.xl,'קצב התגובה',{fs:26,xo:F.tk.length?70:40,yo:30});ticks(A,F.tk,420);
    drawIn(api,A.path(F.fn,'#2563eb',7),1100);const segG=S('g',{},lay);
    [...side.querySelectorAll('.gx')].forEach(e=>e.remove());
    const info=api.box(side,'👆 לחצו על קטע בגרף, או על כפתור, וקראו מה קורה בו.','gx');
    const row=api.el('div','gorow gx');side.appendChild(row);
    const bs=F.segs.map((s,i)=>{const hit=A.path(F.fn,'transparent',40,null,s[0],s[1]);hit.style.cursor='pointer';hit.style.pointerEvents='stroke';segG.appendChild(hit);
      hit.onclick=e=>{e.stopPropagation();show(i);};return api.btn(row,s[2],()=>show(i));});
    function show(i){const s=F.segs[i];segG.querySelectorAll('.hl').forEach(e=>e.remove());const h=A.path(F.fn,'#facc15',18,null,s[0],s[1]);h.classList.add('hl');h.style.opacity=.75;h.style.pointerEvents='none';segG.insertBefore(h,segG.firstChild);
      bs.forEach((b,k)=>b.classList.toggle('on',k===i));info.className='box gx';info.innerHTML=`<b>${s[2]}:</b> ${s[3]}`;seen.add(i);
      if(seen.size===F.segs.length&&!qW){qW=1;const w=ask(api,side,F.q[0],F.q[1].map(o=>({t:o.t,ok:!!o.ok,why:o.why})),()=>{if(F.q[2]==='pep'){const p=A.path(u=>.9*M.ph(u*14,2,1.1),'#dc2626',5,'10 8');drawIn(api,p,1000);T(A.g,A.X(.14),A.Y(.98),'פפסין',26,{fill:'#dc2626'});T(A.g,A.X(.5),A.Y(.98),'עמילאז',26,{fill:'#2563eb'});}});w.classList.add('gx');}}
  }
  const fc=choice(api,side,'הגורם:',Object.keys(FAC).map(k=>({t:FAC[k].n,v:k})),v=>reset(v));
  /* הדף לא נפתח ריק (כלל 24): מתחילים בטמפרטורה, ואפשר להחליף גורם */
  fc.set('temp');reset('temp');
  if(api.c==='q74')side.insertBefore(api.el('div','box y','<b>שאלה 6:</b> לחצו על כל קטע בגרף הטמפרטורה. איזה מארבעת העקומים מתאר אותו?'),side.firstChild);
 }});
/* ============================ סרגל ה-pH (48-53) ============================ */
const SUBST=[[1.5,'🫃 מיץ קיבה',0],[2.3,'🍋 לימון',1],[5,'☕ קפה',0],[7,'💧 מים',1],[7.4,'🩸 דם',2],[8.2,'🌀 מעי דק',0],[10,'🧼 סבון',1],[12.6,'🧴 אקונומיקה',0]];
const ENZ3=[['פפסין (קיבה)',2,1.1,'#dc2626'],['עמילאז (רוק)',7,1.2,'#2563eb'],['טריפסין (מעי דק)',8,1.1,'#7c3aed']];
Kit.lab('ph',{t:'🍋 מה זה pH?',sub:'pH מודד חומציות: מתחת ל-7 חומצי, 7 ניטרלי, מעל 7 בסיסי. הזיזו את הסמן וראו מה קורה לשלושה אנזימים ממקומות שונים בגוף.',
 how:['הזיזו את ה-pH','השוו את האנזימים','ענו'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');
  const X=p=>60+p*50;const df=S('defs',{},sv);const lg=S('linearGradient',{id:'phg'},df);
  [['0','#dc2626'],['.25','#f97316'],['.45','#facc15'],['.5','#22c55e'],['.7','#0ea5e9'],['1','#7c3aed']].forEach(([o,c])=>S('stop',{offset:o,'stop-color':c},lg));
  S('rect',{x:60,y:170,width:700,height:44,rx:10,fill:'url(#phg)',stroke:'#334155','stroke-width':2},sv);
  for(let p=0;p<=14;p+=1){S('path',{d:`M${X(p)} 214v10`,stroke:'#334155','stroke-width':2},sv);if(p%2===0||p===7)T(sv,X(p),250,String(p),24,{ltr:true});}
  T(sv,140,284,'חומצי',26,{fill:'#b91c1c'});T(sv,X(7),284,'ניטרלי',26,{fill:'#15803d'});T(sv,700,284,'בסיסי',26,{fill:'#6d28d9'});
  SUBST.forEach(([p,n,r])=>{const y=150-r*44;S('path',{d:`M${X(p)} ${y+8}V170`,stroke:'#64748b','stroke-width':2},sv);chip(sv,X(p),y-6,n,'#fff','#334155',22);});
  const mk=S('g',{},sv);S('path',{d:'M0 0l-14-22h28z',fill:'#0f172a'},mk);S('rect',{x:-4,y:0,width:8,height:58,fill:'#0f172a'},mk);
  const bars=ENZ3.map(([n,o,w,c],i)=>{const y=330+i*66;T(sv,790,y+30,n,26,{a:'start',fill:c});S('rect',{x:60,y:y+6,width:420,height:34,rx:17,fill:'#e2e8f0'},sv);
    return S('rect',{x:60,y:y+6,width:10,height:34,rx:17,fill:c},sv);});
  let ph=7;const val=api.box(side,'','');
  function upd(){mk.setAttribute('transform',`translate(${X(ph)},170)`);ENZ3.forEach(([n,o,w],i)=>bars[i].setAttribute('width',Math.max(10,420*M.ph(ph,o,w)).toFixed(0)));
    val.innerHTML=`<b>pH ${L}${ph}${R}</b>: ${ph<6.5?'חומצי.':ph>7.5?'בסיסי.':'קרוב לניטרלי.'}`;}
  slider(api,side,'pH',0,14,.5,ph,v=>`${L}${v}${R}`,v=>{ph=v;upd();});upd();
  ask(api,side,'פפסין עובר עם המזון מהקיבה אל המעי הדק (pH 8). מה יקרה לפעילות שלו?',[{t:'תרד כמעט לאפס',ok:true,why:'הזיזו ל-8 ובדקו את הפס האדום. זה גם "מכבה" אותו בזמן.'},{t:'תעלה',why:'איפה השיא של פפסין?'},{t:'לא תשתנה',why:'בדקו את הפס האדום ב-pH 2 וב-8.'}],()=>{
    ask(api,side,'עמילאז מהרוק מגיע עם המזון לקיבה. מה יקרה לו?',[{t:'יפסיק לפעול',ok:true,why:'בקיבה ה-pH נמוך מאוד, רחוק מהאופטימום שלו.'},{t:'יפעל מהר יותר',why:'בדקו את הפס הכחול ב-pH 2.'}]);});
  const a=api.el('a','b','🎬 הסרטון על pH');a.href='https://youtu.be/ud_yIGfAAtw';a.target='_blank';a.rel='noopener';a.onclick=e=>e.stopPropagation();side.appendChild(a);
 }});

/* ============================ מאפיית הגורם המגביל (64, 65) ============================ */
const ING=[['eggs','🥚 ביצים',4,7,24],['flour','🌾 קמח',2,10,20],['bp','🧁 אבקת אפייה',1,8,10],['sugar','🍚 סוכר',3,30,30],['cocoa','🍫 קקאו',2,50,20]];
Kit.lab('bakery',{t:'🧁 מאפיית הגורם המגביל',sub:'מתכון לעוגת שוקולד ומה שיש במזווה. כמה עוגות אפשר להכין, ומה צריך לקנות כדי להכין יותר?',
 how:['מצאו את הגורם המגביל','הוסיפו רכיבים','חברו לאנזימים'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');
  const have={};ING.forEach(i=>have[i[0]]=i[3]);let reveal=false,adds=0;
  T(sv,790,40,'רכיב',26,{a:'start',fill:'#475569'});T(sv,540,40,'כמה עוגות הרכיב מאפשר',26,{fill:'#475569'});
  const rows=ING.map(([k,n,need],i)=>{const y=70+i*76;T(sv,790,y+34,n,28,{a:'start'});const sm=T(sv,700,y+66,'',24,{fill:'#64748b'});
    S('rect',{x:40,y:y+8,width:440,height:38,rx:10,fill:'#f1f5f9',stroke:'#cbd5e1'},sv);const b=S('rect',{x:40,y:y+8,width:0,height:38,rx:10,fill:'#94a3b8'},sv);const t=T(sv,500,y+36,'?',28,{a:'start',ltr:true});return {k,need,b,t,sm};});
  const cakes=T(sv,410,500,'',34,{fill:'#9a3412'});
  function upd(){const n=rows.map(r=>Math.floor(have[r.k]/r.need));const m=Math.min(...n);
    rows.forEach((r,i)=>{r.sm.textContent=`צריך ${r.need}, יש ${have[r.k]}`;if(!reveal)return;r.t.textContent=n[i];r.b.setAttribute('width',Math.min(440,n[i]*440/30));r.b.setAttribute('fill',n[i]===m?'#dc2626':'#94a3b8');});
    cakes.textContent=reveal?(m===1?'🍰 אפשר להכין עוגה אחת':`🍰 אפשר להכין ${m} עוגות`):'';return {m,lim:rows[n.indexOf(m)].k};}
  upd();
  const NAME={eggs:'ביצים',flour:'קמח',bp:'אבקת אפייה',sugar:'סוכר',cocoa:'קקאו'};
  ask(api,side,'מה הגורם המגביל?',ING.map(i=>({t:NAME[i[0]],ok:i[0]==='eggs',why:i[0]==='eggs'?'יש 7 ביצים, ולכל עוגה צריך 4: מספיק רק לעוגה אחת.':'כמה עוגות הרכיב הזה מאפשר? חלקו את מה שיש במה שצריך.'})),()=>{reveal=true;upd();
    ask(api,side,'נוסיף הרבה קקאו. כמה עוגות נוכל להכין?',[{t:'עדיין עוגה אחת',ok:true,why:'הקקאו לא היה בחוסר. הוספה של רכיב שלא מגביל לא עוזרת.'},{t:'יותר עוגות',why:'מה עדיין חסר?'}],()=>{
      api.box(side,'🛒 עכשיו נסו בעצמכם: הוסיפו רכיבים, וחפשו מה מגדיל את מספר העוגות.','y');const row=api.el('div','gorow');side.appendChild(row);
      ING.forEach(([k,n,need,h,add])=>api.btn(row,`+ ${n}`,()=>{have[k]+=add;const r=upd();adds++;
        if(k==='eggs'&&!api._q3){api._q3=1;ask(api,side,'הוספנו ביצים. מי הגורם המגביל עכשיו?',ING.filter(i=>i[0]!=='eggs').map(i=>({t:NAME[i[0]],ok:i[0]==='flour',why:i[0]==='flour'?'5 עוגות לפי הקמח: הוא הבא בתור.':'בדקו את הפסים.'})),()=>{
          api.box(side,'<b>ובאנזימים:</b> המצע והאנזים הם "הרכיבים". מה שבחוסר קובע את הקצב, ותוספת של משהו אחר לא עוזרת. כשמוסיפים את הגורם המגביל, גורם אחר נעשה מגביל.','g');});}}));});});
 }});

/* ============================ משחק: מי מגביל? ============================ */
const RND=[
 {t:'🚲 סבב 1: המטבח (אופניים)',d:'במחסן 10 שלדות ו-6 גלגלים. לכל אופניים צריך שלדה אחת ו-2 גלגלים.',draw:'bike',
  q1:['מי מגביל?',[{t:'הגלגלים',ok:1,why:'6 גלגלים מספיקים ל-3 אופניים בלבד.'},{t:'השלדות',why:'10 שלדות מספיקות ל-10 אופניים.'}]],
  q2:['מה נוסיף כדי לבנות יותר אופניים?',[{t:'עוד גלגלים',ok:1,why:'מוסיפים את מה שבחוסר.'},{t:'עוד שלדות',why:'יש כבר שלדות עודפות.'}]]},
 {t:'🏭 סבב 2: המפעל',d:'3 רובוטים, ו-40 קופסאות מחכות על המסוע. כל הרובוטים עסוקים כל הזמן.',draw:'fac',
  q1:['מי מגביל?',[{t:'הרובוטים (האנזים)',ok:1,why:'הקופסאות מחכות, הרובוטים עסוקים.'},{t:'הקופסאות (המצע)',why:'יש 40 קופסאות שמחכות.'}]],
  q2:['מה נוסיף כדי לפרק יותר קופסאות בדקה?',[{t:'עוד רובוטים',ok:1,why:'עוד אתרים פעילים.'},{t:'עוד קופסאות',why:'הן כבר מחכות בתור.'}]]},
 {t:'📈 סבב 3: נקודה על גרף',d:'הנקודה האדומה נמצאת על החלק העולה של גרף הקצב כתלות בריכוז המצע.',draw:'pt',
  q1:['מי מגביל בנקודה?',[{t:'המצע',ok:1,why:'בחלק העולה, עוד מצע מעלה את הקצב.'},{t:'האנזים',why:'האם כל האנזימים תפוסים כאן?'}]],
  q2:['מה יעלה את הקצב בנקודה?',[{t:'עוד מצע',ok:1,why:'נעים ימינה על הגרף, למעלה.'},{t:'עוד אנזים',why:'רוב האנזימים פנויים.'}]]},
 {t:'📊 סבב 4: שני גרפים',d:'קצב כתלות בריכוז המצע, ב-25 וב-37 מעלות. הנקודה נמצאת על המישור של 25 מעלות.',draw:'two',
  q1:['מה מגביל בנקודה?',[{t:'משהו אחר, לא המצע (טמפרטורה או אנזים)',ok:1,why:'זה מישור: עוד מצע לא עוזר.'},{t:'המצע',why:'מה קורה לקצב כשזזים ימינה מהנקודה?'}]],
  q2:['מה יעלה את הקצב בנקודה?',[{t:'חימום ל-37 מעלות',ok:1,why:'רואים את זה בעקומה העליונה. גם עוד אנזים יעזור.'},{t:'עוד מצע',why:'במישור עוד מצע לא עוזר.'}]]}];
Kit.lab('limiters',{t:'🎯 משחק: מי מגביל?',sub:'ארבעה סבבים, בקושי עולה. בכל סבב שתי החלטות: מי מגביל, ומה נוסיף.',how:['קראו את המצב','מי מגביל?','מה נוסיף?'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');let r=0,score=0;
  const head=api.box(side,'','');const qa=api.el('div','');side.appendChild(qa);const row=api.el('div','gorow');side.appendChild(row);
  function draw(k){sv.innerHTML='';
    if(k==='bike'){for(let i=0;i<10;i++){const x=100+(i%5)*140,y=110+Math.floor(i/5)*100;S('path',{d:`M${x-40} ${y+30}L${x-10} ${y-20}H${x+35}L${x+40} ${y+30}M${x-10} ${y-20}L${x+5} ${y+30}`,fill:'none',stroke:'#2563eb','stroke-width':6,'stroke-linejoin':'round','stroke-linecap':'round'},sv);}
      for(let i=0;i<6;i++){const x=130+i*115,y=380;S('circle',{cx:x,cy:y,r:36,fill:'none',stroke:'#0f172a','stroke-width':7},sv);for(let a=0;a<6;a++)S('path',{d:`M${x} ${y}l${(30*Math.cos(a)).toFixed(1)} ${(30*Math.sin(a)).toFixed(1)}`,stroke:'#94a3b8','stroke-width':2},sv);}
      T(sv,410,60,'10 שלדות',28,{fill:'#1d4ed8'});T(sv,410,470,'6 גלגלים',28,{fill:'#0f172a'});}
    if(k==='fac'){S('rect',{x:40,y:300,width:740,height:30,rx:15,fill:'#94a3b8'},sv);for(let i=0;i<16;i++)S('rect',{x:60+i*44,y:262,width:34,height:34,rx:5,fill:'#dc2626',stroke:'#7f1d1d','stroke-width':2},sv);
      for(let i=0;i<3;i++){T(sv,200+i*210,200,'🤖',80);S('rect',{x:186+i*210,y:210,width:30,height:30,rx:5,fill:'#dc2626'},sv);}T(sv,410,400,'+ עוד 24 קופסאות בתור…',28,{fill:'#991b1b'});}
    if(k==='pt'||k==='two'){const A=axes(sv,100,40,620,380,'ריכוז המצע','קצב',{fs:26});A.path(sat(.18,.9),'#2563eb',6);
      if(k==='two'){A.path(sat(.18,.55),'#f97316',6);T(sv,A.X(.86),A.Y(.98),'37 מעלות',26,{fill:'#2563eb'});T(sv,A.X(.86),A.Y(.42),'25 מעלות',26,{fill:'#c2410c'});A.dot(.7,sat(.18,.55)(.7),'#dc2626',13);}
      else A.dot(.08,sat(.18,.9)(.08),'#dc2626',13);}
    pop(api,sv);}
  function next(){if(r>=RND.length){head.className='box g';head.innerHTML=`🏆 סיימתם! ${score} מתוך 8 החלטות בניסיון הראשון.<br>כלל הזהב: מוסיפים את מה שבחוסר. כשהוא כבר לא חסר, משהו אחר מגביל.`;return;}
    const R0=RND[r];head.className='box';head.innerHTML=`<b>${R0.t}</b><br>${R0.d}`;qa.innerHTML='';draw(R0.draw);let miss=0;
    const wrapOk=(o)=>o.map(x=>({t:x.t,ok:!!x.ok,why:x.why}));
    const w1=ask(api,qa,R0.q1[0],wrapOk(R0.q1[1]),()=>{if(!w1.querySelector('.no'))score++;const w2=ask(api,qa,R0.q2[0],wrapOk(R0.q2[1]),()=>{if(!w2.querySelector('.no'))score++;r++;
      api.box(qa,'💡 <b>שימו לב:</b> הגורם שהיה מגביל הוא זה שהתוספת ממנו הביאה ליותר תוצר.','y');
      if(r<RND.length)goBtn(api,row,'⏭ לסבב הבא',()=>{row.innerHTML='';next();});else next();});});}
  next();
 }});

/* ============================ המפעל של הרובוט (56) ============================ */
/* סעיף 56: הוראות ברורות, קופסאות בצעדים של 10%, בלי שאלות. "סיימתי" מחבר את הנקודות לעקומות ומסביר. */
Kit.lab('factory',{t:'🏭 המפעל של הרובוט',sub:'רובוטים הם האנזים, קופסאות הן המצע. מודדים כמה קופסאות מפורקות בדקה, ובונים גרף נקודה אחרי נקודה.',
 how:['בחרו רובוטים','קופסאות +10%, מדדו','הוסיפו 2 רובוטים, וחזרו'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');sv.onclick=e=>e.stopPropagation();
  let nR=2,s=.1,fin=false;const BX=[],COL=['','#0ea5e9','#2563eb','#7c3aed','#db2777','#ea580c','#047857'];const pts={};let ymax=1;
  function redots(){const nm=Math.max(...Object.values(pts).map(c=>c._n));ymax=rate(nm,1)/.88;Object.values(pts).forEach(c=>c.setAttribute('cy',A.Y(c._v/ymax)));}
  S('rect',{x:20,y:200,width:780,height:24,rx:12,fill:'#94a3b8'},sv);const boxG=S('g',{},sv),robG=S('g',{},sv);
  const A=axes(sv,140,290,560,190,'כמות הקופסאות (המצע)','קצב',{fs:24,xo:34,yo:26});const crvG=S('g',{},sv),ptG=S('g',{},sv);
  const meter=T(sv,410,40,'',28);let RB=[];
  function robots(){RB=[];for(let i=0;i<nR;i++)RB.push({x:700-i*110,busy:0});}robots();
  const rate=(n,c)=>n/6*sat(.2,1)(c)*.95;
  api.box(side,'<b>1.</b> בחרו מספר רובוטים.<br><b>2.</b> הוסיפו קופסאות, <b>10% בכל פעם</b>, ובכל פעם לחצו "מדדו נקודה".<br><b>3.</b> הוסיפו <b>2 רובוטים</b>, וחזרו על המדידות מ-10%.<br><b>4.</b> בסוף לחצו <b>"סיימתי"</b>.','');
  const rc=choice(api,side,'🤖 רובוטים:',[1,2,3,4,5,6].map(n=>({t:String(n),v:n})),v=>{nR=+v;robots();});rc.set(2);
  const srow=api.el('div','gorow');side.appendChild(srow);
  const sval=api.el('span','sval');const setS=v=>{s=Math.round(clamp(v,.1,1)*10)/10;sval.innerHTML=`📦 קופסאות: <b>${Math.round(s*100)}%</b>`;};
  api.btn(srow,'➖',()=>setS(s-.1));srow.appendChild(sval);api.btn(srow,'➕',()=>setS(s+.1));setS(.1);
  const brow=api.el('div','gorow');side.appendChild(brow);
  const res=api.box(side,'עוד לא מדדתם.','');
  api.btn(brow,'📏 מדדו נקודה',()=>{if(fin)return;const v=rate(nR,s),k=nR+'|'+s;if(pts[k])pts[k].remove();
    const c=A.dot(s,v,COL[nR],10);c.dataset.n=nR;c._v=v;c._n=nR;ptG.appendChild(c);pop(api,c);pts[k]=c;redots();
    res.className='box';res.innerHTML=`${nR} רובוטים, ${Math.round(s*100)}% קופסאות: <b>${Math.round(v*60)} קופסאות בדקה</b>.`;},'go');
  api.btn(brow,'✔ סיימתי',()=>{const ns=[...new Set(Object.values(pts).map(c=>+c.dataset.n))];
    const enough=ns.filter(n=>Object.values(pts).filter(c=>+c.dataset.n===n).length>=4);
    if(enough.length<2){res.className='box y';res.innerHTML='כדי לראות את התמונה המלאה, מדדו לפחות 4 נקודות עם מספר רובוטים אחד, ועוד 4 נקודות אחרי שהוספתם 2 רובוטים.';return;}
    fin=true;crvG.innerHTML='';enough.sort((a,b)=>a-b).forEach(n=>{const p=A.path(u=>rate(n,u)/ymax,COL[n],5);crvG.appendChild(p);drawIn(api,p,1200);
      const lb=T(crvG,A.X(.93),A.Y(rate(n,1)/ymax)-14,n+' רובוטים',24,{fill:COL[n],w:800});pop(api,lb);});
    res.className='box';res.innerHTML='<b>מה רואים?</b> בהתחלה כל תוספת של קופסאות מעלה את הקצב: <b>המצע</b> הוא הגורם המגביל. מכמות מסוימת הקצב מתיישר: כל הרובוטים עסוקים כל הזמן, ו<b>האנזים</b> הוא הגורם המגביל. עם יותר רובוטים המישור <b>גבוה יותר</b>, כי יש יותר אתרים פעילים.';},'go');
  let spawn=0;api.frame(dt=>{spawn+=dt*s*6;while(spawn>1){spawn--;BX.push({x:-20});}
    BX.forEach(b=>b.x+=dt*130);
    RB.forEach(r=>{if(r.busy>0){r.busy-=dt;return;}const i=BX.findIndex(b=>Math.abs(b.x-r.x)<12);if(i>=0){BX.splice(i,1);r.busy=1.6;}});
    for(let i=BX.length-1;i>=0;i--)if(BX[i].x>800)BX.splice(i,1);
    let h='';BX.forEach(b=>h+=`<rect x="${(b.x-15).toFixed(0)}" y="170" width="30" height="30" rx="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>`);boxG.innerHTML=h;
    h='';RB.forEach(r=>{h+=`<text x="${r.x}" y="150" font-size="64" text-anchor="middle">🤖</text>`;if(r.busy>0)h+=`<rect x="${r.x-14}" y="150" width="28" height="28" rx="5" fill="#dc2626"/><text x="${r.x}" y="100" font-size="26" text-anchor="middle" fill="#334155">⚙️</text>`;});robG.innerHTML=h;
    meter.textContent=`רובוטים עסוקים: ${RB.filter(r=>r.busy>0).length} מתוך ${RB.length}`;});
 }});
/* ============================ איזה גרף אני? (61) ============================ */
const WG=[['1',tshape],['2',bell(.5,.12)],['3',sat(.18,.9)],['4',sat(.3,.9)]];
const WF=[['temp','🌡️ טמפרטורה',['1'],'עלייה עד האופטימום, ואז ירידה חדה בגלל דנטורציה.'],['ph','🍋 pH',['2'],'שיא ב-pH המיטבי, וירידה לשני הצדדים.'],
  ['sub','🔴 ריכוז המצע',['3','4'],'עולה ומתיישר: כשכל האנזימים תפוסים, האנזים מגביל.'],['enz','⚙️ ריכוז האנזים',['3','4'],'עולה ומתיישר: כשאין מספיק מצע לכולם, המצע מגביל.']];
Kit.lab('whichgraph',{t:'🧩 איזה גרף אני?',sub:'בחרו גורם, ואז את הגרף שמתאר אותו. לחלק מהגורמים יש יותר מגרף אחד מתאים.',how:['בחרו גורם','בחרו גרף','קראו למה'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');const lab={};
  WG.forEach(([k,fn],i)=>{const x=440-(i%2)*400,y=30+Math.floor(i/2)*260;const A=axes(sv,x+30,y+20,320,170,'','',{fs:24});A.path(fn,'#0f172a',6);
    T(sv,x+340,y+30,k,34,{fill:'#047857'});lab[k]=T(sv,x+190,y+232,'',26,{fill:'#047857'});});
  let f=null,done=0;const info=api.box(side,'בחרו גורם.','');
  const fc=choice(api,side,'הגורם:',WF.map(w=>({t:w[1],v:w[0]})),v=>{f=WF.find(w=>w[0]===v);info.className='box';info.innerHTML=`איזה גרף מתאר את <b>${f[1]}</b>?`;});
  const gr=api.el('div','gorow');side.appendChild(gr);
  WG.forEach(([k])=>api.btn(gr,'גרף '+k,()=>{if(!f){info.innerHTML='בחרו קודם גורם.';return;}
    if(f[2].includes(k)){info.className='box g';info.innerHTML=`✅ נכון. ${f[3]}`+(f[2].length>1?' (גם גרף '+f[2].find(x=>x!==k)+' מתאים, כי שניהם עולים ומתיישרים.)':'');
      const b=fc.bs.find(x=>x.dataset.v===f[0]);if(!b.disabled){b.disabled=true;done++;lab[k].textContent=(lab[k].textContent?lab[k].textContent+' / ':'')+f[1].replace(/^\S+ /,'');}f=null;
      if(done===4)api.box(side,'🏆 כל הגורמים במקום. שניים מתיישרים (מצע ואנזים, גורם מגביל), ושניים יורדים (טמפרטורה ו-pH, שינוי במבנה).','g');}
    else{info.className='box r';info.innerHTML='❌ לא נכון. נסו שוב.';}}));
 }});

/* ============================ בלש המעכבים ============================ */
const SUS=['⛔ מעכב תחרותי','↪️ מעכב לא תחרותי','🔥 דנטורציה','🧪 סתם מעט מצע'];
const CASES=[
 {c:'תיק 1: הקצב ירד. כשהוסיפו הרבה מצע, הקצב חזר כמעט לרמה הרגילה. החומר שנמצא במבחנה דומה במבנה שלו למצע.',a:0,why:'דומה למצע, ומצע רב "מנצח" אותו: תחרות על האתר הפעיל.',g:'comp'},
 {c:'תיק 2: סטטינים הם תרופות להורדת כולסטרול. מבנה התרופה דומה למצע של אנזים בכבד שמשתתף בייצור כולסטרול, והיא נקשרת לאתר הפעיל שלו.',a:0,why:'נקשרת לאתר הפעיל במקום המצע: מעכב תחרותי. כך תרופה מאטה ייצור כולסטרול.'},
 {c:'תיק 3: מתכות כבדות (כמו כספית ועופרת) נקשרות לאנזים במקום רחוק מהאתר הפעיל. גם הרבה מצע לא מחזיר את הקצב.',a:1,why:'נקשרות במקום אחר ומשנות את צורת האתר הפעיל. לכן הן רעילות.'},
 {c:'תיק 4: האנזים חומם ל-80 מעלות. אחרי קירור הוא עדיין לא פועל, ולא משנה כמה מצע מוסיפים. אין במבחנה שום חומר זר.',a:2,why:'החום הרס את המבנה המרחבי, וזה לא חוזר.'},
 {c:'תיק 5: הוסיפו מצע, והקצב עלה מאוד. אין במבחנה שום חומר זר, והטמפרטורה 37 מעלות.',a:3,why:'פשוט היה מעט מצע: המצע היה הגורם המגביל.',g:'low'},
 {c:'תיק 6: לפי הגרף, עם החומר המקסימום של הקצב נמוך בחצי, גם בריכוז מצע גבוה מאוד. החומר לא דומה למצע.',a:1,why:'המקסימום יורד כי חלק מהאנזימים מעוותים. עוד מצע לא עוזר.',g:'non'}];
Kit.lab('detective',{t:'🕵️ בלש המעכבים',sub:'שישה תיקים. בכל תיק יש ראיות: מה קרה כשהוסיפו מצע, איפה החומר נקשר ואיך נראה הגרף. מי האשם?',how:['קראו את הראיות','בחרו אשם','לתיק הבא'],
 build(body,api){const side=api.side(),main=api.main();const box=api.el('div','detw');main.appendChild(box);let i=0,first=0;
  const row=api.el('div','gorow');
  function open(){box.innerHTML='';side.querySelectorAll('.pred,.box').forEach(e=>e.remove());row.remove();
    if(i>=CASES.length){card(api,box,`<h3>🏆 כל התיקים נפתרו!</h3><p>${first} מתוך 6 בניסיון הראשון.</p><p><b>למה אכפת לנו ממעכבים?</b> הרבה תרופות הן מעכבים של אנזימים (סטטינים, אספירין, אנטיביוטיקות), והרבה רעלים פוגעים באנזימים.</p>`,'big');return;}
    const C=CASES[i];const cd=card(api,box,`<div class="dnum">📁 ${i+1}/6</div><p>${C.c}</p>`,'big');pop(api,cd);
    if(C.g){const s=api.svg(cd,'0 0 520 240','detg');const A=axes(s,50,20,420,170,'ריכוז המצע','קצב',{fs:24});A.path(sat(.18,.9),'#64748b',5,'8 6');
      const f=C.g==='comp'?u=>.9*M.sat(u,.6)/M.sat(1,.18):C.g==='non'?sat(.18,.45):u=>u<.15?sat(.18,.9)(u):null;
      if(C.g==='low'){A.path(sat(.18,.9),'#dc2626',6,null,0,.15);A.dot(.15,sat(.18,.9)(.15),'#dc2626',10);A.path(sat(.18,.9),'#16a34a',6,null,.15,.6);}else A.path(f,'#dc2626',6);}
    const w=ask(api,side,'מי האשם?',SUS.map((t,k)=>({t,ok:k===C.a,why:k===C.a?C.why:''})),()=>{if(!w.querySelector('.no'))first++;i++;side.appendChild(row);row.innerHTML='';goBtn(api,row,i<CASES.length?'📂 לתיק הבא':'🏁 לסיכום',open);});}
  open();
 }});

/* ============================ המחשות לשאלות החידון ============================ */
/* שאלה 1: שני הגרפים רצים */
Kit.lab('q69',{t:'📈 שני הגרפים רצים',sub:'הזיזו את המחוונים, וראו מה קורה בכל גרף ולמה.',how:['הזיזו את ריכוז הסובסטרט','הזיזו את הטמפרטורה','השוו'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');
  const A1=axes(sv,470,50,300,250,'ריכוז סובסטרט',"גרף א'",{fs:24}),A2=axes(sv,70,50,300,250,`טמפרטורה (${L}°C${R})`,"גרף ב'",{fs:24});
  A1.path(sat(.18,.9),'#2563eb',6);A2.path(tshape,'#ea580c',6);const d1=A1.dot(.2,sat(.18,.9)(.2),'#dc2626',12),d2=A2.dot(.3,tshape(.3),'#dc2626',12);
  const E=enzymeShape(sv,220,430,.9,'#facc15','ok');const busy=T(sv,620,440,'',26);
  const i1=api.box(side,'','');const i2=api.box(side,'','');
  slider(api,side,'🔴 ריכוז סובסטרט',.02,1,.02,.2,v=>Math.round(v*100)+'%',v=>{d1.setAttribute('cx',A1.X(v));d1.setAttribute('cy',A1.Y(sat(.18,.9)(v)));const k=Math.round(M.sat(v,.18)*10);busy.textContent=`אנזימים תפוסים: ${k} מתוך 10`;
    i1.innerHTML=v<.4?"<b>גרף א':</b> יותר סובסטרט, יותר מפגשים, הקצב עולה.":"<b>גרף א':</b> כמעט כל האנזימים תפוסים. עוד סובסטרט כמעט לא מעלה את הקצב.";});
  slider(api,side,'🌡️ טמפרטורה',0,60,1,18,v=>`${L}${v}°C${R}`,v=>{const u=v/60;d2.setAttribute('cx',A2.X(u));d2.setAttribute('cy',A2.Y(tshape(u)));const k=v<=40?'ok':v<46?'bent':'closed';
    E._p.setAttribute('d',{ok:E._d,bent:'M0-70C55-70 80-35 80 0C80 38 55 70 0 70C-45 70-70 45-74 22L-46 8L-30-4L-50-26L-74-22C-70-45-45-70 0-70z',closed:'M0-70C55-70 80-35 80 0C80 38 55 70 0 70C-45 70-72 40-76 10L-60 4L-60-4L-76-10C-72-40-45-70 0-70z'}[k]);
    E._p.setAttribute('fill',k==='ok'?'#facc15':k==='bent'?'#fdba74':'#fca5a5');
    i2.innerHTML=v<=37?"<b>גרף ב':</b> חימום, יותר תנועה, הקצב עולה עד בערך 37.":"<b>גרף ב':</b> מעל האופטימום: דנטורציה. האתר הפעיל מתעוות, והקצב צונח.";});
  side.querySelectorAll('input').forEach(x=>x.dispatchEvent(new Event('input')));
  api.box(side,"<b>לכן:</b> א' – ריכוז סובסטרט (עולה ומתיישר), ב' – טמפרטורה (שיא וירידה חדה).",'g');
 }});

/* שאלה 2: איפה נחסם המסלול? */
Kit.lab('q70',{t:'🧭 איפה נחסם המסלול?',sub:'בתאי החולה חסר אנזים א\', ולכן חומר ב\' מצטבר. נסו כל טיפול, וראו מה קורה למד ההצטברות.',how:['בחרו טיפול','צפו במסלול','השוו'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');
  S('ellipse',{cx:560,cy:270,rx:230,ry:200,fill:'#ecfeff',stroke:'#0e7490','stroke-width':5},sv);T(sv,560,52,'תא בגוף',28,{fill:'#0e7490'});
  S('path',{d:'M40 120H230',stroke:'#fca5a5','stroke-width':40,'stroke-linecap':'round'},sv);T(sv,130,80,'מערכת העיכול',26,{fill:'#9f1239'});
  S('path',{d:'M40 420H300',stroke:'#fecaca','stroke-width':30,'stroke-linecap':'round'},sv);T(sv,150,470,'זרם הדם',26,{fill:'#b91c1c'});
  chip(sv,640,200,"חומר ב'",'#fef3c7','#92400e',26);chip(sv,640,330,'אנזים א\' ✗ חסר','#fee2e2','#b91c1c',24);
  S('rect',{x:440,y:375,width:240,height:30,rx:15,fill:'#e2e8f0'},sv);const lvl=S('rect',{x:440,y:375,width:170,height:30,rx:15,fill:'#dc2626'},sv);T(sv,560,435,"הצטברות של ב'",26,{fill:'#991b1b'});
  const mv=S('g',{},sv);let busy=false;const info=api.box(side,'בחרו טיפול.','');
  function anim(fr,to,txt,col){busy=true;mv.innerHTML='';const g=chip(mv,fr[0],fr[1],txt,'#dbeafe',col||'#1d4ed8',24);moveG(api,g,fr[0],fr[1],to[0],to[1],1300,()=>{busy=false;});return g;}
  const OPT=[['🍽️ אנזים במזון',()=>{anim([40,120],[230,120],"אנזים א'");wait(api,1400,()=>{mv.innerHTML='';chip(mv,170,190,'פורק לחומצות אמינו','#fff','#9f1239',24);});return [170,'❌ האנזים הוא חלבון, ולכן מערכת העיכול מפרקת אותו לחומצות אמינו. הוא לא מגיע לתאים.','r'];}],
   ['💉 הזרקה לדם',()=>{anim([40,420],[320,420],"אנזים א'");wait(api,1400,()=>chip(mv,320,370,'לא נכנס לתא','#fff','#b91c1c',24));return [170,'❌ אנזים שמוזרק לדם בדרך כלל לא נכנס לתוך התאים, שם נוצר חומר ב\'.','r'];}],
   ['🚫 בלי המזונות שמהם נוצר ב\'',()=>{anim([40,120],[230,120],'פחות חומר מוצא');return [40,'✅ פחות חומר מוצא ← פחות חומר ב\' נוצר בתאים ← כמעט אין הצטברות. זו התשובה.','g'];}],
   ['💊 מעט חומר ב\'',()=>{anim([40,420],[440,300],"עוד ב'",'#b91c1c');return [235,'❌ חומר ב\' מצטבר ומזיק. הוספה שלו רק מגדילה את ההצטברות. זה לא חיסון.','r'];}]];
  const row=api.el('div','chrow');side.appendChild(row);
  OPT.forEach(([n,fn])=>api.btn(row,n,b=>{if(busy)return;row.querySelectorAll('.b').forEach(x=>x.classList.toggle('on',x===b));const [w,t,c]=fn();tween(api,900,p=>lvl.setAttribute('width',(+lvl.getAttribute('width')*(1-p)+w*p).toFixed(0)));info.className='box '+c;info.innerHTML=t;}));
 }});

/* שאלה 4: ציר הזמן של הגלידה */
const ICE=[['🥛 ערבוב',22],['🔥 פסטור',85],['🌡️ קירור לטמפרטורה נוחה',37],['❄️ מקפיא',-18]];
Kit.lab('q72',{t:'🍦 ציר הזמן של הגלידה',sub:'מתי להוסיף את האנזים קזאינאז כדי שיפרק כמה שיותר קזאין? בחרו שלב, וראו מה קורה לאנזים בהמשך הדרך.',how:['בחרו מתי להוסיף','צפו בציר הזמן','השוו'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');
  const X=i=>700-i*200;S('path',{d:'M760 140H60',stroke:'#94a3b8','stroke-width':8},sv);
  const st=ICE.map(([n,t],i)=>{S('circle',{cx:X(i),cy:140,r:22,fill:'#fff',stroke:'#334155','stroke-width':4},sv);chip(sv,X(i),i%2?40:88,n,'#fff','#334155',22);T(sv,X(i),200,`${L}${t}°C${R}`,26,{ltr:true});
    return S('text',{x:X(i),y:260,'font-size':44,'text-anchor':'middle'},sv);});
  S('rect',{x:100,y:360,width:620,height:40,rx:20,fill:'#e2e8f0'},sv);const bar=S('rect',{x:100,y:360,width:0,height:40,rx:20,fill:'#16a34a'},sv);T(sv,410,440,'כמה קזאין פורק',26);
  const info=api.box(side,'בחרו מתי להוסיף.','');
  const OP=[[1,'בזמן הפסטור',[0,'💀','💀'],0,'❌ בחום של הפסטור האנזים עובר דנטורציה, ולא יפעל בהמשך.','r'],
    [2,'אחרי הפסטור, לפני ההקפאה',[0,0,'✅','🐢'],.95,'✅ בטמפרטורה נוחה האנזים פועל, ויש לו זמן לפרק. במקפיא הוא כמעט עוצר, וזה בסדר: העבודה כבר נעשתה.','g'],
    [3,'עם הכנסה למקפיא',[0,0,0,'🐢'],.15,'❌ בקור האנזים פועל לאט מאוד (ולא עובר דנטורציה). כמעט שום קזאין לא יפורק.','r'],
    [0,'מעט בכל שלב',['✅','💀','✅','🐢'],.55,'❌ מה שהוסיפו לפני הפסטור או בזמנו נהרס. וגם: אנזים לא "נעלם" אחרי שפעל, ולכן אין צורך להוסיף כל הזמן.','r']];
  const row=api.el('div','chrow');side.appendChild(row);
  OP.forEach(([at,n,marks,amt,t,c])=>api.btn(row,n,b=>{row.querySelectorAll('.b').forEach(x=>x.classList.toggle('on',x===b));st.forEach(s=>s.textContent='');
    marks.forEach((m,i)=>{if(!m)return;wait(api,300*i,()=>{st[i].textContent=m;pop(api,st[i]);});});
    tween(api,1300,p=>bar.setAttribute('width',(620*amt*p).toFixed(0)));info.className='box '+c;info.innerHTML=t;}));
  api.box(side,'✅ פועל, 💀 דנטורציה, 🐢 איטי מאוד.','');
 }});

/* שאלה 9: ארבע המבחנות */
const TUBES=[[1,1,1,20],[2,1,0,20],[3,0,1,37],[4,1,1,100]];
Kit.lab('q77',{t:'🧪 ארבע המבחנות',sub:'מחכים כמה זמן, ובודקים איפה נוצר גלוקוז. לחצו על מבחנה כדי לראות למה.',how:['הפעילו את השעון','צפו בכל מבחנה','לחצו להסבר'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');const G=[];
  const WHY=['✅ יש מצע (עמילן) ויש אנזים פעיל. ב-20 מעלות התגובה איטית יותר, אבל קורית: נוצר גלוקוז.','❌ אין אנזים. בלי אנזים העמילן כמעט לא מתפרק.','❌ אין מצע. האנזים מוכן לפעול, אבל אין מה לפרק. גם טמפרטורה מיטבית לא תעזור.','❌ ב-100 מעלות האנזים עובר דנטורציה, והאתר הפעיל נהרס.'];
  TUBES.forEach(([n,st,en,t],i)=>{const x=680-i*190;const g=S('g',{},sv);g.style.cursor='pointer';
    S('path',{d:`M${x-40} 80V380C${x-40} 430 ${x+40} 430 ${x+40} 380V80`,fill:t===100?'#fee2e2':t===37?'#fef9c3':'#e0f2fe',stroke:'#334155','stroke-width':4},g);
    T(g,x,60,'מבחנה '+n,26);T(g,x,470,`${L}${t}°C${R}`,26,{ltr:true});T(g,x,508,(st?'עמילן ':'')+(st&&en?'+ ':'')+(en?'אנזים':''),24,{fill:'#475569'});
    const dots=S('g',{},g);for(let k=0;k<8&&st;k++)S('rect',{x:x-28+(k%3)*20,y:250+Math.floor(k/3)*40,width:16,height:16,rx:3,fill:'#a16207'},dots);
    if(en)S('path',{d:`M${x+8} 200a14 14 0 1 1 0 .1z`,fill:t===100?'#fca5a5':'#facc15',stroke:'#92400e','stroke-width':2},g);
    G.push({x,dots,ok:st&&en&&t<60});g.onclick=e=>{e.stopPropagation();info.className='box '+(i===0?'g':'r');info.innerHTML=`<b>מבחנה ${n}:</b> ${WHY[i]}`;};});
  const info=api.box(side,'לחצו "חכו" ואז על המבחנות.','');const row=api.el('div','gorow');side.appendChild(row);
  goBtn(api,row,'⏳ חכו 30 דקות',()=>{G.forEach(g=>{if(!g.ok)return;[...g.dots.children].forEach((r,k)=>wait(api,250*k,()=>{r.setAttribute('fill','#16a34a');r.setAttribute('rx',8);pop(api,r);}));});
    wait(api,2300,()=>{info.className='box g';info.innerHTML='רק במבחנה 1 העמילן (חום) התפרק לגלוקוז (ירוק). לחצו על כל מבחנה כדי לראות למה.';});});
 }});

/* שאלה 10: מוסיפים חומר לגרף */
Kit.lab('q78',{t:'➕ מוסיפים חומר לגרף',sub:'הנקודה האדומה היא החץ בשאלה. נסו להוסיף כל אחד מהחומרים, וראו מה קורה לקצב.',how:['בחרו חומר','צפו בנקודה','השוו'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 820 540','labsvg');
  const A=axes(sv,100,50,660,400,'ריכוז החד-סוכר','קצב בניית העמילן',{fs:26});const f0=sat(.18,.62);A.path(f0,'#0f172a',6);
  const extra=S('g',{},sv);const d=A.dot(.72,f0(.72),'#dc2626',14);const info=api.box(side,'בחרו מה להוסיף.','');
  const mvDot=(u,v)=>{const x0=+d.getAttribute('cx'),y0=+d.getAttribute('cy');tween(api,1000,p=>{d.setAttribute('cx',x0+(A.X(u)-x0)*p);d.setAttribute('cy',y0+(A.Y(v)-y0)*p);});};
  const OP=[['🍬 חד-סוכר',()=>{extra.innerHTML='';mvDot(.92,f0(.92));return ['❌ הנקודה זזה ימינה על המישור, והקצב כמעט לא השתנה. כל האנזימים כבר תפוסים.','r'];}],
   ['🍞 עמילן',()=>{extra.innerHTML='';mvDot(.72,f0(.72));return ['❌ עמילן הוא התוצר, לא המצע. הוספה שלו לא מעלה את קצב הבנייה.','r'];}],
   ['⚙️ אנזים A',()=>{extra.innerHTML='';const p=A.path(sat(.18,.95),'#16a34a',6,'10 8');extra.appendChild(p);drawIn(api,p,900);mvDot(.72,sat(.18,.95)(.72));return ['✅ יותר אנזים, יותר אתרים פעילים, והמישור עולה. בנקודה הזו האנזים הוא הגורם המגביל.','g'];}],
   ['💧 מים',()=>{extra.innerHTML='';mvDot(.55,f0(.55)*.92);return ['❌ מים מדללים את התמיסה: הריכוזים יורדים, והקצב לא עולה.','r'];}]];
  const row=api.el('div','chrow');side.appendChild(row);
  OP.forEach(([n,fn])=>api.btn(row,n,b=>{row.querySelectorAll('.b').forEach(x=>x.classList.toggle('on',x===b));const [t,c]=fn();info.className='box '+c;info.innerHTML=t;}));
 }});

/* שאלה 8: אותה מעבדת חניה, עם מעכב תחרותי מוכן */
if(Kit.LABS.parking)Kit.lab('q76',Kit.LABS.parking);
})();
