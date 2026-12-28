/* Landskaber, borge og hjælpere til tegning. Alt er SVG, så det er skarpt og virker uden net. */
'use strict';
const Grafik=(()=>{
const bl=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const lys=(c,t)=>bl(c,'#ffffff',t), moerk=(c,t)=>bl(c,'#0c0a24',t);
const frø=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const lin=(id,c,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((f,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${f}"/>`).join('')}</linearGradient>`;
const rad=(id,f)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${f}"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></radialGradient>`;
let nr=0;
// Brikkens indhold med lys og skygge. c: {f,s,a}
function brik(ind,c,retning,st=1){
  const i='g'+(++nr),h=retning==='vandret';
  const g=(n,f)=>h?lin(i+n,[lys(f,.18),lys(f,.3),f,moerk(f,.38)],1,0):lin(i+n,[lys(f,.38),f,moerk(f,.24)],.55,1);
  const farver={}; // Faste farver i tegningen får også en blød overgang
  ind=ind.replace(/fill="(#[0-9a-f]{6})"/g,(m,f)=>{farver[f]=farver[f]||'k'+Object.keys(farver).length;return `fill="url(#${i+farver[f]})"`;}).replace(/class="a"/g,`fill="url(#${i}a)"`).replace(/class="l"/g,'fill="none"').replace(/class="lys"/g,'fill="#fff" stroke="none" opacity=".5"').replace(/class="skyg"/g,'fill="#0c0a24" stroke="none" opacity=".2"');
  return `<defs>${g('f',c.f)}${g('a',c.a)}${Object.keys(farver).map(f=>g(farver[f],f)).join('')}</defs><g transform="translate(${50-50*st} ${95-95*st}) scale(${st})"><ellipse cx="53" cy="94" rx="35" ry="5.500" fill="#1a0f05" opacity=".28"/><g fill="url(#${i}f)" stroke="${c.s}" stroke-width="2.300" stroke-linejoin="round" stroke-linecap="round">${ind}</g></g>`;
}
/* ---------- Landskab ---------- */
const X0=-900,X1=1900,BUND=2200;
function bakke(y,h,s,ru){ const r=frø(s),a=r()*6,b=r()*6,c=r()*6; let d=`M${X0} ${BUND}`; for(let x=X0;x<=X1;x+=ru?28:40){ let z=Math.sin(x/210+a)*.55+Math.sin(x/97+b)*.3+Math.sin(x/430+c)*.5; if(ru)z=z*.6+(r()-.5)*1.1; d+=`L${x} ${(y-z*h).toFixed(1)}`; } return d+`L${X1} ${BUND}Z`; }
function bjerg(x,y,b,h,f,sne){ // Bjerg med lys side, skyggeside og sne
  const t=y-h; return `<path d="M${x-b} ${y}L${x-b*.52} ${y-h*.44}L${x-b*.4} ${y-h*.5}L${x} ${t}L${x+b*.33} ${y-h*.6}L${x+b*.46} ${y-h*.52}L${x+b} ${y}Z" fill="${f}"/><path d="M${x} ${t}L${x+b*.33} ${y-h*.6}L${x+b*.46} ${y-h*.52}L${x+b} ${y}H${x+b*.15}L${x+b*.22} ${y-h*.3}L${x+b*.04} ${y-h*.52}L${x+b*.1} ${y-h*.72}Z" fill="${moerk(f,.24)}"/>`+
  (sne?`<path d="M${x} ${t}L${x-b*.27} ${y-h*.665}L${x-b*.17} ${y-h*.63}L${x-b*.1} ${y-h*.7}L${x} ${y-h*.58}L${x+b*.08} ${y-h*.69}L${x+b*.17} ${y-h*.63}L${x+b*.27} ${y-h*.673}Z" fill="#fff"/><path d="M${x} ${t}L${x+b*.1} ${y-h*.72}L${x+b*.08} ${y-h*.69}L${x+b*.17} ${y-h*.63}L${x+b*.27} ${y-h*.673}Z" fill="#c9d8ee"/>`:''); }
const gran=(x,y,s,f)=>`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><ellipse cx="5" rx="19" ry="5" fill="#0c2414" opacity=".25"/><path d="M-3-8h6V0h-6z" fill="#6b4526"/><path d="M0-62L13-42H7L18-25H10L22-6H-22L-10-25H-18L-7-42H-13Z" fill="${f}"/><path d="M0-62L13-42H7L18-25H10L22-6H3Z" fill="${moerk(f,.25)}"/><path d="M-2-56L-9-44h4zM-6-38l-7 11h6z" fill="${lys(f,.25)}"/></g>`;
const loev=(x,y,s,f)=>`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><ellipse cx="5" rx="20" ry="5" fill="#0c2414" opacity=".25"/><path d="M-4 0l2-22h5L6 0z" fill="#6b4526"/><path d="M-20-24q-8-14 6-20 2-16 17-13 15-4 17 12 12 8 2 21-10 9-20 3-13 6-22-3z" fill="${f}"/><path d="M20-45q12 8 2 21-10 9-20 3 16-3 18-24z" fill="${moerk(f,.22)}"/><path d="M-12-42q3-9 12-9-6 4-8 11z" fill="${lys(f,.35)}"/></g>`;
const TEMA={
 dag:{himmel:['#4fa9e2','#a5dcf2','#fdf1cc'],sol:'#fff3b0',fjern:'#a3bddc',bjerg:'#7f95bd',eng:['#a6cf6e','#86bb58','#66a349','#4a8840'],trae:['#3c8550','#4c9a4c']},
 aften:{himmel:['#40397f','#b7628f','#ffc37a'],sol:'#ffe2a0',fjern:'#93709f',bjerg:'#6a5488',eng:['#8d9560','#6c8454','#4f6f4b','#385742'],trae:['#2e5a4b','#41694a']},
 ild:{himmel:['#1c1438','#64264f','#e4602f'],sol:'#ffb05c',fjern:'#5b2f52',bjerg:'#43274a',eng:['#5d3a4e','#4b3047','#3a263e','#2a1c32'],trae:['#2f2338','#3b2a40']}};
function scene(navn){ // Baggrund bag brættet
  const t=TEMA[navn],r=frø(7); let s=`<svg viewBox="0 0 1180 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${lin('sh',t.himmel)}${rad('ss',t.sol)}${t.eng.map((f,i)=>`<linearGradient id="se${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${470+i*80}" x2="0" y2="${700+i*80}"><stop offset="0" stop-color="${lys(f,.12)}"/><stop offset="1" stop-color="${moerk(f,.15)}"/></linearGradient>`).join('')}</defs><path d="M-900-600H2100V1500H-900z" fill="url(#sh)"/><circle cx="960" cy="210" r="230" fill="url(#ss)"/><circle cx="960" cy="210" r="52" fill="${t.sol}"/>`;
  if(navn==='ild')for(let i=0;i<50;i++)s+=`<circle cx="${(r()*1180).toFixed(0)}" cy="${(r()*260).toFixed(0)}" r="${(r()*1.6+.6).toFixed(1)}" fill="#fff" opacity=".7"/>`;
  s+=bjerg(150,560,300,330,t.fjern,navn!=='ild')+bjerg(880,570,380,300,t.bjerg,navn!=='ild')+bjerg(1180,570,280,360,t.fjern,navn!=='ild');
  t.eng.forEach((f,i)=>{ const y=500+i*85; s+=`<path d="${bakke(y,28,i*9+3)}" fill="url(#se${i})"/>`; if(i<3)for(let j=0;j<16;j++){const x=r()*1240-30;s+=(r()<.6?gran:loev)(x,y+45+r()*40,.7+i*.35,t.trae[j%2]);} });
  return s+'</svg>';
}
/* ---------- Borge ---------- */
const TAG=['#3f9a58','#d23b34','#c9682c','#3568b8','#2f8f86','#3568b8','#c23f7a','#d23b34','#7540a0','#4c78a8','#c8372d','#8d1f33'];
function borg(n,l,v){
  const sidst=n===12,st=l?'#a7b0c2':sidst?'#5d4a66':'#eadfc9',tag=l?'#7f8aa3':TAG[n-1],k=l?'#5b6580':'#2b2440',vin=l?'#5b6580':'#ffd35c';
  const taarn=(x,b,h,t)=>`<path d="M${x-b} 0V${-h}h${2*b}V0z" fill="${st}"/><path d="M${x+b*.25} 0V${-h}H${x+b}V0z" fill="${moerk(st,.2)}" stroke="none"/><path d="M${x-b-3} ${-h}h${2*b+6}v-5h${-2*b-6}z" fill="${lys(st,.2)}"/>`+(t?`<path d="M${x-b-4} ${-h-5}L${x} ${-h-t}L${x+b+4} ${-h-5}Z" fill="${tag}"/><path d="M${x} ${-h-t}L${x+b+4} ${-h-5}H${x+b*.3}Z" fill="${moerk(tag,.28)}" stroke="none"/>`:`<path d="M${x-b-3} ${-h-5}v-7h${(2*b+6)/5}v5h${(2*b+6)/5}v-5h${(2*b+6)/5}v5h${(2*b+6)/5}v-5h${(2*b+6)/5}v7z" fill="${st}"/>`)+`<path d="M${x-2.5} ${-h*.62}v-5a2.500 3 0 0 1 5 0v5z" fill="${vin}" stroke-width="1.500"/>`;
  const mur=(a,b,h)=>`<path d="M${a} 0V${-h}h${b-a}V0z" fill="${bl(st,'#7a6a8a',.12)}"/><path d="M${a} ${-h}v-5h6v5h6v-5h6v5h6v-5h6v5h6v-5h6v5z" fill="${st}" transform="translate(${(b-a-42)/2} 0)"/><path d="M${a+7} ${-h*.5}h7M${b-15} ${-h*.35}h8M${b-13} ${-h*.7}h6" stroke="${moerk(st,.35)}" stroke-width="1.300"/>`;
  const port=`<path d="M-8 0V-10a8 8 0 0 1 16 0V0z" fill="${l?'#4d5670':'#6b4022'}"/><path d="M-3-17V0M3-17V0" stroke-width="1.200"/>`;
  const flag=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0V-17"/><path class="flag" d="M0-17q6-4 11 0t10 0v10q-5 4-10 0t-11 0z" fill="#d23b34" stroke-width="1.800"/></g>`;
  let s,top;
  if(sidst){ s=taarn(-20,9,62,26)+taarn(20,9,62,26)+taarn(0,12,78,34)+mur(-36,36,28)+taarn(-38,9,42,24)+taarn(38,9,42,24)+port; top=[0,-112]; }
  else if(n%3===1){ s=taarn(0,12,46,n>6?26:0)+mur(-26,26,24)+taarn(-28,8,34,20)+taarn(28,8,34,20)+port; top=n>6?[0,-72]:[0,-55]; }
  else if(n%3===2){ s=taarn(16,10,56,26)+taarn(-6,9,38,0)+mur(-28,28,22)+taarn(-28,9,32,22)+port; top=[16,-82]; }
  else { s=taarn(-13,9,48,24)+taarn(13,9,48,24)+mur(-30,30,25)+taarn(-30,8,30,0)+taarn(30,8,30,0)+port; top=[-13,-72]; }
  return {ind:`<ellipse cx="6" cy="2" rx="${sidst?56:44}" ry="10" fill="#0c2414" opacity=".3"/><g stroke="${k}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}${v?flag(...top):''}</g>`,top:top[1]};
}
function skilt(n,l,y){ return `<g transform="translate(0 ${y})"><path d="M-15-13q15 4 30 0v13q0 13-15 18-15-5-15-18z" fill="${l?'#7f8aa3':'#d23b34'}" stroke="${l?'#5b6580':'#2b2440'}" stroke-width="2.200"/><path d="M-11.500-9.500q11.500 3 23 0v9q0 10-11.500 14-11.500-4-11.500-14z" fill="none" stroke="${l?'#aeb7c9':'#f2b32c'}" stroke-width="1.800"/><text y="7">${n}</text></g>`; }
/* ---------- Kort ---------- */
const LIG={b:1000,h:650,sted:[[90,560],[235,590],[375,535],[505,595],[645,540],[790,590],[905,485],[765,410],[610,440],[455,385],[310,335],[545,232]],hor:300,sol:[880,75],v:[545,360,290,330]};
const HOEJ={b:700,h:920,sted:[[85,850],[235,885],[385,835],[535,880],[620,765],[475,705],[320,740],[160,690],[90,575],[240,535],[400,570],[455,370]],hor:440,sol:[150,170],v:[455,510,290,350]};
function kurve(p){ let d=`M${p[0]}`; const pk=[]; for(let i=0;i<p.length-1;i++){ const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c,q=[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],w=[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6]; d+=`C${q} ${w} ${c}`; for(let t=0;t<1;t+=.1){const u=1-t;pk.push([0,1].map(z=>u*u*u*b[z]+3*u*u*t*q[z]+3*u*t*t*w[z]+t*t*t*c[z]));} } return {d,pk}; }
function kort(hoej,borge){
  const K=hoej?HOEJ:LIG,T=TEMA.dag,r=frø(21),v=kurve(K.sted),H=K.hor,[vx,vy,vb,vh]=K.v,top=vy-vh,n=K.h-H;
  const y=i=>H+n*[0,.2,.45,.72][i];
  let s=`<svg viewBox="0 0 ${K.b} ${K.h}" role="group" aria-label="Kort over borge"><defs>${lin('kh',T.himmel)}${rad('ks',T.sol)}${rad('kl','#ff8a3c')}${lin('kv',['#6fc3e8','#3a8fcb'])}${lin('kla',['#fff0a0','#ff8a2e','#d23b1f'])}${T.eng.map((f,i)=>`<linearGradient id="ke${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${y(i)-20}" x2="0" y2="${y(i)+n*.4}"><stop offset="0" stop-color="${lys(f,.16)}"/><stop offset="1" stop-color="${moerk(f,.12)}"/></linearGradient>`).join('')}</defs>
  <rect x="-900" y="-900" width="2800" height="${900+H+60}" fill="#4fa9e2"/><rect x="-900" y="-60" width="2800" height="${H+120}" fill="url(#kh)"/><circle cx="${K.sol[0]}" cy="${K.sol[1]}" r="170" fill="url(#ks)"/><circle cx="${K.sol[0]}" cy="${K.sol[1]}" r="38" fill="#fff6c4"/>`;
  s+=bjerg(-180,H+50,330,250,T.fjern,1)+bjerg(K.b*.13,H+50,220,190,'#93add2',1)+bjerg(K.b*.86,H+60,240,200,'#93add2',1)+bjerg(K.b+190,H+60,330,290,T.fjern,1);
  // Vulkanen med Dragekongens borg
  s+=`<circle cx="${vx}" cy="${top+30}" r="190" fill="url(#kl)" opacity=".75"/><g fill="#5b4a66" opacity=".55"><circle cx="${vx+8}" cy="${top-6}" r="20"/><circle cx="${vx+32}" cy="${top-28}" r="26"/><circle cx="${vx+70}" cy="${top-46}" r="30"/><circle cx="${vx+112}" cy="${top-56}" r="24"/></g>
  <path d="M${vx-vb} ${vy}Q${vx-vb*.45} ${vy-vh*.38} ${vx-42} ${top+16}L${vx-22} ${top+8} ${vx} ${top+18} ${vx+24} ${top+6} ${vx+42} ${top+16}Q${vx+vb*.45} ${vy-vh*.38} ${vx+vb} ${vy}Z" fill="#6d5578"/><path d="M${vx} ${top+18}L${vx+24} ${top+6} ${vx+42} ${top+16}Q${vx+vb*.45} ${vy-vh*.38} ${vx+vb} ${vy}H${vx+60}L${vx+90} ${vy-90}L${vx+34} ${vy-170}Z" fill="#4d3a5c"/>
  <path d="M${vx-36} ${top+18}L${vx-22} ${top+8} ${vx} ${top+18} ${vx+24} ${top+6} ${vx+36} ${top+18}Q${vx+44} ${top+70} ${vx+66} ${top+100}T${vx+92} ${top+210}Q${vx+66} ${top+150} ${vx+44} ${top+120}T${vx+14} ${top+50}Q${vx-6} ${top+70} ${vx-34} ${top+96}T${vx-84} ${top+190}Q${vx-70} ${top+120} ${vx-46} ${top+80}T${vx-36} ${top+18}Z" fill="url(#kla)"/>`;
  T.eng.forEach((f,i)=>{ s+=`<path d="${bakke(y(i),i?15:12,i*5+(hoej?2:11))}" fill="url(#ke${i})"/>`; });
  // Sø med lys
  const sx=hoej?600:120,sy=hoej?600:445; s+=`<g transform="translate(${sx} ${sy})"><ellipse rx="${hoej?72:88}" ry="26" fill="#e8d9a0"/><ellipse rx="${hoej?65:80}" ry="21" fill="url(#kv)"/><path d="M-46-6h30M-10 4h42M-34 9h20M20-9h22" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".65"/></g>`;
  // Vej
  s+=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${v.d}" stroke="#2c4a22" stroke-width="25" opacity=".22" transform="translate(2 5)"/><path d="${v.d}" stroke="#b98a4c" stroke-width="22"/><path d="${v.d}" stroke="#efd79c" stroke-width="16"/><path d="${v.d}" stroke="#d2ae6a" stroke-width="2.500" stroke-dasharray="3 17" transform="translate(-3 -3)"/><path d="${v.d}" stroke="#fff3cf" stroke-width="2.500" stroke-dasharray="5 23" transform="translate(3 3)"/></g>`;
  // Træer, blomster og huse, som holder sig fra vej, borge og sø
  const ting=[],fri=(x,yy,m)=>v.pk.concat(K.sted).every(p=>Math.hypot(p[0]-x,(p[1]-yy)*1.3)>m)&&K.sted.every(p=>!(Math.abs(p[0]-x)<58&&yy>p[1]&&yy<p[1]+95))&&Math.hypot(x-sx,(yy-sy)*2)>115;
  for(let i=0;i<330;i++){ const yy=H+18+r()*(n+140),x=-420+r()*(K.b+840),z=(yy-H)/n,q=r(); if(!fri(x,yy,44))continue; ting.push([yy,(q<.62?gran:loev)(x,yy,.42+z*.55,q<.62?T.trae[0]:bl(T.trae[1],'#b7c94a',r()*.4))]); if(ting.length>120)break; }
  for(const [hx,hy] of hoej?[[285,650],[655,505]]:[[250,470],[700,500],[985,570]])if(1)ting.push([hy,`<g transform="translate(${hx} ${hy}) scale(.8)"><ellipse cx="4" rx="30" ry="6" fill="#0c2414" opacity=".25"/><g stroke="#4a2f1c" stroke-width="2" stroke-linejoin="round"><path d="M-20 0V-20H20V0z" fill="#fbeecb"/><path d="M8-26V-42h8v20z" fill="#b98a6c"/><path d="M-26-18L-12-38H14L27-18Z" fill="#c9562c"/><path d="M-5 0v-12h9V0z" fill="#6b4022"/><path d="M10-13h6v6h-6zM-16-13h6v6h-6z" fill="#ffd35c"/></g></g>`]);
  for(let i=0;i<70;i++){const yy=H+n*(.35+r()*.8),x=-150+r()*(K.b+300);if(fri(x,yy,52))ting.push([yy-60,`<circle cx="${x.toFixed(0)}" cy="${yy.toFixed(0)}" r="2.600" fill="${['#fff','#ffd35c','#f28aa0'][i%3]}"/>`]);}
  borge.forEach((b,i)=>ting.push([K.sted[i][1],b(K.sted[i])]));
  s+=ting.sort((a,b)=>a[0]-b[0]).map(t=>t[1]).join('');
  return s+'</svg>';
}
const SKY='<svg viewBox="0 0 200 80" aria-hidden="true"><path d="M20 66q-20-2-14-18 6-12 22-8 4-24 30-24 20 0 28 16 10-10 24-4 12 4 12 16 18-6 30 4 12 16-10 18z" fill="#fff"/><path d="M20 66q-12-1-14-9 40 8 144-6 6 12-8 15z" fill="#c5dff0"/></svg>';
const DRAGE='<svg viewBox="0 0 120 80" aria-hidden="true"><g stroke="#12291f" stroke-width="2" stroke-linejoin="round"><path class="vinge" d="M58 40Q62 10 92 4 84 14 86 24 78 22 76 32 70 30 68 42z" fill="#2c7a45"/><path d="M4 50Q22 56 40 44 56 32 74 38 84 40 90 32 94 24 106 26L118 32Q112 40 102 38 98 52 82 54 56 60 42 52 24 62 4 50z" fill="#3f9a58"/><path d="M46 52q18 6 38 1-14-8-38-1z" fill="#a9dc8e"/><path class="vinge" d="M52 42Q42 12 62 0 62 12 72 18 66 22 72 32 66 32 68 42z" fill="#f2b32c"/><path d="M96 26l-6-9 11 7z" fill="#fff0cc"/></g><circle cx="105" cy="30" r="1.800" fill="#12291f"/></svg>';
return {brik,scene,borg,skilt,kort,SKY,DRAGE};
})();
