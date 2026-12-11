window.__deck={S:function(){return[]},cur:0,editing:false,go:function(){},next:function(){},show:function(){}};window.Deck={cleaners:[],component:function(){}};
;
window.KIT={"labsUrl": "https://urony.github.io/labs-for-all-presentations/hereditary-material", "labsLive": "all", "title": "החומר התורשתי", "stations": [{"name": "איפה המידע?", "icon": "🔎", "color": "#4338ca"}, {"name": "מאפייני ה-DNA", "icon": "🔒", "color": "#0369a1"}, {"name": "מבנה ה-DNA", "icon": "🧬", "color": "#15803d"}, {"name": "כרומוזום וגן", "icon": "📚", "color": "#7c3aed"}, {"name": "כמה כרומוזומים?", "icon": "🔢", "color": "#b45309"}, {"name": "מה יכול להשתבש?", "icon": "⚠️", "color": "#be123c"}], "glossary": [["DNA", "Deoxyribonucleic acid", "החומר התורשתי: מולקולה ארוכה של שני גדילים, שבה כתוב המידע לבניית היצור ולתפקודו.", ["דנ\"א", "חומצת גרעין"]], ["נוקלאוטיד", "Nucleotide", "יחידת הבניין של ה-DNA: סוכר (דאוקסיריבוז), זרחה ובסיס חנקני.", ["נוקלאוטידים"]], ["בסיס חנקני", "Nitrogenous base", "החלק בנוקלאוטיד שנושא את \"האות\": A, T, G או C.", ["בסיסים", "בסיס"]], ["זוג בסיסים משלימים", "Complementary base pair", "A תמיד מול T, ו-G תמיד מול C.", ["משלים", "זוג בסיסים"]], ["קשר מימן", "Hydrogen bond", "קשר חלש בין הבסיסים של שני הגדילים: 2 בין A ל-T, 3 בין G ל-C.", ["קשרי מימן"]], ["סליל כפול", "Double helix", "צורת ה-DNA: שני גדילים שמתפתלים זה סביב זה, כמו סולם מסובב.", []], ["היסטון", "Histone", "חלבון שה-DNA מלופף סביבו, וכך נארז בגרעין.", ["היסטונים"]], ["כרומוזום", "Chromosome", "מולקולת DNA אחת ארוכה, ארוזה עם חלבונים. באדם 46 בכל תא גוף.", ["כרומוזומים"]], ["גן", "Gene", "מקטע DNA שנושא מידע לתכונה מסוימת, בדרך כלל מתכון לחלבון.", ["גנים", "הגן"]], ["מופע (אלל)", "Allele", "גרסה של גן. בשני הכרומוזומים ההומולוגיים יכולות להיות גרסאות שונות.", ["מופעים", "אלל"]], ["כרומוזומים הומולוגיים", "Homologous chromosomes", "זוג כרומוזומים, אחד מאבא ואחד מאמא, עם אותם גנים באותם מקומות.", ["הומולוגיים"]], ["צנטרומר", "Centromere", "אזור מיוחד בכרומוזום, המקום ה\"מוצר\" שלו.", []], ["קריוטיפ", "Karyotype", "תמונה של כל הכרומוזומים בתא, מסודרים בזוגות לפי גודל.", ["קריוטיפים"]], ["אוטוזום", "Autosome", "כרומוזום שאינו כרומוזום מין. באדם 22 זוגות.", ["אוטוזומים"]], ["כרומוזומי מין", "Sex chromosomes", "X ו-Y. נקבה XX, זכר XY.", ["כרומוזום X", "כרומוזום Y"]], ["תסמונת דאון", "Down syndrome", "שלושה עותקים של כרומוזום 21 (47 כרומוזומים).", ["טריזומיה 21"]], ["תסמונת טרנר", "Turner syndrome", "אישה עם כרומוזום X אחד בלבד (45 כרומוזומים).", []], ["קריספר", "CRISPR", "כלי לעריכת גנים: חותך את ה-DNA במקום מדויק, וכך אפשר לכבות או לתקן גן.", ["CRISPR-Cas9"]]]};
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
/* שקף הסיום: מחיאות כפיים (אורי, 11.12). מסונתזות בדפדפן, בלי קובץ שמע ובלי רשת. */
let AC=null;
function applause(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();}catch(e){return;}
  const sr=AC.sampleRate,buf=AC.createBuffer(1,Math.floor(sr*.06),sr),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(sr*.009));
  const out=AC.createGain();out.gain.value=.55;out.connect(AC.destination);const t0=AC.currentTime+.05,DUR=4.2;
  for(let k=0;k<26;k++){/* 26 people clapping, each at their own pace */
    let t=t0+Math.random()*.5;const per=.17+Math.random()*.12,f=900+Math.random()*1600,pan=Math.random()*2-1;
    while(t<t0+DUR){const env=Math.min(1,(t-t0)/.6)*Math.min(1,(t0+DUR-t)/1.4);
      const s=AC.createBufferSource();s.buffer=buf;s.playbackRate.value=.8+Math.random()*.5;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=1.1;
      const g=AC.createGain();g.gain.value=env*(.25+Math.random()*.2);let node=g;if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=pan;g.connect(p);node=p;}
      s.connect(bp);bp.connect(g);node.connect(out);s.start(t);t+=per*(.85+Math.random()*.3);}}}
stage.addEventListener('deck:slide',()=>requestAnimationFrame(()=>{const a=stage.querySelector('section.slide.active');if(a&&a.querySelector('.applause')&&!(window.__deck&&window.__deck.editing))applause();}));
})();

;
/* החומר התורשתי: מעבדות (אושרו על ידי אורי, 11.12.2026). complement: השלימו את הגדיל (17). karyo: מעבדת הקריוטיפ (35, 37).
   כללים: שום דבר לא מסומן מראש; טעות = "לא נכון" וניסיון נוסף בלי לגלות; אפשרויות מעורבבות; הקליקר מתקדם בשלבים (כפתורי .go ו-api.onNext). */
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
/* ניבוי: אפשרויות מעורבבות; טעות -> "לא נכון" וניסיון נוסף, בלי לגלות. opts=[{t, ok, why}] */
function ask(api,parent,q,opts,onOk){const w=api.el('div','pred');w.innerHTML=`<div class="pq">🤔 ${q}</div>`;const row=api.el('div','popts'),fb=api.el('div','pfb');w.append(row,fb);
  shuffle(opts).forEach(o=>{const b=api.el('button','b',o.t);b.onclick=e=>{e.stopPropagation();b.blur();if(b.disabled)return;
    if(o.ok){row.querySelectorAll('.b').forEach(x=>{x.disabled=true;if(x!==b)x.style.display='none';});b.classList.add('ok');w.classList.add('done');fb.innerHTML='✅ נכון. '+(o.why||'');fb.className='pfb in ok';if(onOk)onOk();}
    else{b.disabled=true;b.classList.add('no');fb.innerHTML='❌ לא נכון. '+(o.why?o.why+' ':'')+'נסו שוב.';fb.className='pfb in no';}};row.appendChild(b);});
  parent.appendChild(w);return w;}
function goBtn(api,parent,label,fn,ms){parent.querySelectorAll('.b.go[data-used]').forEach(x=>x.remove());const b=api.btn(parent,label,()=>{if(b.disabled)return;b.disabled=true;b.dataset.used=1;hold(api,ms||1200);fn();},'go');return b;}
function hold(api,ms){api.busyUntil=Math.max(api.busyUntil||0,performance.now()+ms);}
const busy=api=>performance.now()<(api.busyUntil||0);
function fbk(api,box,html,ok){box.innerHTML='';const d=api.box(box,(ok?'✅ ':'❌ ')+html,ok?'g':'r');pop(api,d);return d;}
const BASE={A:'#dc2626',T:'#c2410c',G:'#15803d',C:'#1d4ed8'};
const PAIR={A:'T',T:'A',G:'C',C:'G'};
const rseq=n=>{let s='';for(let i=0;i<n;i++)s+='ATGC'[Math.random()*4|0];return s;};

/* ============================ 1. השלימו את הגדיל (שקף 17) ============================ */
Kit.lab('complement',{t:'🧩 השלימו את הגדיל',sub:'למעלה גדיל DNA. בונים מולו את הגדיל השני.',how:['מסתכלים על הבסיס שמעל סימן השאלה','לוחצים למטה על בן הזוג שלו: A, T, G או C','בסוף מסובבים את הסולם לסליל'],
 build(body,api){const side=api.side(),main=api.main();
  api.box(side,'<b>הכלל:</b><br><span dir="ltr"><b>A</b> ↔ <b>T</b></span><br><span dir="ltr"><b>G</b> ↔ <b>C</b></span>','');
  const fb=api.el('div','');side.appendChild(fb);
  const sv=api.svg(main,'0 0 900 330','labsvg');sv.style.height='300px';
  const ask_=api.el('div','kask','👇 איזה בסיס נכנס במקום <b>?</b> לחצו עליו');main.appendChild(ask_);
  const keys=api.el('div','keys');main.appendChild(keys);const gorow=api.el('div','gorow');gorow.style.justifyContent='center';main.appendChild(gorow);
  const kb={};['A','T','G','C'].forEach(ch=>{kb[ch]=api.btn(keys,ch,()=>pick(ch),'nt');kb[ch].style.background=BASE[ch];kb[ch].style.color='#fff';});
  let n=6,top='',cur=0,done=false,tw=0;
  function start(len){n=len;top=rseq(n);cur=0;done=false;tw=0;gorow.innerHTML='';keys.style.display='';ask_.style.display='';fb.innerHTML='';draw();}
  function draw(){sv.textContent='';const dx=Math.min(100,780/n),sz=Math.min(70,dx-14),cy=165,H=80;const X=i=>450-(n-1)/2*dx+i*dx;
    const y=(i,up)=>cy+(up?-1:1)*H*lerp(1,Math.cos(i*.62),tw);
    const rail=up=>{let d='';for(let k=0;k<=60;k++){const ii=-.5+k*n/60;d+=(k?' L':'M')+X(ii).toFixed(1)+' '+(cy+(up?-1:1)*(H+sz/2+8)*lerp(1,Math.cos(ii*.62),tw)).toFixed(1);}return d;};
    S('path',{d:rail(true),fill:'none',stroke:'#1e3a8a','stroke-width':10,'stroke-linecap':'round'},sv);S('path',{d:rail(false),fill:'none',stroke:'#0e7490','stroke-width':10,'stroke-linecap':'round'},sv);
    for(let i=0;i<n;i++){const t=top[i],b=PAIR[t],x=X(i),ok=i<cur;
      const tl=(ch,yy)=>{const g=S('g',{transform:`translate(${x} ${yy})`},sv);S('rect',{x:-sz/2,y:-sz/2,width:sz,height:sz,rx:12,fill:BASE[ch]},g);T(g,0,sz*.23,ch,sz*.62,{fill:'#fff',ltr:1});};
      if(ok){const m=(t==='A'||t==='T')?2:3;for(let k=0;k<m;k++)S('line',{x1:x+(k-(m-1)/2)*10,x2:x+(k-(m-1)/2)*10,y1:y(i,true)+sz/2*Math.sign(y(i,false)-y(i,true)),y2:y(i,false)-sz/2*Math.sign(y(i,false)-y(i,true)),stroke:'#db2777','stroke-width':4,'stroke-dasharray':'5 5'},sv);}
      tl(t,y(i,true));
      if(ok)tl(b,y(i,false));
      else if(i===cur){const yy=y(i,false);S('path',{d:`M${x} ${y(i,true)+sz/2+8} V${yy-sz/2-12} m-10 -12 l10 14 l10 -14`,fill:'none',stroke:'#eab308','stroke-width':6},sv);
        S('rect',{x:x-sz/2-5,y:yy-sz/2-5,width:sz+10,height:sz+10,rx:14,fill:'#fef9c3',stroke:'#eab308','stroke-width':6,'class':'pulse'},sv);T(sv,x,yy+sz*.23,'?',sz*.65,{fill:'#854d0e'});}
      else S('rect',{x:x-sz/2,y:y(i,false)-sz/2,width:sz,height:sz,rx:12,fill:'#fff',stroke:'#cbd5e1','stroke-width':3,'stroke-dasharray':'6 5'},sv);}}
  function pick(ch){if(done||busy(api))return;
    if(ch===PAIR[top[cur]]){const t=top[cur];cur++;hold(api,250);draw();
      if(cur>=n){done=true;keys.style.display='none';ask_.style.display='none';fbk(api,fb,'כל הכבוד! הגדיל השני מוכן.',true);
        goBtn(api,gorow,'🌀 סובבו לסליל',()=>{tween(api,1600,k=>{tw=k;draw();},()=>{fbk(api,fb,'זה הסליל הכפול.',true);if(n<8)goBtn(api,gorow,'➡️ עוד אחד, ארוך יותר',()=>start(8));});},1700);}
      else fbk(api,fb,`נכון, מול ${t} בא ${ch}.`,true);}
    else{fbk(api,fb,'לא נכון. הסתכלו על הכלל ונסו שוב.',false);shake(api,kb[ch]);}}
  start(6);api.onNext=()=>busy(api)||!done;
 }});

/* ============================ 2. מעבדת הקריוטיפ (שקפים 35, 37) ============================ */
/* מעט כרומוזומים, וכל זוג שונה בבירור בגודל ובצבע. כרומוזום לא משוכפל, בלי צנטרומר. */
const KT={'1':{h:190,c:'#dc2626',x:130},'2':{h:130,c:'#15803d',x:330},'21':{h:70,c:'#1d4ed8',x:530},'X':{h:140,c:'#7c3aed',x:730},'Y':{h:55,c:'#d97706',x:730}};
function chromo(p,x,y,k,sel){const d=KT[k],h=d.h,W=36;const g=S('g',{transform:`translate(${x} ${y})`},p);
  if(sel)S('rect',{x:-W/2-9,y:-h/2-9,width:W+18,height:h+18,rx:W/2+9,fill:'#fde047'},g);
  S('rect',{x:-W/2,y:-h/2,width:W,height:h,rx:W/2,fill:d.c,stroke:'#0f172a','stroke-width':3},g);
  const m=Math.max(1,Math.round(h/50));for(let i=1;i<=m;i++)S('rect',{x:-W/2+2,y:-h/2+h*i/(m+1)-6,width:W-4,height:12,fill:'#fff',opacity:.55},g);return g;}
Kit.lab('karyo',{t:'🔬 מעבדת הקריוטיפ',sub:'קריוטיפ קטן לתרגול: רק כמה כרומוזומים מתוך 46.',how:['מחברים זוגות: אותו צבע ואותו גודל','קובעים: זכר או נקבה?','בודקים שלושה קריוטיפים: מה השתבש?'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 0 900 420','labsvg');sv.style.height='340px';const gorow=api.el('div','gorow');gorow.style.justifyContent='center';main.appendChild(gorow);
  const info=api.box(side,'<b>שלב 1.</b> לחצו על כרומוזום, ואז על <b>בן הזוג</b> שלו.','');const fb=api.el('div','');side.appendChild(fb);const pq=api.el('div','');side.appendChild(pq);
  const male=Math.random()<.5;let items=[],sel=null,found=0,phase=1,labels=false;
  const make=list=>list.map(k=>({k,x:0,y:0,r:0,home:false}));
  function targets(){const cnt={};items.forEach(p=>{const s=(p.k==='Y')?'X':p.k;const tot=items.filter(q=>((q.k==='Y')?'X':q.k)===s).length;const j=cnt[s]||0;cnt[s]=j+1;p.tx=KT[p.k].x+(j-(tot-1)/2)*48;p.ty=270-KT[p.k].h/2;});}
  function draw(){sv.textContent='';if(labels){S('line',{x1:40,x2:860,y1:282,y2:282,stroke:'#cbd5e1','stroke-width':3},sv);
      [['1',130],['2',330],['21',530]].forEach(([t,x])=>{if(items.some(p=>p.k===t&&p.home))T(sv,x,330,t,34,{ltr:1});});
      if(items.some(p=>(p.k==='X'||p.k==='Y')&&p.home))T(sv,730,330,'כרומוזומי מין',28);}
    items.forEach(p=>{const g=chromo(sv,p.x,p.y,p.k,sel===p);if(p.r)g.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${p.r})`);g.style.cursor='pointer';g.onclick=e=>{e.stopPropagation();click(p);};
      if(labels&&p.home&&(p.k==='X'||p.k==='Y'))T(sv,p.x,p.y-KT[p.k].h/2-12,p.k,28,{ltr:1});});}
  function fly(list,ms,done){const st=list.map(p=>[p.x,p.y,p.r]);tween(api,ms,k=>{list.forEach((p,i)=>{p.x=lerp(st[i][0],p.tx,k);p.y=lerp(st[i][1],p.ty,k);p.r=lerp(st[i][2],0,k);});draw();},done);}
  function click(p){if(busy(api)||p.home||phase!==1||p.k==='X'||p.k==='Y'){if(phase===1&&!p.home&&(p.k==='X'||p.k==='Y'))fbk(api,fb,'את כרומוזומי המין נסדר בסוף. התחילו משלושת הזוגות האחרים.',false);return;}
    if(!sel){sel=p;draw();return;}if(sel===p){sel=null;draw();return;}
    if(sel.k===p.k){const a=sel;sel=null;a.home=p.home=true;labels=true;targets();hold(api,900);fly([a,p],800);found++;
      if(found<3)fbk(api,fb,`נכון! זה זוג ${a.k}.`,true);
      else{fbk(api,fb,'מצוין! שלושה זוגות. נשארו כרומוזומי המין.',true);goBtn(api,gorow,'🪄 סדרו אותם',()=>{const rest=items.filter(q=>!q.home);rest.forEach(q=>q.home=true);targets();fly(rest,900,step2);},1000);}}
    else{sel=null;draw();fbk(api,fb,'לא נכון. חפשו אותו צבע ואותו גודל.',false);}}
  function step2(){phase=2;info.innerHTML='<b>שלב 2.</b> הסתכלו על כרומוזומי המין.';fb.innerHTML='';
    ask(api,pq,'זכר או נקבה?',[{t:'זכר (XY)',ok:male,why:male?'יש X אחד ו-Y אחד.':''},{t:'נקבה (XX)',ok:!male,why:!male?'יש שני X.':''}],()=>goBtn(api,gorow,'➡️ מה השתבש?',step3));}
  const CASES=shuffle(['ok','t21','turner']);let ci=0;
  const SETS={ok:['1','1','2','2','21','21','X','X'],t21:['1','1','2','2','21','21','21','X','Y'],turner:['1','1','2','2','21','21','X']};
  function step3(){phase=3;pq.innerHTML='';fb.innerHTML='';const kind=CASES[ci];items=make(SETS[kind]);items.forEach(p=>p.home=true);labels=true;targets();items.forEach(p=>{p.x=p.tx;p.y=p.ty;});draw();
    info.innerHTML=`<b>שלב 3.</b> קריוטיפ ${ci+1} מתוך 3. ספרו כמה יש בכל קבוצה.`;
    ask(api,pq,'מה מצאתם?',[{t:'הכול תקין',ok:kind==='ok',why:kind==='ok'?'בכל קבוצה זוג.':''},{t:'שלושה כרומוזומי 21',ok:kind==='t21',why:kind==='t21'?'זו תסמונת דאון.':''},
      {t:'חסר כרומוזום מין',ok:kind==='turner',why:kind==='turner'?'רק X אחד: תסמונת טרנר.':''}],()=>{ci++;if(ci<3)goBtn(api,gorow,'➡️ הקריוטיפ הבא',step3);else fbk(api,fb,'🎉 סיימתם את מעבדת הקריוטיפ!',true);});}
  items=make(['1','1','2','2','21','21','X',male?'Y':'X']);
  const spots=shuffle([[90,110],[270,300],[450,110],[640,300],[810,120],[270,100],[640,100],[450,310]]);
  items.forEach((p,i)=>{p.x=spots[i][0];p.y=spots[i][1];p.r=Math.random()*50-25;});draw();api.onNext=()=>busy(api)||(phase===1&&found<3);
 }});
})();

;
/* החומר התורשתי: הנפשות בקליקר (אושרו על ידי אורי, 11.12.2026): אריזה, סולם מתפתל, כמה זה הרבה, DNA משותף, גן, קריספר, סליל, ודגם תלת ממדי.
   סצנה = <div class="free animscene on" data-anim="שם" data-arg="...">. מצב 1 מוצג בכניסה לשקף (או data-st0).
   סמנים <i class="f stm" data-o="k" data-sst="N"></i> מעלים את המצב בלחיצות הבאות. אחורה מחזיר מיד למצב הקודם.
   data-fixed="N": ציור קבוע במצב N (שקפים 54, 55). כל הנפשה היא ציר זמן קבוע (beats), ולכן אחורה וקדימה תמיד עקביים.
   הציור נבנה בקוד בזמן הריצה, ומנקה את עצמו בשמירה מתוך העורך. נע רק בשקף הפעיל. */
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
/* מזהים ייחודיים לכל סצנה: כמה סצנות באותו מסמך, ושיפוע בסצנה מוסתרת לא מצויר בכרום */
let UQ=0;function uniq(sc){const n='_'+(++UQ),ids=[...sc.querySelectorAll('[id]')].map(e=>e.id);if(!ids.length)return;
  sc.querySelectorAll('[id]').forEach(e=>{e.id+=n;});sc.querySelectorAll('*').forEach(e=>{for(const at of ['fill','stroke','filter','mask','clip-path']){const v=e.getAttribute(at);if(v&&v.startsWith('url(#'))e.setAttribute(at,v.replace(/\)$/,n+')'));}});}
function mk(def){prep(def.beats);return{init(sc,a){def.init(sc,a);uniq(sc);},render(sc,a,st,t){const p=def.pose0(a,sc);run(def.beats,p,st,t);def.draw(a,p,a.T,sc);}};}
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


/* =================================================================== */
/* כלים משותפים לסצנות של "החומר התורשתי"                              */
/* =================================================================== */
const PAIR={A:'T',T:'A',G:'C',C:'G'};
function defs(s){const d=E('defs',null,s);
  const rg=(id,c1,c2,cx,cy)=>{const g=E('radialGradient',{id,cx:cx||.35,cy:cy||.32,r:.75},d);E('stop',{offset:0,'stop-color':c1},g);E('stop',{offset:1,'stop-color':c2},g);};
  rg('gHis','#fef9c3','#d97706');rg('gHisB','#fde68a','#92400e');rg('gNuc','#eff6ff','#93c5fd',.45,.4);rg('gChrA','#c4b5fd','#5b21b6');rg('gChrB','#f5d0fe','#86198f');
  rg('gCell','#fff1f2','#fecdd3');rg('gRbc','#fca5a5','#b91c1c');rg('gBone','#fffbeb','#d6d3d1');
  const lg=E('linearGradient',{id:'gFib',x1:0,y1:0,x2:0,y2:1},d);E('stop',{offset:0,'stop-color':'#93c5fd'},lg);E('stop',{offset:1,'stop-color':'#1d4ed8'},lg);
  const f=E('filter',{id:'fSh',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);E('feDropShadow',{dx:0,dy:4,stdDeviation:5,'flood-color':'#0f172a','flood-opacity':.25},f);
  const gl=E('filter',{id:'fGlow',x:'-50%',y:'-50%',width:'200%',height:'200%'},d);E('feGaussianBlur',{stdDeviation:6,result:'b'},gl);const m=E('feMerge',null,gl);E('feMergeNode',{in:'b'},m);E('feMergeNode',{in:'SourceGraphic'},m);
  const p=E('pattern',{id:'pHatch',width:14,height:14,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},d);E('rect',{width:14,height:14,fill:'#fde68a'},p);E('rect',{width:6,height:14,fill:'#f59e0b'},p);
  return d;}
function lbl(p,x,y,str,o){o=o||{};const t=T(p,x,y,str,Object.assign({size:26,w:800,fill:'#0f172a'},o));if(o.halo!==false){t.setAttribute('paint-order','stroke');t.setAttribute('stroke','#fff');t.setAttribute('stroke-width',o.sw||7);t.setAttribute('stroke-linejoin','round');}return t;}
function pill(p,x,y,w,h,fill,stroke,str,size,col){const g=E('g',null,p);E('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:h/2,fill,stroke:stroke||'none','stroke-width':3},g);
  if(str)T(g,x,y+size*.36,str,{size,w:800,fill:col||'#0f172a'});return g;}
const fmt=n=>Math.round(n).toLocaleString('en-US');
function helixPts(x0,x1,cy,R,ph,step){const a=[],b=[];for(let x=x0;x<=x1+.1;x+=step){const th=(x-x0)/60+ph;a.push([x,cy-R*Math.cos(th),Math.sin(th)]);b.push([x,cy+R*Math.cos(th),-Math.sin(th)]);}return[a,b];}
const pth=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');

/* =================================================================== */
/* 1. מ-2 מטר לכרומוזום: אריזת ה-DNA (אחרי שקף 16, הצעה 1)            */
/* =================================================================== */
const PK_LV=[['סליל כפול','2 ננומטר','4 ס"מ',1],['חרוזים על חוט','11 ננומטר','6 מ"מ',7],['סיב עבה','30 ננומטר','1 מ"מ',40],['לולאות','300 ננומטר','40 מיקרון',1000],['כרומוזום','1,400 ננומטר','4 מיקרון',10000]];
const PK_SEQ='ATGCGATCCGTAGCTTAGCAGTCAGGATC';
function pkHelix(g,a,ph){/* סליל כפול אופקי, מתעדכן בכל פריים */
  const x0=90,x1=830,cy=360,R=78;const [A,B]=helixPts(x0,x1,cy,R,ph,6);
  if(!a.hx){a.hx={back:E('g',null,g),rungs:E('g',null,g),front:E('g',null,g)};a.hx.bA=E('path',{fill:'none',stroke:'#1e3a8a','stroke-width':13,'stroke-linecap':'round'},a.hx.back);
    a.hx.bB=E('path',{fill:'none',stroke:'#0e7490','stroke-width':13,'stroke-linecap':'round'},a.hx.back);a.hx.r=[];
    for(let i=0;i<30;i++){const rr=E('g',null,a.hx.rungs);const l1=E('line',{'stroke-width':11,'stroke-linecap':'round'},rr),l2=E('line',{'stroke-width':11,'stroke-linecap':'round'},rr);a.hx.r.push([rr,l1,l2]);}
    a.hx.fA=E('path',{fill:'none',stroke:'#3b5bdb','stroke-width':13,'stroke-linecap':'round'},a.hx.front);a.hx.fB=E('path',{fill:'none',stroke:'#0891b2','stroke-width':13,'stroke-linecap':'round'},a.hx.front);}
  const h=a.hx;const split=(P,front)=>{let d='';let on=false;P.forEach((p,i)=>{const f=p[2]>0;if(f===front){d+=(on?' L':' M')+p[0].toFixed(1)+' '+p[1].toFixed(1);on=true;}else on=false;});return d||'M0 0';};
  h.bA.setAttribute('d',split(A,false));h.bB.setAttribute('d',split(B,false));h.fA.setAttribute('d',split(A,true));h.fB.setAttribute('d',split(B,true));
  h.r.forEach(([rr,l1,l2],i)=>{const x=x0+12+i*25;const th=(x-x0)/60+ph;const ya=cy-R*Math.cos(th),yb=cy+R*Math.cos(th),ym=(ya+yb)/2;const ch=PK_SEQ[i%PK_SEQ.length];
    l1.setAttribute('x1',x);l1.setAttribute('x2',x);l1.setAttribute('y1',ya);l1.setAttribute('y2',ym);l1.setAttribute('stroke',BASE[ch]);
    l2.setAttribute('x1',x);l2.setAttribute('x2',x);l2.setAttribute('y1',ym);l2.setAttribute('y2',yb);l2.setAttribute('stroke',BASE[PAIR[ch]]);rr.setAttribute('opacity',(.55+.45*Math.abs(Math.cos(th))).toFixed(2));});}
function pkBead(p,x,y,r,dark){const g=E('g',{transform:`translate(${x} ${y})`},p);E('circle',{r,fill:dark?'url(#gHisB)':'url(#gHis)',stroke:'#92400e','stroke-width':2.5},g);return g;}
REG.pack=mk({
init(sc,a){const s=root(sc);defs(s);a.cap=caption(s);a.s=s;
  /* במה */ a.stage=E('g',null,s);E('rect',{x:20,y:84,width:880,height:548,rx:22,fill:'#f8fafc',stroke:'#e2e8f0','stroke-width':2},a.stage);
  const L=a.L=[];for(let i=0;i<6;i++)L.push(E('g',null,a.stage));
  /* רמה 1: סליל (מתעדכן) + מידה */
  a.hg=E('g',null,L[0]);const m1=E('g',null,L[0]);E('path',{d:'M858 282 h14 v156 h-14',fill:'none',stroke:'#334155','stroke-width':4},m1);lbl(m1,830,262,'2 ננומטר',{size:26});
  lbl(L[0],460,180,'שני גדילים, וביניהם זוגות של בסיסים',{size:28,fill:'#1e3a8a'});
  /* רמה 2: חרוזים על חוט */
  {const g=L[1];const xs=[120,250,380,510,640,770],ys=[380,330,385,330,385,335];
   let d='M40 400';xs.forEach((x,i)=>{d+=` C${x-60} ${ys[i]+40} ${x-50} ${ys[i]+46} ${x-40} ${ys[i]+30}`;d+=` M${x+40} ${ys[i]+30}`;});d+=' C880 360 880 380 900 390';
   const link=E('path',{d:'M40 400 C80 420 70 420 80 410',fill:'none',stroke:'#1d4ed8','stroke-width':7,'stroke-linecap':'round'},g);
   let ld='';for(let i=0;i<=xs.length;i++){const xa=i?xs[i-1]+40:30,ya=i?ys[i-1]+22:400,xb=i<xs.length?xs[i]-40:900,yb=i<xs.length?ys[i]+22:390;ld+=`M${xa} ${ya} C${xa+30} ${ya+40} ${xb-30} ${yb+40} ${xb} ${yb} `;}
   link.setAttribute('d',ld);
   xs.forEach((x,i)=>{const y=ys[i];pkBead(g,x,y,46);
     for(let k=0;k<2;k++)E('ellipse',{cx:x,cy:y+6-k*14,rx:54,ry:17,fill:'none',stroke:'#1d4ed8','stroke-width':7,transform:`rotate(${-14+k*6} ${x} ${y})`},g);});
   lbl(g,250,240,'היסטון (חלבון)',{size:27,fill:'#92400e'});E('path',{d:'M250 252 L250 280',stroke:'#92400e','stroke-width':4,'marker-end':''},g);
   lbl(g,575,520,'DNA',{size:30,fill:'#1d4ed8'});E('path',{d:'M575 498 L575 440',stroke:'#1d4ed8','stroke-width':4},g);
   const m=E('g',null,g);E('path',{d:'M858 300 h14 v120 h-14',fill:'none',stroke:'#334155','stroke-width':4},m);lbl(m,825,282,'11 ננומטר',{size:26});}
  /* רמה 3: סיב עבה (סליל של חרוזים) */
  {const g=L[2];const beads=[];for(let i=0;i<54;i++){const th=i*Math.PI*2/6,x=120+i*12.6,y=360-62*Math.cos(th),z=Math.sin(th);beads.push([x,y,z]);}
   const th=E('path',{d:pth(beads),fill:'none',stroke:'#1d4ed8','stroke-width':4,opacity:.8},g);
   beads.slice().sort((p,q)=>p[2]-q[2]).forEach(([x,y,z])=>{const b=pkBead(g,x,y,24+5*z,z<0);b.setAttribute('opacity',(.7+.3*z).toFixed(2));});
   const m=E('g',null,g);E('path',{d:'M858 280 h14 v160 h-14',fill:'none',stroke:'#334155','stroke-width':4},m);lbl(m,825,262,'30 ננומטר',{size:26});
   lbl(g,460,520,'החרוזים צפופים, זה ליד זה',{size:28,fill:'#92400e'});}
  /* רמה 4: לולאות על שלד */
  {const g=L[3];E('line',{x1:460,y1:120,x2:460,y2:600,stroke:'#94a3b8','stroke-width':16,'stroke-linecap':'round'},g);
   let d='M460 130';for(let i=0;i<10;i++){const y=140+i*46,dir=i%2?-1:1,len=150+30*Math.sin(i*1.7);d+=` C${460+dir*len*1.25} ${y-40} ${460+dir*len*1.25} ${y+70} 460 ${y+46}`;}
   E('path',{d,fill:'none',stroke:'url(#gFib)','stroke-width':26,'stroke-linecap':'round','stroke-linejoin':'round'},g);
   E('path',{d,fill:'none',stroke:'#fbbf24','stroke-width':9,'stroke-dasharray':'2 12','stroke-linecap':'round'},g);
   lbl(g,460,112,'שלד של חלבונים',{size:26,fill:'#475569'});
   const m=E('g',null,g);E('path',{d:'M846 200 h14 v320 h-14',fill:'none',stroke:'#334155','stroke-width':4},m);lbl(m,820,168,'300 ננומטר',{size:26});}
  /* רמה 5: כרומוזום דחוס (בלי צנטרומר, לבקשת אורי) */
  {const g=L[4];const d='M432 172 C525 240 392 305 460 360 C528 418 422 480 478 540';
   E('path',{d,fill:'none',stroke:'#4c1d95','stroke-width':140,'stroke-linecap':'round'},g);E('path',{d,fill:'none',stroke:'#7c3aed','stroke-width':128,'stroke-linecap':'round'},g);
   E('path',{d,fill:'none',stroke:'#ede9fe','stroke-width':112,'stroke-dasharray':'4 26',opacity:.45},g);
   lbl(g,220,370,'כרומוזום',{size:34,fill:'#5b21b6'});E('path',{d:'M300 360 L385 360',stroke:'#5b21b6','stroke-width':4},g);
   const m=E('g',null,g);E('path',{d:'M846 150 h14 v420 h-14',fill:'none',stroke:'#334155','stroke-width':4},m);lbl(m,800,130,'1,400 ננומטר',{size:26});}
  /* רמה 6: פרוש בגרעין */
  {const g=L[5];E('ellipse',{cx:460,cy:360,rx:340,ry:240,fill:'url(#gNuc)',stroke:'#1d4ed8','stroke-width':10},g);
   E('ellipse',{cx:460,cy:360,rx:322,ry:222,fill:'none',stroke:'#1d4ed8','stroke-width':3,'stroke-dasharray':'34 12'},g);
   const cp=E('clipPath',{id:'cNuc'},g);E('ellipse',{cx:460,cy:360,rx:305,ry:206},cp);const ins=E('g',{'clip-path':'url(#cNuc)'},g);
   const cols=['#dc2626','#15803d','#7c3aed','#c2410c','#0f766e','#be185d','#1d4ed8','#a16207'];
   [[300,300],[420,235],[550,250],[640,360],[560,455],[430,495],[310,420],[430,360]].forEach(([x,y],k)=>tangle(ins,x,y,72,9,cols[k],6,k*37+11));
   E('circle',{cx:590,cy:330,r:48,fill:'#1e3a8a',opacity:.8},g);lbl(g,590,410,'גרעינון',{size:24,fill:'#1e3a8a'});
   lbl(g,460,640-30,'',{});}
  /* לוח הדחיסה מימין */
  const P=a.panel=E('g',null,s);E('rect',{x:920,y:84,width:312,height:548,rx:22,fill:'#fff',stroke:'#c7d2fe','stroke-width':3},P);
  T(P,1076,124,'כמה הוא ארוז?',{size:28,w:800,fill:'#1e1b4b'});a.rows=[];
  PK_LV.forEach((l,i)=>{const y=150+i*74;const r=E('g',null,P);const bg=E('rect',{x:934,y,width:284,height:64,rx:14,fill:'#f1f5f9',stroke:'#e2e8f0','stroke-width':2},r);
    T(r,1206,y+27,l[0],{size:25,w:800,anchor:'start',fill:'#0f172a'});T(r,1206,y+56,'רוחב '+l[1],{size:24,w:600,anchor:'start',fill:'#334155'});
    const n=E('circle',{cx:956,cy:y+32,r:15,fill:'#cbd5e1'},r);T(r,956,y+40,String(i+1),{size:20,w:800,fill:'#fff',dir:'ltr'});a.rows.push([bg,n]);});
  a.lenT=T(P,1076,550,'',{size:24,w:700,fill:'#334155'});a.facT=T(P,1076,602,'',{size:38,w:800,fill:'#4338ca'});
  a.arrow=E('path',{d:'M940 0 l-12 -8 v16z',fill:'#4338ca'},P);},
pose0:()=>({cap:'',z:0,u:0}),
beats:[
  cap(1,'שלב 1: הסליל הכפול. רוחב 2 ננומטר, וכ-4 ס"מ אורך בכרומוזום ממוצע.'),
  cap(2,'שלב 2: הסליל מתלפף סביב כדורי חלבון, היסטונים: "חרוזים על חוט".'),{st:2,d:1.8,f:(p,k)=>{p.z=k;}},
  cap(3,'שלב 3: החרוזים נדחסים זה לזה, ויוצרים סיב עבה.'),{st:3,d:1.8,f:(p,k)=>{p.z=1+k;}},
  cap(4,'שלב 4: הסיב מתקפל ללולאות, שנאחזות בשלד של חלבונים.'),{st:4,d:1.8,f:(p,k)=>{p.z=2+k;}},
  cap(5,'שלב 5: הלולאות נדחסות עוד ועוד, ונוצר כרומוזום שרואים במיקרוסקופ.'),{st:5,d:1.8,f:(p,k)=>{p.z=3+k;}},
  cap(6,'ורוב הזמן? ה-DNA פרוש בגרעין, וכך אפשר לקרוא את הגנים שבו.'),{st:6,d:1.6,f:(p,k)=>{p.z=4;p.u=k;}},
],
draw(a,p,Tm){a.cap(p.cap);const z=p.z,u=p.u;
  for(let i=0;i<5;i++){const d=z-i;let o=0,sc=1;if(d>-1&&d<1){if(d<=0){o=1+d;sc=1+(-d)*1.7;}else{o=1-d;sc=1-d*.62;}}
    if(i===4){o*=1-u;sc*=1-.25*u;}
    a.L[i].setAttribute('transform',`translate(460 360) scale(${sc.toFixed(3)}) translate(-460 -360)`);op(a.L[i],o);}
  op(a.L[5],u);a.L[5].setAttribute('transform',`translate(460 360) scale(${(.8+.2*u).toFixed(3)}) translate(-460 -360)`);
  if(z<1)pkHelix(a.hg,a,Tm*1.1);
  const lv=clamp(z,0,4),i0=Math.floor(lv),fr=lv-i0,i1=Math.min(4,i0+1);
  a.rows.forEach(([bg,n],i)=>{const on=u<.5&&Math.round(lv)===i;bg.setAttribute('fill',on?'#eef2ff':'#f8fafc');bg.setAttribute('stroke',on?'#4338ca':'#e2e8f0');n.setAttribute('fill',i<=Math.round(lv)&&u<.5?'#4338ca':'#cbd5e1');});
  a.arrow.setAttribute('transform',`translate(-6 ${182+lv*74})`);op(a.arrow,1-u);
  const f=Math.exp(lerp(Math.log(PK_LV[i0][3]),Math.log(PK_LV[i1][3]),fr));
  if(u>.5){setLines(a.facT,'פרוש לקריאה',38,1076);setLines(a.lenT,'בין חלוקה לחלוקה:',24,1076);}
  else{const r=f<15?Math.round(f):f<200?Math.round(f/5)*5:f<2000?Math.round(f/50)*50:Math.round(f/500)*500;
    setLines(a.facT,lv<.05?'לא ארוז':'קצר פי '+fmt(r),38,1076);setLines(a.lenT,'אורך: '+PK_LV[Math.round(lv)][2],24,1076);}}
});

/* =================================================================== */
/* 2. הסולם שמתפתל (אחרי שקף 14, הצעה 2)                              */
/* =================================================================== */
const LD_TOP='ATGCCGATTG';const LD_N=10,LD_X0=170,LD_DX=100,LD_CY=330,LD_H=118;
function pzPath(ch,H,w){/* חצי שלב מהגדיל עד מעבר לאמצע: בליטה (A, G) או שקע (T, C) בצורה משלימה */
  const hw=w/2,lo=H-12,hi=H+12;
  if(ch==='A')return `M${-hw} 0 L${hw} 0 L${hw} ${lo} L${hw*.42} ${lo} L${hw*.42} ${hi} L${-hw*.42} ${hi} L${-hw*.42} ${lo} L${-hw} ${lo}Z`;
  if(ch==='T')return `M${-hw} 0 L${hw} 0 L${hw} ${hi} L${hw*.42} ${hi} L${hw*.42} ${lo} L${-hw*.42} ${lo} L${-hw*.42} ${hi} L${-hw} ${hi}Z`;
  if(ch==='G')return `M${-hw} 0 L${hw} 0 L${hw} ${lo} L0 ${hi} L${-hw} ${lo}Z`;
  return `M${-hw} 0 L${hw} 0 L${hw} ${hi} L0 ${lo} L${-hw} ${hi}Z`;}
REG.ladder=mk({
init(sc,a){const s=root(sc);defs(s);a.cap=caption(s);
  a.back=E('g',null,s);a.rails=E('g',null,s);a.rungs=E('g',null,s);a.nodes=E('g',null,s);a.front=E('g',null,s);
  a.rT=E('path',{fill:'none',stroke:'#1e3a8a','stroke-width':12,'stroke-linecap':'round'},a.rails);a.rB=E('path',{fill:'none',stroke:'#0e7490','stroke-width':12,'stroke-linecap':'round'},a.rails);
  a.b=[];for(let i=0;i<LD_N;i++){const t=LD_TOP[i],bt=PAIR[t];
    const mkb=(ch)=>{const g=E('g',null,a.rungs);const inner=E('g',null,g);E('path',{d:pzPath(ch,LD_H,48),fill:BASE[ch],stroke:'#fff','stroke-width':3,'stroke-linejoin':'round'},inner);
      const tx=E('text',{x:0,y:0,'text-anchor':'middle','font-size':30,'font-weight':800,fill:'#fff',direction:'ltr'},g);tx.textContent=ch;return{g,inner,tx};};
    const top=mkb(t),bot=mkb(bt);const hb=E('g',null,a.rungs);const n=(t==='A'||t==='T')?2:3;const hl=[];
    for(let k=0;k<n;k++)hl.push(E('line',{stroke:'#db2777','stroke-width':4,'stroke-dasharray':'4 5'},hb));
    const P1=E('circle',{r:14,fill:'#facc15',stroke:'#a16207','stroke-width':3},a.nodes),P2=E('circle',{r:14,fill:'#facc15',stroke:'#a16207','stroke-width':3},a.nodes);
    const S1=E('path',{d:'M0 -16 L15 -5 L10 13 L-10 13 L-15 -5Z',fill:'#e2e8f0',stroke:'#334155','stroke-width':3},a.nodes),S2=E('path',{d:'M0 -16 L15 -5 L10 13 L-10 13 L-15 -5Z',fill:'#e2e8f0',stroke:'#334155','stroke-width':3},a.nodes);
    a.b.push({t,bt,top,bot,hb,hl,P1,P2,S1,S2});}
  /* מתחרה שגוי (שלב 3) */
  a.wrong=E('g',null,a.front);const wi=E('g',{transform:'scale(1 -1)'},a.wrong);E('path',{d:pzPath('A',LD_H,48),fill:BASE.A,stroke:'#fff','stroke-width':3},wi);
  const wt=E('text',{x:0,y:-40,'text-anchor':'middle','font-size':30,'font-weight':800,fill:'#fff',direction:'ltr'},a.wrong);wt.textContent='A';
  a.no=pill(a.front,0,0,170,50,'#fee2e2','#dc2626','✘ לא נכנס',26,'#991b1b');a.ok=pill(a.front,0,0,140,50,'#dcfce7','#15803d','✔ נכנס',26,'#14532d');
  a.leg=E('g',null,s);const lg=a.leg;E('rect',{x:30,y:560,width:1190,height:64,rx:16,fill:'#f8fafc',stroke:'#e2e8f0','stroke-width':2},lg);
  E('circle',{cx:1180,cy:592,r:14,fill:'#facc15',stroke:'#a16207','stroke-width':3},lg);T(lg,1155,601,'זרחה',{size:25,anchor:'start'});
  E('path',{d:'M1040 576 L1055 587 L1050 605 L1030 605 L1025 587Z',fill:'#e2e8f0',stroke:'#334155','stroke-width':3},lg);T(lg,1012,601,'סוכר',{size:25,anchor:'start'});
  T(lg,870,601,'A מול T,   G מול C',{size:26,anchor:'end',w:800,dir:'ltr'});
  const hbl=E('line',{x1:560,y1:592,x2:610,y2:592,stroke:'#db2777','stroke-width':4,'stroke-dasharray':'4 5'},lg);T(lg,545,601,'קשר מימן (חלש)',{size:25,anchor:'start'});
  a.nm=lbl(s,625,120,'',{size:30,fill:'#1e3a8a'});a.wid=E('g',null,s);E('path',{d:`M1150 ${LD_CY-LD_H} h14 v${2*LD_H} h-14`,fill:'none',stroke:'#334155','stroke-width':4},a.wid);lbl(a.wid,1185,LD_CY-LD_H-22,'2 ננומטר',{size:25});},
pose0:()=>({cap:'',r:0,bin:0,wr:0,wx:0,fit:0,hb:0,tw:0,spin:0,nm:''}),
beats:[
  cap(1,'שני גדילים: שרשרת של סוכר וזרחה, כמו שני המעקות של סולם.'),{st:1,d:1.2,f:(p,k)=>{p.r=k;}},
  cap(2,'הבסיסים נכנסים כשלבים בסולם: A רק מול T, ו-G רק מול C.'),{st:2,d:3,lin:1,f:(p,k)=>{p.r=1;p.bin=k;}},
  cap(3,'מה יקרה אם A ינסה להיכנס מול C? הצורה לא מתאימה.'),{st:3,d:0,f:p=>{p.r=1;p.bin=1;}},{st:3,d:1,f:(p,k)=>{p.wr=k;}},{st:3,d:.8,lin:1,f:(p,k)=>{p.wx=k;}},{st:3,d:.7,f:(p,k)=>{p.wr=1+k;}},{st:3,d:.9,f:(p,k)=>{p.fit=k;}},
  cap(4,'בין הבסיסים קשרי מימן חלשים: 2 בין A ל-T, ו-3 בין G ל-C.'),{st:4,d:0,f:p=>{p.r=1;p.bin=1;p.wr=2;p.fit=1;}},{st:4,d:1.2,f:(p,k)=>{p.hb=k;}},
  cap(5,'הסולם מתפתל, ונוצר הסליל הכפול.'),{st:5,d:0,f:p=>{p.r=1;p.bin=1;p.wr=2;p.fit=1;p.hb=1;}},{st:5,d:2.6,f:(p,k)=>{p.tw=k;}},
  cap(6,'הסליל הכפול: רוחב 2 ננומטר, והוא ממשיך לאורך מיליוני זוגות בסיסים.'),{st:6,d:0,f:p=>{p.r=1;p.bin=1;p.wr=2;p.fit=1;p.hb=1;p.tw=1;p.spin=1;p.nm='סליל כפול';}},
],
draw(a,p,Tm){a.cap(p.cap);const tw=p.tw,ph=p.spin?Tm*1.2:(p.tw>0?p.tw*1.2:0);
  const geo=i=>{const x=LD_X0+i*LD_DX,th=i*.62+ph;const c=Math.cos(th),z=Math.sin(th);return{x,yt:LD_CY-LD_H*lerp(1,c,tw),yb:LD_CY+LD_H*lerp(1,c,tw),z:lerp(1,z,tw)};};
  /* מעקות */const pts=(top)=>{const r=[];for(let x=LD_X0-50;x<=LD_X0+(LD_N-1)*LD_DX+50;x+=8){const th=((x-LD_X0)/LD_DX)*.62+ph,c=Math.cos(th);r.push([x,top?LD_CY-LD_H*lerp(1,c,tw):LD_CY+LD_H*lerp(1,c,tw)]);}return r;};
  const rl=clamp(p.r,0,1);const cut=r=>r.slice(0,Math.max(2,Math.round(r.length*rl)));
  a.rT.setAttribute('d',pth(cut(pts(true))));a.rB.setAttribute('d',pth(cut(pts(false))));op(a.rails,rl>0?1:0);
  a.b.forEach((b,i)=>{const g=geo(i);const k=stg(p.bin,i,LD_N,.25);const hide=(i===4);
    const sy=(g.yb-g.yt)/(2*LD_H);const depth=.55+.45*Math.abs(g.z>=0?1:Math.abs(g.z));
    /* עליון */ const kt=hide?stg(p.bin,i,LD_N,.25):k;mv(b.top.g,g.x,lerp(g.yt-120,g.yt,ease(kt)),1,kt*depth);b.top.inner.setAttribute('transform',`scale(1 ${sy.toFixed(3)})`);
    /* תחתון */ let kb=k;if(hide)kb=p.fit;mv(b.bot.g,g.x,lerp(g.yb+120,g.yb,ease(kb)),1,kb*depth);b.bot.inner.setAttribute('transform',`scale(1 ${(-sy).toFixed(3)})`);
    b.top.tx.setAttribute('y',(50*sy+10).toFixed(1));b.bot.tx.setAttribute('y',(-50*sy+10).toFixed(1));op(b.top.tx,Math.abs(sy)>.35?1:0);op(b.bot.tx,Math.abs(sy)>.35?1:0);
    const ym=(g.yt+g.yb)/2,n=b.hl.length;b.hl.forEach((l,j)=>{const dx=(j-(n-1)/2)*11;l.setAttribute('x1',g.x+dx);l.setAttribute('x2',g.x+dx);l.setAttribute('y1',ym-8*Math.sign(sy||1));l.setAttribute('y2',ym+8*Math.sign(sy||1));});
    op(b.hb,clamp(p.hb*3-i*.2,0,1)*(.5+.5*Math.abs(sy)));
    const nod=clamp(1-tw*1.4,0,1)*rl;mv(b.P1,g.x-38,g.yt,1,nod);mv(b.S1,g.x,g.yt,1,nod);mv(b.P2,g.x+38,g.yb,1,nod);mv(b.S2,g.x,g.yb,1,nod);
    if(tw>0){a.rungs.appendChild(b.top.g);} });
  /* הניסיון השגוי, מיקום 4 (C למעלה) */
  const g4=geo(4),wr=p.wr;let wy=g4.yb+150,wo=0;
  if(wr>0&&wr<=1){wy=lerp(g4.yb+150,g4.yb+34,wr);wo=wr;}else if(wr>1){wy=lerp(g4.yb+34,g4.yb+170,wr-1);wo=2-wr;}
  const sh=p.wx>0&&p.wx<1?Math.sin(p.wx*Math.PI*8)*10:0;mv(a.wrong,g4.x+sh,wy,1,wo);
  mv(a.no,g4.x+150,g4.yb+60,1,p.wr>.95&&p.wr<1.8?1:0);mv(a.ok,g4.x+150,g4.yb+60,1,p.fit>.9&&p.hb<.05?1:0);
  op(a.leg,p.tw>.5?0:1);setLines(a.nm,p.nm,30,625);op(a.wid,clamp(tw*2-1,0,1));}
});

/* =================================================================== */
/* 3. כמה זה הרבה? (אחרי שקף 12, הצעה 3)                              */
/* =================================================================== */
function tangle(p,cx,cy,r,n,col,sw,seed){let d='';let x=cx,y=cy;let s=seed||1;const rnd=()=>{s=(s*9301+49297)%233280;return s/233280;};
  d=`M${cx} ${cy}`;for(let i=0;i<n;i++){const a1=rnd()*6.28,r1=r*Math.sqrt(rnd());const nx=cx+r1*Math.cos(a1),ny=cy+r1*Math.sin(a1)*.8;d+=` Q${(x+nx)/2+(rnd()-.5)*r*.8} ${(y+ny)/2+(rnd()-.5)*r*.8} ${nx.toFixed(1)} ${ny.toFixed(1)}`;x=nx;y=ny;}
  return E('path',{d,fill:'none',stroke:col,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round'},p);}
function bucket(p){const b=E('g',null,p);E('path',{d:'M-120 -70 L120 -70 L95 140 L-95 140Z',fill:'#94a3b8',stroke:'#334155','stroke-width':6,'stroke-linejoin':'round'},b);
  E('ellipse',{cx:0,cy:-70,rx:120,ry:26,fill:'#cbd5e1',stroke:'#334155','stroke-width':6},b);E('path',{d:'M-118 -64 C-130 -190 130 -190 118 -64',fill:'none',stroke:'#334155','stroke-width':7},b);
  const rp=E('g',null,b);tangle(rp,0,-70,95,70,'#b45309',4,7);rp.setAttribute('transform','translate(0 -49) scale(1 .3)');return b;}
REG.howmuch=mk({
init(sc,a){const s=root(sc);defs(s);a.cap=caption(s);
  /* גרעין ← דלי */
  a.L=E('g',null,s);E('rect',{x:20,y:84,width:1210,height:548,rx:22,fill:'#f8fafc',stroke:'#e2e8f0','stroke-width':2},a.L);
  a.nuc=E('g',null,a.L);E('circle',{r:100,fill:'url(#gNuc)',stroke:'#1d4ed8','stroke-width':6},a.nuc);tangle(a.nuc,0,0,80,60,'#1d4ed8',2.2,3);
  a.nucT=lbl(a.L,625,130,'',{size:32});a.nucT2=lbl(a.L,625,605,'',{size:32,fill:'#1d4ed8'});
  a.buck=bucket(a.L);
  a.ruler=E('g',null,a.L);E('path',{d:'M-120 170 h240 M-120 160 v20 M120 160 v20',stroke:'#334155','stroke-width':4,fill:'none'},a.ruler);T(a.ruler,230,178,'כ-24 ס"מ',{size:28,w:800});
  /* מפה: הים במערב, והחבל ביבשה, מתל אביב דרומה לעזה */
  a.map=E('g',null,s);E('rect',{x:20,y:84,width:1210,height:548,rx:22,fill:'#fef3c7',stroke:'#fcd34d','stroke-width':2},a.map);
  E('path',{d:'M42 84 L800 84 C760 190 690 300 610 410 C550 495 480 575 425 632 L42 632 Q20 632 20 610 L20 106 Q20 84 42 84Z',fill:'#bae6fd',stroke:'#0284c7','stroke-width':4},a.map);
  T(a.map,250,330,'הים התיכון',{size:34,w:700,fill:'#075985'});
  const city=(x,y,n,big)=>{E('circle',{cx:x,cy:y,r:big?12:7,fill:'#0f172a'},a.map);lbl(a.map,x+22,y+10,n,{size:big?34:26,anchor:'end'});};
  a.rope=E('path',{d:'M810 165 C800 230 735 260 715 330 C700 385 640 405 625 455 C610 500 560 520 530 560',fill:'none',stroke:'#b45309','stroke-width':9,'stroke-linecap':'round'},a.map);
  city(810,165,'תל אביב',1);city(715,330,'אשדוד');city(625,455,'אשקלון');city(530,560,'עזה',1);
  a.km=lbl(a.map,1030,430,'',{size:60,fill:'#b45309'});a.mb=bucket(a.map);
  a.mbT=lbl(a.map,1030,270,'הדלי נמצא כאן',{size:32,fill:'#0f172a'});
  /* בניין אמיתי וערימת הדפים לידו */
  a.bk=E('g',null,s);E('rect',{x:20,y:84,width:1210,height:548,rx:22,fill:'#eff6ff',stroke:'#bfdbfe','stroke-width':2},a.bk);
  E('image',{href:window.TOWER||'',x:620,y:84,width:411,height:548,preserveAspectRatio:'xMidYMid slice'},a.bk);
  lbl(a.bk,1130,300,['בניין בן','30 קומות'],{size:32});lbl(a.bk,1130,410,'כ-90 מטר',{size:30,fill:'#334155'});
  E('path',{d:'M945 99 h24 M957 99 V618 M945 618 h24',stroke:'#0f172a','stroke-width':4,fill:'none'},a.bk);
  a.stack=E('g',null,a.bk);a.fall=E('g',null,a.bk);E('rect',{x:-42,y:-5,width:84,height:10,rx:2,fill:'#fff',stroke:'#334155','stroke-width':2},a.fall);
  a.stT=lbl(a.bk,685,80,'',{size:1});
  lbl(a.bk,320,200,['כל האותיות של ה-DNA,','מודפסות בספר:'],{size:32});
  a.pg=lbl(a.bk,320,330,'',{size:60,fill:'#4338ca'});lbl(a.bk,320,375,'עמודים',{size:30,fill:'#4338ca'});
  a.pg2=lbl(a.bk,320,470,'',{size:36,fill:'#b45309'});
  a.fin=E('g',null,s);E('rect',{x:330,y:240,width:590,height:230,rx:24,fill:'#fff',stroke:'#4338ca','stroke-width':4},a.fin);
  T(a.fin,625,320,'וכל זה פעמיים (מאבא ומאמא)',{size:34,w:800,fill:'#1e1b4b'});T(a.fin,625,380,'בתוך כל גרעין בגוף שלכם!',{size:34,w:800,fill:'#1e1b4b'});T(a.fin,625,435,'🧬 🧬',{size:34});},
pose0:()=>({cap:'',g:0,z:0,rope:0,book:0,fin:0}),
beats:[
  cap(1,'גרעין של תא: כ-6 מיקרון. ובתוכו כ-2 מטר של DNA!'),
  cap(2,'נגדיל את הגרעין פי 40,000: הוא יהיה בגודל של דלי.'),{st:2,d:1.8,f:(p,k)=>{p.g=k;}},
  cap(3,'ה-DNA שבדלי, פי 40,000: חבל של 80 ק"מ, מתל אביב עד עזה!'),{st:3,d:0,f:p=>{p.g=1;}},{st:3,d:2.2,f:(p,k)=>{p.z=k;}},{st:3,d:3.2,dl:.4,lin:1,f:(p,k)=>{p.rope=k;}},
  cap(4,'ואם נדפיס את האותיות? ערימת דפים בגובה של בניין בן 30 קומות.'),{st:4,d:0,f:p=>{p.g=1;p.z=1;p.rope=1;}},{st:4,d:5,lin:1,f:(p,k)=>{p.book=k;}},
  cap(5,'בכל גרעין יש שני סטים: אחד מכל הורה.'),{st:5,d:0,f:p=>{p.g=1;p.z=1;p.rope=1;p.book=1;}},{st:5,d:1,f:(p,k)=>{p.fin=k;}},
],
draw(a,p){a.cap(p.cap);const g=p.g,z=p.z;
  mv(a.nuc,625,360,lerp(.42,1,ease(clamp(g*1.6,0,1))),1-clamp((g-.55)*3,0,1));
  mv(a.buck,625,350,lerp(.3,1,ease(clamp(g*1.4-.2,0,1))),clamp((g-.4)*2.5,0,1));op(a.ruler,clamp((g-.8)*5,0,1));a.ruler.setAttribute('transform','translate(625 340)');
  setLines(a.nucT,g<.5?'גרעין: כ-6 מיקרון':'דלי: פי 40,000 יותר',32,625);setLines(a.nucT2,g<.5?'בתוכו: 2 מטר DNA':'בתוכו: 80 ק"מ חבל!',32,625);
  /* זום אאוט: הדלי הגדול מתכווץ אל תל אביב ונעלם */
  op(a.map,p.book>0?1-clamp(p.book*8,0,1):clamp(z*4,0,1));
  const k=ease(clamp((z-.2)/.8,0,1));mv(a.mb,lerp(625,810,k),lerp(350,150,k),lerp(1,.07,k),1-clamp((p.rope)*6,0,1));
  op(a.mbT,clamp((z-.85)*7,0,1)*(1-clamp(p.rope*4-.2,0,1)));
  const L=a.rope.getTotalLength();a.rope.setAttribute('stroke-dasharray',L);a.rope.setAttribute('stroke-dashoffset',(L*(1-p.rope)).toFixed(1));op(a.rope,p.rope>0?1:0);
  setLines(a.km,p.rope>0?fmt(80*p.rope)+' ק"מ':'',60,1030);
  op(a.bk,clamp(p.book*8,0,1));const q=clamp((p.book-.1)/.9,0,1),hgt=519*q;a.stack.textContent='';
  for(let y=618,i=0;y>618-hgt;y-=7,i++)E('rect',{x:668+((i*7)%11)-5,y:y-6,width:84,height:6,fill:'#fff',stroke:'#475569','stroke-width':1.2},a.stack);
  const f=(p.book*14)%1;mv(a.fall,710+Math.sin(f*6)*14,lerp(90,610-hgt,f),1,q>0&&q<.97?1:0);
  setLines(a.pg,fmt(1800000*q),60,320);setLines(a.pg2,'גובה הערימה: '+fmt(90*q)+' מטר',36,320);
  op(a.fin,p.fin);}
});

/* =================================================================== */
/* 3ב. איך נוקלאוטידים מתחברים (לפני "הנוקלאוטידים מחוברים זה לזה")    */
/* =================================================================== */
REG.chain=mk({
init(sc,a){const s=root(sc);defs(s);a.cap=caption(s);
  a.back=E('rect',{x:70,y:205,width:1040,height:110,rx:55,fill:'#fde68a'},s);
  a.bonds=E('g',null,s);a.bd=[];
  for(let i=1;i<4;i++){const x=260+(i-1)*250;const g=E('g',null,a.bonds);E('line',{x1:x+45,y1:260,x2:x+145,y2:260,stroke:'#ea580c','stroke-width':14,'stroke-linecap':'round'},g);
    const gl=E('circle',{cx:x+95,cy:260,r:34,fill:'none',stroke:'#ea580c','stroke-width':6},g);a.bd.push({g,gl});}
  a.u=['A','T','G','C'].map((ch,i)=>{const g=E('g',null,s);
    E('line',{x1:-105,y1:0,x2:-20,y2:0,stroke:'#475569','stroke-width':9},g);E('line',{x1:0,y1:30,x2:0,y2:100,stroke:'#475569','stroke-width':9},g);
    E('circle',{cx:-105,cy:0,r:37,fill:'#facc15',stroke:'#a16207','stroke-width':5},g);T(g,-105,14,'P',{size:40,w:800,fill:'#713f12',dir:'ltr'});
    E('path',{d:'M0 -48 L52 -10 L32 46 L-32 46 L-52 -10Z',fill:'#e2e8f0',stroke:'#334155','stroke-width':5},g);T(g,0,12,'סוכר',{size:28,w:800});
    E('rect',{x:-46,y:96,width:92,height:100,rx:14,fill:BASE[ch]},g);T(g,0,163,ch,{size:56,w:800,fill:'#fff',dir:'ltr'});return g;});
  a.names=E('g',null,s);lbl(a.names,430,235,'זרחה',{size:34,fill:'#a16207'});lbl(a.names,760,270,'סוכר',{size:34,fill:'#334155'});lbl(a.names,810,420,'בסיס חנקני',{size:34,fill:'#b91c1c'});
  a.bondT=lbl(s,355,170,'הזרחה נקשרת לסוכר',{size:32,fill:'#c2410c'});
  a.backT=lbl(s,600,170,'השלד, מבחוץ: סוכר, זרחה, סוכר, זרחה...',{size:34,fill:'#92400e'});
  a.in=E('g',null,s);[0,1,2,3].forEach(i=>{const x=260+i*250;E('path',{d:`M${x} 462 v62 m-18 -22 l18 24 l18 -24`,fill:'none',stroke:'#4338ca','stroke-width':9,'stroke-linecap':'round','stroke-linejoin':'round'},a.in);});
  lbl(a.in,625,590,'הבסיסים פונים פנימה, אל המקום שבו יגיע הגדיל השני',{size:34,fill:'#312e81'});},
pose0:()=>({cap:'',m:0,u1:0,u2:0,u3:0,s:0}),
beats:[
  cap(1,'נוקלאוטיד אחד: זרחה, סוכר ובסיס.'),
  cap(2,'מגיע נוקלאוטיד נוסף: הזרחה שלו נקשרת לסוכר של הקודם.'),{st:2,d:.9,f:(p,k)=>{p.m=k;}},{st:2,d:1.4,f:(p,k)=>{p.u1=k;}},
  cap(3,'ועוד אחד, ועוד אחד: נוצרת שרשרת.'),{st:3,d:0,f:p=>{p.m=1;p.u1=1;}},{st:3,d:1.2,f:(p,k)=>{p.u2=k;}},{st:3,d:1.2,f:(p,k)=>{p.u3=k;}},
  cap(4,'הסוכר והזרחה יוצרים את השלד, והבסיסים פונים פנימה.'),{st:4,d:0,f:p=>{p.m=1;p.u1=1;p.u2=1;p.u3=1;}},{st:4,d:1.2,f:(p,k)=>{p.s=k;}},
],
draw(a,p,Tm){a.cap(p.cap);const us=[1,p.u1,p.u2,p.u3];
  a.u.forEach((g,i)=>{const k=us[i];let x=260+i*250,y=260;if(i===0)x=lerp(660,260,p.m);else{x=lerp(x+330,x,k);y=lerp(430,260,k);}mv(g,x,y,1,i?clamp(k*3,0,1):1);});
  op(a.names,1-clamp(p.m*3,0,1));
  a.bd.forEach((b,i)=>{const k=us[i+1];op(b.g,clamp((k-.9)*10,0,1));op(b.gl,p.s>0?0:(k>=1&&us[i+2]!==1)?.5+.5*Math.sin(Tm*5):0);});
  mv(a.bondT,0,0,1,p.u1>.95&&p.u2<.05?1:0);op(a.back,p.s*.75);op(a.backT,p.s);op(a.in,p.s);}
});

/* =================================================================== */
/* 4. כמה DNA משותף? (אחרי שקף 18, הצעה 6)                            */
/* =================================================================== */
const SH=[['👫','שני אנשים זרים',99.9,'99.9%','ההבדל, 0.1%, הוא כ-3 מיליון אותיות. מכאן הגיוון בינינו.'],
          ['🐒','אדם ושימפנזה',98.8,'כ-98.8%','ברצף ה-DNA המשותף לשנינו: כמעט זהה.'],
          ['🍌','אדם ובננה',60,'כ-60% מהגנים','לכ-60% מהגנים שלנו יש "בן דוד" בבננה. אבל הרצף עצמו שונה מאד.']];
REG.shared=mk({
init(sc,a){const s=root(sc);defs(s);a.cap=caption(s);a.r=[];
  SH.forEach((r,i)=>{const y=100+i*145;const g=E('g',null,s);E('rect',{x:30,y,width:1190,height:132,rx:20,fill:'#fff',stroke:'#e2e8f0','stroke-width':2},g);
    T(g,1180,y+62,r[0],{size:52,anchor:'start'});T(g,1110,y+58,r[1],{size:30,w:800,anchor:'start'});
    E('rect',{x:230,y:y+20,width:600,height:54,rx:12,fill:'#f1f5f9',stroke:'#cbd5e1','stroke-width':2},g);
    const bar=E('rect',{x:830,y:y+20,width:0,height:54,rx:12,fill:i===2?'url(#pHatch)':'#4338ca'},g);
    const q=T(g,530,y+60,'?',{size:44,w:800,fill:'#94a3b8'});const v=lbl(g,0,y+60,'',{size:32,fill:'#1e1b4b'});
    const n=T(g,530,y+112,'',{size:24,w:600,fill:'#334155'});a.r.push({bar,q,v,n,y});});
  a.msg=E('g',null,s);E('rect',{x:120,y:538,width:1010,height:72,rx:18,fill:'#eef2ff',stroke:'#4338ca','stroke-width':3},a.msg);
  T(a.msg,625,584,'כל היצורים כותבים באותן 4 אותיות. מה שעושה את ההבדל: הרצף.',{size:28,w:800,fill:'#1e1b4b'});},
pose0:()=>({cap:'',f:[0,0,0],m:0}),
beats:[
  cap(1,'נחשו, ורשמו לעצמכם: כמה אחוז מה-DNA משותף?'),
  cap(2,'שני אנשים זרים:'),{st:2,d:1.6,f:(p,k)=>{p.f=[k,0,0];}},
  cap(3,'אדם ושימפנזה:'),{st:3,d:0,f:p=>{p.f=[1,0,0];}},{st:3,d:1.6,f:(p,k)=>{p.f=[1,k,0];}},
  cap(4,'אדם ובננה: כאן משווים גנים, ולא אות מול אות.'),{st:4,d:0,f:p=>{p.f=[1,1,0];}},{st:4,d:1.6,f:(p,k)=>{p.f=[1,1,k];}},
  cap(5,'מה למדנו?'),{st:5,d:0,f:p=>{p.f=[1,1,1];}},{st:5,d:.8,f:(p,k)=>{p.m=k;}},
],
draw(a,p){a.cap(p.cap);a.r.forEach((r,i)=>{const k=p.f[i],w=600*SH[i][2]/100*k;r.bar.setAttribute('x',830-w);r.bar.setAttribute('width',w);
  op(r.q,1-k*3);r.v.setAttribute('x',830-w-14);r.v.setAttribute('text-anchor','start');setLines(r.v,k>.98?SH[i][3]:'',32);op(r.v,k>.98?1:0);
  setLines(r.n,SH[i][4],24,530);op(r.n,clamp(k*3-2,0,1));});op(a.msg,p.m);}
});

/* =================================================================== */
/* 5. מכרומוזום לגן לתכונה (אחרי שקף 26, הצעה 4)                      */
/* =================================================================== */
function rod(p,x,y,w,h,col,bands){const g=E('g',{transform:`translate(${x} ${y})`},p);
  E('rect',{x:-w/2,y:0,width:w,height:h,rx:w/2,fill:col,stroke:'#0f172a','stroke-width':3,filter:'url(#fSh)'},g);
  (bands||[]).forEach(([t,hh])=>E('rect',{x:-w/2+2,y:t*h,width:w-4,height:hh,fill:'#0f172a',opacity:.28},g));
  return g;}
const BANDS=[[.08,10],[.16,6],[.24,14],[.45,8],[.55,16],[.66,6],[.76,12],[.88,8]];
REG.gene=mk({
init(sc,a){const s=root(sc);defs(s);a.cap=caption(s);
  a.c1=E('g',null,s);rod(a.c1,150,110,80,500,'#a78bfa',BANDS);a.hl=E('rect',{x:106,y:370,width:88,height:34,rx:8,fill:'none',stroke:'#f59e0b','stroke-width':6},a.c1);
  a.zoom=E('path',{d:'M194 370 L330 230 M194 404 L330 380',stroke:'#f59e0b','stroke-width':4,'stroke-dasharray':'8 6',fill:'none'},s);
  a.dna=E('g',null,s);const [A,B]=helixPts(330,1200,305,46,0,5);E('path',{d:pth(A),fill:'none',stroke:'#1e3a8a','stroke-width':8},a.dna);E('path',{d:pth(B),fill:'none',stroke:'#0e7490','stroke-width':8},a.dna);
  for(let x=340;x<1200;x+=18){const th=(x-330)/60;E('line',{x1:x,x2:x,y1:305-46*Math.cos(th),y2:305+46*Math.cos(th),stroke:'#94a3b8','stroke-width':6},a.dna);}
  a.gn=E('g',null,s);E('rect',{x:640,y:245,width:230,height:120,rx:18,fill:'#fde68a',opacity:.55,stroke:'#d97706','stroke-width':5},a.gn);lbl(a.gn,755,232,'גן',{size:34,fill:'#b45309'});
  lbl(a.gn,1040,400,'מקטע DNA עם מידע לתכונה',{size:26,fill:'#334155'});
  a.prot=E('g',null,s);E('path',{d:'M755 370 L755 430',stroke:'#b45309','stroke-width':6},a.prot);E('path',{d:'M745 425 l10 16 l10 -16z',fill:'#b45309'},a.prot);
  const bk=E('g',{transform:'translate(600 450) scale(1.4)'},a.prot);bk.innerHTML=ICONBOOK;lbl(a.prot,560,560,'"מתכון"',{size:26,fill:'#15803d'});
  E('path',{d:'M710 500 L840 500',stroke:'#b45309','stroke-width':6},a.prot);E('path',{d:'M836 490 l16 10 l-16 10z',fill:'#b45309'},a.prot);
  const cc=['#fde047','#a7f3d0','#f9a8d4','#fdba74','#c7d2fe','#bbf7d0','#fecdd3','#bae6fd','#e9d5ff','#fde68a','#a5f3fc','#fbcfe8'];
  let px=890,py=470;for(let i=0;i<12;i++){const ang=i*.9;const nx=px+26*Math.cos(ang),ny=py+20*Math.sin(ang*1.3);E('line',{x1:px,y1:py,x2:nx,y2:ny,stroke:'#475569','stroke-width':4},a.prot);px=nx;py=ny;}
  px=890;py=470;for(let i=0;i<12;i++){const ang=i*.9;E('circle',{cx:px,cy:py,r:14,fill:cc[i],stroke:'#475569','stroke-width':2.5},a.prot);px+=26*Math.cos(ang);py+=20*Math.sin(ang*1.3);}
  lbl(a.prot,960,590,'חלבון (למשל אינסולין)',{size:26,fill:'#1e293b'});
  /* זוג הומולוגי */
  a.hom=E('g',null,s);E('rect',{x:300,y:84,width:930,height:548,rx:22,fill:'#f8fafc',stroke:'#e2e8f0','stroke-width':2},a.hom);
  rod(a.hom,470,140,70,450,'#93c5fd',BANDS);rod(a.hom,620,140,70,450,'#f9a8d4',BANDS);lbl(a.hom,470,128,'מאבא',{size:26,fill:'#1e40af'});lbl(a.hom,620,128,'מאמא',{size:26,fill:'#9d174d'});
  const loci=[[.2,'צבע עיניים',['חום','#92400e'],['כחול','#1d4ed8']],[.5,'צבע שיער',['כהה','#292524'],['אדום','#c2410c']],[.8,'אינסולין',['תקין','#15803d'],['תקין','#15803d']]];
  a.loci=[];loci.forEach(([t,n,m,f])=>{const y=140+t*450;const g=E('g',null,a.hom);E('line',{x1:420,x2:670,y1:y,y2:y,stroke:'#f59e0b','stroke-width':6,'stroke-dasharray':'2 0'},g);
    E('rect',{x:438,y:y-9,width:64,height:18,rx:5,fill:'#f59e0b'},g);E('rect',{x:588,y:y-9,width:64,height:18,rx:5,fill:'#f59e0b'},g);
    lbl(g,1140,y+10,n,{size:30,anchor:'start'});pill(g,770,y,110,44,'#fff',m[1],m[0],24,m[1]);pill(g,900,y,110,44,'#fff',f[1],f[0],24,f[1]);
    E('path',{d:`M678 ${y} L712 ${y}`,stroke:'#94a3b8','stroke-width':3},g);a.loci.push(g);});
  lbl(a.hom,770,600,'מאמא',{size:24,fill:'#9d174d'});lbl(a.hom,900,600,'מאבא',{size:24,fill:'#1e40af'});},
pose0:()=>({cap:'',z:0,gn:0,pr:0,hm:0}),
beats:[
  cap(1,'כרומוזום: מולקולת DNA אחת, ארוזה.'),
  cap(2,'נתקרב לאזור אחד: לאורך ה-DNA יש מקטעים שנקראים גנים.'),{st:2,d:1.2,f:(p,k)=>{p.z=k;}},{st:2,d:1,f:(p,k)=>{p.gn=k;}},
  cap(3,'הגן הוא "מתכון": לפיו התא בונה חלבון, והחלבון קובע תכונה.'),{st:3,d:0,f:p=>{p.z=1;p.gn=1;}},{st:3,d:1.2,f:(p,k)=>{p.pr=k;}},
  cap(4,'שני כרומוזומים הומולוגיים: אותם גנים, באותם מקומות. הגרסה (המופע) יכולה להיות שונה.'),{st:4,d:0,f:p=>{p.z=1;p.gn=1;p.pr=1;}},{st:4,d:1.4,f:(p,k)=>{p.hm=k;}},
],
draw(a,p){a.cap(p.cap);op(a.hl,p.z);op(a.zoom,p.z*(1-p.hm));op(a.dna,p.z*(1-p.hm));op(a.gn,p.gn*(1-p.hm));op(a.prot,p.pr*(1-p.hm));
  op(a.hom,p.hm);a.loci.forEach((g,i)=>op(g,clamp(p.hm*3-i*.6,0,1)));}
});
const ICONBOOK='<path d="M8 12c8-4 16-4 24 2v42c-8-6-16-6-24-2z" fill="#15803d"/><path d="M56 12c-8-4-16-4-24 2v42c8-6 16-6 24-2z" fill="#22c55e"/><path d="M14 22h12M14 30h12M38 22h12M38 30h12M38 38h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';

/* =================================================================== */
/* 6. הטיפול בקריספר, שלב אחרי שלב (אחרי שקף 33, הצעה 5)              */
/* =================================================================== */
function rbc(p,x,y,s,sick){const g=E('g',{transform:`translate(${x} ${y}) scale(${s})`},p);
  if(sick)E('path',{d:'M-26 6 C-20 -22 22 -22 28 4 C16 -8 -14 -8 -26 6Z',fill:'url(#gRbc)',stroke:'#7f1d1d','stroke-width':2.5},g);
  else{E('ellipse',{rx:24,ry:21,fill:'url(#gRbc)',stroke:'#7f1d1d','stroke-width':2.5},g);E('ellipse',{rx:10,ry:8,fill:'#ef4444',opacity:.6},g);}return g;}
REG.crispr=mk({
init(sc,a){const s=root(sc);defs(s);a.cap=caption(s);const cx=625,cy=360;
  a.ring=E('circle',{cx,cy,r:225,fill:'none',stroke:'#cbd5e1','stroke-width':6,'stroke-dasharray':'14 10'},s);
  const st=a.cards=[];const POS=[[625,152],[905,360],[625,568],[345,360]];
  const card=(i,title,sub)=>{const [x,y]=POS[i];const g=E('g',null,s);E('rect',{x:x-180,y:y-66,width:360,height:132,rx:20,fill:'#fff',stroke:'#4338ca','stroke-width':3,filter:'url(#fSh)'},g);
    E('circle',{cx:x+176,cy:y-62,r:20,fill:'#4338ca'},g);T(g,x+176,y-54,String(i+1),{size:22,w:800,fill:'#fff',dir:'ltr'});
    const ic=E('g',{transform:`translate(${x-172} ${y-40}) scale(.85)`},g);T(g,x+44,y-18,title,{size:26,w:800,fill:'#1e1b4b'});T(g,x+44,y+16,sub[0],{size:24,w:600,fill:'#334155'});if(sub[1])T(g,x+44,y+44,sub[1],{size:24,w:600,fill:'#334155'});st.push(g);return ic;};
  let ic=card(0,'תאי גזע',['ממח העצם של החולה','']);E('path',{d:'M10 30 q20 -22 40 0 q-6 20 6 40 q-26 14 -40 0 q8 -20 -6 -40z',fill:'url(#gBone)',stroke:'#78716c','stroke-width':3},ic);E('circle',{cx:30,cy:40,r:10,fill:'#f87171'},ic);
  ic=card(1,'עריכה בקריספר',['"מכבים" את הגן שעוצר','את ההמוגלובין העוברי']);E('path',{d:'M4 70 C20 40 40 90 56 60 S80 40 90 70',fill:'none',stroke:'#1d4ed8','stroke-width':6},ic);
  E('path',{d:'M20 20 L70 60 M20 60 L70 20',stroke:'#475569','stroke-width':6,'stroke-linecap':'round'},ic);E('circle',{cx:14,cy:16,r:9,fill:'none',stroke:'#dc2626','stroke-width':4},ic);E('circle',{cx:14,cy:64,r:9,fill:'none',stroke:'#dc2626','stroke-width':4},ic);
  ic=card(2,'גדלים בתרבית',['התאים הערוכים מתרבים','']);E('path',{d:'M30 8 h24 v26 l22 52 h-68 l22 -52z',fill:'#fecaca',stroke:'#475569','stroke-width':4,'stroke-linejoin':'round'},ic);for(let k=0;k<4;k++)E('circle',{cx:28+k*10,cy:70-(k%2)*8,r:5,fill:'#dc2626'},ic);
  ic=card(3,'מחזירים לחולה',['אחרי השמדת','מח העצם הישן']);E('path',{d:'M14 6 h52 v58 q-26 16 -52 0z',fill:'#fecaca',stroke:'#475569','stroke-width':4},ic);E('path',{d:'M40 70 v20',stroke:'#475569','stroke-width':4},ic);
  a.arr=[];[[0,1],[1,2],[2,3]].forEach(([i,j])=>{const t0=-Math.PI/2+i*Math.PI/2+.62,t1=-Math.PI/2+j*Math.PI/2-.62;
    const p=E('path',{d:`M${cx+225*Math.cos(t0)} ${cy+225*Math.sin(t0)} A225 225 0 0 1 ${cx+225*Math.cos(t1)} ${cy+225*Math.sin(t1)}`,fill:'none',stroke:'#4338ca','stroke-width':8,'stroke-linecap':'round'},s);a.arr.push(p);});
  a.res=E('g',null,s);E('circle',{cx,cy,r:104,fill:'#fff',stroke:'#15803d','stroke-width':4},a.res);a.cells=[];
  for(let i=0;i<7;i++){const an=i*.9,rr=i?50:0;a.cells.push([rbc(a.res,cx+rr*Math.cos(an),cy-18+rr*Math.sin(an)*.75,.85,true),rbc(a.res,cx+rr*Math.cos(an),cy-18+rr*Math.sin(an)*.75,.85,false)]);}
  a.resT=lbl(a.res,cx,cy+68,'',{size:24,fill:'#14532d'});},
pose0:()=>({cap:'',n:0,ar:[0,0,0],res:0,heal:0}),
beats:[
  cap(1,'שלב 1: לוקחים מהחולה תאי גזע ממח העצם, התאים שמהם נוצרות כדוריות הדם.'),{st:1,d:.8,f:(p,k)=>{p.n=k;}},
  cap(2,'שלב 2: במעבדה, קריספר "גוזר" ומכבה את הגן שעוצר את ייצור ההמוגלובין העוברי.'),{st:2,d:0,f:p=>{p.n=1;}},{st:2,d:.8,f:(p,k)=>{p.ar=[k,0,0];}},{st:2,d:.8,f:(p,k)=>{p.n=1+k;}},
  cap(3,'שלב 3: התאים הערוכים גדלים ומתרבים בתרבית.'),{st:3,d:0,f:p=>{p.n=2;p.ar=[1,0,0];}},{st:3,d:.8,f:(p,k)=>{p.ar=[1,k,0];}},{st:3,d:.8,f:(p,k)=>{p.n=2+k;}},
  cap(4,'שלב 4: משמידים את מח העצם הישן, ומחזירים לחולה את התאים הערוכים.'),{st:4,d:0,f:p=>{p.n=3;p.ar=[1,1,0];}},{st:4,d:.8,f:(p,k)=>{p.ar=[1,1,k];}},{st:4,d:.8,f:(p,k)=>{p.n=3+k;}},
  cap(5,'התוצאה: נוצר המוגלובין עוברי, וכדוריות הדם האדומות עגולות ותקינות.'),{st:5,d:0,f:p=>{p.n=4;p.ar=[1,1,1];}},{st:5,d:.6,f:(p,k)=>{p.res=k;}},{st:5,d:1.6,f:(p,k)=>{p.heal=k;}},
],
draw(a,p){a.cap(p.cap);a.cards.forEach((g,i)=>op(g,clamp(p.n-i,0,1)));a.arr.forEach((ar,i)=>{const L=ar.getTotalLength();ar.setAttribute('stroke-dasharray',L);ar.setAttribute('stroke-dashoffset',L*(1-p.ar[i]));op(ar,p.ar[i]>0?1:0);});
  op(a.res,p.res);a.cells.forEach(([s1,s2],i)=>{const k=clamp(p.heal*1.6-i*.1,0,1);op(s1,1-k);op(s2,k);});setLines(a.resT,p.heal>.5?'כדוריות תקינות':'כדוריות חרמשיות',24,625);}
});

/* =================================================================== */
/* 7. סליל מסתובב (שקף הסיום)                                          */
/* =================================================================== */
REG.helix3={init(sc,a){const s=root(sc,'0 0 340 500');sc.style.background='transparent';sc.style.boxShadow='none';a.g=E('g',null,s);},
 render(sc,a,st,t){const g=a.g;g.textContent='';const ph=a.T*1.4;const items=[];
  for(let y=30;y<=470;y+=22){const th=y/40+ph;const xa=170-90*Math.cos(th),xb=170+90*Math.cos(th),z=Math.sin(th);const ch='ATGC'[Math.floor(y/22)%4];items.push([z,()=>{
    E('line',{x1:xa,y1:y,x2:170,y2:y,stroke:BASE[ch],'stroke-width':9,'stroke-linecap':'round',opacity:.6+.4*Math.abs(Math.cos(th))},g);
    E('line',{x1:170,y1:y,x2:xb,y2:y,stroke:BASE[PAIR[ch]],'stroke-width':9,'stroke-linecap':'round',opacity:.6+.4*Math.abs(Math.cos(th))},g);}]);}
  items.forEach(([z,f])=>f());
  const pts=s=>{const r=[];for(let y=20;y<=480;y+=6){const th=y/40+ph;r.push([170+s*90*Math.cos(th),y]);}return r;};
  E('path',{d:pth(pts(-1)),fill:'none',stroke:'#1e3a8a','stroke-width':12,'stroke-linecap':'round'},g);E('path',{d:pth(pts(1)),fill:'none',stroke:'#0e7490','stroke-width':12,'stroke-linecap':'round'},g);}};

/* =================================================================== */
/* 8. דגם תלת ממדי של DNA (בקשת אורי). Three.js מוטמע, עובד בלי רשת.   */
/*    גרירה מסובבת, גלגלת מקרבת; הקליקר: סיבוב ← זוג בסיסים ← פתיחה לסולם ← סגירה */
/* =================================================================== */
REG.dna3d={
init(sc,a){if(!window.THREE){sc.textContent='התלת ממד לא נטען.';return;}const TH=window.THREE;
  sc.classList.add('kstop','d3');const cv=document.createElement('canvas');sc.appendChild(cv);
  const hud=document.createElement('div');hud.className='d3hud';sc.appendChild(hud);a.hud=hud;
  const r=a.r=new TH.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));r.outputColorSpace=TH.SRGBColorSpace;
  const scn=a.scn=new TH.Scene();const cam=a.cam=new TH.PerspectiveCamera(36,1,.1,200);cam.position.set(0,0,46);
  scn.add(new TH.HemisphereLight(0xffffff,0x94a3b8,1.6));const dl=new TH.DirectionalLight(0xffffff,2.2);dl.position.set(10,18,24);scn.add(dl);
  const root3=a.root=new TH.Group();scn.add(root3);
  const mat=c=>new TH.MeshStandardMaterial({color:c,roughness:.45,metalness:.05});
  const M={P:mat(0xfacc15),S:mat(0xcbd5e1),A:mat(0xdc2626),T:mat(0xc2410c),G:mat(0x15803d),C:mat(0x1d4ed8),hb:mat(0xf9a8d4)};
  const gP=new TH.SphereGeometry(.62,24,16),gS=new TH.DodecahedronGeometry(.55),gB=new TH.CylinderGeometry(.34,.34,1,18),gL=new TH.CylinderGeometry(.12,.12,1,8);
  const SEQ='ATGCGTACCGATTGCAGTCATGGCATCGAT';a.N=SEQ.length;a.parts=[];
  for(let i=0;i<a.N;i++){const ch=SEQ[i],cp=PAIR[ch];const o={ch,cp,
      P1:new TH.Mesh(gP,M.P),S1:new TH.Mesh(gS,M.S),B1:new TH.Mesh(gB,M[ch]),P2:new TH.Mesh(gP,M.P),S2:new TH.Mesh(gS,M.S),B2:new TH.Mesh(gB,M[cp]),L1:new TH.Mesh(gL,M.S),L2:new TH.Mesh(gL,M.S),H:new TH.Mesh(new TH.CylinderGeometry(.07,.07,1,6),M.hb)};
    Object.values(o).forEach(m=>{if(m&&m.isMesh)root3.add(m);});a.parts.push(o);}
  a.rx=-.25;a.ry=0;a.auto=true;a.drag=null;a.zoom=62;a.tw=1;a.hi=-1;
  cv.addEventListener('pointerdown',e=>{a.drag=[e.clientX,e.clientY,a.rx,a.ry];a.auto=false;cv.setPointerCapture(e.pointerId);e.stopPropagation();});
  cv.addEventListener('pointermove',e=>{if(!a.drag)return;a.ry=a.drag[3]+(e.clientX-a.drag[0])*.01;a.rx=clamp(a.drag[2]+(e.clientY-a.drag[1])*.01,-1.4,1.4);});
  cv.addEventListener('pointerup',()=>{a.drag=null;});cv.addEventListener('click',e=>e.stopPropagation());
  cv.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();a.zoom=clamp(a.zoom+e.deltaY*.03,22,95);},{passive:false});
  const btn=(t,f)=>{const b=document.createElement('button');b.className='d3b';b.textContent=t;b.onclick=e=>{e.stopPropagation();f();};hud.appendChild(b);return b;};
  a.bAuto=btn('⏸ עצירה',()=>{a.auto=!a.auto;});btn('↺ למרכז',()=>{a.rx=-.25;a.ry=0;a.zoom=62;a.auto=true;});
  a.leg=document.createElement('div');a.leg.className='d3leg';a.leg.innerHTML='<span><i style="background:#facc15"></i>זרחה</span><span><i style="background:#cbd5e1"></i>סוכר</span>'+
    '<span><i style="background:#dc2626"></i>A</span><span><i style="background:#c2410c"></i>T</span><span><i style="background:#15803d"></i>G</span><span><i style="background:#1d4ed8"></i>C</span><span><i style="background:#f9a8d4"></i>קשר מימן</span>';sc.appendChild(a.leg);
  a.cap=document.createElement('div');a.cap.className='d3cap';sc.appendChild(a.cap);
  a.place=(i,tw)=>{const o=a.parts[i];const y=(i-(a.N-1)/2)*1.2;const th=i*(Math.PI*2/10.5)*tw;const R=5.2,Rb=4.4;
    const put=(m,ang,rr,yy)=>{m.position.set(rr*Math.cos(ang),yy,rr*Math.sin(ang));};
    /* בסולם פתוח: הגדילים מקבילים בציר x */
    const ang1=th,ang2=th+Math.PI*lerp(1,.78,tw);
    put(o.P1,ang1,R+.9,y);put(o.S1,ang1,R,y);put(o.P2,ang2,R+.9,y);put(o.S2,ang2,R,y);
    const s1=o.S1.position,s2=o.S2.position;const mid=s1.clone().add(s2).multiplyScalar(.5);
    const seg=(m,p1,p2,pad)=>{const d=p2.clone().sub(p1);const L=d.length();m.position.copy(p1.clone().add(p2).multiplyScalar(.5));m.scale.set(1,Math.max(.01,L-(pad||0)),1);
      m.quaternion.setFromUnitVectors(new TH.Vector3(0,1,0),d.normalize());};
    const e1=s1.clone().lerp(mid,.94),e2=s2.clone().lerp(mid,.94);seg(o.B1,s1,e1,.3);seg(o.B2,s2,e2,.3);seg(o.H,e1,e2,0);
    if(i<a.N-1){const y2=y+1.2,th2=(i+1)*(Math.PI*2/10.5)*tw,an2=th2+Math.PI*lerp(1,.78,tw);
      const n1=new TH.Vector3((R+.9)*Math.cos(th2),y2,(R+.9)*Math.sin(th2)),n2=new TH.Vector3((R+.9)*Math.cos(an2),y2,(R+.9)*Math.sin(an2));
      seg(o.L1,o.S1.position,n1,0);seg(o.L2,o.S2.position,n2,0);}else{o.L1.visible=o.L2.visible=false;}};
  const fit=()=>{const w=sc.clientWidth,h=sc.clientHeight;if(!w)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();};fit();a.fit=fit;
  a.cleanup=()=>{try{r.dispose();r.forceContextLoss();}catch(e){}};},
render(sc,a,st,t){if(!a.r)return;const TH=window.THREE;if(a.r.domElement.width<10)a.fit();
  const caps={1:'גררו כדי לסובב, גלגלת כדי להתקרב. זה הסליל הכפול.',2:'זוג בסיסים אחד: A מול T, ו-G מול C, מחוברים בקשרי מימן.',3:'נגיד שהיינו פותחים את הסליל: היינו מקבלים סולם. המעקות הם סוכר וזרחה.',4:'ושוב מתפתל: כך ה-DNA נראה בתא.'};
  a.cap.textContent=caps[st]||caps[1];
  const twT=st===3?0:1;a.tw+=(twT-a.tw)*Math.min(1,.04*60*(1/60))*1.2;if(Math.abs(a.tw-twT)<.002)a.tw=twT;
  for(let i=0;i<a.N;i++)a.place(i,a.tw);
  const hiOn=st===2;a.parts.forEach((o,i)=>{const on=!hiOn||i===14||i===15;[o.B1,o.B2,o.H,o.S1,o.S2,o.P1,o.P2].forEach(m=>{m.material.transparent=hiOn;});
    const sc_=on?1:1;[o.B1,o.B2,o.H].forEach(m=>{m.visible=true;});o.B1.material.opacity=1;});
  if(hiOn){a.parts.forEach((o,i)=>{const on=(i===14||i===15);const s=on?1.25:1;[o.B1,o.B2].forEach(m=>{m.scale.x=m.scale.z=s;});});}
  else a.parts.forEach(o=>{[o.B1,o.B2].forEach(m=>{m.scale.x=m.scale.z=1;});});
  if(a.auto)a.ry+=.006;a.bAuto.textContent=a.auto?'⏸ עצירה':'▶ סיבוב';
  a.root.rotation.set(a.rx,a.ry,0);a.root.rotation.order='XYZ';
  if(st===3)a.root.rotation.set(a.rx*.3,a.ry*.15,Math.PI/2);else a.root.rotation.set(a.rx,a.ry,0);
  a.cam.position.set(0,0,a.zoom);a.cam.lookAt(0,0,0);a.r.render(a.scn,a.cam);}
};
window.Deck=window.Deck||{};(window.Deck.cleaners=window.Deck.cleaners||[]).push(root=>{root.querySelectorAll('.animscene.d3').forEach(sc=>{if(sc._a&&sc._a.cleanup)sc._a.cleanup();});});

window.ANIM={REG};
})();
