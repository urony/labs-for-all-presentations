window.__deck={S:function(){return[]},cur:0,editing:false,go:function(){},next:function(){},show:function(){}};window.Deck={cleaners:[],component:function(){}};
;
/* מעבר חומרים: ליבת הציור המשותפת לרכיבים שבשקפים ולמעבדות (window.CT).
   קנבס בגודל לוגי קבוע (W×H) בחדות כפולה; לולאת אנימציה שנעצרת ב-stop(); ציורי מולקולות; הקרום החי. */
(function(){
'use strict';
const CT=window.CT=window.CT||{};
const R=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
CT.R=R;CT.clamp=clamp;CT.ease=ease;
CT.FONT="'Assist','Segoe UI',Calibri,Arial,sans-serif";
CT.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* קנבס: מחזיר {cv,ctx,W,H} */
CT.canvas=function(parent,W,H,cls){const cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;cv.className='ctcv'+(cls?' '+cls:'');
  cv.style.cssText='display:block;width:100%;height:100%';parent.appendChild(cv);const ctx=cv.getContext('2d');ctx.setTransform(2,0,0,2,0,0);return {cv,ctx,W,H};};
/* לולאה: fn(dt,t) ; מחזיר stop */
CT.loop=function(fn){let id=0,last=performance.now(),alive=true,t=0;const step=now=>{if(!alive)return;const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;t+=dt;fn(dt,t);id=requestAnimationFrame(step);};id=requestAnimationFrame(step);
  return ()=>{alive=false;cancelAnimationFrame(id);};};
/* טקסט עברי בקנבס */
CT.text=function(ctx,s,x,y,size,o){o=o||{};ctx.save();ctx.font=`${o.w||800} ${size}px ${CT.FONT}`;ctx.direction=o.ltr?'ltr':'rtl';ctx.textAlign=o.a||'center';ctx.textBaseline=o.b||'middle';
  if(o.halo){ctx.lineWidth=o.halo;ctx.strokeStyle=o.haloC||'rgba(255,255,255,.92)';ctx.lineJoin='round';ctx.strokeText(s,x,y);}
  ctx.fillStyle=o.fill||'#0f172a';ctx.fillText(s,x,y);ctx.restore();};
CT.rrect=function(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();};
CT.ball=function(ctx,x,y,r,c1,c2,stroke){const g=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=g;ctx.fill();
  if(stroke){ctx.lineWidth=1.2;ctx.strokeStyle=stroke;ctx.stroke();}};
/* כשרכיב מופיע בלחיצה (.f בלי .on): מחכים לחשיפה */
CT.whenShown=function(el,fn){const host=el.closest('.comp')||el;if(!host.classList.contains('f')||host.classList.contains('on')){fn();return ()=>{};}
  const mo=new MutationObserver(()=>{if(host.classList.contains('on')){mo.disconnect();fn();}});mo.observe(host,{attributes:true,attributeFilter:['class']});return ()=>mo.disconnect();};
/* כפתור בתוך רכיב (לא מקדם שקף) */
CT.btn=function(parent,label,fn,cls){const b=document.createElement('button');b.className='ctb'+(cls?' '+cls:'');b.innerHTML=label;b.onclick=e=>{e.stopPropagation();b.blur();fn(b);};parent.appendChild(b);return b;};

/* ---------------- מולקולות ---------------- */
/* סוגים: o2 חמצן, co2 פד"ח, h2o מים, na יון נתרן, k יון אשלגן, glu גלוקוז, aa חומצת אמינו, prot חלבון, ster הורמון סטרואידי, dye צבע */
CT.MOL={
  o2:{n:'חמצן',f:'O₂',r:7,draw(ctx,x,y,s){s=s||1;CT.ball(ctx,x-4*s,y,5.5*s,'#fca5a5','#dc2626','#7f1d1d');CT.ball(ctx,x+4*s,y,5.5*s,'#fca5a5','#dc2626','#7f1d1d');}},
  co2:{n:'פחמן דו-חמצני',f:'CO₂',r:9,draw(ctx,x,y,s){s=s||1;CT.ball(ctx,x-8*s,y,5*s,'#fca5a5','#dc2626','#7f1d1d');CT.ball(ctx,x+8*s,y,5*s,'#fca5a5','#dc2626','#7f1d1d');CT.ball(ctx,x,y,5.5*s,'#6b7280','#111827','#000');}},
  h2o:{n:'מים',f:'H₂O',r:7,draw(ctx,x,y,s){s=s||1;CT.ball(ctx,x-5*s,y+4*s,3.2*s,'#fff','#cbd5e1','#64748b');CT.ball(ctx,x+5*s,y+4*s,3.2*s,'#fff','#cbd5e1','#64748b');CT.ball(ctx,x,y,5.2*s,'#93c5fd','#2563eb','#1e3a8a');}},
  na:{n:'יון נתרן',f:'Na⁺',r:8,draw(ctx,x,y,s){s=s||1;CT.ball(ctx,x,y,7.5*s,'#d8b4fe','#7e22ce','#3b0764');CT.text(ctx,'+',x,y+.5,12*s,{fill:'#fff',ltr:true});}},
  k:{n:'יון אשלגן',f:'K⁺',r:9,draw(ctx,x,y,s){s=s||1;CT.ball(ctx,x,y,8.5*s,'#fde68a','#d97706','#78350f');CT.text(ctx,'+',x,y+.5,12*s,{fill:'#1c1917',ltr:true});}},
  glu:{n:'גלוקוז',f:'C₆H₁₂O₆',r:12,draw(ctx,x,y,s){s=s||1;ctx.save();ctx.translate(x,y);ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;ctx.lineTo(Math.cos(a)*11*s,Math.sin(a)*11*s);}ctx.closePath();
    const g=ctx.createLinearGradient(-10,-10,10,10);g.addColorStop(0,'#fbcfe8');g.addColorStop(1,'#db2777');ctx.fillStyle=g;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#831843';ctx.stroke();ctx.restore();}},
  aa:{n:'חומצת אמינו',f:'',r:9,draw(ctx,x,y,s){s=s||1;CT.rrect(ctx,x-9*s,y-6*s,18*s,12*s,5*s);ctx.fillStyle='#a3e635';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#365314';ctx.stroke();}},
  prot:{n:'חלבון',f:'',r:24,draw(ctx,x,y,s,t){s=s||1;t=t||0;ctx.save();ctx.translate(x,y);ctx.beginPath();for(let i=0;i<=20;i++){const a=i/20*Math.PI*2,rr=(20+4*Math.sin(a*3+1)+2*Math.sin(a*5))*s;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}ctx.closePath();
    const g=ctx.createRadialGradient(-6,-8,3,0,0,26*s);g.addColorStop(0,'#bef264');g.addColorStop(1,'#4d7c0f');ctx.fillStyle=g;ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle='#1a2e05';ctx.stroke();ctx.restore();}},
  ster:{n:'הורמון סטרואידי',f:'',r:12,draw(ctx,x,y,s){s=s||1;ctx.save();ctx.translate(x,y);ctx.lineWidth=2.4*s;ctx.strokeStyle='#92400e';ctx.fillStyle='#fde68a';
    const hex=(cx,cy)=>{ctx.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.lineTo(cx+Math.cos(a)*6*s,cy+Math.sin(a)*6*s);}ctx.closePath();ctx.fill();ctx.stroke();};hex(-10*s,3*s);hex(0,-3*s);hex(10*s,3*s);ctx.restore();}},
  dye:{n:'צבע',f:'',r:5,draw(ctx,x,y,s,_,col){s=s||1;CT.ball(ctx,x,y,5*s,'#fda4af',col||'#be123c');}}
};
CT.mol=(ctx,type,x,y,s,t,col)=>CT.MOL[type].draw(ctx,x,y,s,t,col);

/* ---------------- הקרום החי ----------------
   קרום אופקי סביב y0. שומנים בשתי שכבות על "משבצות" שנעות מעט; כל כמה רגעים שני שכנים מחליפים מקום (תנועה צידית).
   חלבונים שוחים לאורך הקרום ומסתירים את השומנים שמתחתם. opts: {W, y0, sp, proteins:[{k,x,w}], drift, chol, tag} */
const HEAD_R=7,TAIL=30;
CT.Membrane=function(opts){const m=this;m.o=opts;m.W=opts.W;m.y0=opts.y0;m.sp=opts.sp||17;m.t=0;
  const n=Math.ceil(m.W/m.sp)+2;m.L=[0,1].map(side=>Array.from({length:n},(_,i)=>({slot:i,x:i*m.sp-m.sp/2,ph:R(0,7),tag:false,side})));
  m.P=(opts.proteins||[]).map(p=>Object.assign({v:0,ph:R(0,7),state:0},p));
  /* פוספוליפידים צבועים (שקף 11): אחד בכל שכבה, במקום פנוי מחלבונים. הם "קופצים" לשכן כל חצי שנייה בערך, ומשאירים שובל (תוקן 6.12: קודם כמעט לא נראו) */
  m.tags=[];if(opts.tag){[[0,.28],[1,.72]].forEach(([side,f])=>{const L=m.L[side];let i=Math.floor(n*f);while(i<n-2&&m.covered(i*m.sp-m.sp/2))i++;const l=L.find(z=>z.slot===i);l.tag=true;l.dir=side?-1:1;l.tt=R(.2,.5);l.hist=[];m.tags.push(l);});}
  m.chol=(opts.chol||[]).map(x=>({x,side:Math.random()<.5?0:1,ph:R(0,7)}));
  m.swapT=0;m.drift=opts.drift!==false;m.hl=null;};
CT.Membrane.prototype.step=function(dt){const m=this;m.t+=dt;
  if(m.drift){m.swapT-=dt;if(m.swapT<0){m.swapT=R(.05,.18);const side=Math.random()<.5?0:1,L=m.L[side],i=Math.floor(R(1,L.length-2));const a=L.find(l=>l.slot===i),b=L.find(l=>l.slot===i+1);if(a&&b&&!a.tag&&!b.tag){a.slot=i+1;b.slot=i;}}
    m.tags.forEach(l=>{l.tt-=dt;if(l.tt>0)return;l.tt=R(.35,.65);if(Math.random()<.18)l.dir*=-1;const L=m.L[l.side],n=L.length;
      let j=l.slot+l.dir;while(j>0&&j<n-1&&m.covered(j*m.sp-m.sp/2))j+=l.dir;/* קופץ מעל חלבון */
      if(j<1||j>n-2){l.dir*=-1;return;}const b=L.find(z=>z.slot===j);if(b){b.slot=l.slot;l.slot=j;}});
    m.P.forEach(p=>{if(p.fixed)return;p.v+=R(-14,14)*dt;p.v*=.985;p.v=clamp(p.v,-14,14);p.x+=p.v*dt;});
    /* חלבונים לא עוברים זה דרך זה ולא יוצאים מהקצוות */
    const P=m.P.slice().sort((a,b)=>a.x-b.x);for(let i=0;i<P.length;i++){const p=P[i];const lo=p.w/2+10,hi=m.W-p.w/2-10;if(p.x<lo){p.x=lo;p.v=Math.abs(p.v);}if(p.x>hi){p.x=hi;p.v=-Math.abs(p.v);}
      if(i){const q=P[i-1],gap=(q.w+p.w)/2+26;if(p.x-q.x<gap){const d=(gap-(p.x-q.x))/2;if(!q.fixed)q.x-=d;if(!p.fixed)p.x+=d;const v=(p.v+q.v)/2;p.v=v+4;q.v=v-4;}}}
    m.chol.forEach(c=>{c.x+=Math.sin(m.t*.7+c.ph)*6*dt;});}
  m.L.forEach(L=>L.forEach(l=>{const tx=l.slot*m.sp-m.sp/2+Math.sin(m.t*2.1+l.ph)*1.6;l.x+=(tx-l.x)*Math.min(1,dt*(l.tag?9:6));}));
  m.tags.forEach(l=>{l.hist.push({x:l.x,t:m.t});while(l.hist.length&&m.t-l.hist[0].t>4)l.hist.shift();});};
CT.Membrane.prototype.covered=function(x){return this.P.some(p=>Math.abs(x-p.x)<p.w/2+4);};
CT.Membrane.prototype.draw=function(ctx){const m=this,y0=m.y0;
  /* פס פנימי עדין (אזור הזנבות) */
  ctx.fillStyle='rgba(254,243,199,.55)';ctx.fillRect(0,y0-TAIL-2,m.W,2*TAIL+4);
  /* זנבות */
  m.L.forEach((L,side)=>{const s=side?1:-1;L.forEach(l=>{if(m.covered(l.x))return;const hx=l.x,hy=y0+s*(TAIL+HEAD_R-2);
    ctx.lineWidth=2.6;ctx.lineCap='round';ctx.strokeStyle=l.tag?'#be123c':'#ca8a04';
    [-3,3].forEach((dx,j)=>{ctx.beginPath();ctx.moveTo(hx+dx,hy-s*HEAD_R);for(let k=1;k<=5;k++){const yy=hy-s*(HEAD_R+k*TAIL/5.3);ctx.lineTo(hx+dx+Math.sin(m.t*5+l.ph+k+j)*2.2*(k/5),yy);}ctx.stroke();});});});
  /* כולסטרול בין הזנבות */
  m.chol.forEach(c=>{if(m.covered(c.x))return;const s=c.side?1:-1,y=y0+s*16;ctx.save();ctx.translate(c.x,y);ctx.fillStyle='#fb923c';ctx.strokeStyle='#7c2d12';ctx.lineWidth=1.6;
    for(let i=0;i<3;i++){ctx.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;ctx.lineTo(Math.cos(a)*4.2,-s*i*7+Math.sin(a)*4.2);}ctx.closePath();ctx.fill();ctx.stroke();}ctx.restore();});
  /* ראשים */
  m.L.forEach((L,side)=>{const s=side?1:-1;L.forEach(l=>{if(m.covered(l.x)||l.tag)return;const hy=y0+s*(TAIL+HEAD_R-2);
    CT.ball(ctx,l.x,hy,HEAD_R,'#bae6fd','#0284c7','#075985');});});
  m.P.forEach(p=>CT.drawProtein(ctx,p,y0,m.t,m.hl));
  /* הפוספוליפידים הצבועים: שובל של המקומות הקודמים, הילה וראש גדול יותר, מעל הכול */
  m.tags.forEach(l=>{const s=l.side?1:-1,hy=y0+s*(TAIL+HEAD_R-2),ty=hy+s*14;ctx.save();
    l.hist.forEach((h,k)=>{if(k%3)return;const a=Math.max(0,1-(m.t-h.t)/4);ctx.globalAlpha=a*.75;ctx.fillStyle='#e11d48';ctx.beginPath();ctx.arc(h.x,ty,3.2,0,7);ctx.fill();});
    ctx.globalAlpha=1;ctx.shadowColor='rgba(225,29,72,.9)';ctx.shadowBlur=16;CT.ball(ctx,l.x,hy,HEAD_R+2.5,'#fecdd3','#e11d48','#881337');ctx.restore();});};

/* חלבונים: channel תעלה, aqua תעלת מים, carrier נשא, pump משאבה, rec קולטן, glyco גליקופרוטאין, peri חלבון היקפי */
CT.PCOL={channel:['#99f6e4','#0f766e','#134e4a'],aqua:['#bfdbfe','#1d4ed8','#1e3a8a'],carrier:['#f5d0fe','#a21caf','#581c87'],pump:['#c7d2fe','#4338ca','#1e1b4b'],
  rec:['#fed7aa','#c2410c','#7c2d12'],glyco:['#ddd6fe','#6d28d9','#2e1065'],peri:['#fecaca','#b91c1c','#450a0a']};
function blobGrad(ctx,x,y,w,h,c){const g=ctx.createLinearGradient(x-w/2,y-h/2,x+w/2,y+h/2);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);return g;}
function sugar(ctx,x,y,dir,n,t,ph){/* שרשרת סוכרים: משושים ירוקים קטנים שמתנועעים */
  let px=x,py=y;ctx.strokeStyle='#14532d';ctx.lineWidth=1.6;for(let i=0;i<n;i++){const a=-Math.PI/2*dir+Math.sin(t*1.6+ph+i)*.5+(i%2?.5:-.5);const nx=px+Math.cos(a)*11,ny=py-dir*Math.abs(Math.sin(a))*11-dir*2;
    ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(nx,ny);ctx.stroke();ctx.beginPath();for(let k=0;k<6;k++){const b=k*Math.PI/3;ctx.lineTo(nx+Math.cos(b)*5,ny+Math.sin(b)*5);}ctx.closePath();ctx.fillStyle='#86efac';ctx.fill();ctx.stroke();px=nx;py=ny;
    if(i===2){ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+12,py-dir*6);ctx.stroke();ctx.beginPath();ctx.arc(px+15,py-dir*8,4.5,0,7);ctx.fill();ctx.stroke();}}}
CT.drawProtein=function(ctx,p,y0,t,hl){const c=CT.PCOL[p.k],x=p.x,w=p.w,H=2*(TAIL+HEAD_R)+18;ctx.save();
  if(hl==='glyco'&&p.k!=='glyco')ctx.globalAlpha=.3;/* ההדגשה של הגליקופרוטאינים: שאר החלבונים מעומעמים */
  if(hl&&(hl===p.k||hl==='*')){ctx.shadowColor='rgba(250,204,21,.95)';ctx.shadowBlur=22;}
  ctx.lineWidth=2.4;ctx.strokeStyle=c[2];
  if(p.k==='channel'||p.k==='aqua'){const gw=p.k==='aqua'?7:9,lw=(w-gw)/2;[-1,1].forEach(s=>{const cx=x+s*(gw/2+lw/2);CT.rrect(ctx,cx-lw/2,y0-H/2,lw,H,lw*.45);ctx.fillStyle=blobGrad(ctx,cx,y0,lw,H,c);ctx.fill();ctx.stroke();});
    ctx.fillStyle='rgba(224,242,254,.9)';ctx.fillRect(x-gw/2+1,y0-H/2+6,gw-2,H-12);}
  else if(p.k==='carrier'){/* state 0: פתוח החוצה (למעלה), 1: פתוח פנימה */const s=p.state||0,top=y0-H/2,bot=y0+H/2;
    ctx.beginPath();const op=(1-s)*w*.34,ip=s*w*.34;ctx.moveTo(x-w/2,top+8);ctx.quadraticCurveTo(x-w/2,top,x-w/2+10,top);ctx.lineTo(x-op/2,top);ctx.lineTo(x,y0+ (s<.5?-4:4));ctx.lineTo(x+op/2,top);ctx.lineTo(x+w/2-10,top);ctx.quadraticCurveTo(x+w/2,top,x+w/2,top+8);
    ctx.lineTo(x+w/2,bot-8);ctx.quadraticCurveTo(x+w/2,bot,x+w/2-10,bot);ctx.lineTo(x+ip/2,bot);ctx.lineTo(x,y0+(s<.5?-4:4));ctx.lineTo(x-ip/2,bot);ctx.lineTo(x-w/2+10,bot);ctx.quadraticCurveTo(x-w/2,bot,x-w/2,bot-8);ctx.closePath();
    ctx.fillStyle=blobGrad(ctx,x,y0,w,H,c);ctx.fill();ctx.stroke();}
  else if(p.k==='pump'){const s=p.state||0,top=y0-H/2-6,bot=y0+H/2+6;ctx.beginPath();CT.rrect(ctx,x-w/2,top,w,bot-top,w*.32);ctx.fillStyle=blobGrad(ctx,x,y0,w,H,c);ctx.fill();ctx.stroke();
    ctx.fillStyle='rgba(224,242,254,.95)';const ph=s<.5?top:bot-(bot-top)*.55;ctx.beginPath();ctx.ellipse(x,s<.5?y0-12:y0+12,9,22,0,0,7);ctx.fill();ctx.strokeStyle=c[2];ctx.stroke();}
  else if(p.k==='rec'||p.k==='glyco'){CT.rrect(ctx,x-w/2,y0-H/2+4,w,H-8,w*.42);ctx.fillStyle=blobGrad(ctx,x,y0,w,H,c);ctx.fill();ctx.stroke();
    if(p.k==='rec'){/* "כוס" קליטה מעל הקרום */ctx.beginPath();ctx.moveTo(x-14,y0-H/2+6);ctx.lineTo(x-16,y0-H/2-22);ctx.lineTo(x-6,y0-H/2-22);ctx.lineTo(x-4,y0-H/2-8);ctx.lineTo(x+4,y0-H/2-8);ctx.lineTo(x+6,y0-H/2-22);ctx.lineTo(x+16,y0-H/2-22);ctx.lineTo(x+14,y0-H/2+6);ctx.closePath();ctx.fill();ctx.stroke();
      if(p.bound){CT.mol(ctx,'ster',x,y0-H/2-14,.8);} }
    else{ctx.shadowBlur=0;
      if(hl==='glyco'){/* שרשראות הסוכר מוגדלות, עם הילה צהובה */const bx=x,by=y0-H/2+4;ctx.save();ctx.translate(bx,by);ctx.scale(1.45,1.45);ctx.translate(-bx,-by);
        ctx.shadowColor='rgba(250,204,21,1)';ctx.shadowBlur=16;ctx.fillStyle='rgba(254,240,138,.75)';ctx.beginPath();ctx.ellipse(x+2,by-26,24,34,0,0,7);ctx.fill();ctx.shadowBlur=0;
        sugar(ctx,x-4,by,1,4,t,p.ph);sugar(ctx,x+8,by,1,3,t,p.ph+2);ctx.restore();}
      else{sugar(ctx,x-4,y0-H/2+4,1,4,t,p.ph);sugar(ctx,x+8,y0-H/2+4,1,3,t,p.ph+2);}}}
  else if(p.k==='peri'){ctx.beginPath();ctx.ellipse(x,y0+TAIL+HEAD_R+12,w/2,13,0,0,7);ctx.fillStyle=blobGrad(ctx,x,y0+40,w,26,c);ctx.fill();ctx.stroke();}
  ctx.restore();};
CT.H_MEM=2*(TAIL+HEAD_R);
})();

;
/* מעבר חומרים: הסימולציות. כל אחת: new CT.X(ctx, W, H, opts), step(dt), draw(). אין בהן טקסט שמסגיר תשובה לפני הזמן. */
(function(){
'use strict';
const CT=window.CT,R=CT.R,clamp=CT.clamp,ease=CT.ease;
const WATER_OUT='#e0f2fe',CYTO='#fef9e7';

/* ===================== 1. פוספוליפידים מתארגנים לדו-שכבה ===================== */
CT.Assemble=function(ctx,W,H){const a=this;a.ctx=ctx;a.W=W;a.H=H;a.t=0;const n=26,sp=24,y0=H/2,x0=W/2-(n/2-.5)*sp;
  a.L=[];for(let side=0;side<2;side++)for(let i=0;i<n;i++){const tx=x0+i*sp,ty=y0+(side?1:-1)*44,ta=side?Math.PI:0;
    a.L.push({tx,ty,ta,sx:R(40,W-40),sy:R(40,H-40),sa:R(0,Math.PI*2),d:R(0,1.2)+Math.abs(i-n/2)*.05,ph:R(0,7)});}
  a.dur=4.2;};
CT.Assemble.prototype.reset=function(){this.t=0;};
CT.Assemble.prototype.step=function(dt){this.t+=dt;};
CT.Assemble.prototype.draw=function(){const a=this,ctx=a.ctx;ctx.clearRect(0,0,a.W,a.H);
  const g=ctx.createLinearGradient(0,0,0,a.H);g.addColorStop(0,'#e0f2fe');g.addColorStop(1,'#dbeafe');ctx.fillStyle=g;CT.rrect(ctx,0,0,a.W,a.H,22);ctx.fill();
  const P=clamp((a.t-1.2)/a.dur,0,1);
  /* מולקולות מים קטנות ברקע */
  for(let i=0;i<46;i++){const x=(i*97.3+a.t*14*(i%3+1))%a.W,y=(i*53.7+Math.sin(a.t+i)*10)%a.H;const yy=a.H/2;if(P>.9&&Math.abs(y-yy)<58)continue;CT.mol(ctx,'h2o',x,y,.7);}
  a.L.forEach(l=>{const p=ease(clamp((P*1.6-l.d*.5),0,1));const wob=(1-p)*8*Math.sin(a.t*2+l.ph);
    const x=l.sx+(l.tx-l.sx)*p+wob,y=l.sy+(l.ty-l.sy)*p+wob*.6;let da=l.ta-l.sa;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;const ang=l.sa+da*p+(1-p)*Math.sin(a.t*1.3+l.ph)*.4;
    CT.lipid(ctx,x,y,ang,a.t+l.ph);});
};
/* פוספוליפיד בודד: ראש ושני זנבות, ang=0 הראש למעלה */
CT.lipid=function(ctx,x,y,ang,t,col){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.lineWidth=2.6;ctx.lineCap='round';ctx.strokeStyle='#ca8a04';
  [-3.5,3.5].forEach((dx,j)=>{ctx.beginPath();ctx.moveTo(dx,6);for(let k=1;k<=5;k++)ctx.lineTo(dx+Math.sin((t||0)*5+k+j)*2*(k/5),6+k*6);ctx.stroke();});
  CT.ball(ctx,0,0,8.5,col?col[0]:'#bae6fd',col?col[1]:'#0284c7',col?col[2]:'#075985');ctx.restore();};

/* ===================== 2. מעבר דרך הקרום ===================== */
/* mode: diff | channel | carrier | pump | summary | free(הגדרה במעבדה) */
/* תיקון 6.12 (אורי: "רוב הזמן לא רואים שזה עובד"): יותר מולקולות, אזור כניסה ברוחב החלבון (קודם 7 פיקסלים בלבד),
   ותנועה "חצי אקראית, חצי מכוונת": מולקולה שלא עברה לאחרונה נמשכת בעדינות אל הפתח המתאים לה (או אל הקרום, למסיסות בשומן).
   אחרי מעבר היא נעה באקראי כמה שניות. כך המעבר נטו עדיין מהריכוז הגבוה לנמוך, כי בצד הצפוף יש יותר מולקולות שמגיעות. */
const SPEED={o2:92,co2:84,h2o:96,na:84,k:80,glu:88,aa:88,prot:30,ster:64};
const LIPOSOL={o2:1,co2:1,ster:1};
const GUIDE=.5,COOL=2.6;
CT.Cross=function(ctx,W,H,mode,opt){const c=this;opt=opt||{};c.ctx=ctx;c.W=W;c.H=H;c.y0=opt.y0||H*.52;c.mode=mode;c.t=0;c.parts=[];c.events=[];c.count={in:0,out:0};c.labels=opt.labels!==false;c.counters=opt.counters!==false&&mode!=='summary';
  const P=[];const add=(k,x,w,extra)=>P.push(Object.assign({k,x,w,fixed:true},extra||{}));
  if(mode==='diff'){add('glyco',W*.22,40);add('rec',W*.78,44);}
  if(mode==='channel'){add('channel',W*.3,58);add('aqua',W*.68,52);}
  if(mode==='carrier'){add('carrier',W*.33,64);add('carrier',W*.7,64);}
  if(mode==='pump'){add('pump',W*.5,70);}
  if(mode==='summary'){add('channel',W*.36,58);add('carrier',W*.6,64);add('pump',W*.84,70);}
  if(mode==='free'){add('aqua',W*.15,50);add('channel',W*.33,58);add('carrier',W*.49,64);add('carrier',W*.64,64);add('pump',W*.84,70);}
  P.forEach(p=>{p.busy=0;p.state=p.k==='pump'?1:0;p.cargo=null;});
  c.mem=new CT.Membrane({W,y0:c.y0,sp:17,proteins:P,chol:[W*.12,W*.5,W*.92],drift:true});c.mem.hl=opt.hl||null;
  const spawn=(type,n,side)=>{for(let i=0;i<n;i++)c.add(type,side);};
  if(mode==='diff'){spawn('o2',26,'out');spawn('o2',4,'in');spawn('co2',4,'out');spawn('co2',22,'in');}
  if(mode==='channel'){spawn('na',24,'out');spawn('na',4,'in');spawn('h2o',18,'out');spawn('h2o',14,'in');}
  if(mode==='carrier'){spawn('glu',22,'out');spawn('glu',3,'in');}
  if(mode==='pump'){spawn('na',16,'out');spawn('na',18,'in');}
  if(mode==='summary'){spawn('o2',12,'out');spawn('o2',3,'in');spawn('na',12,'out');spawn('glu',12,'out');spawn('na',8,'in');}};
const M=CT.H_MEM/2+3;
CT.Cross.prototype.add=function(type,side,x){const c=this,y=side==='out'?R(14,c.y0-M-14):R(c.y0+M+14,c.H-14);const a=R(0,7),s=SPEED[type];
  const p={type,x:x!=null?x:R(14,c.W-14),y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,side,lock:null,trail:0,cool:R(0,1.2)};c.parts.push(p);return p;};
CT.Cross.prototype.clear=function(){this.parts=[];this.count={in:0,out:0};};
/* במעבדה (mode free) רק החלבון המודגש פעיל, כדי שיהיה ברור מה עובד */
CT.Cross.prototype.ok=function(q){return !this.only||q.k===this.only;};
CT.Cross.prototype.channelFor=function(p,x){/* האם יש כאן תעלה שמתאימה לחלקיק */
  return this.mem.P.find(q=>this.ok(q)&&Math.abs(x-q.x)<q.w/2+2&&((q.k==='channel'&&(p.type==='na'||p.type==='k'))||(q.k==='aqua'&&p.type==='h2o')));};
/* היעד של מולקולה: הפתח המתאים הקרוב (או נקודה על הקרום למסיסות בשומן). null = אין יעד, הליכה אקראית בלבד */
CT.Cross.prototype.target=function(p){const c=this,inside=p.y>c.y0;let best=null,bd=1e9;
  c.mem.P.forEach(q=>{if(!c.ok(q))return;let fit=false;
    if((q.k==='channel'&&(p.type==='na'||p.type==='k'))||(q.k==='aqua'&&p.type==='h2o'))fit=true;
    if(q.k==='carrier'&&(p.type==='glu'||p.type==='aa'))fit=true;/* גם כשהנשא עסוק: מחכים לידו */
    if(q.k==='pump'&&p.type==='na'&&inside)fit=true;
    if(fit){const d=Math.abs(p.x-q.x);if(d<bd){bd=d;best={x:q.x,slow:q.k==='carrier'||q.k==='pump'};}}});
  if(!best&&LIPOSOL[p.type]){let x=p.x;for(let k=0;k<8&&c.mem.covered(x);k++)x+=k%2?-40*k:40*k;best={x:clamp(x,20,c.W-20)};}
  return best;};
CT.Cross.prototype.step=function(dt){const c=this;c.t+=dt;c.mem.step(dt);const top=c.y0-M,bot=c.y0+M;
  /* נשאים ומשאבות */
  c.mem.P.forEach(q=>{if(q.k==='carrier'){if(q.cargo){q.ph2=(q.ph2||0)+dt/.6;const s=q.dir>0?q.ph2:1-q.ph2;q.state=clamp(s,0,1);const p=q.cargo;p.x=q.x;p.y=top+8+(bot-top-16)*ease(clamp(q.dir>0?q.ph2:1-q.ph2,0,1));
        if(q.ph2>=1){p.lock=null;p.side=q.dir>0?'in':'out';p.y=q.dir>0?bot+12:top-12;p.vy=(q.dir>0?1:-1)*SPEED[p.type];p.vx=R(-30,30);q.cargo=null;q.busy=.15;c.count[q.dir>0?'in':'out']++;p.trail=1.4;p.cool=COOL;}}
      else{q.busy=Math.max(0,q.busy-dt);if(q.tgt==null)q.tgt=q.state;q.flipT=(q.flipT||0)+dt;if(q.flipT>R(1.4,2.4)){q.flipT=0;q.tgt=q.state>.5?0:1;}q.state+=(q.tgt-q.state)*Math.min(1,dt*3);}}
    if(q.k==='pump'){if(q.cargo){q.ph2=(q.ph2||0)+dt;const p=q.cargo;
        if(q.ph2<.2){p.x=q.x;p.y=bot-6;}
        else if(q.ph2<.7){if(!q.atp){q.atp=1;c.events.push({k:'atp',x:q.x,y:bot+40,t:0});}q.state=1-ease(clamp((q.ph2-.2)/.5,0,1));p.x=q.x;p.y=bot-6-(bot-top-12)*ease(clamp((q.ph2-.2)/.5,0,1));}
        else{p.lock=null;p.side='out';p.y=top-12;p.vy=-SPEED[p.type];p.vx=R(-30,30);q.cargo=null;q.atp=0;q.busy=.1;c.count.out++;p.trail=1.4;p.cool=COOL*2;}}
      else{q.busy=Math.max(0,q.busy-dt);q.state=Math.min(1,q.state+dt*2.5);}}});
  c.parts.forEach(p=>{if(p.lock)return;const s=SPEED[p.type];p.cool=Math.max(0,p.cool-dt);
    const inBand=y=>y>top&&y<bot,wasIn=inBand(p.y);
    /* הליכה אקראית (התנגשויות עם מולקולות המים משנות כיוון), ובחצי מהכוח: משיכה אל הפתח המתאים */
    if(!wasIn&&Math.random()<dt*2.6){const a=R(0,7);let ux=Math.cos(a),uy=Math.sin(a);
      const tg=p.cool>0?null:c.target(p);
      /* נשא ומשאבה איטיים ומעטים: המשיכה אליהם חזקה יותר, כדי שיראו אותם עובדים */
      if(tg){const G=tg.slow?.72:GUIDE,gy=(p.y<c.y0?top-4:bot+4)-p.y,gx=tg.x-p.x,gl=Math.hypot(gx,gy)||1;ux=ux*(1-G)+gx/gl*G*1.6;uy=uy*(1-G)+gy/gl*G*1.6;const l=Math.hypot(ux,uy)||1;ux/=l;uy/=l;}
      p.vx=ux*s;p.vy=uy*s;}
    let nx=p.x+p.vx*dt,ny=p.y+p.vy*dt;
    if(nx<10||nx>c.W-10){p.vx*=-1;nx=clamp(nx,10,c.W-10);}
    if(ny<10){p.vy=Math.abs(p.vy);ny=10;}if(ny>c.H-10){p.vy=-Math.abs(p.vy);ny=c.H-10;}
    const willIn=inBand(ny);
    if(willIn&&!wasIn){/* מנסה להיכנס לקרום */
      const ch=c.channelFor(p,nx);
      const carrier=c.mem.P.find(q=>q.k==='carrier'&&c.ok(q)&&!q.cargo&&!q.busy&&Math.abs(nx-q.x)<q.w/2+16&&(p.type==='glu'||p.type==='aa'));
      const pump=c.mem.P.find(q=>q.k==='pump'&&c.ok(q)&&!q.cargo&&!q.busy&&Math.abs(nx-q.x)<q.w/2+20&&p.type==='na'&&p.y>c.y0);
      const covered=c.mem.covered(nx);
      if(ch){p.chan=ch;p.dir=p.y<c.y0?1:-1;}
      else if(carrier){carrier.cargo=p;carrier.dir=p.y<c.y0?1:-1;carrier.ph2=0;p.lock=carrier;return;}
      else if(pump){pump.cargo=p;pump.ph2=0;pump.state=1;p.lock=pump;return;}
      else if(!covered&&LIPOSOL[p.type]){p.lipo=true;p.dir=p.y<c.y0?1:-1;}
      else if(!covered&&p.type==='h2o'&&Math.random()<.16){p.lipo=true;p.dir=p.y<c.y0?1:-1;p.slowW=1;}/* מעט מים עוברים גם בין השומנים */
      else{p.vy*=-1;ny=p.y;p.cool=Math.max(p.cool,.25);}}
    if(willIn){if(p.chan){nx+=(p.chan.x-nx)*.35;p.vx=0;p.vy=p.dir*s;ny=p.y+p.vy*dt;}
      else if(p.lipo){p.vx*=.6;p.vy=p.dir*s*(p.slowW?.35:.6);nx=p.x+p.vx*dt;ny=p.y+p.vy*dt;if(c.mem.covered(nx))nx=p.x;}}
    if(wasIn&&!inBand(ny)){const side=ny<c.y0?'out':'in';if(side!==p.side){c.count[side]++;p.side=side;p.trail=1.4;p.via=p.chan?'chan':p.slowW?'lipw':'lip';p.cool=COOL;}p.chan=null;p.lipo=false;p.slowW=0;}
    p.x=nx;p.y=ny;p.trail=Math.max(0,p.trail-dt);});
  c.events.forEach(e=>e.t+=dt);c.events=c.events.filter(e=>e.t<1.6);};
CT.Cross.prototype.draw=function(){const c=this,ctx=c.ctx,W=c.W,H=c.H;ctx.clearRect(0,0,W,H);
  let g=ctx.createLinearGradient(0,0,0,c.y0);g.addColorStop(0,'#f0f9ff');g.addColorStop(1,WATER_OUT);ctx.fillStyle=g;ctx.fillRect(0,0,W,c.y0);
  g=ctx.createLinearGradient(0,c.y0,0,H);g.addColorStop(0,CYTO);g.addColorStop(1,'#fdf6dc');ctx.fillStyle=g;ctx.fillRect(0,c.y0,W,H-c.y0);
  c.mem.draw(ctx);
  c.events.forEach(e=>{if(e.k==='atp'){const a=e.t<.7?e.t/.7:1-(e.t-.7)/.9;ctx.save();ctx.globalAlpha=clamp(a,0,1);
    if(e.t<.8){CT.chip(ctx,'ATP',e.x,e.y-e.t*30,'#fef08a','#713f12');}else{CT.chip(ctx,'ADP + P',e.x+ (e.t-.8)*40,e.y-24+(e.t-.8)*40,'#fff7ed','#7c2d12');
      ctx.fillStyle='#facc15';ctx.beginPath();ctx.moveTo(e.x-10,e.y-56);ctx.lineTo(e.x+4,e.y-56);ctx.lineTo(e.x-4,e.y-40);ctx.lineTo(e.x+10,e.y-40);ctx.lineTo(e.x-12,e.y-16);ctx.lineTo(e.x-4,e.y-34);ctx.lineTo(e.x-16,e.y-34);ctx.closePath();ctx.fill();}ctx.restore();}});
  c.parts.forEach(p=>{if(p.trail>0){ctx.save();ctx.globalAlpha=p.trail*.5;ctx.beginPath();ctx.arc(p.x,p.y,16,0,7);ctx.fillStyle='#fde047';ctx.fill();ctx.restore();}CT.mol(ctx,p.type,p.x,p.y,1,c.t);});
  /* מונים: כמה עברו בכל כיוון (כדי שיהיה ברור שמשהו קורה) */
  if(c.counters&&c.parts.length){const fs=24;
    CT.chip(ctx,`נכנסו לתא: ${c.count.in}`,14+(W<520?74:84),c.y0+M+(c.H-c.y0-M)*.5,'#fff7ed','#9a3412',fs,true);
    CT.chip(ctx,`יצאו מהתא: ${c.count.out}`,14+(W<520?74:84),Math.max(64,(c.y0-M)*.62),'#eff6ff','#1e3a8a',fs,true);}
  if(c.labels){CT.text(ctx,'מחוץ לתא',W-14,22,24,{a:'right',fill:'#0c4a6e',halo:6});CT.text(ctx,'בתוך התא',W-14,H-20,24,{a:'right',fill:'#713f12',halo:6});
    const NM={channel:'תעלה',aqua:'תעלת מים',carrier:'נשא',pump:'משאבה',rec:'קולטן',glyco:'גליקופרוטאין'};
    c.mem.P.forEach(q=>{if(NM[q.k]&&c.mode!=='diff')CT.text(ctx,NM[q.k],q.x,c.y0+M+(q.k==='pump'?36:28),24,{fill:'#1e1b4b',halo:6});});}};
CT.chip=function(ctx,txt,x,y,fill,col,fs,rtl){fs=fs||22;ctx.save();ctx.font=`800 ${fs}px ${CT.FONT}`;const w=ctx.measureText(txt).width+18;CT.rrect(ctx,x-w/2,y-fs*.8,w,fs*1.6,fs*.8);ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=col;ctx.stroke();
  ctx.restore();CT.text(ctx,txt,x,y+1,fs,{fill:col,ltr:!rtl});};

/* ===================== 3. שלפוחיות: אנדוציטוזה ואקסוציטוזה ===================== */
CT.Vesicle=function(ctx,W,H,mode){const v=this;v.ctx=ctx;v.W=W;v.H=H;v.mode=mode;v.y0=H*.42;v.R=Math.min(70,H*.16);v.cx=W/2;v.t=0;v.T=10;v.reset();};
CT.Vesicle.prototype.reset=function(){const v=this;v.t=0;v.free=[];v.inside=[];
  if(v.mode==='endo'){for(let i=0;i<5;i++)v.inside.push({dx:R(-.45,.45),dy:R(-.4,.45),ph:R(0,7)});for(let i=0;i<7;i++)v.free.push({x:R(30,v.W-30),y:R(30,v.y0-40),ph:R(0,7)});v.free=v.free.filter(p=>Math.abs(p.x-v.cx)>v.R*1.4);}
  else{for(let i=0;i<5;i++)v.inside.push({dx:R(-.45,.45),dy:R(-.45,.45),ph:R(0,7)});}};
CT.Vesicle.prototype.step=function(dt){const v=this;v.t+=dt;if(v.t>v.T)v.reset();};
/* שלב: מחזיר {theta, vy (מרכז השלפוחית), detached, cap, spill} */
CT.Vesicle.prototype.state=function(){const v=this,t=v.t,R0=v.R,y0=v.y0;
  if(v.mode==='endo'){if(t<1)return {th:0,step:0};if(t<4.2){const p=ease((t-1)/3.2);return {th:p*Math.PI*.985,step:1};}
    if(t<4.8)return {th:Math.PI,step:2,det:true,cy:y0+R0+2};const p=ease(clamp((t-4.8)/2.6,0,1));return {th:Math.PI,det:true,cy:y0+R0+2+p*(v.H-y0-R0-40-R0),step:3};}
  /* אקסו: השלפוחית עולה מבפנים, מתאחה ונפתחת החוצה */
  if(t<2.6){const p=ease(t/2.6);return {det:true,th:Math.PI,cy:v.H-R0-20-p*(v.H-R0-20-(y0+R0+2)),step:0};}
  if(t<3.1)return {th:Math.PI*.985,step:1};
  if(t<6.6){const p=ease((t-3.1)/3.5);return {th:Math.PI*.985*(1-p),step:2,spill:p};}return {th:0,step:3,spill:1};};
CT.Vesicle.prototype.mpath=function(ctx,th){const v=this,R0=v.R,y0=v.y0,cx=v.cx;ctx.beginPath();ctx.moveTo(-20,y0);
  if(th<.02){ctx.lineTo(v.W+20,y0);return;}const a=R0*Math.sin(th),cy=y0-R0*Math.cos(th),f=Math.atan2(y0-cy,a);
  ctx.lineTo(cx-a,y0);ctx.arc(cx,cy,R0,Math.PI-f,f,true);ctx.lineTo(v.W+20,y0);};
CT.bilayer=function(ctx,pathFn){/* קו קרום דו-שכבתי: שורת ראשים בכל צד וזנבות באמצע */
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';pathFn();ctx.lineWidth=26;ctx.strokeStyle='#0369a1';ctx.setLineDash([.1,11]);ctx.stroke();
  pathFn();ctx.setLineDash([]);ctx.lineWidth=12;ctx.strokeStyle='#fde68a';ctx.stroke();pathFn();ctx.lineWidth=1.2;ctx.strokeStyle='#ca8a04';ctx.setLineDash([3,4]);ctx.stroke();ctx.restore();};
CT.Vesicle.prototype.draw=function(){const v=this,ctx=v.ctx,W=v.W,H=v.H,s=v.state(),R0=v.R,y0=v.y0;ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#e0f2fe';ctx.fillRect(0,0,W,y0);ctx.fillStyle=CYTO;ctx.fillRect(0,y0,W,H-y0);
  const molT=v.mode==='endo'?'prot':'glu';
  /* פנים הכיס (נוזל חוץ-תאי) */
  if(!s.det&&s.th>.02){ctx.save();v.mpath(ctx,s.th);ctx.lineTo(W+20,-20);ctx.lineTo(-20,-20);ctx.closePath();ctx.fillStyle='#e0f2fe';ctx.fill();ctx.restore();}
  if(s.det){ctx.beginPath();ctx.arc(v.cx,s.cy,R0,0,7);ctx.fillStyle=v.mode==='endo'?'#e0f2fe':'#fdf4ff';ctx.fill();}
  /* מולקולות חופשיות בחוץ */
  v.free.forEach(p=>CT.mol(ctx,molT,p.x+Math.sin(v.t+p.ph)*6,p.y+Math.cos(v.t*.8+p.ph)*5,.75,v.t));
  /* מולקולות בתוך הכיס או השלפוחית */
  const ccy=s.det?s.cy:(y0-R0*Math.cos(s.th||0));
  v.inside.forEach((p,i)=>{let x=v.cx+p.dx*R0+Math.sin(v.t*1.3+p.ph)*4,y=ccy+p.dy*R0;
    if(v.mode==='endo'&&!s.det&&s.th<1.2){y=Math.min(y,y0-14-i*6);}
    if(v.mode==='exo'&&s.spill){const sp=s.spill;y=y-sp*(150+i*30);x=x+(p.dx)*sp*260;}
    CT.mol(ctx,molT,x,y,.75,v.t);});
  /* הקרום */
  if(s.det){CT.bilayer(ctx,()=>{ctx.beginPath();ctx.moveTo(-20,y0);ctx.lineTo(W+20,y0);});CT.bilayer(ctx,()=>{ctx.beginPath();ctx.arc(v.cx,s.cy,R0,0,Math.PI*2);});}
  else CT.bilayer(ctx,()=>v.mpath(ctx,s.th));
  CT.text(ctx,'מחוץ לתא',W-14,24,24,{a:'right',fill:'#0c4a6e',halo:6});CT.text(ctx,'בתוך התא (ציטופלסמה)',W-14,H-22,24,{a:'right',fill:'#713f12',halo:6});
  };
CT.Vesicle.prototype.caption=function(){const cap=this.mode==='endo'?['הקרום שטוח. בחוץ: מולקולות גדולות.','בקרום נוצר שקע ההולך ומעמיק.','שולי השקע מתאחים וניתקים מהקרום.','נוצרה שלפוחית בתוך התא, וקרום התא מתאחה.']
    :['שלפוחית עם חומר להפרשה נעה אל הקרום.','קרום השלפוחית נוגע בקרום התא.','הקרומים מתאחים, והשלפוחית נפתחת החוצה.','החומר יצא מהתא, וקרום השלפוחית הפך לחלק מקרום התא.'];const k=this.state().step;return `${k+1}. ${cap[k]}`;};

/* ===================== 4. דיפוזיה בכלי ===================== */
/* תא אחד באזור (x,y,w,h). opts: n (חלקיקים, מתחילים בצד ימין), nL (בצד שמאל מראש), speed, r, gap (0-1, פתח במחיצה; null = בלי מחיצה), len (0-1 אורך הכלי), col */
CT.Diff=function(ctx,x,y,w,h,o){const d=this;d.ctx=ctx;d.x=x;d.y=y;d.w=w;d.h=h;d.o=o;d.reset();};
/* תיקון 6.12: (1) קצב שינוי הכיוון קבוע, ולכן חלקיק מהיר עובר מרחק גדול בין התנגשויות, וההבדל בטמפרטורה נראה בבירור
   (קודם הקצב גדל עם המהירות, וכך בטמפרטורה גבוהה כמעט לא היה יתרון). (2) המונה סופר חלקיקים שהתחילו מימין ונמצאים עכשיו משמאל
   (קודם: מספר החלקיקים משמאל פחות המספר בהתחלה, שבמפל קטן יוצא 0 גם כשחלקיקים עוברים). (3) drop: טיפה שמתפזרת. */
CT.Diff.prototype.reset=function(){const d=this,o=d.o;d.t=0;d.P=[];const L=o.len||1,bw=d.w*L,bx=d.x+d.w-bw;d.bx=bx;d.bw=bw;d.mid=bx+bw/2;
  const r=o.r||5;for(let i=0;i<o.n;i++){const a=R(0,7);let x=R(d.mid+r+4,bx+bw-r-3),y=R(d.y+r+3,d.y+d.h-r-3);
    if(o.drop){const ra=Math.sqrt(Math.random())*Math.min(46,d.h*.2),aa=R(0,7);x=bx+bw*.75+Math.cos(aa)*ra;y=d.y+d.h*.5+Math.sin(aa)*ra;}
    d.P.push({x,y,a,o:'R'});}
  for(let i=0;i<(o.nL||0);i++){const a=R(0,7);d.P.push({x:R(bx+r+3,d.mid-r-4),y:R(d.y+r+3,d.y+d.h-r-3),a,o:'L'});}
  d.W=Array.from({length:Math.round(bw*d.h/900)},()=>({x:R(bx,bx+bw),y:R(d.y,d.y+d.h),ph:R(0,7)}));
  d.crossed=0;d.hist=[];d.left=d.P.filter(p=>p.o==='R'&&p.x<d.mid).length;};
CT.Diff.prototype.step=function(dt){const d=this,o=d.o,r=o.r||5,s=o.speed||60;d.t+=dt;const x0=d.bx,x1=d.bx+d.bw,y0=d.y,y1=d.y+d.h;
  const gh=o.gap==null?null:d.h*o.gap,gy0=d.y+(d.h-(gh||0))/2,gy1=gy0+(gh||0);
  d.P.forEach(p=>{if(Math.random()<dt*3)p.a=R(0,7);let nx=p.x+Math.cos(p.a)*s*dt,ny=p.y+Math.sin(p.a)*s*dt;
    if(nx<x0+r||nx>x1-r){p.a=Math.PI-p.a;nx=clamp(nx,x0+r,x1-r);}if(ny<y0+r||ny>y1-r){p.a=-p.a;ny=clamp(ny,y0+r,y1-r);}
    if(gh!=null){const crossing=(p.x-d.mid)*(nx-d.mid)<=0||Math.abs(nx-d.mid)<r;if(crossing&&!(ny>gy0+r*.6&&ny<gy1-r*.6)){p.a=Math.PI-p.a;nx=p.x;}}
    p.x=nx;p.y=ny;});
  d.W.forEach(w=>{w.x+=Math.sin(d.t*7+w.ph)*s*.02;w.y+=Math.cos(d.t*6+w.ph)*s*.02;});
  d.left=d.P.filter(p=>p.o==='R'&&p.x<d.mid).length;};
CT.Diff.prototype.draw=function(){const d=this,ctx=d.ctx,o=d.o,x0=d.bx,y0=d.y,w=d.bw,h=d.h;
  /* הכלי */
  ctx.save();CT.rrect(ctx,x0-4,y0-4,w+8,h+8,14);ctx.fillStyle='#f8fafc';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#334155';ctx.stroke();
  ctx.beginPath();ctx.rect(x0,y0,w,h);ctx.clip();const g=ctx.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#e0f2fe');g.addColorStop(1,'#bae6fd');ctx.fillStyle=g;ctx.fillRect(x0,y0,w,h);
  d.W.forEach(p=>{ctx.fillStyle='rgba(37,99,235,.28)';ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,7);ctx.fill();});
  if(o.gap!=null){const gh=h*o.gap,gy0=y0+(h-gh)/2;ctx.fillStyle='#475569';ctx.fillRect(d.mid-3,y0,6,gy0-y0);ctx.fillRect(d.mid-3,gy0+gh,6,y0+h-gy0-gh);}
  else{ctx.setLineDash([6,8]);ctx.strokeStyle='rgba(51,65,85,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(d.mid,y0);ctx.lineTo(d.mid,y0+h);ctx.stroke();ctx.setLineDash([]);}
  const r=o.r||5;d.P.forEach(p=>{CT.ball(ctx,p.x,p.y,r,'#fda4af',o.col||'#be123c','#4c0519');});ctx.restore();};

/* ===================== 5. אוסמוזה בכלי עם קרום בררני ===================== */
CT.Osmo=function(ctx,W,H,o){const s=this;s.ctx=ctx;s.W=W;s.H=H;s.o=o||{};s.reset();};
/* תיקון 6.12: גובה התחלתי 0.5 והפרש גבהים גדול יותר, הרבה יותר מומסים, ומומסים ומים שנעים כל הזמן בתוך הנוזל.
   כך רואים בעין שהצד המרוכז "מתדלל": אותו מספר כדורים צהובים מתפזר בעמודה גבוהה יותר. משקל עמודת המים עוצר את המעבר מעט לפני שוויון מלא. */
CT.Osmo.prototype.reset=function(){const s=this,o=s.o;s.t=0;s.hL=.5;s.hR=.5;s.nL=o.nL!=null?o.nL:6;s.nR=o.nR!=null?o.nR:30;s.flow={toL:0,toR:0};s.X=[];
  s.bx=40;s.bw=s.W-80;s.by=50;s.bh=s.H-110;s.mid=s.bx+s.bw/2;
  const pt=side=>{const a=R(0,7);return {side,u:R(.06,.94),v:R(.06,.94),vu:Math.cos(a)*.16,vv:Math.sin(a)*.16,ph:R(0,7)};};
  s.sol=[];for(let i=0;i<s.nL;i++)s.sol.push(pt('L'));for(let i=0;i<s.nR;i++)s.sol.push(pt('R'));
  s.wat=[];for(let i=0;i<90;i++)s.wat.push(pt(i%2?'L':'R'));s.running=o.auto!==false;s.done=false;};
CT.Osmo.prototype.conc=function(){return {L:this.nL/(this.hL*100),R:this.nR/(this.hR*100)};};
CT.Osmo.prototype.step=function(dt){const s=this;s.t+=dt;
  /* תנועה אקראית של המומסים והמים בתוך כל צד (גם לפני פתיחת הקרום) */
  const mv=(p,sp)=>{if(Math.random()<dt*2){const a=R(0,7);p.vu=Math.cos(a)*sp;p.vv=Math.sin(a)*sp;}p.u+=p.vu*dt;p.v+=p.vv*dt;
    if(p.u<.04||p.u>.96){p.vu*=-1;p.u=clamp(p.u,.04,.96);}if(p.v<.05||p.v>.95){p.vv*=-1;p.v=clamp(p.v,.05,.95);}};
  s.sol.forEach(p=>mv(p,.2));s.wat.forEach(p=>mv(p,.35));
  if(!s.running)return;
  /* זרימה נטו לפי הפרש הריכוזים, פחות לחץ עמודת המים (הידרוסטטי) */
  const c=s.conc(),drive=(c.R-c.L)*1.25-(s.hR-s.hL)*.4;
  const net=drive*dt*.32;s.dir=drive>=0?1:-1;
  const toR=Math.max(.6,3+drive*14),toL=Math.max(.6,3-drive*14);
  s.done=Math.abs(drive)<.012;
  s.hR=clamp(s.hR+net,.15,.92);s.hL=clamp(s.hL-net,.15,.92);
  /* מולקולות מים שחוצות (להמחשה) */
  if(Math.random()<toR*dt*1.2)s.X.push({dir:1,p:0,v:R(.25,.75)});if(Math.random()<toL*dt*1.2)s.X.push({dir:-1,p:0,v:R(.25,.75)});
  s.X.forEach(x=>x.p+=dt*.9);s.flow.toR+=s.X.filter(x=>x.p>=1&&x.dir>0&&!x.c).length;s.flow.toL+=s.X.filter(x=>x.p>=1&&x.dir<0&&!x.c).length;s.X.forEach(x=>{if(x.p>=1)x.c=1;});s.X=s.X.filter(x=>x.p<1);};
CT.Osmo.prototype.draw=function(){const s=this,ctx=s.ctx,W=s.W,H=s.H,bx=s.bx,by=s.by,bw=s.bw,bh=s.bh,mid=s.mid;ctx.clearRect(0,0,W,H);
  const half=bw/2-6,lx=bx,rx=mid+6,yb=by+bh;const yL=yb-bh*s.hL,yR=yb-bh*s.hR;
  const water=(x,y,w)=>{const g=ctx.createLinearGradient(0,y,0,yb);g.addColorStop(0,'#bae6fd');g.addColorStop(1,'#7dd3fc');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,yb);ctx.lineTo(x,y);
    for(let k=0;k<=20;k++)ctx.lineTo(x+w*k/20,y+Math.sin(s.t*2+k)*1.6);ctx.lineTo(x+w,yb);ctx.closePath();ctx.fill();};
  water(lx,yL,half);water(rx,yR,half);
  /* מולקולות מים ומומסים */
  s.wat.forEach(p=>{const x=(p.side==='L'?lx:rx)+p.u*half,top=p.side==='L'?yL:yR,y=top+6+p.v*(yb-top-12);CT.mol(ctx,'h2o',x,y,.6);});
  s.sol.forEach(p=>{const x=(p.side==='L'?lx:rx)+p.u*half,top=p.side==='L'?yL:yR,y=top+10+p.v*(yb-top-20);CT.ball(ctx,x,y,8,'#fde68a','#d97706','#78350f');});
  /* מולקולות שחוצות את הקרום */
  s.X.forEach(x=>{const yy=yb-Math.min(s.hL,s.hR)*bh*x.v;CT.mol(ctx,'h2o',mid+(x.p-.5)*70*x.dir,yy,.75);});
  /* הכלי והקרום */
  ctx.lineWidth=5;ctx.strokeStyle='#334155';ctx.beginPath();ctx.moveTo(bx-6,by-10);ctx.lineTo(bx-6,yb+6);ctx.lineTo(bx+bw+6,yb+6);ctx.lineTo(bx+bw+6,by-10);ctx.stroke();
  ctx.save();ctx.setLineDash([10,6]);ctx.lineWidth=6;ctx.strokeStyle='#7c3aed';ctx.beginPath();ctx.moveTo(mid,by-10);ctx.lineTo(mid,yb+6);ctx.stroke();ctx.restore();
  /* קו גובה המים ההתחלתי */
  const y62=yb-bh*.5;ctx.save();ctx.setLineDash([4,6]);ctx.strokeStyle='#475569';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(bx,y62);ctx.lineTo(bx+bw,y62);ctx.stroke();ctx.restore();
  CT.text(ctx,'קרום בררני',mid,by-26,24,{fill:'#5b21b6',halo:6});
  const c=s.conc();const lab=(v,o)=>v>o+.001?'מרוכזת יותר':v<o-.001?'דלילה יותר':'ריכוז שווה';
  CT.text(ctx,lab(c.R,c.L),rx+half/2,yb+30,24,{fill:'#0f172a'});CT.text(ctx,lab(c.L,c.R),lx+half/2,yb+30,24,{fill:'#0f172a'});
  /* חץ הזרימה נטו: מהדלילה למרוכזת */
  if(s.running&&!s.done&&s.t>.6){const y=yb-Math.min(s.hL,s.hR)*bh*.5,d=s.dir||1;ctx.save();ctx.globalAlpha=.9;ctx.strokeStyle='#0369a1';ctx.fillStyle='#0369a1';ctx.lineWidth=9;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(mid-70*d,y);ctx.lineTo(mid+52*d,y);ctx.stroke();ctx.beginPath();ctx.moveTo(mid+74*d,y);ctx.lineTo(mid+46*d,y-18);ctx.lineTo(mid+46*d,y+18);ctx.closePath();ctx.fill();ctx.restore();
    CT.text(ctx,'מים',mid,y-30,24,{fill:'#075985',halo:6});}};

/* ===================== 6. תא בתמיסה: תא דם אדום ותא צמח ===================== */
/* sol: hypo | iso | hyper. v: נפח יחסי של התא (או הפרוטופלסט) */
const TARGET={rbc:{hypo:1.45,iso:1,hyper:.66},plant:{hypo:1,iso:.93,hyper:.6}};
CT.CellSol=function(ctx,x,y,w,h,cell,sol){const c=this;c.ctx=ctx;c.x=x;c.y=y;c.w=w;c.h=h;c.cell=cell;c.sol=sol;c.t=0;c.v=1;c.burst=0;c.hold=0;c.WM=[];
  c.out=[];c.inn=[];c.setSol(sol,true);
  for(let i=0;i<14;i++)c.inn.push({a:R(0,7),r:R(.1,.82),ph:R(0,7)});};
CT.CellSol.prototype.setSol=function(sol,instant){const c=this;c.sol=sol;const n={hypo:3,iso:14,hyper:34}[sol];c.out=[];for(let i=0;i<n;i++)c.out.push({u:R(.03,.97),v:R(.03,.97),ph:R(0,7)});
  if(instant){c.v=c.cell==='plant'&&sol!=='hyper'?TARGET.plant[sol]:1;}c.hold=0;};
CT.CellSol.prototype.step=function(dt){const c=this;c.t+=dt;if(c.burst){c.burst+=dt;return;}
  const tg=TARGET[c.cell][c.sol],dv=(tg-c.v);c.v+=dv*Math.min(1,dt*.55);
  /* מולקולות מים שחוצות את הקרום בכיוון הזרימה נטו */
  const flow=Math.abs(dv)>.01?Math.sign(dv):0;
  if(Math.random()<dt*(flow?7:2.5)){c.WM.push({a:R(0,7),p:0,dir:flow||(Math.random()<.5?1:-1)});}
  c.WM.forEach(m=>m.p+=dt*.8);c.WM=c.WM.filter(m=>m.p<1);
  if(c.cell==='rbc'&&c.sol==='hypo'&&c.v>1.42){c.hold+=dt;if(c.hold>.6)c.burst=.001;}};
CT.CellSol.prototype.draw=function(){const c=this,ctx=c.ctx,cx=c.x+c.w/2,cy=c.y+c.h/2;ctx.save();CT.rrect(ctx,c.x,c.y,c.w,c.h,18);ctx.fillStyle='#f0f9ff';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#94a3b8';ctx.stroke();ctx.clip();
  /* מומסים בתמיסה */
  c.out.forEach(p=>{CT.ball(ctx,c.x+p.u*c.w+Math.sin(c.t+p.ph)*3,c.y+p.v*c.h+Math.cos(c.t+p.ph)*3,4.2,'#fde68a','#d97706');});
  const base=Math.min(c.w,c.h)*(c.cell==='rbc'?.26:.4);
  if(c.cell==='rbc')drawRBC(c,ctx,cx,cy,base);else drawPlant(c,ctx,cx,cy,base);
  ctx.restore();};
function drawRBC(c,ctx,cx,cy,base){const r=base*c.v;
  if(c.burst){const b=Math.min(1,c.burst/1.4);/* קרום קרוע ותוכן שדולף */
    for(let i=0;i<70;i++){const a=i*2.4,d=r*(.2+.9*((i*37)%100)/100)+b*r*1.2*((i*13)%10)/10;CT.ball(ctx,cx+Math.cos(a)*d,cy+Math.sin(a)*d,3,'#fca5a5','#dc2626');}
    ctx.lineWidth=4;ctx.strokeStyle='#991b1b';for(let k=0;k<6;k++){const a0=k*Math.PI/3+.2,sp=1+b*.5;ctx.beginPath();ctx.arc(cx+Math.cos(a0+.4)*b*18,cy+Math.sin(a0+.4)*b*18,r*sp,a0,a0+.7);ctx.stroke();}
    CT.text(ctx,'התא התפוצץ',cx,c.y+c.h-24,24,{fill:'#7f1d1d',halo:7});return;}
  const cren=c.v<.95?(1-c.v)*2.4:0;ctx.beginPath();for(let i=0;i<=72;i++){const a=i/72*Math.PI*2,rr=r*(1+cren*.09*Math.sin(a*14+c.t*.5));ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}ctx.closePath();
  const g=ctx.createRadialGradient(cx,cy,r*.15,cx,cy,r);const bi=clamp((1.35-c.v)/.35,0,1);/* מתנפח: השקע במרכז נעלם */
  g.addColorStop(0,bi>.2?'#fca5a5':'#ef4444');g.addColorStop(.55,'#ef4444');g.addColorStop(1,'#b91c1c');ctx.fillStyle=g;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#7f1d1d';ctx.stroke();
  c.WM.forEach(m=>{const d=m.dir>0?r*(1.5-m.p*.7):r*(.8+m.p*.7);CT.mol(ctx,'h2o',cx+Math.cos(m.a)*d,cy+Math.sin(m.a)*d,.8);});}
function drawPlant(c,ctx,cx,cy,base){const ww=base*2.1,hh=base*1.55,turg=c.sol==='hypo'?clamp((c.v-.95)/.05,0,1):0;const bul=turg*6;
  /* דופן */
  ctx.beginPath();ctx.moveTo(cx-ww/2,cy-hh/2);ctx.quadraticCurveTo(cx,cy-hh/2-bul,cx+ww/2,cy-hh/2);ctx.quadraticCurveTo(cx+ww/2+bul,cy,cx+ww/2,cy+hh/2);ctx.quadraticCurveTo(cx,cy+hh/2+bul,cx-ww/2,cy+hh/2);ctx.quadraticCurveTo(cx-ww/2-bul,cy,cx-ww/2,cy-hh/2);ctx.closePath();
  ctx.fillStyle='#f0f9ff';ctx.fill();ctx.lineWidth=12;ctx.strokeStyle='#65a30d';ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#365314';ctx.stroke();
  /* פרוטופלסט */
  const k=c.v,pw=(ww-14)*k,ph=(hh-14)*(c.v<.9?k*1.05:k),rr=Math.min(pw,ph)*(c.v<.9?.42:.14);
  CT.rrect(ctx,cx-pw/2,cy-ph/2,pw,ph,rr);ctx.fillStyle='#ecfccb';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#3f6212';ctx.stroke();
  /* חלולית */
  const vk=clamp((c.v-.5)/.5,.15,1),vw=pw*.74*vk,vh=ph*.7*vk;ctx.beginPath();ctx.ellipse(cx,cy,vw/2,vh/2,0,0,7);ctx.fillStyle='#bfdbfe';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#1d4ed8';ctx.stroke();
  /* גרעין וכלורופלסטים */
  CT.ball(ctx,cx+pw*.36,cy-ph*.28,Math.max(5,ph*.1),'#e9d5ff','#7e22ce');
  for(let i=0;i<6;i++){const a=i*1.05+.4,ex=cx+Math.cos(a)*pw*.43,ey=cy+Math.sin(a)*ph*.4;ctx.beginPath();ctx.ellipse(ex,ey,7,4,a,0,7);ctx.fillStyle='#16a34a';ctx.fill();}
  /* מומסים בחלולית (מתקרבים כשהיא קטנה) */
  c.inn.forEach(p=>CT.ball(ctx,cx+Math.cos(p.a)*p.r*vw/2,cy+Math.sin(p.a)*p.r*vh/2,3.6,'#fde68a','#d97706'));
  if(turg>.6){ctx.save();ctx.globalAlpha=(turg-.6)*2.5;ctx.strokeStyle='#be123c';ctx.fillStyle='#be123c';ctx.lineWidth=3;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const x1=cx+dx*(pw/2-26),y1=cy+dy*(ph/2-22),x2=cx+dx*(pw/2-4),y2=cy+dy*(ph/2-3);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
    ctx.beginPath();ctx.arc(x2,y2,4,0,7);ctx.fill();});ctx.restore();}
  c.WM.forEach(m=>{const ex=Math.cos(m.a),ey=Math.sin(m.a),dd=m.dir>0?1.25-m.p*.6:.65+m.p*.6;CT.mol(ctx,'h2o',cx+ex*pw/2*dd,cy+ey*ph/2*dd,.75);});}
})();

;
window.KIT={"labsUrl": "https://urony.github.io/labs-for-all-presentations/cell-transport", "labsLive": ["cells", "diffusion", "membrane", "osmosis", "sortpath"], "title": "מעבר חומרים אל התא וממנו", "stations": [{"name": "מבנה הקרום", "icon": "🧱", "color": "#0369a1"}, {"name": "דרכי מעבר", "icon": "🚪", "color": "#7e22ce"}, {"name": "דיפוזיה", "icon": "🎈", "color": "#b45309"}, {"name": "אוסמוזה", "icon": "💧", "color": "#0e7490"}, {"name": "מהבגרות באהבה", "icon": "🎓", "color": "#be123c"}], "glossary": [["קרום התא", "Cell membrane", "המעטפת הדקה של התא: דו-שכבה של פוספוליפידים ובה חלבונים, סוכרים וכולסטרול. היא בררנית.", ["הקרום", "קרום", "ממברנה", "הממברנה"]], ["פוספוליפיד", "Phospholipid", "אבן הבניין של הקרום: \"ראש\" הידרופילי ושני \"זנבות\" הידרופוביים.", ["פוספוליפידים", "הפוספוליפידים"]], ["הידרופילי", "Hydrophilic", "אוהב מים: מסיס במים.", ["הידרופיליים", "ההידרופיליים"]], ["הידרופובי", "Hydrophobic", "שונא מים: אינו מסיס במים.", ["הידרופוביים", "ההידרופוביים"]], ["בררני", "Selective", "מאפשר מעבר רק של חלק מהחומרים (נקרא גם סלקטיבי).", ["בררנית", "סלקטיבי"]], ["גליקופרוטאין", "Glycoprotein", "חלבון שקשורים אליו סוכרים, ופונה החוצה. משמש כ\"תעודת זהות\" של התא.", ["גליקופרוטאינים", "הגליקופרוטאינים"]], ["כולסטרול", "Cholesterol", "מולקולה שומנית בקרום שמסייעת לייצב אותו.", []], ["קולטן", "Receptor", "חלבון שקושר מולקולה מסוימת (כמו הורמון), משנה צורה, וגורם לתגובה בתוך התא (רצפטור).", ["קולטנים", "רצפטור", "רצפטורים"]], ["דיפוזיה", "Diffusion", "תנועה של חומר מריכוז גבוה לריכוז נמוך, בלי השקעת אנרגיה.", ["הדיפוזיה"]], ["דיפוזיה מזורזת", "Facilitated diffusion", "דיפוזיה בעזרת חלבון מעבר (תעלה או נשא), בלי השקעת אנרגיה.", []], ["תעלה", "Channel", "חלבון מעבר שיש בו חלל צר מעין צינור. דרכו עוברים יונים או מים.", ["תעלות", "התעלה"]], ["נשא", "Carrier", "חלבון מעבר שהחומר נקשר אליו, והוא משנה צורה ומעביר אותו לצד השני.", ["נשאים", "הנשא"]], ["משאבה", "Pump", "חלבון מעבר שמעביר חומר נגד מפל הריכוזים, ומשקיע בזה אנרגיה (ATP).", ["משאבות", "המשאבה", "המשאבות"]], ["העברה סבילה", "Passive transport", "מעבר עם מפל הריכוזים, בלי השקעת אנרגיה.", []], ["העברה פעילה", "Active transport", "מעבר נגד מפל הריכוזים, עם השקעת אנרגיה.", []], ["אנדוציטוזה", "Endocytosis", "קליטת חומרים גדולים לתוך התא בשלפוחית שנוצרת מהקרום.", []], ["אקסוציטוזה", "Exocytosis", "הפרשת חומרים אל מחוץ לתא: שלפוחית מתאחה עם הקרום ונפתחת החוצה.", []], ["אוסמוזה", "Osmosis", "מעבר של מים דרך קרום בררני מתמיסה דלילה לתמיסה מרוכזת.", ["האוסמוזה"]], ["היפרטונית", "Hypertonic", "תמיסה שריכוז המומסים בה גבוה מבתמיסה הצמודה אליה.", ["היפרטוני"]], ["היפוטונית", "Hypotonic", "תמיסה שריכוז המומסים בה נמוך מבתמיסה הצמודה אליה.", ["היפוטוני", "היפוטוניים"]], ["איזוטונית", "Isotonic", "תמיסה שריכוז המומסים בה שווה לריכוז בתמיסה הצמודה אליה.", ["איזוטוני"]], ["טורגור", "Turgor", "הלחץ של תוכן תא הצמח על הדופן, כשהתא מלא במים.", ["טורגר"]], ["פלסמוליזה", "Plasmolysis", "התכווצות תוכן תא הצמח והתרחקותו מהדופן, כשמים יוצאים ממנו.", []]]};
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
  if(sb){e.stopPropagation();if(editing())return;sb.classList.remove('open');
    const btn=sb.closest('section').querySelector(`.storybtn[data-story="${sb.dataset.story}"]`);if(btn)btn.textContent=btn.dataset.label;return;}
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
  const w=f.offsetWidth,h=f.offsetHeight,k=Math.min(1260/w,676/h);
  const c=f.cloneNode(true);c.classList.remove('free','zoomable','f','up','zoom','on');c.removeAttribute('data-o');c.removeAttribute('data-mk');
  c.style.cssText=`position:relative;left:auto;top:auto;width:${w}px;height:${h}px;transform:scale(${k});transform-origin:center`;
  const box=document.createElement('div');box.className='zb';box.style.cssText=`width:${w*k}px;height:${h*k}px`;box.appendChild(c);
  z.appendChild(box);z.insertAdjacentHTML('beforeend','<p>לחיצה בכל מקום מקטינה בחזרה.</p>');
  z.onclick=ev=>{ev.stopPropagation();z.remove();};stage.appendChild(z);},true);
window.addEventListener('keydown',e=>{if(document.getElementById('tzoom')&&['Escape','ArrowLeft','ArrowRight',' ','PageDown','PageUp','Enter'].includes(e.key)){closeZoom();e.preventDefault();e.stopImmediatePropagation();}},true);
stage.addEventListener('deck:slide',closeZoom);
})();

/* חלונית ההסבר אחרי חשיפה: מתחת לשאלה ולתשובות, ולא עליהן (כלל 58). אם צריך, השאלה מתכווצת, לא מתחת ל-24px (כלל 20). */
(function(){
  function place(s){const z=s.querySelector('.qz'),x=s.querySelector('.xp.qx');if(!z||!x)return;
    if(!s.classList.contains('revealed')){z.style.removeProperty('--fs');x.style.removeProperty('top');x.style.removeProperty('max-height');x.style.removeProperty('--xf');return;}
    let fs=29;z.style.setProperty('--fs',fs+'px','important');const bottom=()=>z.offsetTop+z.offsetHeight;
    while(fs>24&&bottom()>452){fs-=1;z.style.setProperty('--fs',fs+'px','important');}
    const top=Math.max(384,bottom()+10);x.style.setProperty('top',top+'px','important');x.style.setProperty('max-height',(712-top)+'px','important');
    let xf=27;x.style.setProperty('--xf',xf+'px','important');const t=x.querySelector('.xt');
    while(xf>24&&t&&t.scrollHeight>t.clientHeight+1){xf-=1;x.style.setProperty('--xf',xf+'px','important');}}
  const root=document.getElementById('stage')||document.body;
  new MutationObserver(ms=>ms.forEach(m=>{const s=m.target;if(s.matches&&s.matches('section.slide'))place(s);})).observe(root,{attributes:true,attributeFilter:['class'],subtree:true});
})();

/* שקף 76 (סבב 1, אורי 6.12.2026): אחרי החשיפה, תנועת המים בין תא א׳, ב׳ ו-ג׳ בתוך האיור עצמו.
   עובי החץ ומספר הטיפות לפי הפרש הריכוזים: א׳←ג׳ (5% מול 25%) הכי הרבה, א׳←ב׳ וב׳←ג׳ פחות. */
(function(){
  const stage=document.getElementById('stage');if(!stage)return;
  const FLOWS=[{a:[214,214],b:[140,214],w:16,rate:5.2},{a:[214,118],b:[144,118],w:7,rate:1.8},{a:[156,128],b:[156,194],w:7,rate:1.8}];
  function start(s){const art=s.querySelector('.art3');if(!art||art.querySelector('canvas.wflow'))return;
    const W=360,H=320,dpr=Math.min(2,window.devicePixelRatio||1),cv=document.createElement('canvas');cv.className='wflow';cv.dataset.runtime='1';
    cv.width=W*dpr;cv.height=H*dpr;cv.style.cssText=`position:absolute;left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;z-index:3`;art.appendChild(cv);
    const ctx=cv.getContext('2d');ctx.scale(dpr,dpr);const drops=[];let last=performance.now(),acc=FLOWS.map(()=>0),raf;
    function arrow(f,al){const[x1,y1]=f.a,[x2,y2]=f.b,ang=Math.atan2(y2-y1,x2-x1),hl=f.w*1.6+8;ctx.save();ctx.globalAlpha=al;ctx.lineCap='round';
      const ex=x2-Math.cos(ang)*hl*.8,ey=y2-Math.sin(ang)*hl*.8;
      ctx.strokeStyle='#fff';ctx.lineWidth=f.w+6;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(ex,ey);ctx.stroke();
      ctx.strokeStyle='#1d4ed8';ctx.lineWidth=f.w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(ex,ey);ctx.stroke();
      ctx.translate(x2,y2);ctx.rotate(ang);ctx.fillStyle='#1d4ed8';ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-hl,-hl*.62);ctx.lineTo(-hl,hl*.62);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();}
    function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;ctx.clearRect(0,0,W,H);
      FLOWS.forEach((f,i)=>{acc[i]+=dt*f.rate;while(acc[i]>=1){acc[i]-=1;drops.push({f,p:0,o:(Math.random()-.5)*f.w*1.4});}});
      const pulse=.75+.25*Math.sin(now/300);FLOWS.forEach(f=>arrow(f,pulse));
      for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.p+=dt*.75;if(d.p>1){drops.splice(i,1);continue;}
        const[x1,y1]=d.f.a,[x2,y2]=d.f.b,ang=Math.atan2(y2-y1,x2-x1),x=x1+(x2-x1)*d.p-Math.sin(ang)*d.o,y=y1+(y2-y1)*d.p+Math.cos(ang)*d.o;
        ctx.globalAlpha=Math.min(1,d.p*5,(1-d.p)*5);ctx.fillStyle='#7dd3fc';ctx.strokeStyle='#075985';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,4.5,0,7);ctx.fill();ctx.stroke();}
      ctx.globalAlpha=1;raf=requestAnimationFrame(frame);}
    raf=requestAnimationFrame(frame);cv._stop=()=>cancelAnimationFrame(raf);}
  function stop(s){s.querySelectorAll('canvas.wflow').forEach(c=>{c._stop&&c._stop();c.remove();});}
  const upd=s=>s.classList.contains('revealed')?start(s):stop(s);
  new MutationObserver(ms=>ms.forEach(m=>{const s=m.target;if(s.matches&&s.matches('section.slide[data-src="s76"]'))upd(s);})).observe(stage,{attributes:true,attributeFilter:['class'],subtree:true});
})();

/* סרטון בלולאה מהמקור (שקף 10): מתנגן רק כשהשקף שלו מוצג, ונעצר כשעוברים שקף (בלי autoplay) */
(function(){
  const stage=document.getElementById('stage');if(!stage)return;
  const sync=cur=>stage.querySelectorAll('video.loopv').forEach(v=>{if(cur&&cur.contains(v)){v.muted=true;const p=v.play();if(p&&p.catch)p.catch(()=>{});}else v.pause();});
  stage.addEventListener('deck:slide',e=>sync(e.detail&&e.detail.slide));
  setTimeout(()=>sync(stage.querySelector('section.slide.active')),300);
})();

;
/* מעבר חומרים אל התא וממנו: מעבדות (5.12.2026).
   מעבדה מרכזית: מי עובר ואיך? (membrane). מעבדות: מיון (sortpath), דיפוזיה (diffusion), אוסמוזה (osmosis), תא בתמיסה (cells), שלפוחיות (vesicles).
   כללים: שום דבר לא מסומן מראש; ניבוי לפני תוצאה; טעות = "לא נכון" וניסיון נוסף בלי לגלות; הבחירה משנה את התוצאה;
   הקליקר מתקדם בשלבים (כפתורי .go), ובסוף המסלול סוגר וממשיך. כתב 24px ומעלה. הציור: window.CT (ct_core.js, ct_sims.js). */
(function(){
'use strict';
if(!window.Kit||!window.CT)return;
const CT=window.CT;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
/* ניבוי: אפשרויות מעורבבות; טעות -> "לא נכון" וניסיון נוסף, בלי לגלות. opts=[{t, ok, why}] */
function ask(api,parent,q,opts,onOk,onAny){const w=api.el('div','pred');w.innerHTML=`<div class="pq">🤔 ${q}</div>`;const row=api.el('div','popts'),fb=api.el('div','pfb');w.append(row,fb);
  shuffle(opts).forEach(o=>{const b=api.el('button','b',o.t);b.onclick=e=>{e.stopPropagation();b.blur();if(b.disabled)return;if(onAny)onAny(o);
    if(o.ok){row.querySelectorAll('.b').forEach(x=>{x.disabled=true;if(x!==b)x.style.display='none';});b.classList.add('ok');w.classList.add('done');fb.innerHTML='✅ נכון. '+(o.why||'');fb.className='pfb in ok';if(onOk)onOk();}
    else{b.disabled=true;b.classList.add('no');fb.innerHTML='❌ לא נכון. '+(o.whyNo||'')+' נסו שוב.';fb.className='pfb in no';}};row.appendChild(b);});
  parent.appendChild(w);return w;}
function hold(api,ms){api.busyUntil=Math.max(api.busyUntil||0,performance.now()+ms);}
function goBtn(api,parent,label,fn,ms){const b=api.btn(parent,label,()=>{if(b.disabled)return;b.disabled=true;b.dataset.used=1;hold(api,ms||1200);fn();},'go');return b;}
function choice(api,parent,label,items,onPick){const row=api.el('div','chrow');row.innerHTML=label?`<span class="cl">${label}</span>`:'';parent.appendChild(row);
  const bs=items.map(it=>{const b=api.btn(row,it.t,()=>{if(b.disabled)return;bs.forEach(x=>x.classList.toggle('on',x===b));onPick(it.v,b);});b.dataset.v=it.v;return b;});
  return {set(v){bs.forEach(x=>x.classList.toggle('on',x.dataset.v===v));},row,bs};}
function slider(api,parent,label,min,max,step,val,fmt,on){const l=api.el('label','sl');l.innerHTML=`<span class="sll">${label}: <b></b></span>`;const i=document.createElement('input');i.type='range';i.min=min;i.max=max;i.step=step;i.value=val;
  const sh=()=>{l.querySelector('b').innerHTML=fmt(+i.value);};i.oninput=()=>{sh();on(+i.value);};i.onclick=e=>e.stopPropagation();l.appendChild(i);parent.appendChild(l);sh();return i;}
function cv(api,main,W,H){const c=CT.canvas(main,W,H,'labcv');c.cv.style.height='auto';return c;}
{const kl=document.getElementById('klab');if(kl)new MutationObserver(ms=>{if(ms.every(m=>m.target.closest&&m.target.closest('.main')))return;const sd=kl.querySelector('.side');if(sd&&sd.scrollHeight>sd.clientHeight)sd.scrollTop=sd.scrollHeight;}).observe(kl,{childList:true,subtree:true});}

/* ============================ 1. מי עובר ואיך? (מעבדה מרכזית) ============================ */
const WAYS={lip:{t:'🫧 ישירות דרך שכבת השומנים'},chan:{t:'🚪 דרך תעלה'},car:{t:'🔄 בעזרת נשא'},pump:{t:'⚡ במשאבה (עם אנרגיה)'},ves:{t:'🫙 בשלפוחית'}};
const SUBS=[
  {k:'o2',n:'חמצן (O₂)',d:'מולקולה קטנה ולא טעונה. ריכוזה גבוה מחוץ לתא.',ok:'lip',why:'חמצן קטן ולא טעון, ולכן עובר ישירות בין השומנים, מהריכוז הגבוה לנמוך.',spawn:[['o2',26,'out'],['o2',3,'in']]},
  {k:'h2o',n:'מים (H₂O)',d:'מולקולה קטנה אבל קוטבית (פולרית).',ok:'chan',why:'מים קוטביים, ולכן עוברים בעיקר דרך תעלות מים. מעט מהם עוברים גם בין השומנים.',spawn:[['h2o',24,'out'],['h2o',8,'in']],hl:'aqua'},
  {k:'na',n:'יון נתרן (Na⁺) נכנס לתא',d:'יון טעון. ריכוזו מחוץ לתא גבוה, ובתוך התא נמוך.',ok:'chan',why:'יון טעון לא עובר בין השומנים. עם מפל הריכוזים הוא עובר דרך תעלה, בלי אנרגיה.',spawn:[['na',26,'out'],['na',3,'in']],hl:'channel'},
  {k:'glu',n:'גלוקוז',d:'מולקולה גדולה יחסית וקוטבית. ריכוזה מחוץ לתא גבוה.',ok:'car',why:'גלוקוז גדול מדי לתעלה. הוא נקשר לנשא, הנשא משנה צורה ומעביר אותו פנימה.',spawn:[['glu',24,'out'],['glu',2,'in']],hl:'carrier'},
  {k:'na2',n:'יון נתרן (Na⁺) יוצא מהתא',d:'יוצא מתוך התא, שבו ריכוזו נמוך, אל החוץ, שבו ריכוזו גבוה.',ok:'pump',why:'זה נגד מפל הריכוזים, ולכן רק משאבה שמשקיעה אנרגיה (ATP) יכולה להעביר אותו.',spawn:[['na',14,'out'],['na',20,'in']],hl:'pump'},
  {k:'ster',n:'הורמון סטרואידי (כמו הורמוני המין)',d:'מולקולה שמסיסה בשומן, בנויה על בסיס כולסטרול.',ok:'lip',why:'מסיס בשומן, ולכן עובר ישירות דרך שכבת השומנים.',spawn:[['ster',20,'out'],['ster',2,'in']]},
  {k:'prot',n:'חלבון גדול',d:'מולקולה ענקית.',ok:'ves',why:'חלבון גדול מדי לכל חלבון מעבר. התא קולט אותו בשלפוחית (אנדוציטוזה).'}];
const NOT={lip:'שכבת השומנים מעבירה רק מולקולות קטנות ולא טעונות, או מסיסות בשומן.',chan:'בתעלה עוברים יונים ומים, עם מפל הריכוזים.',car:'נשא מעביר מולקולות גדולות יחסית, כמו גלוקוז, עם מפל הריכוזים.',pump:'משאבה נחוצה רק כשמעבירים נגד מפל הריכוזים.',ves:'שלפוחית נחוצה לחומרים גדולים מאוד או לכמויות גדולות.'};
Kit.lab('membrane',{t:'🚪 מי עובר את הקרום, ואיך?',sub:'לכל חומר דרך משלו. קוראים מה החומר, מנבאים איך הוא יעבור, ורואים אותו עובר.',
 how:['קראו על החומר','נבאו את הדרך','צפו במעבר'],
 build(body,api){const side=api.side(),main=api.main();const W=760,H=470;const {ctx}=cv(api,main,W,H);
  let sim=null,ves=null,i=-1;const order=SUBS.slice();
  const card=api.box(side,'לחצו על "מתחילים" כדי להתחיל.','');let area=api.el('div','');side.appendChild(area);
  function idle(){ctx.clearRect(0,0,W,H);sim=new CT.Cross(ctx,W,H,'free');sim.clear();ves=null;}
  idle();
  function next(){i++;area.remove();area=api.el('div','');side.appendChild(area);
    if(i>=order.length){card.innerHTML='<b>סיימנו!</b> קטן ולא טעון או מסיס בשומן: ישר דרך השומנים. יונים ומים: תעלות. מולקולות גדולות יותר: נשאים. נגד המפל: משאבה. ענקיות: שלפוחיות.';return;}
    const s=order[i];card.innerHTML=`<span class="cnt">חומר ${i+1} מתוך ${order.length}</span><br><b>${s.n}</b><br>${s.d}`;
    idle();sim.only=s.hl||'none';if(s.spawn)s.spawn.forEach(([t,n,side_])=>{for(let k=0;k<n;k++)sim.add(t,side_);});
    sim.frozen=true;
    ask(api,area,'איך החומר יעבור את הקרום?',Object.keys(WAYS).map(w=>({t:WAYS[w].t,ok:w===s.ok,why:s.why,whyNo:NOT[w]})),()=>{
      if(s.ok==='ves'){ves=new CT.Vesicle(ctx,W,H,'endo');sim=null;}else{sim.frozen=false;sim.mem.hl=s.hl||null;}
      if(i<order.length-1)goBtn(api,area,'לחומר הבא ←',next,600);else goBtn(api,area,'סיכום ←',next,600);});}
  goBtn(api,side,'מתחילים ←',next,400);
  api.frame(dt=>{if(ves){ves.step(dt);ves.draw();}else if(sim){if(!sim.frozen)sim.step(dt);else sim.mem.step(dt);sim.draw();}});
 }});

/* ============================ 2. מיון: מי עובר איך? (שקף 34) ============================ */
const ITEMS=[{t:'CO₂',b:'lip'},{t:'O₂',b:'lip'},{t:'כולסטרול',b:'lip'},{t:'H₂O',b:'chan'},{t:'Na⁺ (עם המפל)',b:'chan'},{t:'גלוקוז',b:'car'},{t:'חומצת אמינו',b:'car'},
  {t:'Na⁺ (נגד המפל)',b:'pump'},{t:'K⁺ נכנס (נגד המפל)',b:'pump'},{t:'חלבונים',b:'ves'}];
const BINS=[['lip','🫧 דיפוזיה דרך השומנים'],['chan','🚪 תעלה'],['car','🔄 נשא'],['pump','⚡ משאבה'],['ves','🫙 שלפוחית']];
Kit.lab('sortpath',{t:'🧩 מי עובר איך?',sub:'בוחרים חומר, ואז את דרך המעבר שלו. טעות? נסו שוב.',
 how:['בחרו חומר','בחרו דרך מעבר','מיינו את כולם'],
 build(body,api){const side=api.side(),main=api.main();let sel=null,left=ITEMS.length;
  const pool=api.el('div','pool');side.appendChild(pool);const msg=api.box(side,'בחרו חומר.','');
  const bins=api.el('div','bins');main.appendChild(bins);const B={};
  BINS.forEach(([k,t])=>{const d=api.el('div','bin');d.innerHTML=`<h4>${t}</h4><div class="got"></div>`;d.onclick=e=>{e.stopPropagation();drop(k,d);};bins.appendChild(d);B[k]=d;});
  shuffle(ITEMS).forEach(it=>{const b=api.btn(pool,it.t,()=>{if(b.classList.contains('done'))return;sel={it,b};pool.querySelectorAll('.src').forEach(x=>x.classList.toggle('sel',x===b));msg.innerHTML=`<b>${it.t}</b>: לאיזו דרך?`;},'src');});
  function drop(k,d){if(!sel){msg.innerHTML='קודם בחרו חומר.';return;}
    if(sel.it.b===k){const c=api.el('span','chip on',sel.it.t);d.querySelector('.got').appendChild(c);sel.b.classList.add('done');sel.b.classList.remove('sel');sel.b.disabled=true;sel=null;left--;
      msg.innerHTML=left?'✅ נכון. בחרו חומר נוסף.':'✅ מיינתם הכול! מולקולות קטנות ולא טעונות עוברות בין השומנים; יונים ומים בתעלות; מולקולות גדולות יותר בנשאים; נגד המפל במשאבות; וענקיות בשלפוחיות.';}
    else{d.classList.remove('bad');void d.offsetWidth;d.classList.add('bad');msg.innerHTML='❌ לא נכון. נסו שוב.';}}
 }});

/* ============================ 3. מעבדת הדיפוזיה ============================ */
const DF=[  /* סבב 1 (אורי, 6.12): 10 מול 40 מעלות, פתח צר באמת, מהירויות שרואים בהן הבדל; הספירה = חלקיקים שעברו */
  {k:'temp',n:'🌡️ טמפרטורה',a:{lab:'א׳: 10°C',n:40,speed:25,r:5},b:{lab:'ב׳: 40°C',n:40,speed:160,r:5},ans:'b',why:'בחום המולקולות נעות מהר יותר.'},
  {k:'grad',n:'⚖️ מפל ריכוזים',a:{lab:'א׳: מפל קטן',n:34,nL:22,speed:110,r:5},b:{lab:'ב׳: מפל גדול',n:56,nL:0,speed:110,r:5},ans:'b',why:'כשהמפל גדול, יותר חלקיקים עוברים בכל שנייה מהצד הצפוף.'},
  {k:'area',n:'🚪 שטח פנים',a:{lab:'א׳: פתח רחב',n:44,gap:.8,speed:110,r:5},b:{lab:'ב׳: פתח צר',n:44,gap:.15,speed:110,r:5},ans:'a',why:'בשטח פנים גדול יותר חלקיקים פוגעים בפתח ועוברים.'},
  {k:'size',n:'⚽ גודל חלקיקים',a:{lab:'א׳: קטנים',n:40,speed:150,r:4},b:{lab:'ב׳: גדולים',n:40,speed:45,r:10},ans:'a',why:'חלקיקים קטנים וקלים נעים מהר יותר.'}];
Kit.lab('diffusion',{t:'🧪 מה משפיע על קצב הדיפוזיה?',sub:'שני כלים. בכל אחד החלקיקים מתחילים בצד ימין. בוחרים גורם, מנבאים, והכלים מתחילים לנוע מיד עם הלחיצה. המהירויות מוגזמות, כדי שיהיה קל לראות את ההבדל.',
 how:['בחרו גורם','נבאו','צפו בספירה'],
 build(body,api){const side=api.side(),main=api.main();const W=780,H=430;const {ctx}=cv(api,main,W,H);let D=[],run=false,cur=null;
  const area=api.el('div','');
  const ch=choice(api,side,'הגורם:',DF.map(f=>({t:f.n,v:f.k})),v=>setF(DF.find(f=>f.k===v)));side.appendChild(area);
  function mk(o,x){const d=new CT.Diff(ctx,x+16,60,W/2-32,H-130,Object.assign({col:'#be123c'},o));d.lab=o.lab;d.x0=x;d.step(0);return d;}
  function setF(f){cur=f;run=false;D=[mk(f.b,0),mk(f.a,W/2)];area.innerHTML='';
    ask(api,area,'באיזה כלי התנועה תהיה מהירה יותר, ובאיזה איטית יותר?',[{t:'🐇 א׳ מהיר יותר, 🐢 ב׳ איטי יותר',ok:f.ans==='a',why:f.why},{t:'🐇 ב׳ מהיר יותר, 🐢 א׳ איטי יותר',ok:f.ans==='b',why:f.why},{t:'= שניהם באותו קצב',ok:false}],()=>{
      const i=DF.indexOf(f);if(i<DF.length-1)goBtn(api,area,'לגורם הבא ←',()=>{ch.set(DF[i+1].k);setF(DF[i+1]);},600);},()=>{run=true;});}
  goBtn(api,side,'מתחילים ←',()=>{ch.set('temp');setF(DF[0]);},400);
  api.frame(dt=>{ctx.clearRect(0,0,W,H);if(!D.length){CT.text(ctx,'בחרו גורם כדי להתחיל.',W/2,H/2,30,{fill:'#334155'});return;}
    if(run)for(let k=0;k<4;k++)D.forEach(d=>d.step(dt/4));
    D.forEach(d=>{CT.text(ctx,d.lab,d.x0+W/4,30,28,{fill:'#0f172a'});d.draw();CT.text(ctx,run?`עברו לצד השני: ${d.left}`:'ממתינים לניבוי…',d.x0+W/4,H-36,28,{fill:'#1e293b'});});});
 }});

/* ============================ 3ב. כמעט שווה או שונה? (שקף 53, סבב 1) ============================ */
/* הנתונים מטבלת השאלה: גרם לליטר, בציטופלסמה של האצה ובמי ים המלח */
const RT=[{n:'כלור',i:220,o:208},{n:'מגנזיום',i:41,o:39.2},{n:'נתרן',i:2.5,o:39},{n:'סידן',i:93,o:17},{n:'אשלגן',i:105,o:7},{n:'גופרה',i:15.7,o:.5}];
const ratioOf=r=>Math.max(r.i,r.o)/Math.min(r.i,r.o),fmtR=x=>x<2?x.toFixed(2):x.toFixed(1);
Kit.lab('ratio',{t:'⚖️ כמעט שווה, או שונה מאוד?',sub:'משווים את ריכוז היון בתוך האצה ובמי ים המלח. מחלקים את הריכוז הגדול בקטן: קרוב ל-1 = כמעט שווה. פי כמה וכמה = הבדל גדול.',
 how:['ראו את שני הריכוזים','נבאו: שווה או שונה','בדקו את היחס'],
 build(body,api){const side=api.side(),main=api.main();const W=760,H=470;const {ctx}=cv(api,main,W,H);let i=-1,shown=false,g=0;
  const card=api.box(side,'לחצו על "מתחילים". נעבור על ששת היונים שבטבלה.','');let area=api.el('div','');side.appendChild(area);
  function next(){i++;shown=false;g=0;area.remove();area=api.el('div','');side.appendChild(area);
    if(i>=RT.length){card.innerHTML='<b>הכלל:</b> מחלקים את הריכוז הגדול בקטן.<br>• קרוב ל-1 (כלור, מגנזיום): כמעט שווה, <b>העברה סבילה</b>, למשל דרך תעלה.<br>• פי כמה וכמה (נתרן, סידן, אשלגן, גופרה): <b>משאבה</b> שמשקיעה אנרגיה.<br>ולכן בשאלה: המגנזיום דרך תעלה, והגופרה דרך משאבה.';return;}
    const r=RT[i],x=ratioOf(r),big=x>2,where=r.i>r.o?'בתוך האצה':'במי הים',dir=r.i>r.o?'מכניסה אותו לאצה':'מוציאה אותו מהאצה';
    card.innerHTML=`<span class="cnt">יון ${i+1} מתוך ${RT.length}</span><br><b>${r.n}</b>: באצה <bdi>${r.i}</bdi>, בים <bdi>${r.o}</bdi> גרם לליטר.`;
    ask(api,area,'הריכוזים בשני הצדדים:',[{t:'≈ כמעט שווים',ok:!big,why:`היחס הוא פי ${fmtR(x)} בלבד. אין סימן להשקעת אנרגיה, ולכן המעבר סביל (למשל דרך תעלה).`},
      {t:'↕️ שונים מאוד',ok:big,why:`הריכוז ${where} גבוה פי ${fmtR(x)}. הבדל כזה לא נשמר מעצמו: משאבה ${dir}, נגד מפל הריכוזים, ומשקיעה בזה אנרגיה.`}],()=>{shown=true;
      goBtn(api,area,i<RT.length-1?'ליון הבא ←':'סיכום ←',next,600);});}
  goBtn(api,side,'מתחילים ←',next,400);
  function bar(x,v,mx,lab,fill,stroke){const base=H-96,hh=250*Math.min(1,g)*v/mx;ctx.save();ctx.fillStyle=fill;ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(x-60,base-Math.max(4,hh),120,Math.max(4,hh),10);ctx.fill();ctx.stroke();ctx.restore();
    CT.text(ctx,String(v),x,base-Math.max(4,hh)-24,30,{fill:'#0f172a'});CT.text(ctx,lab,x,base+30,26,{fill:'#0f172a'});}
  api.frame(dt=>{g=Math.min(1,g+dt*1.4);ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fafc';ctx.fillRect(0,0,W,H);
    if(i<0||i>=RT.length){CT.text(ctx,i<0?'בחרו "מתחילים".':'⚖️ קרוב ל-1 = סביל.  פי כמה וכמה = משאבה.',W/2,H/2,30,{fill:'#334155'});return;}
    const r=RT[i],mx=Math.max(r.i,r.o);CT.text(ctx,r.n,W/2,40,34,{fill:'#0f172a'});
    bar(W*.7,r.i,mx,'בתוך האצה','#bae6fd','#0369a1');bar(W*.3,r.o,mx,'במי ים המלח','#fde68a','#a16207');
    ctx.strokeStyle='#cbd5e1';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(40,H-96);ctx.lineTo(W-40,H-96);ctx.stroke();
    if(shown){const x=ratioOf(r),big=x>2;CT.text(ctx,`פי ${fmtR(x)}`,W/2,H/2-10,40,{fill:big?'#9f1239':'#14532d'});
      CT.chip(ctx,big?'הבדל גדול ← משאבה (אנרגיה)':'כמעט שווה ← העברה סבילה',W/2,H-28,big?'#ffe4e6':'#dcfce7',big?'#881337':'#14532d',26,true);}});
 }});

/* ============================ 4. מעבדת האוסמוזה ============================ */
Kit.lab('osmosis',{t:'💧 לאן יעברו המים?',sub:'כלי עם קרום בררני: מים עוברים, המומסים (הכדורים הצהובים) לא. קובעים כמה מומס יש בכל צד, מנבאים, ופותחים את הקרום.',
 how:['קבעו ריכוזים','נבאו','פתחו את הקרום'],
 build(body,api){const side=api.side(),main=api.main();const W=760,H=470;const {ctx}=cv(api,main,W,H);let nL=4,nR=16,o=null;
  const area=api.el('div','');
  slider(api,side,'מומס בצד שמאל',0,24,2,nL,v=>v,v=>{nL=v;fresh();});slider(api,side,'מומס בצד ימין',0,24,2,nR,v=>v,v=>{nR=v;fresh();});side.appendChild(area);
  function fresh(){o=new CT.Osmo(ctx,W,H,{auto:false,nL,nR});area.innerHTML='';
    const ans=nL===nR?'eq':nR>nL?'R':'L';
    ask(api,area,'באיזה צד יעלה גובה המים?',[{t:'⬅️ בצד שמאל',ok:ans==='L',why:'שם התמיסה המרוכזת יותר. מים עוברים מהדלילה למרוכזת.'},{t:'➡️ בצד ימין',ok:ans==='R',why:'שם התמיסה המרוכזת יותר. מים עוברים מהדלילה למרוכזת.'},
      {t:'= לא ישתנה',ok:ans==='eq',why:'הריכוזים שווים: מים עוברים בשני הכיוונים באותו קצב, ואין מעבר נטו.'}],()=>{o.running=true;
        goBtn(api,area,'ניסוי נוסף ←',()=>{nL=Math.round(Math.random()*12)*2;nR=Math.round(Math.random()*12)*2;side.querySelectorAll('input[type=range]').forEach((r,k)=>{r.value=k?nR:nL;r.dispatchEvent(new Event('input'));});},400);});}
  fresh();api.frame(dt=>{o.step(dt);o.draw();});
 }});

/* ============================ 5. תא בתמיסה ============================ */
const RES={rbc:{hypo:'swell',iso:'same',hyper:'shrink'},plant:{hypo:'turgor',iso:'same',hyper:'plasmo'}};
Kit.lab('cells',{t:'🔬 תא בתמיסה',sub:'בוחרים תא ומעבירים אותו מתמיסה לתמיסה. לפני כל העברה מנבאים מה יקרה לו.',
 how:['בחרו תא','בחרו תמיסה','נבאו וצפו'],
 build(body,api){const side=api.side(),main=api.main();const W=700,H=470;const {ctx}=cv(api,main,W,H);let cell='rbc',c=null,busy=false,step=0;
  const area=api.el('div','');
  const cc=choice(api,side,'התא:',[{t:'🩸 תא דם אדום',v:'rbc'},{t:'🌿 תא צמח',v:'plant'}],v=>{cell=v;reset();});
  const sc=choice(api,side,'התמיסה:',[{t:'מים מזוקקים (היפוטונית)',v:'hypo'},{t:'איזוטונית',v:'iso'},{t:'מי מלח מרוכזים (היפרטונית)',v:'hyper'}],v=>move(v));
  side.appendChild(area);
  function reset(){c=new CT.CellSol(ctx,10,10,W-20,H-20,cell,'iso');sc.set('iso');area.innerHTML=cell==='rbc'?'התא בתמיסה איזוטונית. בחרו תמיסה אחרת.':'תא הצמח בתמיסה איזוטונית. בחרו תמיסה אחרת.';}
  const OPT={rbc:[['swell','💥 יתנפח ועלול להתפוצץ'],['shrink','🫠 יצטמק'],['same','= לא ישתנה']],plant:[['turgor','💪 יתמלא במים וייצור לחץ טורגור'],['plasmo','🫠 הציטופלסמה תתרחק מהדופן (פלסמוליזה)'],['same','= לא ישתנה'],['burst','💥 יתפוצץ']]};
  const WHY={swell:'בתמיסה היפוטונית מים נכנסים לתא באוסמוזה. לתא דם אין דופן, ולכן הוא עלול להתפוצץ.',shrink:'בתמיסה היפרטונית מים יוצאים מהתא באוסמוזה, והוא מצטמק.',same:'בתמיסה איזוטונית אין מעבר נטו של מים.',
    turgor:'מים נכנסים לחלולית ולוחצים על הדופן. הדופן הקשיחה לא נותנת לתא להתפוצץ.',plasmo:'מים יוצאים מהחלולית, והציטופלסמה מתכווצת ומתרחקת מהדופן. הדופן נשארת במקומה.'};
  function move(v){if(busy)return;if(c.burst){area.innerHTML='💥 התא התפוצץ, ותא שהתפוצץ לא חוזר. בחרו שוב תא כדי להתחיל מחדש.';sc.set(c.sol);return;}
    if(v===c.sol){area.innerHTML='התא כבר בתמיסה הזו.';return;}
    const prev=c.sol;sc.set(v);busy=true;area.innerHTML='';const ans=RES[cell][v]==='same'&&prev!=='iso'?'back':RES[cell][v];
    const list=OPT[cell].map(([k,t])=>({t,ok:k===ans||(ans==='back'&&k==='same'&&false),why:WHY[k]||''}));
    if(ans==='back'){/* חזרה לאיזוטונית אחרי שינוי: התא חוזר למצבו */list.forEach(o=>o.ok=false);list.push(cell==='rbc'?{t:'↩️ יחזור לנפח הרגיל שלו',ok:true,why:'בתמיסה איזוטונית התא חוזר לנפח הרגיל: מים עוברים עד שאין מעבר נטו.'}
      :{t:'↩️ יחזור לנפח של תמיסה איזוטונית (רפוי, בלי לחץ טורגור)',ok:true,why:'מים עוברים עד שאין מעבר נטו. בתמיסה איזוטונית התא לא מתוח: אין בו לחץ טורגור, והציטופלסמה צמודה לדופן בלי ללחוץ עליה.'});}
    ask(api,area,'מה יקרה לתא?',list,()=>{c.setSol(v);busy=false;step++;goBtn(api,area,step<3?'עוד העברה ←':'סיום ←',()=>{area.innerHTML='בחרו תמיסה נוספת, או החליפו תא.';},300);});}
  cc.set('rbc');reset();api.frame(dt=>{ctx.clearRect(0,0,W,H);c.step(dt);c.draw();});
 }});

/* ============================ 6. שלפוחיות ============================ */
Kit.lab('vesicles',{t:'🫙 שלפוחיות: אנדוציטוזה ואקסוציטוזה',sub:'חומרים גדולים נכנסים לתא או יוצאים ממנו עטופים בקרום. צפו בשני התהליכים, שלב אחרי שלב.',
 how:['בחרו תהליך','צפו בשלבים','נבאו את הכיוון'],
 build(body,api){const side=api.side(),main=api.main();const W=700,H=440;const {ctx}=cv(api,main,W,H);let v=new CT.Vesicle(ctx,W,H,'endo');
  const capb=api.box(side,'','');const area=api.el('div','');
  const ch=choice(api,side,'התהליך:',[{t:'⬇️ אנדוציטוזה',v:'endo'},{t:'⬆️ אקסוציטוזה',v:'exo'}],k=>{v=new CT.Vesicle(ctx,W,H,k);});side.appendChild(area);ch.set('endo');
  ask(api,area,'בתהליך שבו הקרום יוצר שקע ובולע נוזל עם מולקולות גדולות, החומר:',[{t:'נכנס לתא',ok:true,why:'זו אנדוציטוזה: "אנדו" = פנימה.'},{t:'יוצא מהתא',ok:false},{t:'לא זז',ok:false}],()=>{
    goBtn(api,area,'ועכשיו אקסוציטוזה ←',()=>{ch.set('exo');v=new CT.Vesicle(ctx,W,H,'exo');
      ask(api,area,'בתהליך שבו שלפוחית מתאחה עם קרום התא ונפתחת כלפי חוץ, החומר:',[{t:'יוצא מהתא',ok:true,why:'זו אקסוציטוזה: "אקסו" = החוצה. כך תאים מפרישים חלבונים, כמו הורמונים ואנזימי עיכול.'},{t:'נכנס לתא',ok:false},{t:'לא זז',ok:false}]);},400);});
  let last='';api.frame(dt=>{v.step(dt);v.draw();const t=v.caption();if(t!==last){last=t;capb.innerHTML=t;}});
 }});
})();
