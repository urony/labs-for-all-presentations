window.__deck={S:function(){return[]},cur:0,editing:false,go:function(){},next:function(){},show:function(){}};window.Deck={cleaners:[],component:function(){}};
;
window.KIT={"labsUrl": "https://urony.github.io/labs-for-all-presentations/evolution", "labsLive": "all", "title": "אבולוציה", "stations": [{"name": "איך הכול התחיל: שונות", "icon": "🧬", "color": "#0f766e"}, {"name": "פעילות: עיצוב פנים", "icon": "🎨", "color": "#be185d"}, {"name": "ברירה טבעית", "icon": "🦋", "color": "#b45309"}, {"name": "כשירות והתאמה", "icon": "🦁", "color": "#a16207"}, {"name": "איך נוצר מין חדש?", "icon": "🐴", "color": "#7c3aed"}, {"name": "מהבגרות באהבה", "icon": "🎓", "color": "#c0102a"}, {"name": "מוצא האדם", "icon": "🦴", "color": "#475569"}], "glossary": [["אבולוציה", "Evolution", "שינוי בתכונות התורשתיות של אוכלוסייה במהלך דורות.", ["האבולוציה"]], ["מוטציה", "Mutation", "שינוי אקראי ברצף ה-DNA. עוברת בתורשה רק אם היא בתאי רבייה.", ["מוטציות"]], ["שונות גנטית", "Genetic variation", "הבדלים ב-DNA בין פרטים באותה אוכלוסייה.", ["שונות", "מגוון גנטי"]], ["שחלוף", "Crossing over", "החלפת קטעים בין כרומוזומים הומולוגיים במיוזה, שיוצרת צירופים חדשים של אללים.", []], ["ברירה טבעית", "Natural selection", "פרטים בעלי תכונות מתאימות לסביבה שורדים ומתרבים יותר, ולכן תכונותיהם נעשות נפוצות.", ["הברירה הטבעית", "ברֵרה טבעית"]], ["ברירה זוויגית", "Sexual selection", "ברירה לפי ההצלחה במציאת בן זוג, למשל בחירה של הנקבה.", []], ["לחץ בררתי", "Selective pressure", "גורם בסביבה שמשפיע על מי ישרוד ויתרבה.", ["לחץ הברירה"]], ["כשירות", "Fitness", "מספר הצאצאים שהפרט מעמיד, שמגיעים לבגרות ומתרבים בעצמם.", ["הכשירים", "כשיר"]], ["התאמה", "Adaptation", "תכונה תורשתית שמגדילה את סיכויי הפרט לשרוד ולהתרבות בסביבתו.", ["התאמות", "מותאמים"]], ["הסתגלות", "Acclimatization", "שינוי בגוף הפרט במהלך חייו, הפיך, שלא עובר בתורשה.", []], ["איברים הומולוגיים", "Homologous organs", "איברים עם אותו מבנה בסיסי ומוצא משותף, גם אם תפקידם שונה.", []], ["גני הוקס", "Hox genes", "גנים שקובעים את תוכנית הגוף: איזה איבר יתפתח באיזה מקטע.", []], ["מין ביולוגי", "Biological species", "אוכלוסיות שיכולות להתרבות זו עם זו ולהעמיד צאצאים פוריים.", ["מינים ביולוגיים", "מין חדש"]], ["בידוד רבייתי", "Reproductive isolation", "מצב שבו אוכלוסיות דומות כבר לא יכולות להתרבות זו עם זו.", []], ["הפרדה גאוגרפית", "Geographic isolation", "מחסום פיזי (הר, נהר, ים) שמפריד בין חלקי אוכלוסייה.", []], ["נישה אקולוגית", "Ecological niche", "ה\"מקצוע\" של מין: מה הוא אוכל, איפה ומתי הוא פעיל.", []], ["אב קדמון משותף", "Common ancestor", "מין קדום שממנו התפצלו שני מינים או יותר.", []], ["הומינינים", "Hominins", "האדם וכל קרוביו הקדומים שהלכו על שתיים, אחרי ההתפצלות מהשימפנזים.", ["הומונידים"]], ["למארקיזם", "Lamarckism", "רעיון שגוי שלפיו תכונות שנרכשו במהלך החיים עוברות בתורשה.", ["למארק"]], ["אריתרופויאטין", "Erythropoietin (EPO)", "הורמון שמפרישות הכליות, ומעודד ייצור תאי דם אדומים.", []]]};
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
/* אבולוציה: מעבדות והמחשות (אושרו על ידי אורי, 11.12.2026).
   מעבדות: אוכלוסיית הפרצופים (faces), אתם הציפור (bird), מסדרים את השלבים (order), התאמה או הסתגלות (adapt),
   דרווין או למארק (lamarck), מכונת הכלאיים (hybrid), מי חי מתי (when).
   המחשות לשאלות: fitness (32), order (47), lamarck (49), q48, q50 (גם 26), q51.
   כללים: שום דבר לא מסומן מראש; ניבוי לפני תוצאה; טעות = "לא נכון" וניסיון נוסף בלי לגלות; הבחירה משנה את התוצאה;
   הקליקר מתקדם בשלבים (כפתורי .go ו-api.onNext), ובסוף המסלול סוגר וממשיך. */
(function(){
'use strict';
if(!window.Kit)return;
const NS='http://www.w3.org/2000/svg';
const S=(tag,a,p,txt)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;if(p)p.appendChild(e);return e;};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
function T(p,x,y,str,size,o){o=o||{};const an=o.a&&!o.ltr?{end:'start',start:'end'}[o.a]:o.a;const t=S('text',{x,y,'font-size':size,'text-anchor':an||'middle','font-weight':o.w||700,fill:o.fill||'#0f172a',direction:o.ltr?'ltr':'rtl'},p);t.textContent=str;return t;}
function tween(api,ms,fn,done){if(api.reduced){fn(1);if(done)done();return;}const t0=performance.now();
  api.frame((dt,now)=>{const p=Math.max(0,Math.min(1,(now-t0)/ms));fn(ease(p));if(p>=1){if(done)done();return false;}});}
const popIn=(a,e)=>pop(a,e);
function pop(api,el){if(api.reduced||!el.animate)return;if(el instanceof SVGElement){el.animate([{opacity:0},{opacity:1}],{duration:420});return;}el.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.3,1.4,.6,1)'});}
function fade(api,el,to){if(api.reduced||!el.animate){el.style.opacity=to;return;}el.animate([{opacity:getComputedStyle(el).opacity},{opacity:to}],{duration:600,fill:'forwards'});}
function ask(api,parent,q,opts,onOk){const w=api.el('div','pred');w.innerHTML=`<div class="pq">🤔 ${q}</div>`;const row=api.el('div','popts'),fb=api.el('div','pfb');w.append(row,fb);
  shuffle(opts).forEach(o=>{const b=api.el('button','b',o.t);b.onclick=e=>{e.stopPropagation();b.blur();if(b.disabled)return;
    if(o.ok){row.querySelectorAll('.b').forEach(x=>{x.disabled=true;if(x!==b)x.style.display='none';});b.classList.add('ok');w.classList.add('done');fb.innerHTML='✅ נכון. '+(o.why||'');fb.className='pfb in ok';if(onOk)onOk();}
    else{b.disabled=true;b.classList.add('no');fb.innerHTML='❌ לא נכון. '+(o.why?o.why+' ':'')+'נסו שוב.';fb.className='pfb in no';}};row.appendChild(b);});
  parent.appendChild(w);return w;}
function goBtn(api,parent,label,fn,ms){parent.querySelectorAll('.b.go[data-used]').forEach(x=>x.remove());const b=api.btn(parent,label,()=>{if(b.disabled)return;b.disabled=true;b.dataset.used=1;hold(api,ms||1200);fn();},'go');return b;}
function hold(api,ms){api.busyUntil=Math.max(api.busyUntil||0,performance.now()+ms);}
const busy=api=>performance.now()<(api.busyUntil||0);
{const kl=document.getElementById('klab');if(kl)new MutationObserver(ms=>{if(ms.every(m=>m.target.closest&&m.target.closest('.main')))return;const sd=kl.querySelector('.side');if(sd&&sd.scrollHeight>sd.clientHeight)sd.scrollTop=sd.scrollHeight;}).observe(kl,{childList:true,subtree:true});}

/* ============================ 1. אוכלוסיית הפרצופים ============================ */
const HAIR=['ארוך','קצר','קירח'];
function face(p,x,y,f,s){const g=S('g',{transform:`translate(${x},${y}) scale(${s||1})`},p);
  const skin=['#fcd9b6','#e8b48a','#a86b42','#f5c9a0'][f.skin];
  if(f.hair===0)S('path',{d:'M-40 -10 Q-46 50 -30 62 L-24 0 Q0 -30 24 0 L30 62 Q46 50 40 -10 Q30 -52 0 -52 Q-30 -52 -40 -10Z',fill:f.hc},g);
  S('ellipse',{cx:0,cy:4,rx:32,ry:40,fill:skin,stroke:'#7c2d12','stroke-width':2},g);
  if(f.hair===1)S('path',{d:'M-32 -6 Q-30 -46 0 -46 Q30 -46 32 -6 Q20 -26 0 -26 Q-20 -26 -32 -6Z',fill:f.hc},g);
  if(f.brow){S('path',{d:'M-22 -12 q8 -6 16 0',stroke:'#3f2a1d','stroke-width':4,fill:'none','stroke-linecap':'round'},g);S('path',{d:'M6 -12 q8 -6 16 0',stroke:'#3f2a1d','stroke-width':4,fill:'none','stroke-linecap':'round'},g);}
  S('circle',{cx:-13,cy:0,r:5.5,fill:f.eye},g);S('circle',{cx:13,cy:0,r:5.5,fill:f.eye},g);
  S('path',{d:'M-3 8 q3 8 6 0',stroke:'#7c2d12','stroke-width':2,fill:'none'},g);S('path',{d:'M-12 22 q12 10 24 0',stroke:'#9f1239','stroke-width':3,fill:'none','stroke-linecap':'round'},g);
  if(f.acc)S('path',{d:'M18 -40 l14 -10 l0 20z M18 -40 l-14 -10 l0 20z',fill:'#ec4899',stroke:'#831843','stroke-width':1.5,transform:'translate(8 6)'},g);
  /* בן או בת (סבב הערות 11.12) */
  S('circle',{cx:30,cy:36,r:13,fill:f.sex?'#fce7f3':'#dbeafe',stroke:f.sex?'#be185d':'#1d4ed8','stroke-width':2.5},g);S('text',{x:30,y:43,'font-size':20,'text-anchor':'middle','font-weight':800,fill:f.sex?'#9d174d':'#1e3a8a'},g).textContent=f.sex?'♀':'♂';
  f.g=g;return g;}
function rndFace(){return {sex:Math.random()<.5?1:0,hair:Math.floor(Math.random()*3),brow:Math.random()<.6,acc:Math.random()<.35,eye:['#1e3a8a','#78350f','#166534'][Math.floor(Math.random()*3)],hc:['#1c1917','#a16207','#facc15','#7c2d12'][Math.floor(Math.random()*4)],skin:Math.floor(Math.random()*4)};}
Kit.lab('faces',{t:'🧑‍🎨 אוכלוסיית הפרצופים',sub:'אוכלוסייה של 24 "יצורים" עם תכונות אקראיות. משנים את הסביבה, ועוקבים מי שורד ומה עובר לדור הבא.',
 how:['האוכלוסייה','קור','רבייה','גשם חומצי','משטרת האופנה'],
 build(body,api){
  const side=api.side(),main=api.main();const cPred=api.el('div',''),cGo=api.el('div','gorow'),cap=api.el('div','');side.append(cPred,cGo,cap);
  const sv=api.svg(main,'0 0 800 570','labsvg');const lay=S('g',{},sv);const stat=S('g',{},sv);let pop=[];
  const N=24;const place=()=>{lay.innerHTML='';pop.forEach((f,k)=>{const r=Math.floor(k/8),c=k%8;face(lay,750-c*96,72+r*134,f,.9);if(f.dead){f.g.style.opacity=.15;}});};
  const count=(fn)=>pop.filter(f=>!f.dead&&fn(f)).length;
  const tally=()=>{stat.innerHTML='';const alive=pop.filter(f=>!f.dead);S('rect',{x:20,y:468,width:760,height:96,rx:14,fill:'#f8fafc',stroke:'#cbd5e1','stroke-width':2},stat);
    T(stat,770,505,`חיים: ${alive.length}`,27,{a:'end'});T(stat,560,505,`♂ בנים: ${count(f=>!f.sex)}`,27,{a:'end',fill:'#1e3a8a'});T(stat,300,505,`♀ בנות: ${count(f=>f.sex)}`,27,{a:'end',fill:'#9d174d'});
    T(stat,770,548,`שיער ארוך: ${count(f=>f.hair===0)}`,27,{a:'end'});T(stat,500,548,`עם גבות: ${count(f=>f.brow)}`,27,{a:'end'});T(stat,260,548,`עם אקססורי: ${count(f=>f.acc)}`,27,{a:'end'});};
  const kill=(fn)=>{pop.forEach(f=>{if(!f.dead&&fn(f)){f.dead=1;fade(api,f.g,.15);}});api.after(700,tally);};
  /* רבייה מינית: לכל צאצא אבא ואמא מהשורדים. דואגים שבכל דור יהיו גם בנים וגם בנות, ושלפחות בן ובת אחד יחזיקו כל תכונה מגינה */
  const breed=(inheritAcc)=>{const par=pop.filter(f=>!f.dead),M=par.filter(f=>!f.sex),F=par.filter(f=>f.sex);const r=a=>a[Math.floor(Math.random()*a.length)];
    pop=Array.from({length:N},(_,k)=>{const a=r(M),b=r(F),p1=Math.random()<.5?a:b,p2=Math.random()<.5?a:b;
      return {sex:k%2,hair:p1.hair,brow:p2.brow,eye:Math.random()<.5?a.eye:b.eye,hc:p1.hc,skin:p2.skin,acc:inheritAcc?r([a,b]).acc:Math.random()<.35};});
    [0,1,2,3].forEach(k=>{pop[k].brow=true;pop[k].acc=false;});pop=shuffle(pop);place();lay.querySelectorAll(':scope>g').forEach((g,k)=>api.after(k*25,()=>popIn(api,g)));tally();};
  pop=Array.from({length:N},rndFace);[0,1,2,3,4,5].forEach(k=>{pop[k].hair=0;pop[k].sex=k%2;pop[k].brow=k<4;pop[k].acc=false;});pop=shuffle(pop);place();tally();
  api.box(cap,'כל יצור קיבל תכונות באקראי: שיער ארוך, קצר או קירח; גבות או בלי; אקססורי או בלי. אף אחד לא "יודע" מה יקרה.','');
  ask(api,cPred,'מתחילה עונת קרח, ממש קר. מי ישרוד?',[{t:'רק בעלי שיער ארוך',ok:true,why:'שיער ארוך שומר על החום.'},{t:'כולם, כי יגדלו שיער',why:'האם יצור יכול לשנות את הגנים שלו בגלל הקור?'},{t:'רק בעלי גבות',why:'מה מגן מפני הקור?'}],
   ()=>goBtn(api,cGo,'❄️ עונת קרח',()=>{kill(f=>f.hair!==0);cap.innerHTML='';api.box(cap,'❄️ כל מי שבלי שיער ארוך נכחד. שימו לב: התכונה היתה קיימת <b>לפני</b> הקור.','y');
     goBtn(api,cGo,'💞 רבייה: הדור הבא',()=>{breed(true);cap.innerHTML='';api.box(cap,'השורדים מתרבים, והצאצאים יורשים את התכונות שלהם. <b>עכשיו לכולם שיער ארוך.</b>','g');api.box(cap,'💡 לרבייה צריך בן ובת. אם במקרה היו שורדים רק בנים או רק בנות, האוכלוסייה הייתה נכחדת, גם אם כולם מותאמים לקור.','');
       cPred.innerHTML='';ask(api,cPred,'יורד גשם חומצי, שעלול להיכנס לעיניים. מי ישרוד?',[{t:'בעלי גבות',ok:true,why:'הגבות מסיטות את הטיפות מהעיניים.'},{t:'כולם, כי לכולם שיער ארוך',why:'מה מגן על העיניים?'},{t:'בעלי אקססורי',why:'האם האקססורי מגן על העיניים?'}],
        ()=>goBtn(api,cGo,'🌧️ גשם חומצי',()=>{kill(f=>!f.brow);cap.innerHTML='';api.box(cap,'🌧️ מי שבלי גבות נכחד.','y');
          goBtn(api,cGo,'💞 רבייה',()=>{breed(true);cap.innerHTML='';api.box(cap,'הדור הבא: <b>שעירים עם הגנה על העיניים.</b>','g');
            cPred.innerHTML='';ask(api,cPred,'מתקפת משטרת האופנה! כל מי שיש לו אקססורי נכחד. מה יהיה בדור הבא?',[{t:'שוב יהיו בעלי אקססורי',ok:true,why:'אקססורי לא נקבע בגנים, ולכן הוא לא עובר בתורשה. הברירה לא משנה אותו.'},{t:'לאף אחד לא יהיה אקססורי',why:'האם אקססורי עובר בתורשה?'},{t:'יהיו פחות בעלי גבות',why:'מה קשור בין אקססורי לגבות?'}],
             ()=>goBtn(api,cGo,'👮 משטרת האופנה',()=>{kill(f=>f.acc);cap.innerHTML='';api.box(cap,'👮 בעלי האקססורי נכחדו.','y');
               goBtn(api,cGo,'💞 רבייה',()=>{breed(false);cap.innerHTML='';api.box(cap,'<b>המסקנה:</b> הברירה שינתה את האוכלוסייה רק בתכונות <b>תורשתיות</b> (שיער, גבות). אקססורי חזר, כי הוא לא בגנים: "אם זה לא בגנים, זה לא קיים".','v');},1200);},1200));},1200);},1200));},1200);},1200));
  api.onNext=()=>busy(api);
 }});

/* ============================ 2. אתם הציפור ============================ */
function moth(p,x,y,dark,rot){const g=S('g',{transform:`translate(${x},${y}) rotate(${rot||0})`},p);
  S('path',{d:'M0 -13 L-40 13 Q-20 20 0 11 Q20 20 40 13Z',fill:dark?'#1c1917':'#e7e5e4',stroke:dark?'#0c0a09':'#78716c','stroke-width':1.5,'stroke-linejoin':'round'},g);
  if(!dark)for(let k=0;k<12;k++){const a=(Math.random()*2-1)*28;if(Math.abs(a)<4)continue;S('circle',{cx:a,cy:-3+Math.random()*12+Math.abs(a)*.18,r:1+Math.random()*1.2,fill:'#57534e'},g);}
  S('path',{d:'M0 -15 Q4 0 0 13 Q-4 0 0 -15Z',fill:dark?'#292524':'#78716c'},g);S('rect',{x:-44,y:-24,width:88,height:48,fill:'transparent'},g);return g;}
Kit.lab('bird',{t:'🐦 אתם הציפור!',sub:'גזעי העצים מפויחים. יש לכם 10 שניות: לחצו על כל עש שאתם מצליחים לראות, וזה האוכל שלכם. אחר כך השורדים מתרבים.',
 how:['צדים','תוצאות','רבייה','שוב'],
 build(body,api){
  const side=api.side(),main=api.main();const cPred=api.el('div',''),cGo=api.el('div','gorow'),cap=api.el('div','');side.append(cPred,cGo,cap);
  const sv=api.svg(main,'0 0 800 570','labsvg');S('rect',{x:0,y:0,width:800,height:470,rx:16,fill:'#3f3a36'},sv);
  const tex=S('g',{opacity:.5},sv);for(let k=0;k<120;k++)S('path',{d:`M${Math.random()*800} ${10+Math.random()*410} q${Math.random()*20-10} 20 ${Math.random()*14-7} 40`,stroke:Math.random()<.5?'#1c1917':'#57534e','stroke-width':2+Math.random()*4,fill:'none'},tex);
  const lay=S('g',{},sv);const timer=T(sv,400,40,'',34,{fill:'#fde68a',w:800});const G=S('g',{},sv);let darkF=.5,gen=0,live=false,ms=[];
  S('line',{x1:40,y1:552,x2:760,y2:552,stroke:'#475569','stroke-width':2},G);T(G,780,520,'כהים:',30,{a:'end',fill:'#1c1917'});
  const bar=(f)=>{const x=640-gen*130;const r=S('rect',{x:x-40,y:552,width:80,height:0,fill:'#1c1917',rx:5},G);tween(api,600,p=>{r.setAttribute('y',552-46*f*p);r.setAttribute('height',46*f*p);});
    T(G,x,546-46*f,Math.round(f*100)+'%',28,{ltr:1,fill:'#1c1917'});T(G,x,570,gen?'דור '+(gen+1):'בהתחלה',27,{fill:'#475569'});};
  const spawn=()=>{lay.innerHTML='';ms=[];const n=30,nd=Math.round(n*darkF);for(let k=0;k<n;k++){const d=k<nd;const g=moth(lay,40+Math.random()*720,70+Math.random()*380,d,Math.random()*60-30);
      g.style.cursor='pointer';const m={g,d,dead:false};ms.push(m);g.addEventListener('click',e=>{e.stopPropagation();if(!live||m.dead)return;m.dead=true;fade(api,g,0);});}};
  const hunt=()=>{spawn();live=true;let t=10;timer.textContent='⏱️ 10';const id=api.every(1000,()=>{t--;timer.textContent=t>0?'⏱️ '+t:'';if(t<=0){clearInterval(id);live=false;done();}});hold(api,10500);};
  const done=()=>{const ed=ms.filter(m=>m.dead&&m.d).length,el=ms.filter(m=>m.dead&&!m.d).length,sd=ms.filter(m=>!m.dead&&m.d).length,sl=ms.filter(m=>!m.dead&&!m.d).length;
    cap.innerHTML='';api.box(cap,`אכלתם <b>${el}</b> בהירים ו-<b>${ed}</b> כהים. שרדו ${sl} בהירים ו-${sd} כהים.`,'y');
    goBtn(api,cGo,'💞 השורדים מתרבים',()=>{darkF=(sd+sl)?sd/(sd+sl):darkF;gen++;bar(darkF);
      if(gen<3){cap.innerHTML='';api.box(cap,`בדור הבא ${Math.round(darkF*100)}% מהעשים כהים. עוד סבב?`,'g');goBtn(api,cGo,'🐦 עוד סבב ציד',hunt,600);}
      else{cap.innerHTML='';api.box(cap,'<b>המסקנה:</b> אתם, הציפורים, הייתם לחץ הברירה. העשים לא "החליטו" להיות כהים: פשוט את הבהירים קל יותר לראות, ולכן הכהים שרדו, התרבו, ונעשו נפוצים. ושימו לב: בטבע כמעט תמיד נשארים כמה בהירים, כי הציפורים לא מוצאות את כולם.','v');}},1000);};
  bar(darkF);api.box(cap,'בהתחלה חצי מהעשים בהירים וחצי כהים.','');
  ask(api,cPred,'על גזע מפויח, את אילו עשים תמצאו יותר בקלות?',[{t:'את הבהירים',ok:true,why:'הם בולטים על הרקע הכהה.'},{t:'את הכהים',why:'איזה צבע בולט על גזע כהה?'},{t:'אין הבדל',why:'נסו לדמיין עש לבן על פיח שחור.'}],()=>goBtn(api,cGo,'🐦 מתחילים לצוד! (10 שניות)',hunt,600));
  api.onNext=()=>busy(api)||live;
 }});

/* ============================ 3. מסדרים את השלבים ============================ */
const STEPS=[['🎲','מוטציות אקראיות יוצרות שונות גנטית באוכלוסייה.'],['🌦️','מתרחש שינוי בסביבה (לחץ בררתי).'],['🏆','הפרטים המותאמים לסביבה החדשה שורדים.'],
  ['💞','השורדים מתרבים ומעבירים את התכונה לצאצאים.'],['📈','במשך הדורות, התכונה המתאימה הופכת לנפוצה.']];
Kit.lab('order',{t:'🧩 מסדרים את שלבי הברירה הטבעית',sub:'לוחצים על השלבים לפי הסדר הנכון, מהראשון ועד האחרון.',how:['בוחרים את השלב הבא','בונים את השרשרת'],
 build(body,api){
  const side=api.side(),main=api.main();const cap=api.el('div','');side.append(cap);
  const sv=api.svg(main,'0 0 800 570','labsvg');const chain=S('g',{},sv);let k=0,miss=0;
  const pool=api.el('div','chrow');const hint=api.el('div','sm','✋ איזה שלב בא עכשיו?');cap.appendChild(hint);cap.appendChild(pool);const fb=api.el('div','');cap.appendChild(fb);
  const add=(i)=>{const y=20+k*108;const g=S('g',{},chain);S('rect',{x:20,y,width:760,height:84,rx:18,fill:'#fff',stroke:'#0f766e','stroke-width':3},g);
    S('circle',{cx:740,cy:y+42,r:28,fill:'#0f766e'},g);T(g,740,y+52,String(k+1),28,{fill:'#fff',ltr:1});T(g,700,y+52,STEPS[i][0]+' '+STEPS[i][1],26,{a:'end'});
    if(k<4)T(g,400,y+104,'↓',28,{fill:'#0f766e'});pop(api,g);};
  shuffle(STEPS.map((s,i)=>i)).forEach(i=>{const b=api.btn(pool,STEPS[i][0]+' '+STEPS[i][1],()=>{if(b.disabled)return;
      if(i===k){b.disabled=true;b.style.display='none';add(i);k++;fb.innerHTML='';if(k===5){hint.remove();pool.remove();}if(k===5)api.box(fb,`<b>מעולה!</b> ${miss?'('+miss+' ניסיונות לא נכונים בדרך.) ':''}שימו לב: השונות קיימת <b>לפני</b> השינוי בסביבה. הסביבה רק בוררת.`,'v');}
      else{miss++;fb.innerHTML='';api.box(fb,'❌ לא נכון. מה צריך לקרות קודם? נסו שוב.','r');}});});
  api.onNext=()=>{if(k>=5)return false;const nb=[...pool.querySelectorAll('.b')].find(b=>!b.disabled&&b.textContent.startsWith(STEPS[k][0]));if(nb)nb.click();return true;};
 }});

/* ============================ 4-5. מיונים: התאמה או הסתגלות, דרווין או למארק ============================ */
function sortLab(key,def){Kit.lab(key,{t:def.t,sub:def.sub,how:['קוראים','בוחרים','הבא'],
 build(body,api){const side=api.side(),main=api.main();const cGo=api.el('div','gorow'),cRes=api.el('div','');side.append(cGo,cRes);
  const items=shuffle(def.items);let i=0,first=0;const sv=api.svg(main,'0 0 800 570','labsvg');const [A,B]=def.cats;
  S('rect',{x:420,y:14,width:360,height:548,rx:20,fill:A.bg,stroke:A.c,'stroke-width':3},sv);S('rect',{x:20,y:14,width:360,height:548,rx:20,fill:B.bg,stroke:B.c,'stroke-width':3},sv);
  T(sv,600,54,A.t,30,{fill:A.ink});T(sv,200,54,B.t,30,{fill:B.ink});const placed={a:0,b:0};
  const show=()=>{cRes.innerHTML='';cGo.innerHTML='';if(i>=items.length){api.box(cRes,`<b>סיימתם!</b> ${first} מתוך ${items.length} נכונים כבר בניסיון הראשון.<br>${def.end}`,'g');return;}
    const [txt,k,short,why]=items[i];let tries=0;api.box(cRes,`<b>${i+1} מתוך ${items.length}:</b><br>${txt}`,'y');
    ask(api,cRes,def.q,[{t:A.t,ok:k==='a',why:k==='a'?why:''},{t:B.t,ok:k==='b',why:k==='b'?why:''}],()=>{if(!tries)first++;
      const x=k==='a'?600:200,y=84+placed[k]++*66;const g=S('g',{},sv);S('rect',{x:x-172,y,width:344,height:56,rx:12,fill:'#fff',stroke:k==='a'?A.c:B.c,'stroke-width':2},g);T(g,x,y+38,short,28,{w:700});pop(api,g);i++;goBtn(api,cGo,i<items.length?'▶ הבא':'▶ סיכום',show,300);});
    cRes.querySelectorAll('.pred .b').forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('no'))tries++;}));};
  show();api.onNext=()=>busy(api);}});}
sortLab('adapt',{t:'🧗 התאמה או הסתגלות?',sub:'התאמה: תכונה תורשתית שנבררה במשך דורות. הסתגלות: שינוי בפרט במהלך חייו, הפיך ולא עובר בתורשה.',q:'התאמה או הסתגלות?',
 cats:[{t:'🧬 התאמה',c:'#1d4ed8',bg:'#eff6ff',ink:'#1e3a8a'},{t:'🔄 הסתגלות',c:'#7c3aed',bg:'#f5f3ff',ink:'#4c1d95'}],
 end:'התאמה עוברת בתורשה ונוצרת בברירה טבעית. הסתגלות קורה לפרט, ונעלמת כשהתנאים חוזרים.',
 items:[['מטפס שעולה להרים, ואחרי כמה שבועות יש לו יותר תאי דם אדומים.','b','מטפס: יותר תאי דם','שינוי בפרט עצמו, והוא הפיך כשהוא יורד.'],
  ['לגמל יש ריסים ארוכים ונחיריים שנסגרים מפני חול.','a','ריסי הגמל','זו תכונה מולדת ותורשתית.'],
  ['העור שלכם משתזף אחרי שבוע בים.','b','שיזוף בקיץ','זה נעלם בחורף ולא עובר לילדים.'],
  ['לדובי קוטב יש שכבת שומן עבה ופרווה לבנה.','a','דוב הקוטב','תכונות תורשתיות שנבררו במשך דורות.'],
  ['השרירים שלכם גדלים אחרי חודשיים של כושר.','b','שרירים מכושר','הילדים שלכם לא ייוולדו עם שרירים.'],
  ['לקקטוס יש קוצים במקום עלים, וכך הוא מאבד פחות מים.','a','קוצי הקקטוס','מבנה תורשתי שמתאים למדבר.'],
  ['לבני שרפה (שרפים) בהרי האנדים יש המוגלובין שקושר חמצן טוב יותר.','a','המוגלובין בהרי האנדים','שינוי גנטי שעובר בתורשה.'],
  ['אחרי כמה ימים בחושך העיניים רואות טוב יותר בלילה.','b','ראיית לילה','שינוי זמני בפרט.']]});
sortLab('lamarck',{t:'🦒 דרווין או למארק?',sub:'למארק חשב שפרטים משנים את עצמם לפי הצורך ומורישים את השינוי. דרווין: יש שונות מראש, והסביבה בוררת. לכל משפט: איזה ניסוח הוא?',q:'זה ניסוח של דרווין (נכון) או של למארק (שגוי)?',
 cats:[{t:'✅ דרווין',c:'#15803d',bg:'#f0fdf4',ink:'#14532d'},{t:'❌ למארק',c:'#c0102a',bg:'#fff1f2',ink:'#881337'}],
 end:'בבגרות: לא כותבים "הפרטים הסתגלו" או "פיתחו". כותבים: "היתה שונות, המותאמים שרדו, התרבו והורישו".',
 items:[['הג׳ירפות מתחו את הצוואר כדי להגיע לעלים, והצאצאים נולדו עם צוואר ארוך יותר.','b','הג׳ירפה "נמתחה"','תכונה שנרכשה בחיים לא עוברת בתורשה.'],
  ['היו ג׳ירפות עם צוואר ארוך יותר, הן השיגו יותר מזון, שרדו והעמידו יותר צאצאים.','a','ג׳ירפות ארוכות שרדו','שונות קיימת, והסביבה בוררת.'],
  ['החיידקים פיתחו עמידות כדי לא למות מהאנטיביוטיקה.','b','"פיתחו עמידות"','המוטציה לא נוצרת "כדי". היא אקראית.'],
  ['חיידקים שבמקרה היו עמידים שרדו את האנטיביוטיקה והתרבו.','a','העמידים שרדו','זו ברירה של שונות קיימת.'],
  ['בגלל הקור, לדובים צמחה פרווה עבה יותר, והם העבירו אותה לצאצאים.','b','"צמחה להם פרווה"','הקור לא משנה את הגנים.'],
  ['אחרי הרבה דורות, רוב הפרטים באוכלוסייה מותאמים לסביבה החדשה.','a','רוב האוכלוסייה מותאמת','השינוי הוא באוכלוסייה, במשך דורות.'],
  ['העשים התכהו כדי להסתתר על העצים המפויחים.','b','"התכהו כדי להסתתר"','העשים לא משנים צבע לפי הצורך.'],
  ['על גזעים מפויחים, העשים הכהים נטרפו פחות ולכן הורישו את צבעם ליותר צאצאים.','a','הכהים נטרפו פחות','הסביבה בוררת בין צבעים שכבר קיימים.']]});

/* ============================ 6. מכונת הכלאיים ============================ */
/* סבב הערות 11.12: רואים את הכרומוזומים של שני ההורים נכנסים למכונה ומחפשים בן זוג: צורה, צבע ומספר */
const HYB=[{k:'hd',a:'🐴 סוסה (64)',b:'🫏 חמור (62)',kid:'פרד',n:'63',live:true,fert:false,A:{s:'dot',c:'#92400e',n:6},B:{s:'dot',c:'#a16a3a',n:5},m:'odd',
   why:'הכרומוזומים דומים, ולכן נוצר פרד. אבל 32 + 31 = 63, מספר אי-זוגי: במיוזה לא לכל כרומוזום יש זוג, ולכן הפרד עקר.'},
 {k:'lt',a:'🦁 אריה (38)',b:'🐅 טיגריסית (38)',kid:'ליגר',n:'38',live:true,fert:false,A:{s:'dot',c:'#d97706',n:6},B:{s:'dot',c:'#ea580c',n:6},m:'near',
   why:'אותו מספר, וצורה דומה מאוד, ולכן נוצר ליגר. אבל הגנים עצמם שונים מעט, והזכרים עקרים (רק לפעמים נקבות פוריות).'},
 {k:'hb',a:'🧑 אדם (46)',b:'🐒 בונובו (48)',kid:'אין צאצא',n:'',live:false,fert:false,A:{s:'bar',c:'#dc2626',n:6},B:{s:'bar',c:'#e11d48',n:7},m:'odd',
   why:'דומים מאוד בצבע, בגודל ובצורה (כ-98.7% מה-DNA), אבל 23 מול 24: נשאר כרומוזום בלי זוג. אין הפריה מוצלחת: אלה מינים שונים.'},
 {k:'hn',a:'🧑 אדם (46)',b:'🦌 אנטילופה ניגאי (46)',kid:'אין צאצא',n:'',live:false,fert:false,A:{s:'bar',c:'#dc2626',n:6},B:{s:'dot',c:'#7c3aed',n:6},m:'none',
   why:'אותו מספר כרומוזומים, אבל הם שונים לגמרי: אף כרומוזום לא מוצא בן זוג. מספר זהה לא מספיק.'},
 {k:'dd',a:'🐕 צ׳יוואווה (78)',b:'🐕 דני ענק (78)',kid:'גור כלבים',n:'78',live:true,fert:true,A:{s:'bar',c:'#a16207',n:6},B:{s:'bar',c:'#a16207',n:6},m:'full',
   why:'הכרומוזומים זהים בצבע, בגודל ובצורה: זה אותו מין. הם נראים שונים מאוד, אבל הצאצאים פוריים.'}];
function chrShape(p,x,y,sp,col){if(sp.s==='bar')return S('rect',{x:x-7,y:y-22,width:14,height:44,rx:7,fill:col||sp.c,stroke:'#0f172a','stroke-width':1.5},p);
  return S('circle',{cx:x,cy:y,r:14,fill:col||sp.c,stroke:'#0f172a','stroke-width':1.5},p);}
Kit.lab('hybrid',{t:'🧬 מכונת הכלאיים',sub:'בוחרים זוג הורים, מנחשים מה ייצא, ומפעילים. רואים אם הכרומוזומים של שני ההורים מוצאים בני זוג.',how:['בוחרים זוג','מנחשים','מפעילים'],
 build(body,api){const side=api.side(),main=api.main();const cSel=api.el('div',''),cPred=api.el('div',''),cGo=api.el('div','gorow'),cap=api.el('div','');side.append(cSel,cPred,cGo,cap);
  const sv=api.svg(main,'0 0 800 570','labsvg');const done=new Set();
  const PA=i=>[740-i*38,110],PB=i=>[320-i*38,110];
  const draw=(h,res,hide)=>{sv.innerHTML='';
    S('rect',{x:420,y:14,width:370,height:136,rx:18,fill:'#fff',stroke:'#475569','stroke-width':3},sv);T(sv,605,52,hide?'הורה א':h.a,30,{});
    S('rect',{x:10,y:14,width:370,height:136,rx:18,fill:'#fff',stroke:'#475569','stroke-width':3},sv);T(sv,195,52,hide?'הורה ב':h.b,30,{});
    S('rect',{x:250,y:180,width:300,height:120,rx:26,fill:'#e0e7ff',stroke:'#4338ca','stroke-width':5},sv);T(sv,400,232,'⚙️',46,{});T(sv,400,282,'מכונת הכלאיים',30,{fill:'#312e81'});
    T(sv,400,330,'(בכל הורה מוצגים רק כמה כרומוזומים, להמחשה)',27,{fill:'#475569',w:600});
    const ga=S('g',{},sv),gb=S('g',{},sv);
    if(!hide){for(let i=0;i<h.A.n;i++)chrShape(ga,...PA(i),h.A);for(let i=0;i<h.B.n;i++)chrShape(gb,...PB(i),h.B);}
    return {ga,gb};};
  const run=(h)=>{const {ga,gb}=draw(h,false);const out=S('g',{},sv);
    /* שלב 1: נכנסים למכונה */
    [[ga,1],[gb,-1]].forEach(([g,sd])=>tween(api,900,p=>g.setAttribute('transform',`translate(${-sd*170*p} ${130*p}) scale(${1-.25*p})`)));
    api.after(950,()=>{ga.style.opacity=.15;gb.style.opacity=.15;
      /* שלב 2: יוצאים זוגות */
      const n=Math.max(h.A.n,h.B.n);const x0=400+(n-1)*30;
      for(let i=0;i<n;i++){const x=x0-i*60,y=405;const g=S('g',{opacity:0},out);
        if(i<h.A.n)chrShape(g,x-11,y,h.A);if(i<h.B.n)chrShape(g,x+11,y,h.B);
        const bad=h.m==='none'||(h.m==='odd'&&i>=Math.min(h.A.n,h.B.n));
        if(bad){S('circle',{cx:x,cy:y,r:32,fill:'none',stroke:'#dc2626','stroke-width':4},g);T(g,x,y+60,h.m==='none'?'✗':'?',30,{fill:'#dc2626'});}
        else T(g,x,y+60,'✓',28,{fill:h.m==='near'?'#a16207':'#15803d'});
        api.after(i*160,()=>{g.setAttribute('opacity',1);pop(api,g);});}
      api.after(n*160+300,()=>{const g=S('g',{},out);S('rect',{x:110,y:486,width:580,height:76,rx:20,fill:h.fert?'#dcfce7':h.live?'#fef9c3':'#fee2e2',stroke:h.fert?'#15803d':h.live?'#a16207':'#b91c1c','stroke-width':4},g);
        T(g,400,520,h.kid+(h.n?` (${h.n} כרומוזומים)`:''),30,{w:800});T(g,400,553,h.fert?'✅ צאצאים פוריים: אותו מין':h.live?'⚠️ צאצא חי, אבל עקר':'❌ אין הפריה מוצלחת',28,{fill:'#0f172a'});pop(api,g);});});};
  const pick=h=>{cPred.innerHTML='';cGo.innerHTML='';cap.innerHTML='';draw(h,false);
    ask(api,cPred,'מה ייצא?',[{t:'צאצא פורה',ok:h.fert},{t:'צאצא חי אבל עקר',ok:h.live&&!h.fert},{t:'אין צאצא',ok:!h.live}],
     ()=>goBtn(api,cGo,'⚙️ הפעלה',()=>{run(h);done.add(h.k);api.after(1900,()=>{api.box(cap,h.why,h.fert?'g':'y');if(done.size>=3)api.box(cap,'<b>המסקנה:</b> מין ביולוגי נקבע לפי היכולת להעמיד צאצאים <b>פוריים</b>, ולא לפי המראה או מספר הכרומוזומים בלבד.','v');});},2600));};
  const row=api.el('div','chrow');row.innerHTML='<span class="cl">זוג:</span>';cSel.appendChild(row);shuffle(HYB).forEach(h=>api.btn(row,h.a.split(' (')[0]+' + '+h.b.split(' (')[0],b=>{row.querySelectorAll('.b').forEach(x=>x.classList.toggle('on',x===b));pick(h);}));
  draw(HYB[0],false,true);api.box(cap,'בחרו זוג הורים למעלה.','');
  api.onNext=()=>{if(busy(api))return true;if(cPred.querySelector('.pred:not(.done)')||cGo.querySelector('.b.go:not([data-used])'))return false;
    const nx=[...row.querySelectorAll('.b')].find((b,i)=>!b.classList.contains('on')&&!b.dataset.seen);if(nx&&done.size<HYB.length){nx.dataset.seen=1;nx.click();return true;}return false;};
  row.querySelectorAll('.b').forEach(b=>b.addEventListener('click',()=>b.dataset.seen=1));}});

/* ============================ 7. מי חי מתי? ============================ */
const SP=[['ארדיפיתקוס רמידוס',4.5,4.3,'#a16207'],['אוסטרלופיתקוס אפרנסיס',3.9,2.9,'#b45309'],['פארנתרופוס',2.7,1.2,'#78716c'],['הומו הביליס',2.3,1.4,'#c2410c'],
  ['הומו ארקטוס',2.0,.11,'#dc2626'],['ניאנדרטלים',.4,.04,'#7c3aed'],['הומו פלורסיינסיס',.1,.05,'#0891b2'],['הומו סאפיאנס',.3,0,'#15803d']];
Kit.lab('when',{t:'⏳ מי חי מתי?',sub:'ציר זמן של קרובינו. מגלים שבחלק מהזמן חיו על כדור הארץ כמה מיני אדם באותו זמן.',how:['4.5 מיליון שנה','הזום','מסקנה'],
 build(body,api){const side=api.side(),main=api.main();const cPred=api.el('div',''),cGo=api.el('div','gorow'),cap=api.el('div','');side.append(cPred,cGo,cap);
  const sv=api.svg(main,'0 0 800 570','labsvg');
  const draw=(max,ticks,shown)=>{sv.innerHTML='';const X=m=>60+(m/max)*700;/* ימין = עבר, שמאל = היום */const x=m=>760-(m/max)*700+0;
    S('line',{x1:60,y1:520,x2:760,y2:520,stroke:'#475569','stroke-width':3},sv);ticks.forEach(t=>{S('line',{x1:x(t),y1:514,x2:x(t),y2:526,stroke:'#475569','stroke-width':3},sv);T(sv,x(t),556,t===0?'היום':String(max<1?Math.round(t*1000):t),26,{fill:'#475569'});});
    T(sv,770,500,max<1?'לפני אלפי שנים':'לפני מיליוני שנים',27,{a:'end',fill:'#475569'});
    SP.forEach(([n,a,b,c],i)=>{if(a>max&&b>max)return;const y=30+i*60;const x1=x(Math.min(a,max)),x2=x(b);const r=S('rect',{x:x1,y,width:0,height:40,rx:10,fill:c},sv);
      const w=Math.max(8,x2-x1);if(shown)tween(api,700,p=>r.setAttribute('width',w*p));T(sv,Math.max(x2+8,x1+w+8)>700?x1-8:x2+8,y+29,n,27,{a:Math.max(x2+8,x1+w+8)>700?'end':'start',fill:'#0f172a'});});};
  draw(4.6,[4,3,2,1,0],true);api.box(cap,'כל פס הוא מין. הפס מתחיל כשהמין הופיע ונגמר כשנכחד (לפי המאובנים).','');
  ask(api,cPred,'לפני כ-2 מיליון שנה, כמה מינים של הומינינים חיו באותו זמן?',[{t:'שלושה או יותר',ok:true,why:'פארנתרופוס, הומו הביליס והומו ארקטוס חיו יחד באפריקה.'},{t:'רק אחד',why:'הסתכלו מה עובר בקו של 2 מיליון שנה.'},{t:'אף אחד',why:'חפשו את הקו של 2 מיליון שנה.'}],
   ()=>goBtn(api,cGo,'🔍 זום על חצי מיליון השנים האחרונות',()=>{draw(.5,[.4,.3,.2,.1,0],true);cPred.innerHTML='';cap.innerHTML='';
     ask(api,cPred,'עם מי חלקו בני האדם המודרניים את העולם?',[{t:'ניאנדרטלים, הומו ארקטוס והוביטים',ok:true,why:'ואפילו התרבנו עם הניאנדרטלים: לרובנו יש כ-2% DNA ניאנדרטלי.'},{t:'עם אף מין אדם אחר',why:'הסתכלו על הפסים שחופפים לפס הירוק.'},{t:'רק עם אוסטרלופיתקוס',why:'מתי נכחד האוסטרלופיתקוס?'}],
      ()=>api.box(cap,'<b>המסקנה:</b> האבולוציה של האדם היא שיח עם הרבה ענפים, ולא סולם. במשך רוב הזמן חיו כמה מינים במקביל, והיום נשארנו רק אנחנו.','v'));},900));
  api.onNext=()=>busy(api);}});

/* ============================ המחשות לשאלות ============================ */
const wrapQ=(api,def)=>{const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 800 570','labsvg');
  const cap=api.el('div',''),go=api.el('div','gorow');side.append(go,cap);let i=0;def.base(sv,api);
  const step=()=>{const st=def.steps[i];cap.innerHTML='';api.box(cap,st.c,i===def.steps.length-1?'g':'y');st.d(sv,api);i++;go.innerHTML='';
    if(i<def.steps.length)goBtn(api,go,'▶ שלב '+(i+1)+' מתוך '+def.steps.length,step,1300);};
  api.box(cap,def.intro,'');goBtn(api,go,'▶ שלב 1 מתוך '+def.steps.length,step,1300);api.onNext=()=>busy(api);};

Kit.lab('fitness',{t:'🦁 מי הכי כשיר?',sub:'משווים בין האריות: כמה גורים נולדו, וכמה הגיעו לבגרות.',how:['נולדו','הגיעו לבגרות','מסקנה'],
 build(body,api){const L=[['כפיר',19,15],['ליובה',25,14],['אסעד',20,14],['לאון',20,19]];let bars=[];
  wrapQ(api,{intro:'ארבעה אריות, ארבע להקות. מי הצליח יותר מבחינה אבולוציונית?',
   base(sv){S('line',{x1:40,y1:480,x2:780,y2:480,stroke:'#475569','stroke-width':3},sv);L.forEach(([n],i)=>{const x=690-i*190;T(sv,x,520,'🦁 '+n,30,{});bars.push(x);});},
   steps:[{c:'כמה גורים <b>נולדו</b> לכל אריה? לליובה הכי הרבה.',d(sv,api){L.forEach(([n,b],i)=>{const x=bars[i]-45;const r=S('rect',{x:x-20,y:480,width:50,height:0,fill:'#cbd5e1',rx:6},sv);tween(api,700,p=>{r.setAttribute('y',480-b*15*p);r.setAttribute('height',b*15*p);});T(sv,x+5,470-b*15,String(b),26,{ltr:1,fill:'#475569'});});}},
    {c:'וכמה <b>הגיעו לבגרות</b>, כלומר יוכלו להתרבות בעצמם? ללאון הכי הרבה: 19.',d(sv,api){L.forEach(([n,b,a],i)=>{const x=bars[i]+20;const r=S('rect',{x:x-20,y:480,width:50,height:0,fill:i===3?'#16a34a':'#f59e0b',rx:6},sv);tween(api,700,p=>{r.setAttribute('y',480-a*15*p);r.setAttribute('height',a*15*p);});T(sv,x+5,470-a*15,String(a),26,{ltr:1,fill:i===3?'#15803d':'#92400e'});});
      T(sv,400,40,'אפור: נולדו. כתום וירוק: הגיעו לבגרות.',26,{fill:'#475569'});}},
    {c:'<b>כשירות</b> = כמה צאצאים מעבירים את הגנים הלאה. לאון חי הכי מעט, אבל הכי הרבה מצאצאיו הגיעו לבגרות, ולכן הוא הכשיר ביותר.',d(){}}]});}});

Kit.lab('q48',{t:'🐇 מוטציה אקראית, ברירה לפי הסביבה',sub:'שתי אוכלוסיות של ארנבונים חומים: אחת בשלג ואחת במדבר.',how:['מוטציות','ברירה','דורות'],
 build(body,api){let L=[],R=[];
  const bun=(p,x,y,w)=>{const g=S('g',{transform:`translate(${x},${y})`},p);S('ellipse',{cx:0,cy:0,rx:20,ry:14,fill:w?'#fff':'#a16207',stroke:w?'#64748b':'#713f12','stroke-width':2},g);S('circle',{cx:16,cy:-10,r:10,fill:w?'#fff':'#a16207',stroke:w?'#64748b':'#713f12','stroke-width':2},g);S('ellipse',{cx:16,cy:-26,rx:4,ry:11,fill:w?'#fff':'#a16207',stroke:w?'#64748b':'#713f12','stroke-width':2},g);return g;};
  wrapQ(api,{intro:'בשתי האוכלוסיות כל הארנבונים חומים.',
   base(sv){S('rect',{x:410,y:20,width:370,height:530,rx:16,fill:'#f1f5f9',stroke:'#94a3b8','stroke-width':2},sv);S('rect',{x:20,y:20,width:370,height:530,rx:16,fill:'#fde68a',stroke:'#d97706','stroke-width':2},sv);
     T(sv,595,56,'❄️ אזור מושלג',28,{});T(sv,205,56,'☀️ אזור מדברי',28,{});
     for(let k=0;k<12;k++){L.push({g:bun(sv,450+(k%4)*90,120+Math.floor(k/4)*130,false),w:false,x:450+(k%4)*90,y:120+Math.floor(k/4)*130});R.push({g:bun(sv,60+(k%4)*90,120+Math.floor(k/4)*130,false),w:false,x:60+(k%4)*90,y:120+Math.floor(k/4)*130});}},
   steps:[{c:'מוטציה אקראית יוצרת ארנבונים לבנים, <b>באותו קצב בשני האזורים</b>: המוטציה לא "יודעת" איפה היא.',d(sv,api){[L,R].forEach(P=>[2,9].forEach(i=>{P[i].g.remove();P[i].g=bun(sv,P[i].x,P[i].y,true);P[i].w=true;pop(api,P[i].g);}));}},
    {c:'עכשיו פועלת הברירה: בשלג הלבנים מוסווים והחומים נטרפים יותר. במדבר להפך.',d(sv,api){L.forEach((b,i)=>{if(!b.w&&i%2)fade(api,b.g,.15);});R.forEach(b=>{if(b.w)fade(api,b.g,.15);});}},
    {c:'<b>לכן התשובה: כן.</b> קצב המוטציה דומה בשני האזורים, כי מוטציה היא אירוע אקראי. מה שתלוי בסביבה הוא <b>מי ישרוד</b>, ולכן בשלג הלבנים יהפכו לנפוצים.',d(){}}]});}});

Kit.lab('q50',{t:'🧬 תא גוף או תא רבייה?',sub:'איזו מוטציה תגיע לדור הבא, ואיזו תהפוך לנפוצה?',how:['תא גוף','תא רבייה','כשירות'],
 build(body,api){wrapQ(api,{intro:'מוטציה יכולה לקרות בכל תא. אבל רק חלק מהמוטציות עוברות לצאצאים.',
   base(sv){T(sv,600,60,'👤 הורה',34,{});T(sv,200,60,'👶👶👶 צאצאים',34,{});S('line',{x1:400,y1:30,x2:400,y2:540,stroke:'#cbd5e1','stroke-width':3,'stroke-dasharray':'8 8'},sv);},
   steps:[{c:'מוטציה בתא <b>גוף</b> (למשל בעור): נשארת אצל ההורה. היא לא מגיעה לצאצאים, ולכן לא משפיעה על האבולוציה.',d(sv,api){const g=S('g',{},sv);S('circle',{cx:600,cy:170,r:50,fill:'#fecaca',stroke:'#b91c1c','stroke-width':3},g);T(g,600,180,'תא עור ⚡',27,{});T(g,400,180,'✖',50,{fill:'#b91c1c'});pop(api,g);}},
    {c:'מוטציה בתא <b>רבייה</b> (גמטה): עוברת לצאצא, ומשם לכל תאי גופו.',d(sv,api){const g=S('g',{},sv);S('circle',{cx:600,cy:330,r:50,fill:'#dbeafe',stroke:'#1d4ed8','stroke-width':3},g);T(g,600,340,'גמטה ⚡',27,{});T(g,400,340,'⬅',50,{fill:'#1d4ed8'});T(g,200,340,'👶⚡',44,{});pop(api,g);}},
    {c:'ואם המוטציה גם <b>מעלה את הכשירות</b>, נושאיה מעמידים יותר צאצאים, והיא הולכת ונעשית נפוצה. לכן: תא רבייה + מעלה כשירות.',d(sv,api){const g=S('g',{},sv);T(g,200,450,'👶⚡ 👶⚡ 👶⚡ 👶⚡',36,{});T(g,200,500,'דור אחרי דור: יותר ויותר',26,{fill:'#15803d'});pop(api,g);}}]});}});

Kit.lab('q51',{t:'⛽ חיידקים ליד תחנת דלק',sub:'עוקבים אחרי אוכלוסיית חיידקים בקרקע, לפני ואחרי שמגיע נפט.',how:['לפני','נפט','דורות'],
 build(body,api){let cells=[];wrapQ(api,{intro:'בקרקע יש חיידקים רבים. מעטים מהם יכולים לפרק נפט (בסגול), עוד לפני שיש שם נפט.',
   base(sv){S('rect',{x:20,y:20,width:760,height:500,rx:18,fill:'#d6b48a'},sv);for(let k=0;k<60;k++){const deg=k%10===0;cells.push({deg,g:S('rect',{x:50+(k%12)*60,y:50+Math.floor(k/12)*90,width:34,height:16,rx:8,fill:deg?'#7c3aed':'#22c55e',stroke:'#1f2937','stroke-width':1.5},sv)});}},
   steps:[{c:'נשפך נפט ליד התחנה. לחיידקים שמפרקים נפט יש עכשיו מקור מזון שאחרים לא יכולים לנצל.',d(sv,api){const o=S('rect',{x:20,y:20,width:760,height:500,rx:18,fill:'#111827',opacity:0},sv);tween(api,800,p=>o.setAttribute('opacity',.25*p));}},
    {c:'מפרקי הנפט מתרבים יותר מהאחרים. דור אחרי דור, אחוזם באוכלוסייה עולה.',d(sv,api){cells.forEach((c,k)=>{if(!c.deg&&k%3!==0)api.after(k*20,()=>c.g.setAttribute('fill','#7c3aed'));});}},
    {c:'<b>זו ברירה טבעית:</b> החיידקים לא "התרגלו" לנפט, והנפט לא יצר את המוטציה. המותאמים לפירוק נפט התרבו יותר מחיידקים אחרים.',d(){}}]});}});
})();

;
/* אבולוציה: הנפשות בקליקר (אושרו 11.12.2026).
   סצנה = <div class="free animscene" data-anim="שם">. סמנים <i class="f stm" data-o="k" data-sst="n"></i> מעלים את המצב בלחיצות. אחורה מחזיר.
   הציור נבנה בקוד בזמן הריצה, ומנקה את עצמו בשמירה מתוך העורך. נע רק בשקף הפעיל.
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
const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
const lerp=(a,b,k)=>a+(b-a)*k;
/* מחולל אקראי קבוע, כדי שכל הצגה תיראה אותו דבר */
function seeded(s){return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};}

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
window.EVOANIM={REG};

/* ---------- רכיבים משותפים ---------- */
function svgIn(sc,w,h,bg){const s=E('svg',{viewBox:`0 0 ${w} ${h}`,class:'ansvg'},sc);E('rect',{width:w,height:h,rx:16,fill:bg||'#fff'},s);return s;}
/* לוח הסבר בצד ימין: מספר שלב, כותרת ושורות */
function panel(s,x,y,w,h){const g=E('g',null,s);const rc=E('rect',{x,y,width:w,height:h,rx:18,fill:'#fff',stroke:'#cbd5e1','stroke-width':2.5},g);
  const badge=E('g',null,g);const bc=E('circle',{cx:x+w-34,cy:y+38,r:22,fill:'#0f766e'},badge);const bn=T(badge,x+w-34,y+48,'1',{size:28,fill:'#fff'});
  const tt=T(g,x+w-68,y+48,'',{anchor:'start',size:31,fill:'#0b1f5c',w:800});const body=T(g,x+w-22,y+108,'',{anchor:'start',size:29,w:600,fill:'#1e293b'});
  return {set(n,title,lines,col){bn.textContent=n;bc.setAttribute('fill',col||'#0f766e');rc.setAttribute('stroke',col||'#cbd5e1');setLines(tt,title,31,x+w-68);setLines(body,lines,29,x+w-22);
    const L=typeof lines==='string'?1:lines.length;rc.setAttribute('height',Math.min(h,Math.max(130,108+(L-1)*29*1.25+34)));
    if(g.animate)g.animate([{opacity:.25},{opacity:1}],{duration:450});}};}
function arrowDef(s,id,col){const d=E('defs',null,s);const m=E('marker',{id,markerWidth:10,markerHeight:10,refX:8,refY:5,orient:'auto'},d);E('path',{d:'M0 0L10 5L0 10z',fill:col},m);}
let UID=0;const uid=p=>p+(++UID);

/* =================================================================== */
/* 1. אב קדמון משותף (שקף 3): עץ שמתפצל, ענף לכל לחיצה. 500x322       */
/* =================================================================== */
REG.luca={
init(sc,a){const s=svgIn(sc,500,322,'#f0fdf4');a.s=s;
  E('rect',{x:0,y:262,width:500,height:60,fill:'#dcfce7'},s);
  a.root=E('g',null,s);E('circle',{cx:250,cy:282,r:22,fill:'#0f766e'},a.root);T(a.root,250,291,'🧬',{size:24});
  T(a.root,250,318,'אב קדמון משותף',{size:24,fill:'#065f46',w:800});
  const B=[['🦠','חיידקים',-1.0],['🍄','פטריות',-.5],['🌳','צמחים',0],['🐟','בעלי חיים',.5],['🧑','אדם',1.0]];
  a.br=B.map((b,i)=>{const g=E('g',{opacity:0},s);const ex=250+b[2]*200,ey=78;
    const p=E('path',{d:`M250 262 C250 ${200-i*6} ${ex} ${150} ${ex} ${ey+30}`,fill:'none',stroke:'#16a34a','stroke-width':8,'stroke-linecap':'round'},g);
    const L=p.getTotalLength?p.getTotalLength():300;p.setAttribute('stroke-dasharray',L);p.setAttribute('stroke-dashoffset',L);
    E('circle',{cx:ex,cy:ey,r:30,fill:'#fff',stroke:'#16a34a','stroke-width':4},g);T(g,ex,ey+11,b[0],{size:30});T(g,ex,ey-40,b[1],{size:24,fill:'#14532d'});
    return {g,p,L,k:0};});},
state(sc,a,st){a.br.forEach((b,i)=>{const on=st>=2;b.on=on;if(!on){b.k=-i*.12;b.g.setAttribute('opacity',0);}});},
tick(sc,a,dt){a.br.forEach(b=>{if(!b.on)return;b.k=Math.min(1,b.k+dt*1.1);if(b.k<=0)return;b.g.setAttribute('opacity',Math.min(1,b.k*3));b.p.setAttribute('stroke-dashoffset',b.L*(1-ease(b.k)));});}
};

/* =================================================================== */
/* 2. המוטציה קודמת לצורך: חיידקים ואנטיביוטיקה. 1240x640             */
/* =================================================================== */
REG.resist={
init(sc,a){const s=svgIn(sc,1240,640);a.s=s;
  const d=E('defs',null,s);const rg=E('radialGradient',{id:'agar'},d);E('stop',{offset:0,'stop-color':'#fef9c3'},rg);E('stop',{offset:1,'stop-color':'#fde68a'},rg);
  E('circle',{cx:330,cy:330,r:290,fill:'#e2e8f0'},s);E('circle',{cx:330,cy:330,r:272,fill:'url(#agar)',stroke:'#94a3b8','stroke-width':4},s);
  a.drug=E('circle',{cx:330,cy:330,r:272,fill:'#38bdf8',opacity:0},s);
  a.layer=E('g',null,s);a.fx=E('g',null,s);
  a.pn=panel(s,690,40,520,430);
  /* מקרא */
  const lg=E('g',null,s);E('rect',{x:690,y:490,width:520,height:120,rx:18,fill:'#fff',stroke:'#cbd5e1','stroke-width':2},lg);
  this.bac(lg,1170,530,0,false);T(lg,1140,540,'רגיש לאנטיביוטיקה',{anchor:'start',size:26});
  this.bac(lg,1170,580,0,true);T(lg,1140,590,'עמיד (מוטציה אקראית)',{anchor:'start',size:26});
  const R=seeded(7);a.pop=[];
  for(let k=0;k<70;k++){let x,y;do{x=330+(R()*2-1)*240;y=330+(R()*2-1)*240;}while(Math.hypot(x-330,y-330)>235);a.pop.push({x,y,r:R()*180,res:false});}
  [5,23,48,61].forEach(i=>{a.pop[i].res=true;a.pop[i].mut=true;});},
bac(p,x,y,r,res,dead){const g=E('g',{transform:`translate(${x} ${y}) rotate(${r})`},p);
  E('rect',{x:-18,y:-8,width:36,height:16,rx:8,fill:dead?'#cbd5e1':res?'#7c3aed':'#22c55e',stroke:dead?'#94a3b8':res?'#4c1d95':'#15803d','stroke-width':2.5},g);
  if(res&&!dead)E('path',{d:'M-5 -4 h10 v4 q0 5 -5 7 q-5 -2 -5 -7z',fill:'#fde047',stroke:'#4c1d95','stroke-width':1.2},g);return g;},
draw(a,st){a.layer.textContent='';a.fx.textContent='';
  a.pop.forEach(b=>{const dead=st>=3&&!b.res;if(st>=4&&dead)return;b.g=this.bac(a.layer,b.x,b.y,b.r,b.res&&(st>=2||b.shown),dead);if(dead)E('path',{d:'M-9 -9 L9 9 M9 -9 L-9 9',stroke:'#64748b','stroke-width':3,transform:`translate(${b.x} ${b.y})`},a.layer);});
  if(st>=4){const R=seeded(3);a.pop.filter(b=>b.res).forEach(b=>{for(let k=0;k<14;k++){const ang=R()*6.28,rr=20+R()*90;const x=b.x+Math.cos(ang)*rr,y=b.y+Math.sin(ang)*rr;
      if(Math.hypot(x-330,y-330)<240){const g=this.bac(a.layer,x,y,R()*180,true);g.style.opacity=0;g._d=R()*1.5;}}});}},
state(sc,a,st){a.drug.setAttribute('opacity',st>=2&&st<5?.22:st>=5?.22:0);this.draw(a,st);a.sparks=st===1;
  const P=[[1,'לפני שיש אנטיביוטיקה',['מושבה של חיידקים מתחלקים.','בכל חלוקה יכולה לקרות','מוטציה אקראית.','במקרה, כמה חיידקים','נעשו עמידים (סגולים).'],'#0f766e'],
    [2,'מוסיפים אנטיביוטיקה',['רוב החיידקים רגישים.','מי ישרוד?'],'#0369a1'],
    [3,'הרגישים מתים',['רק העמידים שורדים:','העמידות היתה בהם','עוד לפני האנטיביוטיקה.'],'#b45309'],
    [4,'העמידים מתרבים',['הצאצאים יורשים','את העמידות.','עכשיו רוב המושבה עמידה.'],'#7c3aed'],
    [5,'המסקנה',['האנטיביוטיקה לא יצרה','את המוטציה.','היא רק <ברררה> מי ישרוד.','המוטציה קודמת לצורך!'],'#c0102a']];
  const p=P[Math.max(0,Math.min(4,st-1))];a.pn.set(p[0],p[1],p[2].map(x=>x.replace('<ברררה>','בררה')),p[3]);},
tick(sc,a){const t=a.t;
  if(a.st===1){a.pop.forEach(b=>{if(b.mut&&!b.shown&&t>1+[5,23,48,61].indexOf(a.pop.indexOf(b))*.7){b.shown=true;this.draw(a,1);
      const sp=E('circle',{cx:b.x,cy:b.y,r:10,fill:'none',stroke:'#7c3aed','stroke-width':4},a.fx);if(sp.animate)sp.animate([{r:10,opacity:1},{r:46,opacity:0}],{duration:900,iterations:2});}});}
  if(a.st===2&&t<1.6)a.drug.setAttribute('opacity',.22*ease(t/1.2));
  if(a.st>=4)a.layer.querySelectorAll('g').forEach(g=>{if(g._d!=null)g.style.opacity=a.st>4?1:clamp((t-g._d)*2,0,1);});}
};

/* =================================================================== */
/* 3. ערבוב גנים: סידור אקראי, שחלוף, הפריה. 1240x640                   */
/* =================================================================== */
REG.mix={
chrom(p,x,y,h,parts){/* parts: [[צבע, חלק מהאורך]] מלמעלה למטה */const g=E('g',null,p);let yy=y;
  parts.forEach(([c,f],i)=>{const hh=h*f;E('rect',{x:x-11,y:yy,width:22,height:hh,rx:i===0?11:0,fill:c},g);yy+=hh;});
  E('rect',{x:x-11,y,width:22,height:h,rx:11,fill:'none',stroke:'#0f172a','stroke-width':2.5},g);return g;},
init(sc,a){const s=svgIn(sc,1240,640);a.s=s;a.g=E('g',null,s);a.pn=panel(s,800,30,420,580);},
state(sc,a,st){const g=a.g;g.textContent='';const B='#2563eb',R='#dc2626',c=(x,y,h,p)=>this.chrom(g,x,y,h,p);
  const cell=(x,y,r,col)=>E('ellipse',{cx:x,cy:y,rx:r,ry:r*.82,fill:col||'#fdf4ff',stroke:'#a21caf','stroke-width':4},g);
  if(st===1){cell(390,320,250);T(g,390,90,'תא של הורה: שני זוגות כרומוזומים',{size:28});
    c(300,190,200,[[B,1]]);c(350,190,200,[[R,1]]);c(440,240,120,[[B,1]]);c(490,240,120,[[R,1]]);
    T(g,390,610,'כחול = מאבא של ההורה, אדום = מאמא שלו',{size:26,fill:'#475569'});
    a.pn.set(1,'תא לפני מיוזה',['לכל כרומוזום יש זוג:','אחד מאבא ואחד מאמא.','כאן רק 2 זוגות.','לאדם יש 23 זוגות!'],'#7c3aed');}
  if(st===2){T(g,390,60,'סידור אקראי: 4 סוגי גמטות',{size:30});
    [[B,B],[B,R],[R,B],[R,R]].forEach((q,i)=>{const x=110+i*190;cell(x,300,80,'#fff7ed');c(x-22,250,110,[[q[0],1]]);c(x+22,280,66,[[q[1],1]]);g.lastChild.style.opacity=1;});
    T(g,390,470,'2 זוגות ← 4 אפשרויות',{size:30,fill:'#7c3aed'});T(g,390,520,'23 זוגות ← יותר מ-8 מיליון אפשרויות!',{size:30,fill:'#7c3aed'});
    a.pn.set(2,'סידור אקראי במיוזה',['כל זוג נפרד באופן אקראי.','לכן מאותו תא יוצאות','גמטות שונות זו מזו.'],'#b45309');}
  if(st===3){T(g,390,60,'שחלוף: החלפת מקטעים',{size:30});cell(390,330,240);
    a.co=[c(300,170,300,[[B,.55],[R,.45]]),c(350,170,300,[[R,.55],[B,.45]])];
    const x=E('path',{d:'M290 335 L360 335',stroke:'#f59e0b','stroke-width':6,'stroke-dasharray':'8 6'},g);
    T(g,520,345,'← כאן נשבר והתחלף',{size:26,fill:'#b45309',anchor:'start'});
    a.pn.set(3,'שחלוף',['כרומוזומים הומולוגיים','מחליפים מקטעים.','נוצרים צירופים חדשים','של אללים, שלא היו','אצל אף אחד מההורים.'],'#0369a1');}
  if(st>=4){T(g,390,60,'הפריה: גמטה מאבא + גמטה מאמא',{size:30});
    a.sp=E('g',null,g);cell(150,300,70,'#eff6ff');c(130,255,90,[[B,.5],[R,.5]]);c(170,270,60,[[R,1]]);T(g,150,410,'זרע',{size:28});
    cell(630,300,95,'#fff1f2');c(610,245,110,[[R,.6],[B,.4]]);c(655,270,70,[[B,1]]);T(g,630,430,'ביצית',{size:28});
    a.z=E('g',{opacity:0},g);E('ellipse',{cx:390,cy:470,rx:150,ry:110,fill:'#f0fdf4',stroke:'#15803d','stroke-width':4},a.z);
    T(a.z,390,600,'צאצא ייחודי: אין עוד אחד כמוהו',{size:28,fill:'#15803d'});
    [[310,[[B,.5],[R,.5]],90],[350,[[R,1]],60],[430,[[R,.6],[B,.4]],110],[470,[[B,1]],70]].forEach(([x,p,h])=>{const q=c(x,420,h,p);a.z.appendChild(q);});
    a.pn.set(4,'הפריה',['גמטה מאבא וגמטה מאמא','מתאחדות.','מיליוני אפשרויות מכל הורה,','ועוד שחלוף:','כל צאצא שונה מאחיו.'],'#15803d');}},
tick(sc,a){if(a.st>=4&&a.z)a.z.setAttribute('opacity',clamp(a.t-.4,0,1));}
};

/* =================================================================== */
/* 3א. מיוזה בקצרה: זוגות, שחלוף, שתי חלוקות, 4 גמטות שונות. 1240x640   */
/* (סבב הערות 11.12: שקף אחד, הנפשה מהירה, התלמידים כבר מכירים מיוזה)  */
/* =================================================================== */
const CB='#2563eb',CR='#dc2626';
function chromo(p,x,y,h,parts,w){w=w||16;const g=E('g',null,p);let yy=y;
  parts.forEach(([c,f],i)=>{const hh=h*f;E('rect',{x:x-w/2,y:yy,width:w,height:hh,fill:c},g);yy+=hh;});
  E('rect',{x:x-w/2,y,width:w,height:h,rx:w/2,fill:'none',stroke:'#0f172a','stroke-width':2.2},g);return g;}
REG.meiosis={
init(sc,a){const s=svgIn(sc,1240,640);a.s=s;a.cells=E('g',null,s);a.g=E('g',null,s);a.lab=E('g',null,s);a.pn=panel(s,800,30,420,520);
  const L=170,Sh=100;
  /* 8 כרומטידות: [שם, אורך, צבע] */
  a.c={LB1:{h:L,c:CB},LB2:{h:L,c:CB},LR1:{h:L,c:CR},LR2:{h:L,c:CR},SB1:{h:Sh,c:CB},SB2:{h:Sh,c:CB},SR1:{h:Sh,c:CR},SR2:{h:Sh,c:CR}};
  for(const k in a.c){a.c[k].x=390;a.c[k].y=300;}
  const P=(o)=>{for(const k in o){a.c[k].tx=o[k][0];a.c[k].ty=o[k][1];}};
  a.pos={1:{LB1:[232,170],LB2:[248,170],LR1:[502,230],LR2:[518,230],SB1:[312,380],SB2:[328,380],SR1:[512,430],SR2:[528,430]},
    2:{LB1:[350,110],LB2:[368,110],LR1:[412,110],LR2:[430,110],SR1:[350,360],SR2:[368,360],SB1:[412,360],SB2:[430,360]},
    3:{LB1:[176,170],LB2:[194,170],SR1:[246,250],SR2:[264,250],LR1:[566,170],LR2:[584,170],SB1:[636,250],SB2:[654,250]},
    4:{LB1:[88,230],SR1:[132,265],LB2:[278,230],SR2:[322,265],LR1:[478,230],SB1:[522,265],LR2:[668,230],SB2:[712,265]}};
  a.P=P;P(a.pos[1]);for(const k in a.c){a.c[k].x=a.c[k].tx;a.c[k].y=a.c[k].ty;}},
parts(a,k,st){const q=a.c[k];if(st>=2&&k==='LB2')return [[CB,.58],[CR,.42]];if(st>=2&&k==='LR1')return [[CR,.58],[CB,.42]];return [[q.c,1]];},
state(sc,a,st){a.P(a.pos[Math.min(4,st)]);a.cells.textContent='';a.lab.textContent='';
  const cell=(x,y,rx,ry)=>E('ellipse',{cx:x,cy:y,rx,ry,fill:'#fdf4ff',stroke:'#a21caf','stroke-width':4},a.cells);
  if(st<=2)cell(390,320,300,250);
  if(st===2){E('line',{x1:390,y1:80,x2:390,y2:560,stroke:'#a21caf','stroke-width':3,'stroke-dasharray':'10 8'},a.cells);
    a.cx=E('g',{opacity:0},a.lab);E('circle',{cx:390,cy:240,r:34,fill:'none',stroke:'#f59e0b','stroke-width':6},a.cx);T(a.cx,560,250,'← שחלוף',{size:30,fill:'#b45309',anchor:'start'});}
  if(st===3){cell(215,320,175,230);cell(605,320,175,230);}
  if(st>=4){[110,300,500,690].forEach((x,i)=>{cell(x,320,86,150);T(a.lab,x,520,'גמטה '+(i+1),{size:28});});
    T(a.lab,400,590,'4 גמטות, ואין שתיים זהות!',{size:32,fill:'#7c3aed',w:800});}
  if(st===1)T(a.lab,390,605,'כחול = מאבא של ההורה, אדום = מאמא שלו',{size:26,fill:'#475569'});
  const P=[[1,'תא לפני מיוזה',['כל כרומוזום כבר שוכפל,','ויש לו בן זוג:','אחד מאבא ואחד מאמא.','כאן רק 2 זוגות.'],'#7c3aed'],
    [2,'הזוגות מסתדרים, ושחלוף',['בני הזוג נצמדים','ומחליפים מקטעים.','נוצרים צירופים חדשים.'],'#b45309'],
    [3,'חלוקה ראשונה',['בני הזוג נפרדים.','לאיזה צד הולך כל אחד?','במקרה! כאן הכחול הארוך','הלך עם האדום הקצר.'],'#0369a1'],
    [4,'חלוקה שנייה',['4 גמטות, כולן שונות.','לאדם 23 זוגות: יותר','מ-8 מיליון צירופים,','עוד לפני השחלוף!'],'#15803d']];
  const p=P[Math.max(0,Math.min(3,st-1))];a.pn.set(p[0],p[1],p[2],p[3]);},
tick(sc,a,dt){const k=Math.min(1,dt*3.2);a.g.textContent='';
  for(const n in a.c){const q=a.c[n];q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;chromo(a.g,q.x,q.y,q.h,this.parts(a,n,a.st));}
  if(a.st===2&&a.cx)a.cx.setAttribute('opacity',clamp(a.t-.8,0,1));}
};

/* =================================================================== */
/* 3ב. הפריה: גמטה מאבא + גמטה מאמא = צאצא ייחודי. 1240x640             */
/* =================================================================== */
const FB='#2563eb',FG='#16a34a',FR='#dc2626',FO='#f59e0b';
REG.fert={
init(sc,a){const s=svgIn(sc,1240,640);a.s=s;a.g=E('g',null,s);a.pn=panel(s,800,30,420,520);
  /* 4 גמטות לכל הורה: [צבעי הארוך, צבע הקצר] */
  a.dad=[[[[FB,1]],FG],[[[FB,.6],[FG,.4]],FB],[[[FG,1]],FB],[[[FG,.55],[FB,.45]],FG]];
  a.mom=[[[[FR,1]],FO],[[[FO,.5],[FR,.5]],FR],[[[FO,1]],FR],[[[FR,.6],[FO,.4]],FO]];},
gam(p,x,y,g,egg,k){const G=E('g',null,p);
  if(egg)E('circle',{cx:x,cy:y,r:52,fill:'#fff1f2',stroke:'#be123c','stroke-width':3.5},G);
  else{E('path',{d:`M${x+34} ${y} q22 -14 40 0 t40 0`,stroke:'#1d4ed8','stroke-width':4,fill:'none'},G);E('ellipse',{cx:x,cy:y,rx:36,ry:30,fill:'#eff6ff',stroke:'#1d4ed8','stroke-width':3.5},G);}
  chromo(G,x-10,y-34,64,g[0],12);chromo(G,x+12,y-18,36,[[g[1],1]],12);return G;},
state(sc,a,st){const g=a.g;g.textContent='';a.mv=null;
  T(g,560,58,'הגמטות של אבא',{size:28,fill:'#1d4ed8'});T(g,230,58,'הגמטות של אמא',{size:28,fill:'#be123c'});
  const DP=[[620,130],[460,130],[620,250],[460,250]],MP=[[300,130],[160,130],[300,250],[160,250]];
  a.dad.forEach((d,i)=>{if(st>=2&&i===1)return;this.gam(g,DP[i][0],DP[i][1],d,false);});
  a.mom.forEach((m,i)=>{if(st>=2&&i===2)return;this.gam(g,MP[i][0],MP[i][1],m,true);});
  if(st>=2){a.mv={s:a.dad[1],e:a.mom[2],k:0};a.mvg=E('g',null,g);}
  if(st>=4){const z=E('g',null,g);E('ellipse',{cx:600,cy:430,rx:150,ry:110,fill:'#f0fdf4',stroke:'#15803d','stroke-width':4},z);
    [[545,[[FG,1]],100],[575,[[FB,1]],56],[625,[[FB,.55],[FG,.45]],100],[655,[[FO,1]],56]].forEach(([x,p,h])=>chromo(z,x,380,h,p));
    T(z,600,580,'אח או אחות: גמטות אחרות',{size:28,fill:'#15803d'});}
  const P=[[1,'שני הורים, הרבה גמטות',['כל הורה יוצר מיליוני','גמטות, וכל אחת שונה','(בזכות המיוזה).'],'#7c3aed'],
    [2,'הפריה',['זרע אחד, במקרה,','פוגש ביצית אחת.'],'#0369a1'],
    [3,'צאצא ייחודי',['חצי מהכרומוזומים מאבא','וחצי מאמא, בצירוף','שלא היה קיים לפני כן.'],'#c0102a'],
    [4,'ולמה אחים שונים?',['כל אח נוצר מזרע','ומביצית אחרים.','לכן כל צאצא ייחודי,','חוץ מתאומים זהים.'],'#15803d']];
  const p=P[Math.max(0,Math.min(3,st-1))];a.pn.set(p[0],p[1],p[2],p[3]);},
tick(sc,a){if(!a.mv||!a.mvg)return;const k=ease(clamp(a.st===2?a.t/1.4:1,0,1));a.mvg.textContent='';
  if(a.st===2||k<1){const sx=lerp(460,300,k),sy=lerp(130,420,k),ex=lerp(300,200,k),ey=lerp(250,420,k);this.gam(a.mvg,ex,ey,a.mv.e,true);this.gam(a.mvg,sx,sy,a.mv.s,false);
    if(a.st===2&&k>=1){const r=E('circle',{cx:230,cy:420,r:70,fill:'none',stroke:'#f59e0b','stroke-width':6},a.mvg);r.setAttribute('opacity',.5+.5*Math.sin(a.T*6));}return;}
  const z=a.mvg;E('ellipse',{cx:220,cy:430,rx:150,ry:110,fill:'#fff7ed',stroke:'#c2410c','stroke-width':5},z);
  [[165,a.mv.s[0],100],[195,[[a.mv.s[1],1]],56],[245,a.mv.e[0],100],[275,[[a.mv.e[1],1]],56]].forEach(([x,p,h])=>chromo(z,x,380,h,p));
  T(z,220,580,'צאצא ייחודי',{size:30,fill:'#c2410c',w:800});
  if(a.st===3){const op=clamp(a.t,0,1);z.setAttribute('opacity',op);}}
};

/* =================================================================== */
/* 4. גפיים הומולוגיות: אותן עצמות, צורות אחרות. 1240x640              */
/* =================================================================== */
const LIMB={
 base:{H:120,R:110,C:30,D:[60,70,75,70,60],sp:.5,ang:0,mem:0,fl:0},
 human:{H:150,R:130,C:28,D:[50,80,88,82,68],sp:.55,ang:0,mem:0,fl:0,t:'אדם: אחיזה'},
 bat:{H:120,R:150,C:24,D:[30,200,230,210,190],sp:1.5,ang:-.2,mem:1,fl:0,t:'עטלף: מעוף'},
 whale:{H:60,R:60,C:30,D:[50,110,130,110,80],sp:.32,ang:0,mem:0,fl:1,t:'לווייתן: שחייה'},
 cat:{H:140,R:150,C:26,D:[22,40,44,42,38],sp:.4,ang:0,mem:0,fl:0,t:'חתול: ריצה'}};
REG.limbs={
init(sc,a){const s=svgIn(sc,1240,640);a.s=s;a.g=E('g',null,s);a.cur=JSON.parse(JSON.stringify(LIMB.base));
  /* מקרא צבעים */
  const lg=E('g',null,s);E('rect',{x:20,y:560,width:1200,height:66,rx:16,fill:'#f8fafc',stroke:'#cbd5e1','stroke-width':2},lg);
  [['#f97316','עצם הזרוע'],['#eab308','עצמות האמה'],['#22c55e','שורש כף היד'],['#3b82f6','אצבעות']].forEach(([c,t],i)=>{const x=1180-i*300;E('rect',{x:x-30,y:578,width:30,height:30,rx:8,fill:c},lg);T(lg,x-42,603,t,{anchor:'start',size:27});});
  a.title=T(s,620,56,'',{size:34,fill:'#0b1f5c',w:800});a.slots=[];},
draw(p,cx,cy,q,sc){const g=E('g',{transform:`translate(${cx} ${cy}) scale(${sc})`},p);const W=(x1,y1,x2,y2,c,w)=>E('line',{x1,y1,x2,y2,stroke:c,'stroke-width':w,'stroke-linecap':'round'},g);
  let y=0;const y1=y+q.H,y2=y1+q.R,y3=y2+q.C;
  if(q.mem){const pts=[];q.D.forEach((L,i)=>{const an=q.ang+(i-2)*q.sp/2;pts.push(`${Math.sin(an)*L} ${y3+Math.cos(an)*L}`);});
    E('path',{d:`M0 ${y1} L${pts.slice(1).join(' L')} L-30 ${y1+20}Z`,fill:'#c4b5fd',opacity:.55,stroke:'#7c3aed','stroke-width':2},g);}
  if(q.fl)E('ellipse',{cx:0,cy:y2+60,rx:70,ry:150,fill:'#bae6fd',opacity:.6,stroke:'#0369a1','stroke-width':2},g);
  W(0,y,0,y1,'#f97316',22);W(-8,y1+6,-8,y2,'#eab308',12);W(8,y1+6,8,y2,'#eab308',12);
  E('rect',{x:-18,y:y2+2,width:36,height:q.C-4,rx:8,fill:'#22c55e'},g);
  q.D.forEach((L,i)=>{const an=q.ang+(i-2)*q.sp/2;W(Math.sin(an)*6,y3,Math.sin(an)*L,y3+Math.cos(an)*L,'#3b82f6',9);});
  E('circle',{cx:0,cy:-4,r:16,fill:'#f97316'},g);return g;},
state(sc,a,st){a.g.textContent='';a.k=0;
  if(st===1){a.from=JSON.parse(JSON.stringify(LIMB.base));a.title.textContent='תוכנית הגפה של האב הקדמון';a.big=true;}
  else{a.big=false;a.title.textContent='אותן עצמות, תפקידים אחרים';}
  a.show=['human','bat','whale','cat'].slice(0,Math.max(0,st-1));},
tick(sc,a,dt){a.k=Math.min(1,a.k+dt*.8);a.g.textContent='';
  if(a.big){this.draw(a.g,620,110,LIMB.base,1.05);T(a.g,620,520,'זרוע, אמה, שורש כף היד ואצבעות',{size:30,fill:'#475569'});return;}
  a.show.forEach((nm,i)=>{const q=LIMB[nm],last=i===a.show.length-1,k=last?ease(a.k):1;const m={};
    for(const key of ['H','R','C','sp','ang','mem','fl'])m[key]=lerp(LIMB.base[key],q[key],k);m.D=q.D.map((v,j)=>lerp(LIMB.base.D[j],v,k));m.mem=k>.6?q.mem:0;m.fl=k>.6?q.fl:0;
    const x=1090-i*290;this.draw(a.g,x,110,m,.78);T(a.g,x,530,q.t,{size:30,fill:'#0f172a',w:800});});}
};

/* =================================================================== */
/* 5. גני הוקס בזבוב (שקף 9). 440x560                                   */
/* =================================================================== */
REG.hox={
init(sc,a){const s=svgIn(sc,440,560,'#fffbeb');a.s=s;
  T(s,220,40,'גני הוקס: "מפת הגוף"',{size:28,fill:'#92400e',w:800});
  const C=['#ef4444','#f97316','#eab308','#22c55e','#06b6d4','#3b82f6','#8b5cf6','#ec4899'];a.C=C;
  /* הגנים על הכרומוזום, באותו סדר כמו מקטעי הגוף */
  E('rect',{x:40,y:70,width:360,height:30,rx:15,fill:'#e2e8f0'},s);a.genes=C.map((c,i)=>E('rect',{x:48+i*44,y:74,width:38,height:22,rx:6,fill:c},s));
  T(s,220,128,'הגנים על הכרומוזום',{size:24,fill:'#475569'});
  a.body=E('g',null,s);a.cap=T(s,220,500,'',{size:26,fill:'#0f172a'});a.cap2=T(s,220,534,'',{size:26,fill:'#0f172a'});},
fly(a,mode){const g=a.body;g.textContent='';const C=a.C,x=220;
  const seg=(i,y,r)=>E('ellipse',{cx:x,cy:y,rx:r,ry:22,fill:C[i],stroke:'#0f172a','stroke-width':2},g);
  if(mode!==1){E('path',{d:`M${x-12} 160 q-30 -20 -40 -6 M${x+12} 160 q30 -20 40 -6`,stroke:'#0f172a','stroke-width':4,fill:'none'},g);}
  else{[-1,1].forEach(sd=>{E('path',{d:`M${x+sd*12} 162 l${sd*28} -22 l${sd*14} 24`,stroke:'#b91c1c','stroke-width':6,fill:'none','stroke-linejoin':'round'},g);});}
  seg(0,180,30);seg(1,218,34);seg(2,258,38);
  for(let i=3;i<8;i++)seg(i,296+(i-3)*34,36-(i-3)*4);
  /* רגליים בבית החזה */
  [218,250,282].forEach(y=>{[-1,1].forEach(sd=>E('path',{d:`M${x+sd*30} ${y} l${sd*40} 16 l${sd*10} 30`,stroke:'#0f172a','stroke-width':4,fill:'none'},g));});
  const wing=(y,c)=>[-1,1].forEach(sd=>E('ellipse',{cx:x+sd*90,cy:y,rx:70,ry:26,fill:c,opacity:.75,stroke:'#475569','stroke-width':2,transform:`rotate(${sd*-18} ${x+sd*90} ${y})`},g));
  wing(236,'#e0f2fe');if(mode===2)wing(286,'#fecaca');else[-1,1].forEach(sd=>E('circle',{cx:x+sd*48,cy:280,r:8,fill:'#94a3b8'},g));},
state(sc,a,st){a.genes.forEach(r=>r.setAttribute('stroke','none'));
  if(st<=1){this.fly(a,0);setLines(a.cap,'כל גן קובע מה יתפתח',26);setLines(a.cap2,'במקטע אחר של הגוף.',26);}
  if(st===2){this.fly(a,1);a.genes[1].setAttribute('stroke','#0f172a');a.genes[1].setAttribute('stroke-width',4);setLines(a.cap,'שינוי בגן אחד:',26);setLines(a.cap2,'רגליים במקום מחושים!',26);}
  if(st>=3){this.fly(a,2);a.genes[5].setAttribute('stroke','#0f172a');a.genes[5].setAttribute('stroke-width',4);setLines(a.cap,'שינוי בגן אחר:',26);setLines(a.cap2,'זוג כנפיים נוסף.',26);}}
};

/* =================================================================== */
/* 6. עץ מתפצל קטן (שקף 29). 266x470                                    */
/* =================================================================== */
REG.tree5={
init(sc,a){const s=svgIn(sc,266,470,'#f0fdfa');a.s=s;a.p=[];
  const br=(x,y,an,len,dep)=>{if(dep>5)return;const x2=x+Math.sin(an)*len,y2=y-Math.cos(an)*len;
    const l=E('line',{x1:x,y1:y,x2:x,y2:y,stroke:dep<2?'#0f766e':'#14b8a6','stroke-width':12-dep*1.8,'stroke-linecap':'round'},s);a.p.push({l,x,y,x2,y2,d:dep});
    br(x2,y2,an-.42,len*.72,dep+1);br(x2,y2,an+.42,len*.72,dep+1);};
  br(133,450,0,110,0);a.tips=[];a.p.filter(q=>q.d===5).forEach((q,i)=>{const c=E('circle',{cx:q.x2,cy:q.y2,r:0,fill:['#f97316','#eab308','#22c55e','#3b82f6','#a855f7','#ec4899'][i%6]},s);a.tips.push(c);});},
tick(sc,a){const t=a.T;a.p.forEach(q=>{const k=ease(clamp((t-q.d*.45)/.5,0,1));q.l.setAttribute('x2',lerp(q.x,q.x2,k));q.l.setAttribute('y2',lerp(q.y,q.y2,k));});
  a.tips.forEach(c=>c.setAttribute('r',7*ease(clamp((t-2.8)/.6,0,1))));}
};

/* =================================================================== */
/* 6א. "עיצוב" בעלי חיים: מוטציות, ברירה וגל קור (שקף 19). 620x630      */
/* סבב הערות 11.12: חצי מסך שמראה את מה שהתיבות מימין אומרות, לחיצה אחרי לחיצה */
/* =================================================================== */
const CCOL=['#f9a8d4','#93c5fd','#fcd34d','#c4b5fd','#86efac','#fdba74'];
function critter(p,x,y,t,s){const g=E('g',{transform:`translate(${x} ${y}) scale(${s||1})`},p);const c=CCOL[t.col],st='#334155';
  if(!t.noLegs)[-18,18].forEach(dx=>E('path',{d:`M${dx} 30 v22 h${dx>0?10:-10}`,stroke:st,'stroke-width':5,fill:'none','stroke-linecap':'round'},g));
  if(t.fur){const n=26;let d='';for(let i=0;i<n;i++){const an=i/n*Math.PI*2;const r1=38,r2=54;d+=`M${Math.cos(an)*r1} ${Math.sin(an)*r1*.9} L${Math.cos(an+.12)*r2} ${Math.sin(an+.12)*r2*.9} `;}
    E('path',{d,stroke:c,'stroke-width':9,'stroke-linecap':'round',fill:'none'},g);E('path',{d,stroke:st,'stroke-width':1.2,fill:'none',opacity:.5},g);}
  if(t.ears===1)[-1,1].forEach(sd=>E('path',{d:`M${sd*14} -34 L${sd*30} -62 L${sd*34} -26z`,fill:c,stroke:st,'stroke-width':2.5},g));
  else [-1,1].forEach(sd=>E('circle',{cx:sd*26,cy:-34,r:11,fill:c,stroke:st,'stroke-width':2.5},g));
  E('ellipse',{cx:0,cy:0,rx:40,ry:36,fill:c,stroke:st,'stroke-width':3},g);
  if(t.spots)[[-16,14],[14,20],[22,-4]].forEach(([a,b])=>E('circle',{cx:a,cy:b,r:5,fill:'#7c2d12',opacity:.55},g));
  [-13,13].forEach(dx=>{E('circle',{cx:dx,cy:-8,r:8,fill:'#fff',stroke:st,'stroke-width':1.5},g);E('circle',{cx:dx,cy:-7,r:4,fill:'#0f172a'},g);});
  if(!t.noMouth)E('path',{d:'M-10 12 q10 9 20 0',stroke:st,'stroke-width':3,fill:'none','stroke-linecap':'round'},g);
  return g;}
REG.select={
init(sc,a){const s=svgIn(sc,620,630);a.s=s;a.sky=E('rect',{x:0,y:0,width:620,height:630,rx:16,fill:'#fff',opacity:0},s);
  a.snow=E('g',{opacity:0},s);const R=seeded(9);a.fl=[];for(let k=0;k<40;k++){const t=T(a.snow,R()*620,R()*630,'❄',{size:18+R()*14,fill:'#7dd3fc'});a.fl.push({t,x:R()*620,y:R()*630,v:30+R()*40});}
  a.g=E('g',null,s);a.fx=E('g',null,s);a.cap=E('g',null,s);
  a.cells=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++)a.cells.push([540-c*150,140+r*180]);
  const B={col:0,ears:0,fur:0};
  a.first=[B,B,B,B,B,B,{col:0,ears:0,fur:0,noMouth:1,harm:1},{col:3,ears:0,fur:0,mut:1},{col:0,ears:0,fur:0,noLegs:1,harm:1},{col:0,ears:1,fur:0,mut:1},{col:0,ears:0,fur:1,mut:1},{col:0,ears:0,fur:0,spots:1,mut:1}];
  const R2=seeded(31);a.div=Array.from({length:12},(_,i)=>({col:Math.floor(R2()*6),ears:R2()<.45?1:0,fur:[1,0,0,1,0,1,0,0,1,0,0,1][i],spots:R2()<.3?1:0}));
  a.kids=Array.from({length:12},(_,i)=>({col:Math.floor(R2()*6),ears:R2()<.5?1:0,fur:1,spots:R2()<.3?1:0}));a.kids[5].fur=0;},
mark(a,x,y,ok){const g=E('g',null,a.fx);E('circle',{cx:x+44,cy:y-44,r:20,fill:ok?'#16a34a':'#dc2626'},g);T(g,x+44,y-35,ok?'✓':'✗',{size:28,fill:'#fff'});return g;},
caption(a,txt,col){a.cap.textContent='';E('rect',{x:20,y:8,width:580,height:46,rx:14,fill:'#fff',stroke:col,'stroke-width':3},a.cap);T(a.cap,310,40,txt,{size:26,fill:'#0f172a',w:800});},
state(sc,a,st){a.g.textContent='';a.fx.textContent='';a.cap.textContent='';a.items=[];a.q=null;const cold=st>=5;
  a.sky.setAttribute('fill','#e0f2fe');a.sky.setAttribute('opacity',cold?1:0);a.snow.setAttribute('opacity',cold&&st<9?1:0);
  const put=(list,fn)=>list.forEach((t,i)=>{const [x,y]=a.cells[i];const g=critter(a.g,x,y,t,.92);const it={g,t,x,y,i};a.items.push(it);if(fn)fn(it);});
  if(st<=3){put(a.first,it=>{if(st===1&&(it.t.harm||it.t.mut)){it.g.style.opacity=0;it.d=1+(it.i-6)*.35;}
      if(st>=2&&it.t.harm){it.g.style.opacity=st>=3?0:.2;if(st===2)this.mark(a,it.x,it.y,false);}
      if(st===3&&it.t.mut)this.mark(a,it.x,it.y,true);});
    if(st===1)this.caption(a,'מוטציות אקראיות: כל צאצא קצת אחר','#0f766e');
    if(st===2)this.caption(a,'בלי פה, בלי רגליים: לא שורדים','#dc2626');
    if(st===3)this.caption(a,'שינוי שלא מזיק: שורד ונשאר','#16a34a');}
  else if(st<=7){put(a.div,it=>{if(st>=6&&!it.t.fur){it.g.style.opacity=st===6?.2:0;if(st===6)this.mark(a,it.x,it.y,false);}
      if(st===7&&it.t.fur)this.mark(a,it.x,it.y,true);});
    if(st===4)this.caption(a,'אוכלוסייה עם מגוון גנטי','#7c3aed');
    if(st===5)this.caption(a,'❄️ גל קור!','#0369a1');
    if(st===6)this.caption(a,'פרווה קצרה: לא שורדים','#dc2626');
    if(st===7)this.caption(a,'פרווה ארוכה שורדים, ועדיין שונים זה מזה','#16a34a');}
  else{put(a.kids,it=>{if(st===8){it.g.style.opacity=0;it.d=.2+it.i*.12;}});
    this.caption(a,st>=9?'ומה אם יבוא לחץ בררתי אחר?':'הדור הבא: רובם עם פרווה ארוכה','#15803d');
    if(st>=9){a.q=E('g',null,a.fx);E('circle',{cx:310,cy:300,r:120,fill:'#fff',opacity:.85,stroke:'#7c3aed','stroke-width':6},a.q);T(a.q,310,350,'?',{size:150,fill:'#7c3aed',w:800});}}},
tick(sc,a,dt){(a.items||[]).forEach(it=>{if(it.d!=null&&(a.st===1||a.st===8)){const k=clamp((a.t-it.d)*2.5,0,1);it.g.style.opacity=k;
      if(a.st===1&&k>0&&!it.sp){it.sp=1;const r=E('circle',{cx:it.x,cy:it.y,r:30,fill:'none',stroke:'#f59e0b','stroke-width':5},a.fx);if(r.animate)r.animate([{r:30,opacity:1},{r:80,opacity:0}],{duration:900});}}});
  if(a.st>=5&&a.st<9)a.fl.forEach(f=>{f.y+=f.v*dt;if(f.y>640)f.y=-10;f.t.setAttribute('y',f.y);f.t.querySelectorAll('tspan').forEach(s=>s.setAttribute('y',f.y));});
  if(a.q)a.q.setAttribute('opacity',.75+.25*Math.sin(a.T*4));}
};

/* =================================================================== */
/* 7. עש הכתמים לאורך הדורות. 1240x640                                  */
/* =================================================================== */
REG.moth={
init(sc,a){const s=svgIn(sc,1240,640);a.s=s;
  a.bark=E('rect',{x:20,y:20,width:700,height:600,rx:18,fill:'#d6d3d1'},s);
  const R=seeded(11);a.tex=E('g',{opacity:.55},s);for(let k=0;k<90;k++){E('path',{d:`M${30+R()*680} ${30+R()*580} q${R()*30-15} ${20+R()*30} ${R()*20-10} ${40+R()*30}`,stroke:'#78716c','stroke-width':2+R()*4,fill:'none'},a.tex);}
  a.lich=E('g',null,s);for(let k=0;k<26;k++)E('circle',{cx:30+R()*680,cy:30+R()*580,r:8+R()*18,fill:'#e7e5e4',opacity:.8},a.lich);
  a.mg=E('g',null,s);a.bird=E('g',{opacity:0},s);T(a.bird,0,14,'🐦',{size:64,ltr:1});
  a.pn=panel(s,740,20,480,330);
  /* גרף: אחוז העשים הכהים */
  const G=E('g',null,s);E('rect',{x:740,y:370,width:480,height:250,rx:18,fill:'#fff',stroke:'#cbd5e1','stroke-width':2},G);
  T(G,980,404,'אחוז העשים הכהים',{size:27,fill:'#0b1f5c'});E('line',{x1:770,y1:570,x2:1200,y2:570,stroke:'#475569','stroke-width':3},G);
  a.bars=[];const Y=[['1848',2],['1860',20],['1870',55],['1880',85],['1895',98]];
  Y.forEach(([yr,v],i)=>{const x=1150-i*90;const r=E('rect',{x:x-28,y:570,width:56,height:0,rx:6,fill:'#1f2937'},G);T(G,x,600,yr,{size:24,fill:'#475569',ltr:1});
    const tv=T(G,x,560,'',{size:24,fill:'#1f2937',ltr:1});a.bars.push({r,tv,v,shown:0});});
  a.R=seeded(5);a.mk=(dark)=>{let x,y;do{x=60+a.R()*620;y=60+a.R()*520;}while(false);return {x,y,dark,rot:a.R()*40-20};};},
mothG(p,m){const g=E('g',{transform:`translate(${m.x} ${m.y}) rotate(${m.rot})`},p);const c=m.dark?'#1c1917':'#f5f5f4',st=m.dark?'#000':'#57534e';
  E('path',{d:'M0 -14 L-44 14 Q-22 22 0 12 Q22 22 44 14Z',fill:c,stroke:st,'stroke-width':2,'stroke-linejoin':'round'},g);
  if(!m.dark){const R=seeded(Math.round(m.x*7+m.y));for(let k=0;k<16;k++){const x=(R()*2-1)*30,y=-4+R()*14;if(Math.abs(x)<4)continue;E('circle',{cx:x,cy:y+Math.abs(x)*.2,r:1.2+R()*1.3,fill:'#57534e'},g);}}
  E('path',{d:'M0 -16 Q4 0 0 14 Q-4 0 0 -16Z',fill:m.dark?'#292524':'#78716c'},g);E('path',{d:'M-2 -15 l-8 -10 M2 -15 l8 -10',stroke:st,'stroke-width':1.6},g);m.g=g;return g;},
pop(a,nDark,n){a.mg.textContent='';a.m=[];const R=seeded(19);for(let k=0;k<n;k++){const m={x:70+R()*600,y:70+R()*500,rot:R()*50-25,dark:k<nDark};a.m.push(m);this.mothG(a.mg,m);}},
state(sc,a,st){const soot=st>=2&&st<6;a.bark.setAttribute('fill',soot?'#3f3a36':'#d6d3d1');a.lich.setAttribute('opacity',soot?0:1);a.tex.setAttribute('opacity',soot?.25:.55);a.bird.setAttribute('opacity',0);a.eat=null;
  const B=[1,st>=4?5:1,st>=5?5:1,st>=6?5:1];a.bars.forEach((b,i)=>{b.on=st>=4?(st>=5?true:i<=2):i===0;});
  if(st===1){this.pop(a,1,30);a.pn.set(1,'אנגליה, 1848',['רוב העשים בהירים, ומוסווים','על גזעים בהירים עם חזזיות.','מעט עשים כהים: מוטציה','אקראית, תורשתית.'],'#0f766e');}
  if(st===2){this.pop(a,1,30);a.pn.set(2,'המהפכה התעשייתית',['הפיח מהמפעלים מכהה','את הגזעים.','עכשיו מי בולט לציפור?'],'#475569');}
  if(st===3){this.pop(a,1,30);a.eat=a.m.filter(m=>!m.dark).slice(0,14);a.ei=0;a.pn.set(3,'הציפורים בוחרות',['הציפורים רואות ואוכלות','בעיקר את העשים הבהירים.','הכהים מוסווים ושורדים.'],'#b45309');}
  if(st===4){this.pop(a,16,30);a.pn.set(4,'דור אחרי דור',['השורדים מתרבים,','והצאצאים יורשים את הצבע.','העשים הכהים נעשים נפוצים.'],'#7c3aed');}
  if(st===5){this.pop(a,29,30);const lone=a.m.find(m=>!m.dark);const c=E('circle',{cx:lone.x,cy:lone.y,r:52,fill:'none',stroke:'#facc15','stroke-width':6},a.mg);if(c.animate)c.animate([{opacity:.2},{opacity:1}],{duration:700,iterations:4,direction:'alternate'});
    a.pn.set(5,'1895: כ-98% כהים',['גם בסוף נשארים מעט','עשים בהירים.','הם עדיין שם: אם הסביבה','תשתנה שוב, יש ממה לברור.'],'#c0102a');}
  if(st>=6){this.pop(a,8,30);a.pn.set(6,'ומה קרה אחרי 1956?',['חוקי אוויר נקי: הגזעים','התבהרו שוב.','הפעם הבהירים מוסווים,','והם חזרו להיות הרוב.'],'#15803d');}},
tick(sc,a,dt){a.bars.forEach(b=>{const tgt=b.on?b.v:0;b.shown+=(tgt-b.shown)*Math.min(1,dt*4);const h=1.45*b.shown;b.r.setAttribute('y',570-h);b.r.setAttribute('height',h);b.tv.setAttribute('y',562-h);b.tv.textContent=b.on?Math.round(b.shown)+'%':'';});
  if(a.st===3&&a.eat){const T0=.6,per=.55;const i=Math.floor((a.t-T0)/per);if(i>=0&&i<a.eat.length){const m=a.eat[i],k=((a.t-T0)%per)/per;
      a.bird.setAttribute('opacity',1);const bx=lerp(760,m.x,Math.min(1,k*1.6)),by=lerp(-40,m.y,Math.min(1,k*1.6))-30;a.bird.setAttribute('transform',`translate(${bx-30} ${by})`);
      if(k>.62&&m.g.style.opacity!=='0'){m.g.style.opacity='0';}}
    else if(i>=a.eat.length)a.bird.setAttribute('opacity',0);}}
};

/* =================================================================== */
/* 8. אוכלוסייה שמשתנה (שקף 30). 470x450                                */
/* =================================================================== */
REG.popbar={
init(sc,a){const s=svgIn(sc,470,450,'#fffbeb');a.s=s;T(s,235,40,'תכונה מתאימה לאורך הדורות',{size:26,fill:'#92400e',w:800});
  const F=[1,3,6,9];a.dots=[];F.forEach((f,r)=>{T(s,440,110+r*90,'דור '+(r+1),{size:24,anchor:'start',fill:'#475569'});
    for(let k=0;k<10;k++){const c=E('circle',{cx:330-k*30,cy:102+r*90,r:12,fill:k<f?'#f97316':'#cbd5e1',opacity:0},s);a.dots.push({c,d:r*1.1+k*.05});}});
  T(s,235,440,'🟠 בעלי התכונה המתאימה',{size:24,fill:'#9a3412'});},
tick(sc,a){a.dots.forEach(q=>q.c.setAttribute('opacity',clamp((a.T-q.d)*3,0,1)));}
};

/* =================================================================== */
/* 9. ארנבים בשלג ובמדבר (קישור לסימולציה). 700x630                    */
/* =================================================================== */
REG.bunnies={
bun(p,x,y,white,s){const g=E('g',{transform:`translate(${x} ${y}) scale(${s||1})`},p);const c=white?'#fafafa':'#a16207',st=white?'#64748b':'#713f12';
  E('ellipse',{cx:0,cy:0,rx:34,ry:24,fill:c,stroke:st,'stroke-width':2.5},g);E('circle',{cx:30,cy:-16,r:17,fill:c,stroke:st,'stroke-width':2.5},g);
  E('ellipse',{cx:28,cy:-44,rx:6,ry:18,fill:c,stroke:st,'stroke-width':2.5},g);E('ellipse',{cx:38,cy:-42,rx:6,ry:17,fill:c,stroke:st,'stroke-width':2.5},g);
  E('circle',{cx:36,cy:-18,r:3,fill:'#111'},g);E('circle',{cx:-34,cy:-4,r:8,fill:'#fff',stroke:st,'stroke-width':2},g);return g;},
init(sc,a){const s=svgIn(sc,700,630,'#e0f2fe');a.s=s;
  E('rect',{x:0,y:250,width:350,height:380,fill:'#f8fafc'},s);E('rect',{x:350,y:250,width:350,height:380,fill:'#fcd34d'},s);
  E('path',{d:'M0 250 L80 150 L150 250 L230 120 L350 250Z',fill:'#e2e8f0',stroke:'#94a3b8','stroke-width':3},s);
  E('path',{d:'M350 250 Q450 200 520 250 Q600 210 700 250Z',fill:'#f59e0b'},s);E('circle',{cx:620,cy:90,r:44,fill:'#fde047'},s);
  T(s,175,600,'❄️ שלג',{size:32,fill:'#0f172a'});T(s,525,600,'☀️ מדבר',{size:32,fill:'#0f172a'});
  a.b=[];const P=[[90,360,1],[200,430,1],[120,500,0],[260,330,1],[430,350,0],[560,420,0],[480,510,1],[620,330,0]];
  P.forEach(([x,y,w])=>{const g=this.bun(s,x,y,w,1);a.b.push({g,x,y,ph:Math.random()*6});});
  T(s,350,60,'מי מוסווה, ומי בולט לזאב?',{size:32,fill:'#0b1f5c',w:800});},
tick(sc,a){a.b.forEach(b=>{const hop=Math.max(0,Math.sin(a.T*3+b.ph))*18;b.g.setAttribute('transform',`translate(${b.x} ${b.y-hop})`);});}
};

/* =================================================================== */
/* 10. למה הפרד עקר: כרומוזומים. 1240x640                               */
/* =================================================================== */
REG.mule={
row(p,x,y,n,col,lab,w){const g=E('g',null,p);T(g,x,y-16,lab,{size:28,anchor:'start'});for(let k=0;k<n;k++){const cx=x-20-(k%16)*(w||22),cy=y+20+Math.floor(k/16)*46;
    E('rect',{x:cx-6,y:cy,width:12,height:36,rx:6,fill:col},g);}return g;},
init(sc,a){const s=svgIn(sc,1240,640);a.s=s;a.g=E('g',null,s);a.pn=panel(s,830,30,390,580);},
state(sc,a,st){const g=a.g;g.textContent='';const H='#92400e',D='#64748b';
  T(g,780,70,'🐴 סוסה: 64 כרומוזומים (32 זוגות)',{size:28,anchor:'start'});T(g,780,330,'🫏 חמור: 62 כרומוזומים (31 זוגות)',{size:28,anchor:'start'});
  const pairs=(x,y,n,col)=>{for(let k=0;k<n;k++){const cx=x-(k%16)*46,cy=y+Math.floor(k/16)*60;E('rect',{x:cx-16,y:cy,width:12,height:44,rx:6,fill:col},g);E('rect',{x:cx-2,y:cy,width:12,height:44,rx:6,fill:col},g);}};
  if(st===1){pairs(770,100,32,H);pairs(770,360,31,D);
    a.pn.set(1,'שני מינים קרובים',['סוס וחמור דומים מאוד,','אבל מספר הכרומוזומים','שלהם שונה.'],'#92400e');return;}
  /* פרד */
  const singles=(x,y)=>{for(let k=0;k<63;k++){const col=k<32?H:D;const cx=x-(k%16)*46,cy=y+Math.floor(k/16)*56;const r=E('rect',{x:cx-6,y:cy,width:12,height:42,rx:6,fill:col},g);r._k=k;}};
  g.textContent='';T(g,780,70,'🐴 ביצית: 32 + 🫏 זרע: 31 = פרד: 63',{size:30,anchor:'start'});singles(770,110);
  if(st===2)a.pn.set(2,'הפרד',['מקבל 32 כרומוזומים','מאמא ו-31 מאבא.','בסך הכול 63:','מספר אי-זוגי!'],'#7c3aed');
  if(st===3){T(g,420,420,'✅ חלוקת תאי גוף (מיטוזה): כל כרומוזום מועתק. הפרד גדל, בריא וחזק.',{size:28,fill:'#15803d'});
    a.pn.set(3,'בתאי הגוף זה עובד',['במיטוזה לא צריך זוגות:','כל כרומוזום משוכפל','לבד. לכן הפרד חי','ובריא.'],'#15803d');}
  if(st===4){a.bad=[];g.querySelectorAll('rect').forEach(r=>{if(r._k%5===3||r._k===62){a.bad.push(r);}});
    T(g,420,420,'❌ מיוזה: הכרומוזומים צריכים לחפש בן זוג תואם, ורבים לא מוצאים.',{size:28,fill:'#c0102a'});
    a.pn.set(4,'במיוזה זה נתקע',['כדי ליצור גמטות,','כל כרומוזום צריך','זוג תואם.','מסוס ומחמור הם שונים,','ואחד נשאר בלי זוג.'],'#c0102a');}
  if(st>=5){T(g,420,420,'❌ אין גמטות תקינות ← הפרד עקר.',{size:32,fill:'#c0102a',w:800});
    T(g,420,480,'ולכן סוס וחמור הם שני מינים ביולוגיים נפרדים.',{size:30,fill:'#0b1f5c'});
    a.pn.set(5,'המסקנה',['צאצא שאינו פורה','= שני מינים שונים.','(ידועים מקרים נדירים','מאוד של פרדות פוריות.)'],'#0b1f5c');}},
tick(sc,a){if(a.st===4&&a.bad)a.bad.forEach(r=>r.setAttribute('fill',Math.sin(a.t*6)>0?'#ef4444':r._k<32?'#92400e':'#64748b'));}
};

/* =================================================================== */
/* 11. יצירת מינים: הפרדה גאוגרפית. 1240x640                            */
/* =================================================================== */
REG.speciate={
/* סבב הערות 11.12: ההדמיה גדולה, הכיתוב קצר בפס עליון, והשינויים מצטברים לחיצה אחרי לחיצה: מקור, כרבולת, התנהגות */
init(sc,a){const s=svgIn(sc,1240,640,'#dcfce7');a.s=s;
  a.river=E('path',{d:'M620 70 C580 220 660 380 610 640',stroke:'#38bdf8','stroke-width':0,fill:'none'},s);
  a.bg=E('g',null,s);
  const cap=E('g',null,s);E('rect',{x:20,y:12,width:1200,height:54,rx:16,fill:'#fff',stroke:'#94a3b8','stroke-width':2},cap);
  a.cn=E('circle',{cx:1188,cy:39,r:20,fill:'#0f766e'},cap);a.cnum=T(cap,1188,48,'1',{size:26,fill:'#fff'});a.ct=T(cap,1156,49,'',{size:30,anchor:'start',fill:'#0b1f5c',w:800});
  const R=seeded(23);a.b=[];for(let k=0;k<28;k++){const x=70+R()*1100,y=110+R()*490;const g=E('g',null,s);a.b.push({g,x,y,x0:x,y0:y,side:x<620?1:0,ph:R()*6,cx:0,cy:0});}},
bird(b,col,beak,tail,crest){const g=b.g;g.textContent='';
  if(crest)E('path',{d:'M12 -20 l-4 -16 l8 8 l4 -14 l4 14 l8 -8 l-4 16z',fill:'#facc15',stroke:'#854d0e','stroke-width':1.5},g);
  E('ellipse',{cx:0,cy:0,rx:22,ry:16,fill:col,stroke:'#1f2937','stroke-width':2},g);E('circle',{cx:18,cy:-10,r:11,fill:col,stroke:'#1f2937','stroke-width':2},g);
  E('path',{d:`M27 -12 l${beak} ${beak>14?6:4} l-${beak} ${beak>14?6:4}z`,fill:'#f59e0b',stroke:'#92400e','stroke-width':1.5},g);E('circle',{cx:21,cy:-13,r:2.5,fill:'#111'},g);
  E('path',{d:`M-20 -2 l-${tail} -10 l0 ${tail>14?26:20}z`,fill:col,stroke:'#1f2937','stroke-width':2},g);},
state(sc,a,st){a.st2=st;a.river.setAttribute('stroke-width',st>=2&&st<6?70:0);a.bg.textContent='';
  a.b.forEach(b=>{const L=b.side===1;let col='#60a5fa',beak=10,tail=14,crest=false;
    if(st>=3){col=L?'#ef4444':'#84cc16';beak=L?22:7;}
    if(st>=4){crest=!L;tail=L?22:10;}
    this.bird(b,col,beak,tail,crest);
    /* התנהגות: האדומים מתקבצים, הירוקים מתפזרים */
    if(st>=5){b.cx=L?(300-b.x0)*.55:0;b.cy=L?(330-b.y0)*.55:0;b.spread=L?0:1;}else{b.cx=0;b.cy=0;b.spread=0;}});
  if(st>=6){T(a.bg,620,620,'💔 לא מזדווגים יותר זה עם זה',{size:32,fill:'#be123c'});}
  const P=[[1,'אוכלוסייה אחת: כל הציפורים מתרבות זו עם זו.','#0369a1'],[2,'הפרדה גאוגרפית: נהר מפריד את האוכלוסייה לשתיים.','#0284c7'],
    [3,'אחרי הרבה דורות: בכל צד משתנה המקור (וגם הצבע).','#b45309'],[4,'עוד דורות: לירוקים צומחת כרבולת, והזנב משתנה.','#a16207'],
    [5,'גם ההתנהגות משתנה: האדומים בלהקה, הירוקים לבד.','#7c3aed'],[6,'בידוד רבייתי: הנהר יבש, אבל נוצרו שני מינים!','#be123c']];
  const p=P[Math.min(5,st-1)];a.cnum.textContent=p[0];a.cn.setAttribute('fill',p[2]);setLines(a.ct,p[1],30,1156);},
tick(sc,a){const st=a.st2||1;a.b.forEach(b=>{const sp=b.spread?1.6:1;let x=b.x0+b.cx+Math.sin(a.T*.8+b.ph)*24*sp,y=b.y0+b.cy+Math.cos(a.T+b.ph)*8*sp;
  const isL=b.side===1;
  if(st>=2&&st<6){x=isL?Math.min(x,550):Math.max(x,690);}
  if(st>=6){x=isL?Math.min(x,580):Math.max(x,660);}
  x=clamp(x,40,1200);y=clamp(y,100,600);b.g.setAttribute('transform',`translate(${x} ${y})`);});}
};

/* =================================================================== */
/* 12. ההיסטוריה של כדור הארץ ביממה אחת: שעון חי. 1240x640              */
/* =================================================================== */
const EV=[[4600,'🌋','כדור הארץ נוצר'],[3800,'🦠','החיים הראשונים (חיידקים)'],[2400,'🌿','פוטוסינתזה: חמצן באוויר'],[1800,'🔬','תאים עם גרעין'],
  [600,'🪼','בעלי חיים רב-תאיים'],[470,'🌱','צמחים עולים ליבשה'],[230,'🦕','הדינוזאורים הראשונים'],[66,'☄️','הדינוזאורים נכחדים'],[7,'🦍','ההומינינים הראשונים'],[.3,'🧑','הומו סאפיאנס']];
const secOf=mya=>(4600-mya)/4600*86400;
const hms=sec=>{sec=Math.round(sec);const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return [h,m,s].map(v=>String(v).padStart(2,'0')).join(':');};
REG.clock={
init(sc,a){const s=svgIn(sc,1240,640,'#0b1033');a.s=s;const cx=320,cy=330,R=270;a.c={cx,cy,R};
  const d=E('defs',null,s);const g1=E('radialGradient',{id:'clk'},d);E('stop',{offset:0,'stop-color':'#1e3a8a'},g1);E('stop',{offset:1,'stop-color':'#0f172a'},g1);
  E('circle',{cx,cy,r:R+14,fill:'#334155'},s);E('circle',{cx,cy,r:R,fill:'url(#clk)'},s);
  /* יום ולילה: חצי עליון לילה, תחתון יום? פשוט: 24 שעות, 00 למעלה */
  for(let h=0;h<24;h++){const an=h/24*Math.PI*2;const x1=cx+Math.sin(an)*(R-6),y1=cy-Math.cos(an)*(R-6),x2=cx+Math.sin(an)*(R-(h%6?20:36)),y2=cy-Math.cos(an)*(R-(h%6?20:36));
    E('line',{x1,y1,x2,y2,stroke:'#e2e8f0','stroke-width':h%6?3:6},s);if(h%3===0)T(s,cx+Math.sin(an)*(R-62),cy-Math.cos(an)*(R-62)+11,String(h).padStart(2,'0'),{size:30,fill:'#e2e8f0',ltr:1});}
  a.arc=E('path',{fill:'#f59e0b',opacity:.28},s);a.marks=E('g',null,s);
  a.hand=E('line',{x1:cx,y1:cy,x2:cx,y2:cy-R+40,stroke:'#fbbf24','stroke-width':8,'stroke-linecap':'round'},s);E('circle',{cx,cy,r:14,fill:'#fbbf24'},s);
  a.dig=T(s,cx,cy+110,'00:00:00',{size:44,fill:'#fde68a',ltr:1,w:800});
  T(s,920,56,'אם כל 4.6 מיליארד השנים היו יממה אחת...',{size:30,fill:'#fff',w:800});
  a.list=E('g',null,s);a.cur=0;a.target=0;},
state(sc,a,st){const i=Math.min(EV.length-1,st-1);a.from=a.cur;a.target=secOf(EV[i][0]);a.i=i;a.list.textContent='';a.marks.textContent='';
  const {cx,cy,R}=a.c;
  EV.slice(0,i+1).forEach((e,k)=>{const y=110+k*50,isNow=k===i;const g=E('g',null,a.list);
    E('rect',{x:640,y:y-34,width:580,height:44,rx:12,fill:isNow?'#fde68a':'rgba(255,255,255,.08)'},g);
    T(g,1200,y,e[1]+' '+e[2],{anchor:'start',size:26,fill:isNow?'#0f172a':'#e2e8f0',w:isNow?800:600});
    T(g,660,y,hms(secOf(e[0])),{anchor:'start',size:26,fill:isNow?'#0f172a':'#fde68a',ltr:1});
    const an=secOf(e[0])/86400*Math.PI*2;E('circle',{cx:cx+Math.sin(an)*(R-8),cy:cy-Math.cos(an)*(R-8),r:isNow?10:6,fill:isNow?'#fde68a':'#94a3b8'},a.marks);});
  if(i>=7){const g=E('g',null,a.list);T(g,930,620,i>=9?'כל ההיסטוריה של האדם: 6 שניות לפני חצות!':'הכול קורה בדקות האחרונות של היממה...',{size:28,fill:'#fca5a5',w:800});}},
tick(sc,a,dt){const k=ease(Math.min(1,a.t/1.6));a.cur=lerp(a.from,a.target,k);const {cx,cy,R}=a.c;const an=a.cur/86400*Math.PI*2;
  a.hand.setAttribute('x2',cx+Math.sin(an)*(R-40));a.hand.setAttribute('y2',cy-Math.cos(an)*(R-40));a.dig.textContent=hms(a.cur);
  const large=an>Math.PI?1:0;const x=cx+Math.sin(an)*(R-2),y=cy-Math.cos(an)*(R-2);
  a.arc.setAttribute('d',an<.001?'':`M${cx} ${cy} L${cx} ${cy-R+2} A${R-2} ${R-2} 0 ${large} 1 ${x} ${y}Z`);}
};

/* =================================================================== */
/* 13. אב קדמון משותף לאדם ולקופי האדם (שקף 56). 600x640                */
/* =================================================================== */
REG.apes={
init(sc,a){const s=svgIn(sc,1220,640,'none');s.firstChild.setAttribute('width',620);s.firstChild.setAttribute('fill','#fffbeb');a.s=s;
  const tips=[['🧑','אדם',90],['🐒','שימפנזה',205],['🐒','בונובו',305],['🦍','גורילה',415],['🦧','אורנגאוטן',525]];
  tips.forEach(([ic,n,x])=>{T(s,x,58,ic,{size:44});T(s,x,96,n,{size:25,fill:'#0f172a'});});
  const Y=m=>120+m*28;a.br=[];
  const L=(d,col)=>{const p=E('path',{d,fill:'none',stroke:col,'stroke-width':7,'stroke-linecap':'round','stroke-linejoin':'round'},s);const len=p.getTotalLength();p.setAttribute('stroke-dasharray',len);p.setAttribute('stroke-dashoffset',len);a.br.push({p,len});};
  L(`M255 ${Y(1.5)} V122 M255 ${Y(1.5)} H205 V122 M255 ${Y(1.5)} H305 V122`,'#78350f');
  L(`M172 ${Y(6.5)} H90 V122 M172 ${Y(6.5)} H255 V${Y(1.5)}`,'#c2410c');
  L(`M172 ${Y(6.5)} V${Y(9)} H415 V122`,'#78350f');
  L(`M293 ${Y(9)} V${Y(14)} H525 V122 M400 ${Y(14)} V600`,'#78350f');
  a.tm=E('g',{opacity:0},s);[[255,1.5,'1-2'],[172,6.5,'6-7'],[293,9,'8-10'],[400,14,'14']].forEach(([x,m,l])=>{E('rect',{x:x+10,y:Y(m)-36,width:70,height:32,rx:8,fill:'#fff',stroke:'#d6d3d1'},a.tm);T(a.tm,x+45,Y(m)-12,l,{size:24,fill:'#44403c',ltr:1});});
  E('rect',{x:660,y:250,width:540,height:92,rx:16,fill:'#f8fafc',stroke:'#94a3b8','stroke-width':2},a.tm);
  T(a.tm,1180,288,'המספרים על העץ:',{size:28,anchor:'start',fill:'#334155',w:800});T(a.tm,1180,326,'לפני כמה מיליוני שנים התפצלו.',{size:28,anchor:'start',fill:'#334155'});
  a.ca=E('g',{opacity:0},s);a.dot=E('circle',{cx:172,cy:Y(6.5),r:16,fill:'#fde047',stroke:'#c2410c','stroke-width':4},a.ca);
  E('rect',{x:660,y:352,width:540,height:146,rx:16,fill:'#fff7ed',stroke:'#c2410c','stroke-width':3},a.ca);
  T(a.ca,1180,390,'⭐ האב הקדמון המשותף',{size:28,fill:'#7c2d12',anchor:'start',w:800});T(a.ca,1180,430,'שלנו ושל השימפנזה:',{size:28,fill:'#7c2d12',anchor:'start'});T(a.ca,1180,470,'לפני כ-6 עד 7 מיליון שנה.',{size:28,fill:'#7c2d12',anchor:'start'});
  a.note=E('g',{opacity:0},s);E('rect',{x:660,y:508,width:540,height:70,rx:16,fill:'#fff',stroke:'#0f766e','stroke-width':3},a.note);
  T(a.note,930,553,'השימפנזה היא בת דודה שלנו, לא סבתא רבתא!',{size:27,fill:'#0f172a',w:800});},
state(sc,a,st){if(st<2)a.br.forEach(b=>b.p.setAttribute('stroke-dashoffset',b.len));a.tm.setAttribute('opacity',st>=2?1:0);a.ca.setAttribute('opacity',st>=3?1:0);a.note.setAttribute('opacity',st>=4?1:0);},
tick(sc,a){if(a.st>=2)a.br.forEach((b,i)=>{const k=a.st>2?1:ease(clamp((a.t-(3-i)*.5)/.8,0,1));b.p.setAttribute('stroke-dashoffset',b.len*(1-k));});
  if(a.st>=3)a.dot.setAttribute('r',16+Math.sin(a.T*4)*4);}
};

/* =================================================================== */
/* 14. קונפטי לשקף הסיום. 1280x720                                       */
/* =================================================================== */
REG.confetti={
init(sc,a){const s=E('svg',{viewBox:'0 0 1280 720',class:'ansvg'},sc);a.s=s;sc.style.background='transparent';sc.style.boxShadow='none';
  const C=['#f97316','#eab308','#22c55e','#3b82f6','#a855f7','#ec4899','#14b8a6'];a.p=[];
  for(let k=0;k<90;k++){const r=E('rect',{width:12,height:18,rx:3,fill:C[k%7]},s);a.p.push({r,x:Math.random()*1280,y:-Math.random()*720,v:60+Math.random()*90,w:Math.random()*6,ph:Math.random()*6});}},
tick(sc,a,dt){a.p.forEach(q=>{q.y+=q.v*dt;if(q.y>740&&a.T<9)q.y=-20;q.r.setAttribute('transform',`translate(${q.x+Math.sin(a.T*2+q.ph)*20} ${q.y}) rotate(${a.T*90*q.w})`);});}
};
})();
