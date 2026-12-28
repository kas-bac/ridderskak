/* Lys på brikkerne, borge og kortets mål. Landskaber og brætter er færdige billeder, se vaerktoej/lav-billeder.js. */
'use strict';
const Grafik=(()=>{
const bl=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const lys=(c,t)=>bl(c,'#ffffff',t), moerk=(c,t)=>bl(c,'#0c0a24',t);
const frø=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const lin=(id,c,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((f,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${f}"/>`).join('')}</linearGradient>`;
const rad=(id,f)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${f}"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></radialGradient>`;
let nr=0;
// Giver flade farver lys og skygge. c: {f,s,a}
function farvelag(ind,c,streg,retning){
  const i='g'+(++nr),h=retning==='vandret';
  const g=(n,f)=>h?lin(i+n,[lys(f,.18),lys(f,.3),f,moerk(f,.38)],1,0):lin(i+n,[lys(f,.36),f,moerk(f,.26)],.55,1);
  const farver={};
  ind=ind.replace(/fill="(#[0-9a-f]{6})"/g,(m,f)=>{farver[f]=farver[f]||'k'+Object.keys(farver).length;return `fill="url(#${i+farver[f]})"`;}).replace(/class="a"/g,`fill="url(#${i}a)"`).replace(/class="l"/g,'fill="none"').replace(/class="lys"/g,'fill="#fff" stroke="none" opacity=".5"').replace(/class="skyg"/g,'fill="#0c0a24" stroke="none" opacity=".2"');
  return `<defs>${g('f',c.f)}${g('a',c.a)}${Object.keys(farver).map(f=>g(farver[f],f)).join('')}</defs><g fill="url(#${i}f)" stroke="${c.s}" stroke-width="${streg}" stroke-linejoin="round" stroke-linecap="round">${ind}</g>`;
}
const brik=(ind,c,retning,st=1)=>`<g transform="translate(${50-50*st} ${95-95*st}) scale(${st})"><ellipse cx="55" cy="94" rx="36" ry="6" fill="#1a0f05" opacity=".32"/>${farvelag(ind,c,2.3,retning)}</g>`;
/* ---------- Borge ---------- */
const TAG=['#3f9a58','#d23b34','#e07a2c','#3b8a52','#2f8f86','#3568b8','#8a5ad0','#c22f3c','#6a3fa0','#3f78b8','#d23b34','#6d1428'];
const LAND=['eng','eng','soe','soe','skov','skov','sne','sne','ruin','ruin','ild','ild'];
const f1=x=>x.toFixed(1);
function borg(n,l,v){
  const L=LAND[n-1],sidst=n===12,r=frø(n*13); let st={eng:'#efe2c4',soe:'#e6dcc8',skov:'#c9c3a6',sne:'#d9e6f5',ruin:'#a99bb8',ild:'#6d5468'}[L],tag=TAG[n-1],k='#2b2440',vin='#ffd35c'; if(sidst)st='#54405c';
  if(l){st=bl(bl(st,'#8f9cb5',.72),'#ffffff',.06);tag=bl(tag,'#76839f',.78);k='#55617c';vin='#5b6580';}
  let def=`<linearGradient id="bs${n}"><stop offset="0" stop-color="${lys(st,.4)}"/><stop offset=".45" stop-color="${st}"/><stop offset="1" stop-color="${moerk(st,.4)}"/></linearGradient><linearGradient id="bt${n}"><stop offset="0" stop-color="${lys(tag,.35)}"/><stop offset=".45" stop-color="${tag}"/><stop offset="1" stop-color="${moerk(tag,.45)}"/></linearGradient>`;
  const S=`url(#bs${n})`,T=`url(#bt${n})`;
  const mursten=(x,b,h)=>{let s='';for(let i=0;i<b*h/75;i++){const px=x-b+3+r()*(2*b-9),py=-4-r()*(h-9);s+=`M${f1(px)} ${f1(py)}h${f1(3+r()*3)}`;}return `<path d="${s}" stroke="${moerk(st,.45)}" stroke-width="1.100" opacity=".6"/>`;};
  const vindue=(x,y,s=1)=>`${l?'':`<circle cx="${x}" cy="${y}" r="${8*s}" fill="#ffd35c" opacity=".3" stroke="none"/>`}<path d="M${x-2.6*s} ${y+5*s}v-7a${2.6*s} ${3*s} 0 0 1 ${5.2*s} 0v7z" fill="${vin}" stroke-width="1.300"/>`;
  const taarn=(x,b,h,t)=>{ let s=`<path d="M${x-b} 0V${-h}h${2*b}V0z" fill="${S}"/>`+mursten(x,b,h)+`<path d="M${x-b-3} ${-h}l3 5h${2*b}l3-5v-6h${-2*b-6}z" fill="${S}"/>`;
    if(t){ s+=`<path d="M${x-b-5} ${-h-5}Q${x-b*.35} ${-h-t*.45} ${x} ${-h-t}Q${x+b*.35} ${-h-t*.45} ${x+b+5} ${-h-5}Q${x} ${-h} ${x-b-5} ${-h-5}Z" fill="${T}"/><path d="M${x-b*.75} ${-h-t*.26}q${b*.75} 3 ${b*1.5} 0M${x-b*.42} ${-h-t*.5}q${b*.42} 2 ${b*.84} 0" stroke="${moerk(tag,.45)}" stroke-width="1.100" fill="none"/><circle cx="${x}" cy="${-h-t-1}" r="2.200" fill="#f2b32c" stroke-width="1.200"/>`; if(L==='sne')s+=`<path d="M${x} ${-h-t}Q${x-b*.35} ${-h-t*.45} ${x-b-4} ${-h-5}Q${x-b*.4} ${-h-t*.3} ${x} ${-h-t*.42}t${b*.5}-1Z" fill="#fff" stroke="none"/>`; }
    else { const w=(2*b+6)/5; s+=`<path d="M${x-b-3} ${-h-5}v-8h${f1(w)}v5h${f1(w)}v-5h${f1(w)}v5h${f1(w)}v-5h${f1(w)}v8z" fill="${S}"/>`; if(L==='sne')s+=`<path d="M${x-b-3} ${-h-13}h${f1(w)}M${x-w/2} ${-h-13}h${f1(w)}M${x+b+3-w} ${-h-13}h${f1(w)}" stroke="#fff" stroke-width="3"/>`; }
    return s+vindue(x,-h*.6,b>10?1.15:1); };
  const mur=(a,b,h)=>{let s=`<path d="M${a} 0V${-h}h${b-a}V0z" fill="${bl(st,moerk(st,.4),.25)}"/>`+mursten((a+b)/2,(b-a)/2,h);const m=Math.floor((b-a)/9),w=(b-a)/(m*2-1||1);let d=`M${a} ${-h}v-6`;for(let i=0;i<m;i++){d+=`h${f1(w)}`;if(i<m-1)d+=`v5h${f1(w)}v-5`;}return s+`<path d="${d}v6z" fill="${st}"/>`;};
  const port=`<path d="M-11 0V-11a11 11 0 0 1 22 0V0z" fill="${moerk(st,.3)}"/><path d="M-8 0V-11a8 8 0 0 1 16 0V0z" fill="${l?'#4d5670':sidst||L==='ild'?'#ff8a2e':'#6b4022'}"/><path d="M-3.500-17V0M3.500-17V0M-8-6H8" stroke-width="1.300"/>`;
  const banner=x=>l?'':`<path d="M${x-4}-32h8v15l-4-4-4 4z" fill="${tag}" stroke-width="1.300"/><circle cx="${x}" cy="-27" r="1.700" fill="#f2b32c" stroke="none"/>`;
  let s,top;
  if(sidst){ s=taarn(-24,9,64,30)+taarn(24,9,64,30)+taarn(0,13,80,38)+mur(-44,44,31)+taarn(-45,10,44,28)+taarn(45,10,44,28)+banner(-20)+banner(20)+port; top=[0,-122]; }
  else if(n===1){ s=taarn(0,13,46,0)+mur(-28,28,25)+taarn(-31,9,33,22)+taarn(31,9,33,22)+banner(-16)+port; top=[0,-58]; }
  else if(n===2||n===11){ s=taarn(17,11,56,29)+taarn(-7,10,40,0)+mur(-30,31,24)+taarn(-31,9,33,24)+banner(17)+port; top=[17,-88]; }
  else if(n===3||n===9){ s=taarn(-14,10,48,27)+taarn(14,10,48,27)+mur(-32,32,26)+taarn(-33,8,32,0)+taarn(33,8,32,0)+port; top=[-14,-78]; }
  else if(n===4||n===8){ s=taarn(0,14,50,27)+mur(-34,34,25)+taarn(-35,9,38,24)+taarn(35,9,38,24)+banner(-17)+banner(17)+port; top=[0,-80]; }
  else if(n===5||n===10){ s=taarn(-18,11,55,29)+taarn(8,10,38,0)+mur(-31,31,24)+taarn(32,9,34,24)+banner(-18)+port; top=[-18,-87]; }
  else { s=taarn(0,11,58,30)+taarn(-17,8,42,22)+taarn(17,8,42,22)+mur(-33,33,24)+taarn(-34,8,28,18)+taarn(34,8,28,18)+port; top=[0,-91]; }
  const B=sidst?62:49, grund=l?'#7c8798':{eng:'#a58a5c',soe:'#a58a5c',skov:'#7a6a48',sne:'#c9d8ec',ruin:'#5f5270',ild:'#3a2434'}[L];
  s=`<ellipse cx="9" cy="6" rx="${B+6}" ry="13" fill="#0a1420" opacity=".34"/><path d="M${-B} 3L${-B+8}-5 ${B-8}-5 ${B} 3 ${B-10} 11 ${-B*.3} 13 ${-B+12} 10z" fill="${grund}"/><path d="M${-B} 3L${-B+12} 10 ${-B*.3} 13 ${B-10} 11 ${B} 3 ${B-20} 6 ${-B*.4} 7z" fill="${moerk(grund,.35)}"/><path d="M-8-1H8L13 12H-13z" fill="${l?'#a7b0c2':'#efd79c'}"/><g stroke="${k}" stroke-width="1.900" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g>`;
  if(L==='skov'&&!l)s+='<path d="M-40 1q-4-12 2-22 4 10 8 12-2 8 2 10zM36 1q-2-8 4-14 6 6 4 14z" fill="#3c8a4a"/>';
  if(l)s+=`<g fill="url(#taage)"><ellipse cx="-24" cy="1" rx="42" ry="13"/><ellipse cx="26" cy="5" rx="44" ry="13"/></g>`;
  return {top,svg:`<svg class="slot" viewBox="-70 -132 140 152" aria-hidden="true"><defs>${def}${l?rad('taage','#eaf1fb'):''}</defs>${s}</svg>`};
}
/* ---------- Kort ---------- */
// omr = det stykke af verden, som billedfilen dækker
const LIG={fil:'kort-l',omr:[-300,-110,1600,900],b:1000,h:650,sted:[[90,560],[235,592],[375,535],[505,597],[645,540],[790,592],[912,485],[765,408],[610,442],[455,385],[300,335],[545,236]],hor:300,sol:[905,60],v:[545,372,310,345],soe:[128,452,92,25],flod:[[165,300],[150,340],[215,375],[150,410],[130,450]],
 bio:[['skov',745,590,185,75],['sne',905,435,240,95],['ruin',540,425,165,62],['ild',420,335,330,58]]};
const HOEJ={fil:'kort-h',omr:[-120,-190,940,1270],b:700,h:920,sted:[[85,850],[235,885],[385,835],[535,885],[620,765],[470,705],[315,745],[155,690],[95,575],[245,535],[400,575],[440,372]],hor:440,sol:[120,150],v:[440,520,300,370],soe:[600,600,84,26],flod:[[640,440],[620,480],[660,520],[610,560],[600,600]],
 bio:[['skov',570,725,190,75],['sne',215,715,200,72],['ruin',150,550,190,62],['ild',420,500,230,80]]};
function kurve(p){ let d=`M${p[0]}`; const pk=[]; for(let i=0;i<p.length-1;i++){ const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c,q=[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],w=[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6]; d+=`C${q} ${w} ${c}`; for(let t=0;t<1;t+=.08){const u=1-t;pk.push([0,1].map(z=>u*u*u*b[z]+3*u*u*t*q[z]+3*u*t*t*w[z]+t*t*t*c[z]));} } return {d,pk}; }
function plads(W,H){ const K=H>W?HOEJ:LIG,ned=H>W?104:98,op=H>W?56:6,s=Math.min(W/K.b,(H-ned-op)/K.h),ox=(W-K.b*s)/2,oy=op+(H-ned-op-K.h*s)/2,[a,b,c,d]=K.omr;
  return {s,fil:K.fil,ramme:[a*s+ox,b*s+oy,c*s,d*s],p:K.sted.map(([x,y])=>[x*s+ox,y*s+oy]),krater:[K.v[0]*s+ox,(K.v[1]-K.v[3])*s+oy+8*s],soe:[K.soe[0]*s+ox,K.soe[1]*s+oy,K.soe[2]*s,K.soe[3]*s]}; }
const SKY='<svg viewBox="0 0 200 84" aria-hidden="true"><defs><linearGradient id="skyg1" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#b9d5ec"/></linearGradient></defs><g fill="url(#skyg1)"><circle cx="42" cy="52" r="22"/><circle cx="74" cy="36" r="29"/><circle cx="110" cy="33" r="25"/><circle cx="140" cy="46" r="24"/><circle cx="168" cy="57" r="17"/><path d="M24 74Q10 74 14 60H184Q190 74 172 74Z"/></g><g fill="#fff"><circle cx="68" cy="30" r="20"/><circle cx="106" cy="27" r="16"/><circle cx="38" cy="46" r="13"/></g></svg>';
const DRAGE='<svg viewBox="0 0 120 80" aria-hidden="true"><g stroke="#12291f" stroke-width="2" stroke-linejoin="round"><path class="vinge" d="M58 40Q62 10 92 4 84 14 86 24 78 22 76 32 70 30 68 42z" fill="#8f2436"/><path d="M4 50Q22 56 40 44 56 32 74 38 84 40 90 32 94 24 106 26L118 32Q112 40 102 38 98 52 82 54 56 60 42 52 24 62 4 50z" fill="#c8372d"/><path d="M46 52q18 6 38 1-14-8-38-1z" fill="#ffd9a0"/><path class="vinge" d="M52 42Q42 12 62 0 62 12 72 18 66 22 72 32 66 32 68 42z" fill="#f2923a"/><path d="M96 26l-6-9 11 7z" fill="#fff0cc"/></g><circle cx="105" cy="30" r="1.800" fill="#12291f"/></svg>';
const FLAG='<svg viewBox="-3 -24 34 26" aria-hidden="true"><path d="M0 2V-21" stroke="#2b2440" stroke-width="2.600" stroke-linecap="round"/><path class="flag" d="M1-20q7-4 12 0t13 0v12q-7 4-13 0t-12 0z" fill="#e2453a" stroke="#2b2440" stroke-width="1.800" stroke-linejoin="round"/><circle cy="-22" r="2" fill="#f2b32c"/></svg>';
const SKJOLD=l=>`<svg viewBox="-19 -19 38 42" aria-hidden="true"><path d="M-16-14q16 5 32 0v14q0 14-16 20-16-6-16-20z" fill="${l?'#7f8aa3':'#d23b34'}" stroke="${l?'#55617c':'#2b2440'}" stroke-width="2.400"/><path d="M0-12q8 0 16-2v14q0 14-16 20z" fill="#000" opacity=".17"/><path d="M-12-10q12 3.500 24 0V0q0 11-12 15.500Q-12 11-12 0z" fill="none" stroke="${l?'#b9c2d3':'#ffd35c'}" stroke-width="1.900"/></svg>`;
return {farvelag,brik,borg,plads,lin,rad,lys,moerk,bl,frø,kurve,LIG,HOEJ,LAND,SKY,DRAGE,FLAG,SKJOLD};
})();
