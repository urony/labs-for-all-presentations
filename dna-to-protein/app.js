window.__deck={S:function(){return[]},cur:0,editing:false,go:function(){},next:function(){},show:function(){}};window.Deck={cleaners:[],component:function(){}};
;
window.KIT={"labsUrl": "https://urony.github.io/labs-for-all-presentations/dna-to-protein", "labsLive": ["decode", "ribosome", "sort", "transcribe"], "title": "מ-DNA לחלבון", "stations": [{"name": "המשתתפים: חלבון, DNA ו-RNA", "icon": "🧬", "color": "#4338ca"}, {"name": "איך עושים חלבון", "icon": "🏭", "color": "#0369a1"}, {"name": "מהבגרות באהבה", "icon": "🎓", "color": "#7c3aed"}, {"name": "מתי עושים חלבון", "icon": "🎛️", "color": "#0f766e"}], "glossary": [["נוקלאוטיד", "Nucleotide", "יחידת הבניין של חומצות הגרעין (DNA ו-RNA): סוכר, זרחה ובסיס חנקני.", ["נוקלאוטידים"]], ["גן", "Gene", "מקטע ב-DNA שמכיל את ההוראות לבניית חלבון מסוים.", ["גנים", "הגן"]], ["RNA שליח", "mRNA", "עותק של גן, שנוצר בגרעין ויוצא לציטופלסמה כדי להעביר את ההוראות לריבוזום.", ["רנ\"א שליח", "RNA-שליח"]], ["RNA מוביל", "tRNA", "מולקולת RNA שמביאה חומצת אמינו לריבוזום. בקצה אחד חומצת אמינו, בקצה השני אנטי-קודון.", ["RNA-מוביל"]], ["ריבוזום", "Ribosome", "האברון שבו מתורגם ה-mRNA לרצף של חומצות אמינו.", ["ריבוזומים", "הריבוזום"]], ["קודון", "Codon", "שלשה של נוקלאוטידים ב-mRNA שמקודדת חומצת אמינו אחת, או סיום.", ["קודונים", "שלשה"]], ["אנטי-קודון", "Anticodon", "שלשת הנוקלאוטידים ב-tRNA שמשלימה לקודון ב-mRNA.", ["אנטי קודון", "אנטיקודון"]], ["תעתוק", "Transcription", "יצירת mRNA לפי גדיל התבנית של ה-DNA, בגרעין.", ["שעתוק"]], ["תרגום", "Translation", "בניית שרשרת חומצות אמינו לפי רצף הקודונים ב-mRNA, בריבוזום.", []], ["גדיל תבנית", "Template strand", "גדיל ה-DNA שמולו נבנה ה-mRNA. ה-mRNA משלים לו.", ["תבנית"]], ["קודון התחלה", "Start codon", "AUG: הקודון שממנו מתחיל התרגום. מקודד מתיונין.", ["AUG"]], ["קודון סיום", "Stop codon", "UAA, UAG או UGA: אין להם tRNA, והתרגום נעצר בהם.", ["קודוני סיום"]], ["קשר פפטידי", "Peptide bond", "הקשר הכימי בין שתי חומצות אמינו בשרשרת.", []], ["שרשרת פוליפפטידית", "Polypeptide", "שרשרת של חומצות אמינו שנוצרת בתרגום, ומתקפלת לחלבון.", []], ["רשת תוך תאית", "Endoplasmic reticulum", "מערכת קרומים בתא. בחלק המחוספס יש ריבוזומים שבונים חלבונים.", ["ER"]], ["מערכת גולג'י", "Golgi apparatus", "האברון שמעבד חלבונים, אורז אותם בשלפוחיות ושולח אותם ליעדם.", ["גולג'י"]], ["ביטוי גנים", "Gene expression", "השימוש במידע שבגן ליצירת חלבון. בקרה על ביטוי קובעת אילו גנים פעילים בכל תא.", ["ביטוי הגנים"]], ["התמיינות", "Differentiation", "התהליך שבו תאים נהיים שונים זה מזה ומקבלים מבנה ותפקיד, כי בכל סוג תא פעילים גנים אחרים.", ["ממוין", "התמיינו"]], ["תאי גזע", "Stem cells", "תאים שלא סיימו את ההתמיינות, ויכולים להתחלק וליצור סוגי תאים שונים.", ["תא גזע"]]]};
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
/* מ-DNA לחלבון: מעבדות (אושרו על ידי אורי, 11.12.2026).
   sort: DNA, RNA או שניהם? (שקף 12). transcribe: תעתוק בעצמכם (שקף 16). decode: מפענחי הקוד (שקף 20). ribosome: הריבוזום שלכם (שקף 31).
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
const BASE={A:'#dc2626',T:'#c2410c',U:'#7c3aed',G:'#15803d',C:'#1d4ed8'};
const COMP={A:'U',U:'A',G:'C',C:'G'},DCOMP={A:'U',T:'A',G:'C',C:'G'};
function tile(p,ch,x,y,w,fs){const g=S('g',{transform:`translate(${x},${y})`},p);S('rect',{x:-w/2,y:-w/2,width:w,height:w,rx:9,fill:BASE[ch]||'#64748b'},g);T(g,0,fs*.36,ch,fs,{fill:'#fff',ltr:1});return g;}
const CODE=(()=>{const L='UCAG',s='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const n={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr','*':'stop',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly'};
  const m={};let i=0;for(const a of L)for(const b of L)for(const c of L)m[a+b+c]=n[s[i++]];return m;})();
const AAC={Met:'#a7f3d0',Arg:'#fde047',Ile:'#fdba74',Phe:'#f9a8d4',Pro:'#c7d2fe',Ser:'#fbcfe8',Val:'#bbf7d0',Gly:'#e9d5ff',Leu:'#fed7aa',Asn:'#bae6fd',Thr:'#d9f99d',Ala:'#fecdd3'};
const aaCol=a=>AAC[a]||'#e2e8f0';

/* ============================ 1. DNA, RNA או שניהם? (שקף 12) ============================ */
const SORT=[['הסוכר הוא ריבוז.','RNA'],['הסוכר הוא דאוקסי-ריבוז.','DNA'],['יש בו בסיס U.','RNA'],['יש בו בסיס T.','DNA'],['שני גדילים.','DNA'],['גדיל אחד.','RNA'],
  ['נמצא רק בגרעין.','DNA'],['יוצא לציטופלסמה.','RNA'],['מולקולה מאוד יציבה.','DNA'],['מולקולה לא יציבה.','RNA'],['בנוי מנוקלאוטידים.','both'],['יש בו הבסיסים <bdi>A,&nbsp;G,&nbsp;C</bdi>.','both'],['חומצת גרעין.','both']];
const BIN={DNA:'🧬 DNA',RNA:'🧵 RNA',both:'🤝 שניהם'};
Kit.lab('sort',{t:'🧩 DNA, RNA או שניהם?',sub:'לכל תכונה: למי היא שייכת?',how:['קוראים את התכונה','בוחרים: DNA, RNA או שניהם','ממשיכים עד שכל התכונות במקומן'],
 build(body,api){const side=api.side(),main=api.main();api.box(side,'קראו את התכונה שבכרטיס, ובחרו למי היא שייכת.','');const fb=api.el('div','');side.appendChild(fb);
  const w=api.el('div','sortw');main.appendChild(w);const card=api.el('div','scard');const row=api.el('div','srow');const bins=api.el('div','sbins');w.append(card,row,bins);
  const B={};['RNA','both','DNA'].forEach(k=>{const c=api.el('div','sbin');c.innerHTML=`<h4>${BIN[k]}</h4>`;B[k]=api.el('div','schips');c.appendChild(B[k]);bins.appendChild(c);});
  const btns=['RNA','both','DNA'].map(k=>api.btn(row,BIN[k],()=>pick(k),'big'));
  const cards=shuffle(SORT);let i=0,ok=false;
  function show(){ok=false;btns.forEach(b=>b.disabled=false);card.innerHTML=cards[i][0];card.dataset.n=(i+1)+' / '+cards.length;pop(api,card);}
  function pick(k){if(ok||busy(api))return;const [t,a]=cards[i];
    if(k===a){ok=true;hold(api,650);btns.forEach(b=>b.disabled=true);const ch=api.el('div','schip',t);B[a].appendChild(ch);pop(api,ch);
      fbk(api,fb,a==='both'?'נכון: זה נכון גם ל-DNA וגם ל-RNA.':'נכון.',true);i++;
      api.after(650,()=>{if(i<cards.length)show();else{card.textContent='🎉 כל התכונות במקומן!';row.style.visibility='hidden';
        fbk(api,fb,'סיימתם. שימו לב לעמודה "שניהם": שתי המולקולות הן חומצות גרעין, בנויות מנוקלאוטידים.',true);}});}
    else{btns.find(b=>b.textContent===BIN[k]).disabled=true;shake(api,card);fbk(api,fb,'לא נכון. נסו שוב.',false);}}
  show();api.onNext=()=>busy(api)||i<cards.length;
 }});

/* ============================ 2. תעתוק בעצמכם (שקף 16) ============================ */
Kit.lab('transcribe',{t:'✍️ תעתוק בעצמכם',sub:'אתם האנזים: בונים RNA שליח מול גדיל התבנית של ה-DNA.',how:['בונים mRNA מול גדיל התבנית','מנבאים: למה ה-mRNA דומה?','בונים את הגן משקף 16'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'70 10 660 380','labsvg');
  const intro=api.box(side,'<b>שלב 1.</b> לחצו על הנוקלאוטיד שנכנס מול הבסיס המסומן בגדיל התבנית.','');
  const keys=api.el('div','keys');side.appendChild(keys);const fb=api.el('div',''),cGo=api.el('div','gorow'),cEnd=api.el('div','');side.append(fb,cGo,cEnd);
  const TM='TACGGATTC';let pos=0,stage=1,slots=[],mark;
  function draw1(){sv.innerHTML='';T(sv,400,40,'גדיל התבנית של ה-DNA',28,{fill:'#334155'});
    S('line',{x1:95,y1:330,x2:705,y2:330,stroke:'#94a3b8','stroke-width':8,'stroke-linecap':'round'},sv);
    [...TM].forEach((ch,i)=>tile(sv,ch,120+i*70,295,58,32));
    slots=[...TM].map((_,i)=>S('rect',{x:120+i*70-29,y:190,width:58,height:58,rx:9,fill:'#fff',stroke:'#cbd5e1','stroke-width':3,'stroke-dasharray':'6 5'},sv));
    T(sv,400,150,'ה-RNA השליח שאתם בונים',28,{fill:'#7c3aed'});mark=S('path',{d:'',fill:'#f59e0b'},sv);setMark();}
  function setMark(){const x=120+pos*70;mark.setAttribute('d',`M${x-14} 360 l14 -18 l14 18z`);slots.forEach((s,i)=>{s.setAttribute('stroke',i===pos?'#f59e0b':'#cbd5e1');s.setAttribute('stroke-width',i===pos?5:3);});}
  [...'AUGCT'].forEach(ch=>{const b=api.btn(keys,ch,()=>key(ch),'nt');b.style.background=BASE[ch];});
  function key(ch){if(stage!==1||busy(api)||pos>=TM.length)return;const need=DCOMP[TM[pos]];
    if(ch===need){const g=tile(sv,ch,120+pos*70,219,58,32);pop(api,g);slots[pos].setAttribute('stroke','none');fb.innerHTML='';pos++;
      if(pos<TM.length)setMark();else done1();}
    else fbk(api,fb,ch==='T'?'לא נכון: ב-RNA אין T. נסו שוב.':`לא נכון: ${ch} לא משלים ל-${TM[pos]}. נסו שוב.`,false);}
  function done1(){mark.setAttribute('d','');stage=0;keys.style.display='none';
    fbk(api,fb,'בניתם mRNA: <bdi>AUG CCU AAG</bdi>. הוא <b>משלים</b> לגדיל התבנית, ובמקום T יש U. ושימו לב: הוא מתחיל ב-AUG, קודון ההתחלה!',true);
    goBtn(api,cGo,'▶ שלב 2: הגן משקף 16',stage2,600);}
  const X2=26,COD='ACCGCCTTATTCTGATTA',TMP='TGGCGGAATAAGACTAAT',RNA='ACCGCCUUAUUCUGAUUA';
  function stage2(){stage=2;intro.innerHTML='<b>שלב 2.</b> זה הגן משקף 16. למעלה הגדיל המקודד, ומתחתיו גדיל התבנית.';fb.innerHTML='';sv.innerHTML='';sv.setAttribute('viewBox','0 10 800 400');
    T(sv,340,50,'הגן משקף 16',30,{fill:'#334155'});
    [...COD].forEach((ch,i)=>tile(sv,ch,X2+i*38,120,34,22));[...TMP].forEach((ch,i)=>tile(sv,ch,X2+i*38,160,34,22));
    T(sv,792,129,'מקודד',26,{fill:'#334155',a:'start'});T(sv,792,169,'תבנית',26,{fill:'#334155',a:'start'});
    ask(api,cEnd,'ה-mRNA נבנה מול גדיל התבנית. למה הוא יהיה דומה?',[{t:'לגדיל המקודד, עם U במקום T',ok:true},
      {t:'לגדיל התבנית',why:'ה-mRNA משלים לגדיל התבנית. האם משלים = זהה?'},{t:'לאף אחד מהם',why:'מה משלים לגדיל התבנית, חוץ מה-mRNA?'}],()=>goBtn(api,cGo,'▶ בונים את ה-mRNA',build2,4200));}
  function build2(){const tl=[];[...RNA].forEach((ch,i)=>api.after(i*190,()=>{const g=tile(sv,ch,X2+i*38,250,34,22);pop(api,g);tl.push(g);}));
    api.after(19*190,()=>{T(sv,792,259,'mRNA',26,{fill:'#7c3aed',ltr:1,a:'end'});
      [...COD].forEach((ch,i)=>{if(ch==='T'){S('rect',{x:X2+i*38-20,y:100,width:40,height:40,rx:9,fill:'none',stroke:'#f59e0b','stroke-width':4},sv);S('rect',{x:X2+i*38-20,y:230,width:40,height:40,rx:9,fill:'none',stroke:'#f59e0b','stroke-width':4},sv);}});
      T(sv,340,330,'הגדיל המקודד וה-mRNA: אותו רצף.',30,{fill:'#0f172a'});T(sv,340,375,'ההבדל היחיד: U במקום T.',30,{fill:'#b45309'});
      api.box(cEnd,'<b>המסקנה:</b> ה-mRNA <b>משלים</b> לגדיל התבנית, ולכן הוא <b>זהה</b> לגדיל המקודד, רק עם U במקום T. כך כתבנו את הגן בשקף 16.','y');});}
  draw1();api.onNext=()=>busy(api)||stage===1;
 }});

/* ============================ 3. מפענחי הקוד (שקף 20) ============================ */
const DEC='CCCAGGAGUUCCCCCGUUUAAUUUCGG';
const HEB={Pro:'פרולין',Arg:'ארגינין',Ser:'סרין',Val:'ואלין',Gly:'גליצין',Phe:'פנילאלנין',Asn:'אספרגין',stop:'סיום'};
Kit.lab('decode',{t:'🔎 מפענחי הקוד',sub:'מתרגמים את ה-RNA השליח משקף 20, שלשה אחרי שלשה, בטבלת הקודונים.',how:['מוצאים כל קודון בטבלה','עוצרים בקודון סיום','מה אם מתחילים לקרוא אות אחת מאוחר יותר?'],
 build(body,api){const side=api.side(),main=api.main();
  const intro=api.box(side,'מצאו בטבלה את הקודון המסומן, ולחצו עליו.<br><span class="sm">אות ראשונה = שורה, אות שנייה = עמודה, אות שלישית = בתוך התא.</span>','');
  const chain=api.el('div','chain');side.appendChild(chain);const fb=api.el('div',''),cGo=api.el('div','gorow'),cEnd=api.el('div','');side.append(fb,cGo,cEnd);
  const strip=api.el('div','dstrip');main.appendChild(strip);const tb=api.el('div','ctab');main.appendChild(tb);
  const L='UCAG',lines={};tb.appendChild(api.el('div','ch'));for(const c of L){const h=api.el('div','ch',c);h.style.color=BASE[c];tb.appendChild(h);}
  for(const r of L){const h=api.el('div','rh',r);h.style.color=BASE[r];tb.appendChild(h);for(const c of L){const cell=api.el('div','cc');tb.appendChild(cell);
    for(const j of L){const cod=r+c+j,b=api.el('button','cl');b.innerHTML=`<bdi>${[...cod].map(x=>`<span style="color:${BASE[x]}">${x}</span>`).join('')}</bdi> <b>${CODE[cod]}</b>`;
      if(CODE[cod]==='stop')b.classList.add('stp');b.onclick=e=>{e.stopPropagation();b.blur();click(cod,b);};cell.appendChild(b);lines[cod]=b;}}}
  let frame=0,k=0,done=false;
  function cods(){const s=DEC.slice(frame),out=[];for(let i=0;i+3<=s.length;i+=3)out.push(s.slice(i,i+3));return{out,rest:s.length%3};}
  function drawStrip(){strip.innerHTML='';const {out,rest}=cods();if(frame)strip.appendChild(api.el('span','dc skip',DEC.slice(0,frame)));
    out.forEach((c,i)=>{const s=api.el('span','dc'+(i===k&&!done?' on':'')+(i<k?' ok':'')+(done&&i>=k?' skip':''));s.innerHTML=[...c].map(x=>`<i style="background:${BASE[x]}">${x}</i>`).join('');strip.appendChild(s);});
    if(rest)strip.appendChild(api.el('span','dc skip',DEC.slice(DEC.length-rest)));}
  function addAA(a){const c=api.el('span','aa'+(a==='stop'?' stp':''),a==='stop'?'✋ סיום':a);if(a!=='stop')c.style.background=aaCol(a);chain.appendChild(c);pop(api,c);}
  function click(cod,b){if(done||frame||busy(api))return;const want=cods().out[k];
    if(cod===want){b.classList.add('hit');api.after(700,()=>b.classList.remove('hit'));fb.innerHTML='';addAA(CODE[cod]);
      if(CODE[cod]==='stop'){done=true;drawStrip();fbk(api,fb,'קודון סיום! התרגום נעצר. השלשות שאחריו (<bdi>UUU CGG</bdi>) לא מתורגמות.',true);
        api.box(cEnd,'קיבלתם שרשרת של 6 חומצות אמינו: <bdi>Pro-Arg-Ser-Ser-Pro-Val</bdi>.','y');
        ask(api,cEnd,'מה יקרה אם נתחיל לקרוא את אותו רצף מהאות השנייה?',[{t:'יתקבל חלבון אחר לגמרי',ok:true,why:'כל השלשות משתנות.'},
          {t:'יתקבל אותו חלבון',why:'בדקו: איך תיראה השלשה הראשונה?'},{t:'אותו חלבון, קצר בחומצה אחת',why:'האם השלשות נשארות אותן שלשות?'}],()=>goBtn(api,cGo,'▶ קוראים מהאות השנייה',shift,4000));}
      else{k++;drawStrip();}}
    else{shake(api,b);const r=cod[0]!==want[0]?'התחילו מהשורה של האות הראשונה.':cod[1]!==want[1]?'השורה נכונה. עכשיו העמודה של האות השנייה.':'כמעט! בתוך התא, חפשו את האות השלישית.';
      fbk(api,fb,'לא נכון. '+r,false);}}
  function shift(){frame=1;k=0;done=false;chain.innerHTML='';fb.innerHTML='';intro.innerHTML='<b>מסגרת קריאה חדשה:</b> מתחילים מהאות השנייה.';
    const {out}=cods();drawStrip();out.forEach((c,i)=>api.after(400+i*420,()=>{k=i;drawStrip();const b=lines[c];b.classList.add('hit');api.after(380,()=>b.classList.remove('hit'));addAA(CODE[c]);}));
    api.after(400+out.length*420,()=>{k=out.length;done=true;drawStrip();
      api.box(cEnd,'<b>המסקנה:</b> אותו רצף, מסגרת קריאה אחרת ← חלבון אחר לגמרי. לכן התרגום תמיד מתחיל בקודון ההתחלה <bdi>AUG</bdi>, והוא קובע את מסגרת הקריאה.','y');});}
  drawStrip();api.onNext=()=>busy(api)||(!done&&!frame);
 }});

/* ============================ 4. הריבוזום שלכם (שקף 31) ============================ */
const RM='AUGCGUAUACGGAUCUAA';
Kit.lab('ribosome',{t:'🧬 הריבוזום שלכם',sub:'אתם הריבוזום: לכל קודון בוחרים את ה-tRNA עם האנטי-קודון המשלים.',how:['מוצאים את קודון ההתחלה','בוחרים tRNA לכל קודון','קודון סיום: מה עושים?'],
 build(body,api){const side=api.side(),main=api.main();const sv=api.svg(main,'0 40 800 470','labsvg');
  const intro=api.box(side,'','');const opts=api.el('div','topts');side.appendChild(opts);const fb=api.el('div',''),cEnd=api.el('div','');side.append(fb,cEnd);
  const SY=430,CWd=150,PX=300;let sh=0,i=-1,tr=[],chain=[],waiting=false,fin=false;
  const defs=S('defs',{},sv);const lg=S('linearGradient',{id:'ltrg',x1:0,y1:0,x2:0,y2:1},defs);S('stop',{offset:0,'stop-color':'#c4b5fd'},lg);S('stop',{offset:1,'stop-color':'#f0abfc'},lg);
  const big=S('path',{d:`M${PX+CWd/2-215} ${SY-24} C${PX+CWd/2-220} ${SY-250} ${PX+CWd/2+220} ${SY-250} ${PX+CWd/2+215} ${SY-24}Z`,fill:'#e2e8f0',stroke:'#64748b','stroke-width':4,opacity:0},sv);
  const small=S('ellipse',{cx:PX+CWd/2,cy:SY+44,rx:225,ry:46,fill:'#e2e8f0',stroke:'#64748b','stroke-width':4,opacity:0},sv);
  const strip=S('g',{},sv);[...RM].forEach((ch,j)=>tile(strip,ch,Math.floor(j/3)*CWd+(j%3)*46+23,SY,42,26));T(strip,-60,SY+9,'mRNA',24,{fill:'#0f766e',ltr:1});
  const bonds=S('polyline',{fill:'none',stroke:'#334155','stroke-width':6},sv);const beadG=S('g',{},sv);
  const place=()=>strip.setAttribute('transform',`translate(${PX-69-sh*CWd},0)`);place();
  function trna(anti,aa){const g=S('g',{},sv);S('rect',{x:-13,y:-165,width:26,height:140,rx:9,fill:'url(#ltrg)',stroke:'#6d28d9','stroke-width':3},g);
    S('ellipse',{cx:-42,cy:-95,rx:28,ry:18,fill:'url(#ltrg)',stroke:'#6d28d9','stroke-width':3},g);S('ellipse',{cx:42,cy:-95,rx:28,ry:18,fill:'url(#ltrg)',stroke:'#6d28d9','stroke-width':3},g);
    S('rect',{x:-64,y:-32,width:128,height:12,rx:6,fill:'#7c3aed'},g);[...anti].forEach((ch,m)=>tile(g,ch,(m-1)*44,0,38,22));
    const ball=S('g',{},g);S('circle',{cx:0,cy:-190,r:28,fill:aaCol(aa),stroke:'#0f172a','stroke-width':3},ball);T(ball,0,-182,aa,22,{ltr:1});return{g,ball,aa,x:0,y:0};}
  const mvT=(t,x,y,o)=>{t.x=x;t.y=y;t.g.setAttribute('transform',`translate(${x},${y})`);if(o!=null)t.g.setAttribute('opacity',o);};
  const site=j=>PX+(j-sh)*CWd,DY=SY-46;
  function drawChain(anchor){drawChainT(anchor,anchor,1);}
  function drawChainT(A,B,k){beadG.innerHTML='';const pts=[];chain.forEach((a,m)=>{const n=chain.length-m,n0=n-(A===B?0:1),x=lerp(A.x-50*n0,B.x-50*n,k),y=lerp(A.y-30*n0,B.y-30*n,k);pts.push(x+','+y);
      const g=S('g',{transform:`translate(${x},${y})`},beadG);S('circle',{r:28,fill:aaCol(a),stroke:'#0f172a','stroke-width':3},g);T(g,0,8,a,22,{ltr:1});});
    const an={x:lerp(A.x,B.x,k),y:lerp(A.y,B.y,k)};if(k>=1||A===B)pts.push(an.x+','+an.y);bonds.setAttribute('points',chain.length?pts.join(' '):'');}
  function holderAnchor(t){return{x:t.x,y:t.y-190};}
  /* שלב 0: קודון ההתחלה */
  intro.innerHTML='זה ה-mRNA משקף 30. הריבוזום מחפש איפה להתחיל.';
  ask(api,intro,'באיזה קודון מתחיל התרגום?',[{t:'AUG',ok:true,why:'AUG הוא קודון ההתחלה.'},{t:'UAA',why:'זה קודון סיום.'},{t:'CGU',why:'חפשו את קודון ההתחלה.'}],()=>{
    hold(api,1300);tween(api,1200,k=>{big.setAttribute('opacity',.75*k);small.setAttribute('opacity',.9*k);big.setAttribute('transform',`translate(0,${-120*(1-k)})`);small.setAttribute('transform',`translate(0,${100*(1-k)})`);},()=>next());});
  function cod(j){return RM.slice(j*3,j*3+3);}
  function next(){i++;waiting=true;opts.innerHTML='';fb.innerHTML='';const c=cod(i);
    if(i===5){intro.innerHTML=`בתור: <b class="ltr">${c}</b>, קודון סיום. מה עושים?`;}
    else intro.innerHTML=`בתור: הקודון <b class="ltr">${c}</b>. בחרו את ה-tRNA המתאים.`;
    const right=[...c].map(x=>COMP[x]).join('');const pool=new Set(i===5?[]:[right]);const L='UCAG';
    while(pool.size<(i===5?3:4)){const cc=L[Math.random()*4|0]+L[Math.random()*4|0]+L[Math.random()*4|0];const an=[...cc].map(x=>COMP[x]).join('');if(CODE[cc]!=='stop'&&cc!==c&&an!==right)pool.add(an);}
    const items=[...pool].map(an=>({an,aa:CODE[[...an].map(x=>COMP[x]).join('')]}));
    if(i===5)items.push({rel:1});
    shuffle(items).forEach(it=>{const b=api.btn(opts,it.rel?'✋ אין tRNA: משחררים את השרשרת':`<bdi>${it.an}</bdi> · <bdi>${it.aa}</bdi>`,()=>choose(it,b),'tb');
      if(!it.rel)b.style.borderInlineStartColor=aaCol(it.aa);});}
  function choose(it,b){if(!waiting||busy(api))return;const c=cod(i);
    if(i===5){if(it.rel){waiting=false;opts.innerHTML='';release();}else{b.disabled=true;fbk(api,fb,'לא נכון: לקודון סיום אין tRNA מתאים. נסו שוב.',false);}return;}
    const want=[...c].map(x=>COMP[x]).join('');
    if(it.an!==want){b.disabled=true;const t=trna(it.an,it.aa);mvT(t,site(i),DY-40,.85);shake(api,b);api.after(700,()=>t.g.remove());
      fbk(api,fb,`לא נכון: האנטי-קודון <bdi>${it.an}</bdi> לא משלים ל-<bdi>${c}</bdi>. נסו שוב.`,false);return;}
    waiting=false;opts.innerHTML='';fbk(api,fb,`נכון: <bdi>${it.an}</bdi> משלים ל-<bdi>${c}</bdi>, ומביא <bdi>${it.aa}</bdi>.`,true);
    const t=trna(it.an,it.aa);t.j=i;const x=site(i);hold(api,3400);
    tween(api,900,k=>mvT(t,lerp(x+220,x,k),lerp(120,DY,k),k),()=>{tr.push(t);
      if(i===0){drawChain(holderAnchor(t));api.after(300,next);return;}
      const P=tr[tr.length-2],old=chain.slice();P.ball.setAttribute('opacity',0);chain=old.concat([P.aa]);
      tween(api,800,k=>drawChainT(holderAnchor(P),holderAnchor(t),k),()=>{drawChain(holderAnchor(t));
        tween(api,800,k=>{sh=(i-1)+k;place();tr.forEach(q=>mvT(q,site(q.j),DY));drawChain(holderAnchor(t));},()=>{sh=i;place();
          tween(api,600,k=>mvT(P,P.x-120*k,DY-150*k,1-k),()=>{P.g.remove();tr=tr.filter(q=>q!==P);next();});});});});}
  function release(){const t=tr[tr.length-1];chain.push(t.aa);t.ball.setAttribute('opacity',0);hold(api,2500);const a=holderAnchor(t);
    tween(api,1400,k=>{drawChain({x:lerp(a.x,700,k),y:lerp(a.y,250,k)});mvT(t,lerp(t.x,t.x-140,k),lerp(DY,DY-140,k),1-k);big.setAttribute('opacity',.75*(1-k*.6));},()=>{fin=true;
      fbk(api,fb,'השרשרת השתחררה: <bdi>Met-Arg-Ile-Arg-Ile</bdi>. עכשיו היא תתקפל לחלבון.',true);
      api.box(cEnd,'<b>שימו לב:</b> כל tRNA נבחר לפי <b>האנטי-קודון</b> שלו, וכך ה-mRNA קובע את סדר חומצות האמינו.','y');});}
  api.onNext=()=>busy(api)||(!fin&&i>=0);
 }});
})();

;
/* קול המטופל: לחיצה על הכפתור מנגנת או עוצרת, מעבר שקף עוצר.
   10.12 (אורי, אין לוח לחיץ): הלחיצה הבאה בקליקר מנגנת את ההקלטה הבאה שעל המסך. אחרי שכולן נוגנו, הלחיצות ממשיכות כרגיל. */
(function(){const stage=document.getElementById('stage');if(!stage)return;
let played=new WeakSet(),last=-1;
const fmt=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
function stopAll(except){stage.querySelectorAll('.sndbtn audio').forEach(a=>{if(a!==except&&!a.paused)a.pause();});}
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.sndbtn');if(!b)return;
  e.stopPropagation();e.preventDefault();b.blur();if(window.__deck&&__deck.editing)return;
  const a=b.querySelector('audio');if(!a)return;played.add(b);
  if(!a._w){a._w=1;const tm=b.querySelector('.stm0');
    a.addEventListener('timeupdate',()=>{tm.textContent=fmt(a.currentTime);});
    a.addEventListener('play',()=>{b.classList.add('playing');b.querySelector('.sic').textContent='⏸';});
    const off=()=>{b.classList.remove('playing');b.querySelector('.sic').textContent='🔊';};a.addEventListener('pause',off);a.addEventListener('ended',()=>{off();a.currentTime=0;});}
  if(a.paused){stopAll(a);a.play().catch(()=>{});}else a.pause();},true);
/* כניסה לשקף מתחילה מחדש. בחזרה אחורה ההקלטות נחשבות כאילו נשמעו. */
stage.addEventListener('deck:slide',e=>{played=new WeakSet();
  if(e.detail.index<last)e.detail.slide.querySelectorAll('.sndbtn').forEach(b=>played.add(b));last=e.detail.index;});
window.deckBeforeNext=function(){const s=stage.querySelector('section.slide.active');if(!s)return false;
  const b=[...s.querySelectorAll('.sndbtn')].find(b=>!played.has(b)&&!b.closest('.f:not(.on),.fx.on'));
  if(!b)return false;b.click();return true;};
new MutationObserver(()=>{stage.querySelectorAll('.sndbtn audio').forEach(a=>{const k=a.closest('#klab');if(!a.paused&&(k?!k.classList.contains('show'):!a.closest('section.active')))a.pause();});})
  .observe(stage,{attributes:true,attributeFilter:['class'],subtree:true});
})();

;
/* מ-DNA לחלבון: הנפשות שמתקדמות בקליקר (אושרו על ידי אורי, 11.12.2026).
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

/* =================================================================== */
/* 1. למה שלשות? (אחרי שקף 9)                                          */
/* =================================================================== */
const L4='TCAG';
REG.triplets=mk({
init(sc,a){const s=root(sc);a.cap=caption(s);
  const pg=E('g',null,s);E('rect',{x:840,y:88,width:390,height:300,rx:20,fill:'#fff7ed',stroke:'#fdba74','stroke-width':3},pg);
  T(pg,1035,128,'צריך: 20 חומצות אמינו',{size:28,w:800,fill:'#9a3412'});
  a.beads=[];for(let i=0;i<20;i++)a.beads.push(E('circle',{cx:885+(i%5)*75,cy:178+Math.floor(i/5)*55,r:21,'stroke-width':2},pg));
  a.cg=E('g',null,s);E('rect',{x:840,y:404,width:390,height:226,rx:20,fill:'#f8fafc',stroke:'#cbd5e1','stroke-width':3},a.cg);
  T(a.cg,1035,444,'מילים אפשריות:',{size:28,fill:'#334155'});
  a.num=T(a.cg,1000,548,'',{size:84,w:800,dir:'ltr'});a.mark=T(a.cg,1150,540,'',{size:64,w:800});a.miss=T(a.cg,1035,604,'',{size:28,fill:'#334155'});
  a.lg=E('g',null,s);E('rect',{x:840,y:404,width:390,height:226,rx:20,fill:'#fff',stroke:'#cbd5e1','stroke-width':3},a.lg);
  E('rect',{x:1170,y:440,width:40,height:30,rx:6,fill:'none',stroke:'#d97706','stroke-width':5},a.lg);T(a.lg,1010,465,'לאלנין יש 4 שלשות',{size:28});
  E('rect',{x:1170,y:520,width:40,height:30,rx:6,fill:'none',stroke:'#dc2626','stroke-width':5},a.lg);T(a.lg,1010,545,'3 שלשות של עצירה ✋',{size:28});
  T(a.lg,1035,605,'ועוד 41 שלשות לשאר החומצות.',{size:24,w:600,fill:'#475569'});
  a.sing=[...'ATGC'].map(ch=>tile(s,ch,110,120,70));
  a.pairs=[];for(const x of 'ATGC')for(const y of 'ATGC')a.pairs.push(word(s,x+y,130,62,32));
  a.trip=[];for(const x of L4)for(const y of L4)for(const z of L4)a.trip.push(word(s,x+y+z,84,46,26));
  a.hi=E('g',null,s);
  const box=(i,c)=>E('rect',{x:78+(i%8)*92-46,y:118+Math.floor(i/8)*58-27,width:92,height:54,rx:10,fill:'none',stroke:c,'stroke-width':5},a.hi);
  [52,53,54,55].forEach(i=>box(i,'#d97706'));[10,11,14].forEach(i=>box(i,'#dc2626'));},
pose0:()=>({cap:'',si:0,sf:0,pa:0,pf:0,tr:0,cn:0,num:'',mark:'',mc:'#dc2626',miss:'',beads:0,lg:0,hi:0}),
beats:[
  cap(1,'ב-DNA יש רק 4 אותיות, ובחלבונים יש 20 סוגים של חומצות אמינו.'),{st:1,d:1.2,lin:1,f:(p,k)=>{p.si=k;}},
  cap(2,'אם כל אות = חומצת אמינו אחת: רק 4 מילים. לא מספיק.'),{st:2,d:.6,f:(p,k)=>{p.si=1;p.cn=k;p.num='4';p.mark='✗';p.miss='חסרות 16';}},{st:2,d:1,w:1,f:(p,k)=>{p.beads=4*k;}},
  cap(3,'זוגות של אותיות: 4 × 4 = 16 מילים. עדיין לא מספיק.'),{st:3,d:.5,f:(p,k)=>{p.sf=k;}},{st:3,d:1.4,lin:1,f:(p,k)=>{p.pa=k;p.num='16';p.miss='חסרות 4';p.beads=4+12*k;}},
  cap(4,'שלשות: 4 × 4 × 4 = 64 מילים. מספיק!'),{st:4,d:.5,f:(p,k)=>{p.pf=k;}},{st:4,d:1.8,lin:1,f:(p,k)=>{p.tr=k;p.num='64';p.mark='✓';p.mc='#15803d';p.miss='ואפילו נשארות מילים';p.beads=16+4*k;}},
  cap(5,'יש יותר שלשות מחומצות אמינו: לחומצה אחת יכולות להיות כמה שלשות.'),{st:5,d:1,f:(p,k)=>{p.lg=k;p.hi=k;}}],
draw(a,p){a.cap(p.cap);
  a.sing.forEach((g,i)=>{const k=stg(p.si,i,4);mv(g,185+i*150,300,lerp(.6,1,k),k*(1-p.sf));});
  a.pairs.forEach((g,i)=>{const k=stg(p.pa,i,16);mv(g,130+(i%4)*165,150+Math.floor(i/4)*88,lerp(.6,1,k),k*(1-p.pf));});
  a.trip.forEach((g,i)=>{const k=stg(p.tr,i,64,.15);mv(g,78+(i%8)*92,118+Math.floor(i/8)*58,lerp(.6,1,k),k);});
  a.beads.forEach((c,i)=>{const on=clamp(p.beads-i,0,1);c.setAttribute('fill',on>.5?PAL[i]:'#e2e8f0');c.setAttribute('stroke',on>.5?'#334155':'#94a3b8');});
  op(a.cg,p.cn*(1-p.lg));setLines(a.num,p.num,84);setLines(a.mark,p.mark,64);a.mark.setAttribute('fill',p.mc);setLines(a.miss,p.miss,28);
  op(a.lg,p.lg);op(a.hi,p.hi);}
});

/* =================================================================== */
/* 2. קריאת טבלת הקודונים (אחרי שקף 18)                               */
/* =================================================================== */
const CODE=(()=>{const L='UCAG',s='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const n={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr','*':'stop',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly'};
  const m={};let i=0;for(const a of L)for(const b of L)for(const c of L)m[a+b+c]=n[s[i++]];return m;})();
const HEB={Thr:'תראונין',Ala:'אלנין',Leu:'לאוצין',Phe:'פנילאלנין',stop:'סיום ✋',Pro:'פרולין',Arg:'ארגינין',Ser:'סרין',Val:'ואלין',Met:'מתיונין',Ile:'איזולאוצין'};
const TB={x:70,y:124,w:172,h:124};
function codonTable(s){const g=E('g',null,s);const L='UCAG';
  E('rect',{x:24,y:82,width:TB.x+4*TB.w-20,height:40+4*TB.h,rx:14,fill:'#fff',stroke:'#94a3b8','stroke-width':2},g);
  for(let c=0;c<4;c++){E('rect',{x:TB.x+c*TB.w,y:84,width:TB.w,height:38,fill:'#f1f5f9'},g);T(g,TB.x+c*TB.w+TB.w/2,113,L[c],{size:30,w:800,fill:BASE[L[c]],dir:'ltr'});}
  for(let r=0;r<4;r++){E('rect',{x:26,y:TB.y+r*TB.h,width:42,height:TB.h,fill:'#f1f5f9'},g);T(g,47,TB.y+r*TB.h+TB.h/2+11,L[r],{size:30,w:800,fill:BASE[L[r]],dir:'ltr'});
    for(let c=0;c<4;c++){E('rect',{x:TB.x+c*TB.w,y:TB.y+r*TB.h,width:TB.w,height:TB.h,fill:'none',stroke:'#cbd5e1','stroke-width':2},g);
      for(let j=0;j<4;j++){const cod=L[r]+L[c]+L[j];const t=E('text',{x:TB.x+c*TB.w+12,y:TB.y+r*TB.h+30+j*28,'font-size':24,'font-weight':700,direction:'ltr'},g);
        for(const ch of cod){const sp=E('tspan',{fill:BASE[ch]},t);sp.textContent=ch;}const sp=E('tspan',{fill:CODE[cod]==='stop'?'#dc2626':'#0f172a',dx:10},t);sp.textContent=CODE[cod];}}}
  return g;}
function lineXY(cod){const L='UCAG',r=L.indexOf(cod[0]),c=L.indexOf(cod[1]),j=L.indexOf(cod[2]);return{r,c,j,x:TB.x+c*TB.w,y:TB.y+r*TB.h+10+j*28};}
const LK=['ACC','GCC','UUA','UUC','UGA'];
REG.lookup=mk({
init(sc,a){const s=root(sc);a.cap=caption(s);a.rb=E('rect',{x:26,width:TB.x+4*TB.w-26,height:TB.h,fill:'#fde68a',stroke:'#f59e0b','stroke-width':3,rx:6},s);
  a.cb=E('rect',{y:84,width:TB.w,height:38+4*TB.h,fill:'#bae6fd',stroke:'#0284c7','stroke-width':3,rx:6},s);codonTable(s);
  a.lb=E('rect',{width:TB.w-8,height:28,fill:'none',stroke:'#ea580c','stroke-width':4,rx:6},s);
  T(s,1015,112,'הגן ב-RNA:',{size:28,w:800,fill:'#334155'});
  a.rows=LK.map((cod,k)=>{const y=162+k*92,g=E('g',null,s);[...cod].forEach((ch,m)=>mv(tile(g,ch,46,50,28),1110+m*50,y));
    T(g,1055,y+12,'←',{size:34,w:800,fill:'#64748b'});E('rect',{x:800,y:y-30,width:230,height:60,rx:14,fill:'#f8fafc',stroke:'#cbd5e1','stroke-width':2},g);
    const t=T(g,915,y+10,'?',{size:28,w:800,fill:'#94a3b8'});const hl=E('rect',{x:1080,y:y-31,width:160,height:62,rx:12,fill:'none',stroke:'#f59e0b','stroke-width':4},g);return{t,hl};});
  a.fly=E('g',null,s);E('rect',{x:-70,y:-22,width:140,height:44,rx:12,fill:'#fff7ed',stroke:'#ea580c','stroke-width':3},a.fly);a.ft=T(a.fly,0,9,'',{size:26,w:800,dir:'ltr'});},
pose0:()=>({cap:'',cur:-1,rk:0,ck:0,lk:0,fk:0,done:0}),
beats:[cap(1,'אות ראשונה = שורה, אות שנייה = עמודה, אות שלישית = השורה בתוך התא.'),
  ...LK.flatMap((cod,i)=>[cap(i+2,`קודון ${cod}: אות ראשונה ${cod[0]}, אות שנייה ${cod[1]}, אות שלישית ${cod[2]}.`),
    {st:i+2,d:0,f:p=>{p.cur=i;p.done=i;}},{st:i+2,d:.7,f:(p,k)=>{p.rk=k;}},{st:i+2,d:.7,f:(p,k)=>{p.ck=k;}},{st:i+2,d:.6,f:(p,k)=>{p.lk=k;}},
    {st:i+2,d:.9,dl:.2,f:(p,k)=>{p.fk=k;if(k>=1)p.done=i+1;}}])],
draw(a,p){a.cap(p.cap);const cod=LK[Math.max(0,p.cur)],q=lineXY(cod);
  a.rb.setAttribute('y',TB.y+q.r*TB.h);op(a.rb,p.cur<0?0:p.rk*.55);a.cb.setAttribute('x',TB.x+q.c*TB.w);op(a.cb,p.cur<0?0:p.ck*.5);
  a.lb.setAttribute('x',q.x+4);a.lb.setAttribute('y',q.y);op(a.lb,p.cur<0?0:p.lk);
  a.rows.forEach((r,k)=>{const aa=CODE[LK[k]];setLines(r.t,k<p.done?HEB[aa]+(aa==='stop'?'':' ('+aa+')'):'?',28);r.t.setAttribute('fill',k<p.done?(aa==='stop'?'#dc2626':'#0f172a'):'#94a3b8');op(r.hl,k===p.cur&&p.fk<1?1:0);});
  const aa=CODE[cod];setLines(a.ft,aa,26);const y1=162+p.cur*92;
  mv(a.fly,lerp(q.x+TB.w/2,915,p.fk),lerp(q.y+14,y1,p.fk),1,p.cur>=0&&p.lk>=1&&p.fk<1?1:0);}
});

/* =================================================================== */
/* 3. תעתוק (אחרי שקף 25): הרצף משקף 16                                */
/* =================================================================== */
const COD='ACCGCCTTATTCTGATTA',TMP='TGGCGGAATAAGACTAAT',RNA='ACCGCCUUAUUCUGAUUA';
const X0=95,STP=56;
REG.transcribe=mk({
init(sc,a){const s=root(sc);a.cap=caption(s);
  a.bb=[0,1,2].map(i=>E('polyline',{fill:'none',stroke:['#94a3b8','#94a3b8','#a78bfa'][i],'stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round'},s));
  a.c=[...COD].map(ch=>tile(s,ch,50,50,30));a.tt=[...TMP].map(ch=>tile(s,ch,50,50,30));a.r=[...RNA].map(ch=>tile(s,ch,50,50,30));
  a.pool=[...'UAGCAGUCGAUC'].map(ch=>tile(s,ch,38,38,22));
  a.hi=E('g',null,s);a.hr=[];[...COD].forEach((ch,i)=>{if(ch==='T'){a.hr.push([E('rect',{width:60,height:60,rx:12,fill:'none',stroke:'#f59e0b','stroke-width':5},a.hi),E('rect',{width:60,height:60,rx:12,fill:'none',stroke:'#f59e0b','stroke-width':5},a.hi),i]);}});
  a.lc=T(s,1160,0,'גדיל מקודד',{size:26,w:800,fill:'#334155'});a.lt=T(s,1160,0,'גדיל תבנית',{size:26,w:800,fill:'#334155'});a.lr=T(s,1160,0,'mRNA',{size:30,w:800,fill:'#7c3aed',dir:'ltr'});
  a.enz=E('g',null,s);E('ellipse',{cx:0,cy:0,rx:95,ry:190,fill:'#fde047','fill-opacity':.42,stroke:'#ca8a04','stroke-width':3},a.enz);
  T(a.enz,0,232,'אנזים',{size:28,w:800,fill:'#854d0e'});},
pose0:()=>({cap:'',ex:-200,ko:0,kc:0,rna:0,ry:390,pool:0,hi:0}),
beats:[cap(1,'זה גן ב-DNA: שני גדילים צמודים זה לזה.'),
  cap(2,'1. האנזים (RNA פולימראז) נצמד לתחילת הגן.'),{st:2,d:1.3,f:(p,k)=>{p.ex=lerp(-200,112,k);}},
  cap(3,'2. הסליל הכפול נפתח בקטע הזה.'),{st:3,d:1.6,f:(p,k)=>{p.ex=112;p.ko=k;p.pool=k;}},
  cap(4,'3. נוקלאוטידים של RNA נכנסים מול גדיל התבנית. מול A נכנס U.'),{st:4,d:6,lin:1,f:(p,k)=>{p.ex=lerp(112,1085,k);p.rna=k*18.6;p.ko=1;p.pool=1;}},
  cap(5,'4. בסוף הגן ה-mRNA משתחרר, וה-DNA נסגר בחזרה.'),{st:5,d:1,f:(p,k)=>{p.ex=lerp(1085,1450,k);}},{st:5,d:1.6,w:1,f:(p,k)=>{p.kc=k;p.ry=lerp(390,520,k);p.pool=1-k;}},
  cap(6,'5. ה-mRNA זהה לגדיל המקודד, רק עם U במקום T.'),{st:6,d:1,f:(p,k)=>{p.hi=k;}}],
draw(a,p,Tm){a.cap(p.cap);const pc=[],pt=[],pr=[];
  for(let i=0;i<18;i++){const x=X0+i*STP,f=clamp(p.ko*1.5-i/18*.5,0,1)*(1-clamp(p.kc*1.5-i/18*.5,0,1));
    const yc=lerp(250,150,f),yt=lerp(306,450,f);mv(a.c[i],x,yc);mv(a.tt[i],x,yt);pc.push(x+','+(yc-33));pt.push(x+','+(yt+33));
    const k=ease(clamp(p.rna-i,0,1)),ry=p.ry;mv(a.r[i],lerp(x+70,x,k),lerp(660,ry,k),1,k);if(k>.98)pr.push(x+','+(ry-33));
    if(i===17){a.lc.setAttribute('y',yc+9);a.lt.setAttribute('y',yt+9);a.lr.setAttribute('y',ry+10);op(a.lr,clamp(p.rna-17,0,1));}}
  a.bb[0].setAttribute('points',pc.join(' '));a.bb[1].setAttribute('points',pt.join(' '));a.bb[2].setAttribute('points',pr.join(' '));
  a.pool.forEach((g,i)=>mv(g,110+i*88+12*Math.sin(Tm*1.3+i),605+8*Math.sin(Tm*2+i*1.7),1,p.pool*.85,10*Math.sin(Tm+i)));
  mv(a.enz,p.ex,300);op(a.hi,p.hi);
  a.hr.forEach(([r1,r2,i])=>{const x=X0+i*STP;r1.setAttribute('x',x-30);r1.setAttribute('y',220);r2.setAttribute('x',x-30);r2.setAttribute('y',p.ry-30);});}
});

/* =================================================================== */
/* 4. ה-mRNA יוצא מהגרעין, פוליזום ופירוק (אחרי שקף 29)               */
/* =================================================================== */
function catmull(P,n){const out=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
  for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;out.push([.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
    .5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)]);}}out.push(P[P.length-1]);return out;}
function pathOf(P){const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
  return{P,L,len:L[L.length-1],at(s){s=clamp(s,0,this.len);let lo=0,hi=L.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(L[m]<=s)lo=m;else hi=m;}
    const k=(s-L[lo])/((L[hi]-L[lo])||1),a=P[lo],b=P[hi];return{x:lerp(a[0],b[0],k),y:lerp(a[1],b[1],k),ang:Math.atan2(b[1]-a[1],b[0]-a[0])};}};}
const NUC={x:330,y:350,r:240};
REG.export=mk({
init(sc,a){const s=root(sc);
  const inside=[[190,470],[165,380],[195,290],[270,228],[360,218],[432,258],[472,318],[522,348],[578,350]];
  const out=[];for(let x=600;x<=1230;x+=15)out.push([x,372+28*Math.sin((x-600)/70)]);
  const dense=catmull(inside,10).concat(out);a.path=pathOf(dense);let pi=0;for(let i=0;i<dense.length;i++)if(dense[i][0]>=578){pi=i;break;}a.Lp=a.path.L[pi];
  E('rect',{x:0,y:0,width:1250,height:640,fill:'#f0fdf4'},s);
  E('circle',{cx:NUC.x,cy:NUC.y,r:NUC.r+10,fill:'none',stroke:'#7c3aed','stroke-width':5},s);E('circle',{cx:NUC.x,cy:NUC.y,r:NUC.r,fill:'#f5f3ff',stroke:'#7c3aed','stroke-width':5},s);
  [0,55,-55,125,-125,180].forEach(d=>{const r=d*Math.PI/180;E('rect',{x:-9,y:-16,width:18,height:32,rx:7,fill:'#f0fdf4',stroke:'#7c3aed','stroke-width':3,transform:`translate(${NUC.x+(NUC.r+5)*Math.cos(r)} ${NUC.y+(NUC.r+5)*Math.sin(r)}) rotate(${d})`},s);});
  ['M140 300 q25 -40 50 0 t50 0 t50 0','M160 440 q25 -35 50 0 t50 0 t50 0 t50 0','M230 520 q20 -30 40 0 t40 0 t40 0','M250 170 q20 30 40 0 t40 0 t40 0']
    .forEach(d=>E('path',{d,fill:'none',stroke:'#a78bfa','stroke-width':6,opacity:.55,'stroke-linecap':'round'},s));
  T(s,330,165,'גרעין',{size:32,w:800,fill:'#5b21b6'});T(s,300,600,'DNA',{size:26,w:800,fill:'#6d28d9',dir:'ltr'});T(s,1080,600,'ציטופלסמה',{size:32,w:800,fill:'#166534'});
  a.cap=caption(s);
  a.bb=E('polyline',{fill:'none',stroke:'#0f766e','stroke-width':7,'stroke-linecap':'round','stroke-linejoin':'round'},s);
  a.seg=[];const B='AUGCCGUAUACGGAUCUAAGCUUCAGGAUCCAUG';for(let i=0;i<34;i++){const g=E('g',null,s);E('rect',{x:-5,y:2,width:10,height:20,rx:3,fill:BASE[B[i]]},g);a.seg.push(g);}
  a.rib=[0,1,2,3].map(()=>{const g=E('g',null,s);const ch=E('g',null,g);E('ellipse',{cx:0,cy:-22,rx:40,ry:26,fill:'#cbd5e1',stroke:'#475569','stroke-width':3},g);
    E('ellipse',{cx:0,cy:16,rx:36,ry:15,fill:'#e2e8f0',stroke:'#475569','stroke-width':3},g);const beads=[];for(let m=0;m<7;m++)beads.push(E('circle',{r:10,fill:PAL[(m*3)%20],stroke:'#334155','stroke-width':2},ch));return{g,ch,beads};});
  a.prot=[0,1,2,3].map(()=>{const g=E('g',null,s);for(let m=0;m<7;m++)E('circle',{cx:14*Math.cos(m*.9),cy:14*Math.sin(m*1.3),r:10,fill:PAL[(m*3)%20],stroke:'#334155','stroke-width':2},g);return g;});
  a.pore=E('g',null,s);E('path',{d:'M690 250 Q640 260 600 330',fill:'none',stroke:'#334155','stroke-width':4},a.pore);E('path',{d:'M598 336 l-4 -20 l18 8z',fill:'#334155'},a.pore);
  T(a.pore,760,245,'נקבובית בקרום הגרעין',{size:26,w:800,fill:'#334155'});
  a.lm=T(s,0,0,'mRNA',{size:28,w:800,fill:'#0f766e',dir:'ltr'});a.lr=T(s,0,0,'ריבוזום',{size:26,w:800,fill:'#334155'});a.lp=T(s,0,0,'חלבון',{size:26,w:800,fill:'#9a3412'});},
pose0:a=>({cap:'',head:a.Lp-10,po:0,rib:0,gr:0,deg:0}),
beats:[cap(1,'1. ה-mRNA נוצר בגרעין, ליד ה-DNA.'),
  cap(2,'2. ה-mRNA יוצא מהגרעין דרך נקבובית בקרום הגרעין.'),{st:2,d:.5,f:(p,k)=>{p.po=k;}},{st:2,d:3.6,w:1,f:(p,k)=>{p.head=lerp(p.head,p.head+610,k);}},
  cap(3,'3. ריבוזומים נצמדים ל-mRNA: כמה ריבוזומים מתרגמים אותו בבת אחת.'),{st:3,d:0,f:p=>{p.po=0;}},{st:3,d:2.4,lin:1,f:(p,k)=>{p.rib=k;}},{st:3,d:5,lin:1,w:1,f:(p,k)=>{p.gr=k;}},
  cap(4,'4. אחרי זמן קצר ה-mRNA מתפרק. החלבונים נשארים.'),{st:4,d:3,f:(p,k)=>{p.deg=k;}}],
draw(a,p,Tm){a.cap(p.cap);const pts=[],N=a.seg.length;
  a.seg.forEach((g,i)=>{const q=a.path.at(p.head-i*17),o=1-clamp(p.deg*1.8-(Math.min(i,N-1-i)/(N/2))*.8,0,1);
    mv(g,q.x,q.y,1,o,q.ang*180/Math.PI);if(o>.5)pts.push(q.x.toFixed(1)+','+q.y.toFixed(1));});
  a.bb.setAttribute('points',pts.join(' '));op(a.bb,1-clamp(p.deg*1.4,0,1));
  const hq=a.path.at(p.head);a.lm.setAttribute('x',Math.min(hq.x,1190));a.lm.setAttribute('y',hq.y-30);setLines(a.lm,'mRNA',28,Math.min(hq.x,1190));op(a.lm,1-p.deg);
  op(a.pore,p.po);
  a.rib.forEach((r,j)=>{const k=stg(p.rib,j,4,.25),q=a.path.at(p.head-470+j*125+p.gr*40);mv(r.g,q.x,q.y,lerp(.2,1,k),k*(1-p.deg),0);
    r.beads.forEach((b,m)=>{const on=clamp(p.gr*8-j*.6-m,0,1);b.setAttribute('cx',10*Math.sin(m*1.3+Tm*1.5+j));b.setAttribute('cy',-58-19*m);op(b,on);});op(r.ch,1-p.deg);});
  a.prot.forEach((g,j)=>{const q=a.path.at(p.head-470+j*125+40);mv(g,q.x+lerp(0,25,p.deg)+6*Math.sin(Tm+j),lerp(q.y-110,q.y-150-25*j%60,p.deg),1,p.deg>0?clamp(p.deg*2,0,1):0);});
  const q0=a.path.at(p.head-470+p.gr*40);a.lr.setAttribute('x',q0.x);a.lr.setAttribute('y',q0.y+70);op(a.lr,stg(p.rib,0,4,.25)*(1-p.deg));
  const q1=a.path.at(p.head-470+125+p.gr*40),pq=a.path.at(p.head-470+125+40);const lx=lerp(q1.x+70,pq.x+lerp(0,25,p.deg),p.deg),ly=lerp(q1.y-150,pq.y-150-25+50,p.deg);
  a.lp.setAttribute('x',lx);a.lp.setAttribute('y',ly);op(a.lp,clamp(p.gr*3-1,0,1));}
});

/* =================================================================== */
/* 5. תרגום (אחרי שקף 32, וגם שקף 36 בגרסה קטנה בלי כותרת)            */
/* =================================================================== */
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
/* 6. התא: שקפים 54, 55 (data-arg rer / golgi) ומסלול החלבון (אחרי 55) */
/* =================================================================== */
function cellDraw(g,a){
  E('ellipse',{cx:320,cy:330,rx:300,ry:290,fill:'#fefce8',stroke:'#f59e0b','stroke-width':9},g);E('ellipse',{cx:320,cy:330,rx:288,ry:278,fill:'none',stroke:'#fde68a','stroke-width':4},g);
  a.o={};const grp=n=>a.o[n]=E('g',null,g);
  const ribs=grp('rib');for(const [x,y] of [[90,300],[110,420],[160,230],[300,540],[360,600],[520,420],[560,500],[600,280],[430,80],[250,110],[200,600],[470,560]])E('circle',{cx:x,cy:y,r:5,fill:'#1e293b'},ribs);
  const mit=grp('mit');[[130,175,30],[470,505,-20]].forEach(([x,y,r])=>{const m=E('g',{transform:`translate(${x} ${y}) rotate(${r})`},mit);
    E('ellipse',{rx:60,ry:30,fill:'#bbf7d0',stroke:'#15803d','stroke-width':4},m);E('path',{d:'M-44 0 l10 -18 l10 36 l10 -36 l10 36 l10 -36 l10 36 l10 -18',fill:'none',stroke:'#15803d','stroke-width':3},m);});
  const lys=grp('lys');[[570,360],[390,585],[95,500]].forEach(([x,y])=>E('circle',{cx:x,cy:y,r:17,fill:'#fecaca',stroke:'#dc2626','stroke-width':3},lys));
  const er=grp('er');const C={x:230,y:360};for(const R of [140,165,190]){const a0=-70*Math.PI/180,a1=60*Math.PI/180;
    E('path',{d:`M${C.x+R*Math.cos(a0)} ${C.y+R*Math.sin(a0)} A${R} ${R} 0 0 1 ${C.x+R*Math.cos(a1)} ${C.y+R*Math.sin(a1)}`,fill:'none',stroke:'#60a5fa','stroke-width':15,'stroke-linecap':'round'},er);
    for(let d=-66;d<=56;d+=12){const r=d*Math.PI/180;E('circle',{cx:C.x+(R+11)*Math.cos(r),cy:C.y+(R+11)*Math.sin(r),r:4.5,fill:'#1e3a8a'},er);}}
  const gol=grp('gol');const G={x:400,y:290};for(const R of [110,130,150,170]){const a0=-80*Math.PI/180,a1=-12*Math.PI/180,w=(R-100)/70;
    E('path',{d:`M${G.x+R*Math.cos(a0)} ${G.y+R*Math.sin(a0)} A${R} ${R} 0 0 1 ${G.x+R*Math.cos(a1)} ${G.y+R*Math.sin(a1)}`,fill:'none',stroke:'#fb923c','stroke-width':14,'stroke-linecap':'round'},gol);}
  [[555,125],[590,190],[430,100]].forEach(([x,y])=>E('circle',{cx:x,cy:y,r:10,fill:'#fff7ed',stroke:'#fb923c','stroke-width':3},gol));
  const nuc=grp('nuc');E('circle',{cx:230,cy:360,r:112,fill:'none',stroke:'#7c3aed','stroke-width':4},nuc);E('circle',{cx:230,cy:360,r:104,fill:'#ede9fe',stroke:'#7c3aed','stroke-width':4},nuc);
  E('circle',{cx:215,cy:345,r:30,fill:'#c4b5fd'},nuc);}
const LABS=[['nuc','גרעין',230,425,null],['er','רשת תוך תאית',400,470,[392,410]],['gol','מערכת גולג\'י',510,60,[470,140]],['mit','מיטוכונדריה',140,100,[130,150]],
  ['lys','ליזוזומים',560,325,[570,345]],['rib','ריבוזומים',330,620,[300,545]],['cyt','ציטופלסמה',100,580,null],['mem','קרום התא',560,30,[575,70]]];
function cellLabels(s,a,tr){const g=E('g',null,s);a.lab={};LABS.forEach(([k,t,x,y,to])=>{const q=E('g',null,g);a.lab[k]=q;const X=tr(x,y);
  if(to){const P=tr(to[0],to[1]);E('line',{x1:X[0],y1:X[1]+6,x2:P[0],y2:P[1],stroke:'#334155','stroke-width':2.5},q);}
  const w=t.length*14+24;E('rect',{x:X[0]-w/2,y:X[1]-22,width:w,height:40,rx:12,fill:'#fff',stroke:'#cbd5e1','stroke-width':2,opacity:.95},q);T(q,X[0],X[1]+8,t,{size:24,w:800});});}
REG.cell=mk({
init(sc,a){const arg=sc.dataset.arg||'';a.arg=arg;const wide=arg==='path';const s=root(sc,wide?'0 0 1250 640':'0 0 640 640');
  const S=wide?.88:.9,OX=wide?20:32,OY=wide?72:28;const g=E('g',{transform:`translate(${OX} ${OY}) scale(${S})`},s);a.cg=g;cellDraw(g,a);
  a.tr=(x,y)=>[OX+S*x,OY+S*y];
  if(arg==='rer'||arg==='golgi'){const on=arg==='rer'?'er':'gol';for(const k in a.o)if(k!==on)op(a.o[k],.4);
    const glow=a.o[on].cloneNode(true);glow.setAttribute('opacity',.35);glow.querySelectorAll('path').forEach(p=>p.setAttribute('stroke-width',30));a.o[on].before(glow);}
  cellLabels(s,a,a.tr);if(arg==='rer'||arg==='golgi'){const on=arg==='rer'?'er':'gol';for(const k in a.lab)if(k!==on)op(a.lab[k],.75);
    a.lab[on].querySelector('rect').setAttribute('stroke',arg==='rer'?'#2563eb':'#ea580c');a.lab[on].querySelector('rect').setAttribute('stroke-width',4);}
  if(!wide)return;
  a.cap=caption(s);
  a.prot=E('g',null,g);for(let m=0;m<5;m++)E('circle',{cx:m*9-18,cy:4*Math.sin(m*2),r:6,fill:PAL[m*4],stroke:'#7c2d12','stroke-width':1.5},a.prot);
  a.ves=E('circle',{r:17,fill:'rgba(219,234,254,.6)',stroke:'#2563eb','stroke-width':3},g);g.appendChild(a.prot);
  a.out=E('path',{d:'',fill:'none',stroke:'#f59e0b','stroke-width':9},g);
  a.steps=[['🧬','ריבוזום על הרשת בונה חלבון.'],['🫧','שלפוחית לוקחת אותו לגולג\'י.'],['🧩','בגולג\'י החלבון מעובד.'],['📦','נארז בשלפוחית חדשה.'],['🚪','יוצא מהתא דרך הקרום.']].map(([ic,t],k)=>{
    const q=E('g',null,s),y=110+k*100;E('rect',{x:660,y,width:570,height:84,rx:18,fill:'#fff',stroke:'#cbd5e1','stroke-width':3},q);
    T(q,1190,y+54,ic,{size:34});T(q,1155,y+53,(k+1)+'. '+t,{size:27,w:700,anchor:'start'});return q;});},
pose0:()=>({cap:'',k:[0,0,0,0,0],pr:0,vs:0,vk:0,go:0,ex:0,shape:0}),
beats:[cap(1,'המסלול של חלבון שיוצא מהתא, למשל הורמון או אנזים עיכול.'),
  cap(2,'1. ריבוזום על הרשת התוך תאית המחוספסת בונה חלבון, והוא נכנס לתוך הרשת.'),{st:2,d:2.2,f:(p,k)=>{p.k[0]=1;p.pr=k;}},
  cap(3,'2. שלפוחית ננתקת מהרשת ונושאת את החלבון למערכת גולג\'י.'),{st:3,d:2.2,f:(p,k)=>{p.k[1]=1;p.pr=1;p.vs=1;p.vk=k;}},
  cap(4,'3. בגולג\'י החלבון מעובד ומקבל את הסידור המרחבי הסופי.'),{st:4,d:2.4,f:(p,k)=>{p.k[2]=1;p.pr=1;p.vk=1;p.vs=1-clamp(k*3,0,1);p.go=k;p.shape=k;}},
  cap(5,'4. החלבון נארז בשלפוחית חדשה.'),{st:5,d:1.4,f:(p,k)=>{p.k[3]=1;p.pr=1;p.vk=1;p.go=1;p.shape=1;p.vs=k;}},
  cap(6,'5. השלפוחית מתמזגת עם קרום התא, והחלבון יוצא מהתא.'),{st:6,d:2.6,f:(p,k)=>{p.k[4]=1;p.pr=1;p.vk=1;p.go=1;p.shape=1;p.vs=1;p.ex=k;}}],
draw(a,p){if(!a.cap)return;a.cap(p.cap);
  const C={x:230,y:360},arc=(R,d)=>({x:C.x+R*Math.cos(d*Math.PI/180),y:C.y+R*Math.sin(d*Math.PI/180)});
  let x,y;const r0=arc(196,0),r1=arc(165,-62),gc={x:478,y:212},gt={x:522,y:170},m={x:598,y:205},outp={x:700,y:150};
  if(p.ex>0){const k1=clamp(p.ex*1.6,0,1),k2=clamp(p.ex*1.6-.6,0,1);x=lerp(gt.x,m.x,k1)+lerp(0,outp.x-m.x,k2);y=lerp(gt.y,m.y,k1)+lerp(0,outp.y-m.y,k2);}
  else if(p.go>0){x=lerp(gc.x,gt.x,p.go);y=lerp(gc.y,gt.y,p.go);}
  else if(p.vk>0){x=lerp(r1.x,gc.x,p.vk);y=lerp(r1.y,gc.y,p.vk)-40*Math.sin(Math.PI*p.vk);}
  else{const d=lerp(0,-62,clamp(p.pr*1.4-.4,0,1)),R=lerp(196,165,clamp(p.pr*3-.3,0,1)),q=arc(R,d);x=q.x;y=q.y;}
  const pk=clamp(p.pr*3,0,1);mv(a.prot,x,y,lerp(.4,1,pk)*(1-p.shape*.15),p.pr>0?1:0,p.shape*200);
  mv(a.ves,x,y,1,p.vs*(p.ex>.62?1-clamp((p.ex-.62)*4,0,1):1));
  a.steps.forEach((q,k)=>{q.firstChild.setAttribute('stroke',p.k[k]?'#ea580c':'#cbd5e1');q.firstChild.setAttribute('fill',p.k[k]?'#fff7ed':'#fff');op(q,p.k[k]?1:.45);});}
});

/* =================================================================== */
/* 7. מנעולים על ה-DNA: התמיינות (אחרי שקף 58)                        */
/* =================================================================== */
const GENES=[['חלבוני שריר','#fee2e2','#b91c1c'],['המוגלובין','#ffe4e6','#be123c'],['חלבוני עצב','#ede9fe','#6d28d9'],['קרטין (עור)','#fef3c7','#a16207'],['אנזימי נשימה','#dcfce7','#15803d']];
const OPEN=[[0,4],[1,4],[2,4]],NAMES=['תא שריר','תא דם אדום','תא עצב'],COLX=[1035,625,215];
function lockG(p){const g=E('g',null,p);E('path',{d:'M-11 -8 v-9 a11 11 0 0 1 22 0 v9',fill:'none',stroke:'#334155','stroke-width':5},g);
  E('rect',{x:-17,y:-9,width:34,height:28,rx:6,fill:'#475569'},g);E('circle',{cx:0,cy:4,r:4,fill:'#e2e8f0'},g);return g;}
function cellShape(p,j){const g=E('g',null,p);
  if(j===0){E('rect',{x:-150,y:-42,width:300,height:84,rx:42,fill:'#fecaca',stroke:'#b91c1c','stroke-width':4},g);for(let i=-120;i<=120;i+=20)E('line',{x1:i,y1:-34,x2:i,y2:34,stroke:'#f87171','stroke-width':4},g);
    [-80,10,95].forEach(x=>E('ellipse',{cx:x,cy:0,rx:16,ry:10,fill:'#7f1d1d'},g));}
  else if(j===1){E('ellipse',{rx:85,ry:62,fill:'#dc2626',stroke:'#7f1d1d','stroke-width':4},g);E('ellipse',{rx:42,ry:28,fill:'#f87171'},g);}
  else{E('path',{d:'M-40 0 C-90 -40 -110 -70 -130 -60 M-40 0 C-90 30 -110 60 -140 50 M-30 -25 C-40 -70 -60 -90 -55 -105 M-20 30 C-30 60 -20 80 -35 100 M35 0 L150 0 M150 0 l18 -16 M150 0 l18 16 M150 0 l22 0',fill:'none',stroke:'#7c3aed','stroke-width':7,'stroke-linecap':'round'},g);
    E('circle',{r:42,fill:'#ede9fe',stroke:'#7c3aed','stroke-width':5},g);E('circle',{r:15,fill:'#7c3aed'},g);}
  return g;}
REG.locks=mk({
init(sc,a){const s=root(sc);a.cap=caption(s);a.col=COLX.map((cx,j)=>{const g=E('g',null,s);
    const stem=E('g',null,g);E('circle',{cx,cy:190,r:72,fill:'#e0f2fe',stroke:'#0369a1','stroke-width':4},stem);E('circle',{cx,cy:190,r:26,fill:'#7dd3fc',stroke:'#0369a1','stroke-width':3},stem);
    const sp=cellShape(g,j);sp.setAttribute('transform',`translate(${cx} 190)`);
    const nm=T(g,cx,300,'תא גזע',{size:28,w:800,fill:'#0f172a'});
    const bars=GENES.map(([t,bg,fg],r)=>{const q=E('g',null,g),y=338+r*56;const rc=E('rect',{x:cx-170,y,width:340,height:48,rx:12,fill:bg,stroke:fg,'stroke-width':2.5},q);
      T(q,cx+20,y+33,t,{size:24,w:800,fill:'#0f172a'});const lk=lockG(g);return{q,rc,lk,y,fg};});
    const parts=[];for(let i=0;i<6;i++)parts.push(E('circle',{r:7,fill:'#f59e0b',stroke:'#92400e','stroke-width':1.5},g));
    return{stem,sp,nm,bars,parts,cx};});},
pose0:()=>({cap:'',c:[0,0,0],sum:0}),
beats:[cap(1,'בכל התאים יש אותו DNA, ובו כל הגנים.'),
  cap(2,'1. בתא שריר "ננעלים" הגנים שלא צריך. פתוחים גני השריר.'),{st:2,d:2,f:(p,k)=>{p.c[0]=k;}},
  cap(3,'2. בתא דם אדום (בזמן שהוא נוצר) פתוח הגן של ההמוגלובין.'),{st:3,d:2,f:(p,k)=>{p.c[1]=k;}},
  cap(4,'3. בתא עצב פתוחים גנים אחרים.'),{st:4,d:2,f:(p,k)=>{p.c[2]=k;}},
  cap(5,'אותו DNA, גנים פעילים שונים ← חלבונים שונים ← תאים שונים.'),{st:5,d:1,f:(p,k)=>{p.sum=k;}}],
draw(a,p,Tm){a.cap(p.cap);a.col.forEach((c,j)=>{const k=p.c[j],kk=clamp(k*1.6-.6,0,1);
  mv(c.stem,0,0,1,1-kk);mv(c.sp,c.cx,190,lerp(.5,1,kk),kk);setLines(c.nm,kk>.5?NAMES[j]:'תא גזע',28);
  c.bars.forEach((b,r)=>{const open=OPEN[j].includes(r),lk=clamp(k*1.6-r*.12,0,1),drop=1-Math.pow(1-lk,3);
    mv(b.lk,c.cx-140,lerp(b.y-120,b.y+24,drop),1,open?0:lk);op(b.q,open?1:lerp(1,.35,lk));
    b.rc.setAttribute('stroke',open&&k>0?'#f59e0b':b.fg);b.rc.setAttribute('stroke-width',open&&k>0?(r===4?3+3*p.sum:5):2.5);});
  c.parts.forEach((pt,i)=>{const r=OPEN[j][i%2],ph=((Tm*.6+i/6)%1),y0=c.bars[r].y,x=c.cx+60-i*22;mv(pt,x+8*Math.sin(ph*6+i),lerp(y0,250,ph),1,kk*(1-ph)*.95);});});}
});

window.ANIM={REG};
})();
