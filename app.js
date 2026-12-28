'use strict';
self.SAET=[];
const $=s=>document.querySelector(s), {Stilling,fra,til,forv,TEGN,VAERDI}=Skak;
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e;};
const IK={
 lyd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/></svg>',
 stum:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>'};

/* ---------- Gemt på iPad'en ---------- */
const NYT={aaben:1,vundet:[],tabt:0,mildere:0,saet:'eventyr',lyd:true,otrin:0,opoint:0,onr:[0,0,0,0,0],parti:null,overfor:false};
let D={...NYT}; try{D={...NYT,...JSON.parse(localStorage.getItem('ridderskak')||'{}')};}catch(e){}
const gem=()=>{try{localStorage.setItem('ridderskak',JSON.stringify(D));}catch(e){}};

/* ---------- Brikker, lyd ---------- */
const saet=id=>SAET.find(s=>s.id===(id||D.saet))||SAET[0];
function tegn(t,f,id,egen){ // t: 'p'..., f: 'w'/'b'
  const s=saet(id),c={...s.farver[f],...egen},b=(s.brikker.w?s.brikker[f]:s.brikker)[t];
  return `<svg class="brik" viewBox="0 0 100 100" style="--f:${c.f};--s:${c.s};--a:${c.a}" aria-hidden="true">${b}</svg>`;
}
let ac;
function tone(...n){ if(!D.lyd)return; try{ ac=ac||new (self.AudioContext||self.webkitAudioContext)(); ac.resume(); n.forEach(([hz,ved,l])=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+ved;o.type='triangle';o.frequency.value=hz;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+l);}); }catch(e){} }
const LYD={flyt:()=>tone([260,0,.09]),slag:()=>tone([180,0,.12],[120,.05,.14]),skak:()=>tone([520,0,.12],[660,.1,.18]),nej:()=>tone([150,0,.12]),vind:()=>tone([523,0,.2],[659,.15,.2],[784,.3,.2],[1047,.45,.5]),tab:()=>tone([330,0,.25],[262,.22,.4])};
function laes(t){ if(!('speechSynthesis' in self))return; speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='da-DK'; const v=speechSynthesis.getVoices().find(v=>/^da/i.test(v.lang)); if(v)u.voice=v; u.rate=.9; speechSynthesis.speak(u); }

/* ---------- Modstandere og kort ---------- */
const MOD=[['Pip','b','p'],['Ulf','w','p'],['Gnist','b','n','#c96a2b'],['Rap','w','n','#c9a27a'],['Mos','b','b'],['Ask','w','b'],['Luna','w','q'],['Kong Bo','w','k'],['Torn','b','n','#7b4a94'],['Storm','w','n','#6f8fb0'],['Ilda','b','q','#c8372d'],['Dragekongen','b','k','#7a1f2b']]
 .map(([navn,f,t,farve])=>({navn,svg:()=>tegn(t,f,'eventyr',farve?{f:farve}:{})}));
const STED=[[95,520],[235,560],[375,505],[500,570],[640,520],[785,560],[900,455],[770,375],[620,390],[465,345],[330,265],[560,175]];
function vis(id){ for(const s of ['kort','spil'])$('#'+s).hidden=s!==id; }
function kort(){
  parti=null; tur++; vis('kort'); $('#lyd').innerHTML=D.lyd?IK.lyd:IK.stum; $('#lyd').setAttribute('aria-label',D.lyd?'Slå lyd fra':'Slå lyd til');
  let vej='M'+STED[0]; for(let i=1;i<STED.length;i++){const [a,b]=STED[i-1],[c,d]=STED[i];vej+=i===6?` C${a+90} ${b} ${c+50} ${d+70} ${c} ${d}`:i===11?` C${a-10} ${b-90} ${c-130} ${d+20} ${c} ${d}`:` C${(a+c)/2} ${b} ${(a+c)/2} ${d} ${c} ${d}`;}
  let s=`<svg viewBox="0 0 1000 650" role="group" aria-label="Kort over borge">
  <circle cx="860" cy="95" r="46" fill="#f9d976"/>
  <path d="M330 300L560 60L800 300Z" fill="#8d93a8"/><path d="M560 60L498 125L530 118L556 142L590 116L625 128Z" fill="#fff"/><path d="M130 320L300 130L480 320Z" fill="#a3a9bb"/><path d="M300 130L262 172L292 166L318 180L340 172Z" fill="#fff"/>
  <path d="M-1200 330H0Q190 210 430 290T1000 260H2200V1600H-1200Z" fill="#a9cc83"/><path d="M-1200 430H0Q260 340 540 425T1000 400H2200V1600H-1200Z" fill="#8dbb6c"/><path d="M-1200 545H0Q300 455 600 505T1000 500H2200V1600H-1200Z" fill="#6da05a"/>
  <g fill="#3f6f45">${[[60,400],[110,380],[190,420],[930,330],[965,350],[880,345],[40,600],[700,610],[720,450],[250,370],[860,620],[560,470]].map(([x,y])=>`<path d="M${x} ${y-48}l19 34h-9l14 22h-48l14-22h-9z"/>`).join('')}</g>
  <path d="${vej}" fill="none" stroke="#c9a868" stroke-width="22" stroke-linecap="round"/><path d="${vej}" fill="none" stroke="#f0d9a0" stroke-width="15" stroke-linecap="round"/>`;
  STED.forEach(([x,y],i)=>{ const n=i+1,l=n>D.aaben,v=D.vundet.includes(n),nu=n===D.aaben&&!v,st=n===12?1.45:1,f=l?'#b9b7ad':v?'#fbf0d6':'#f0b429';
    s+=`<g class="borg${l?' laast':''}${nu?' nu':''}" data-n="${n}" ${l?'':'tabindex="0"'} role="button" aria-disabled="${l}" aria-label="Borg ${n}, ${MOD[i].navn}${l?', låst':v?', vundet':''}" transform="translate(${x} ${y}) scale(${st})">
    <circle r="48" cy="-14" fill="transparent"/>${nu?'<ellipse class="ring" cy="12" rx="50" ry="17" fill="#fff" opacity=".75"/>':''}
    <g fill="${f}" stroke="#2b2a3a" stroke-width="3.5" stroke-linejoin="round"><path d="M-36 14V-34h8v7h7v-7h8v14h26v-14h8v7h7v-7h8V14z"/><path d="M-9 14V2a9 9 0 0 1 18 0v12z" fill="#7a5230"/></g>
    ${v?'<path d="M-24-34V-66l22 9-22 9" fill="#c8372d" stroke="#2b2a3a" stroke-width="3" stroke-linejoin="round"/>':''}
    <circle cy="28" r="16" fill="${l?'#8a887f':'#c8372d'}" stroke="#2b2a3a" stroke-width="3"/><text y="35.5">${n}</text></g>`; });
  $('#land').innerHTML=s+'</svg>';
  $('#land').querySelectorAll('.borg').forEach(b=>{const g=()=>{const n=+b.dataset.n;n>D.aaben?LYD.nej():moed(n);};b.onclick=g;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g();}};});
  $('#fortsaet')?.remove();
  if(D.parti){const k=el('button','knap guld','Spil videre');k.id='fortsaet';k.onclick=genoptag;$('#kort nav').prepend(k);}
}

/* ---------- Dialog ---------- */
let maaLukke=true;
function boks(html,knapper,luk=true){ const d=$('#boks'); d.innerHTML=html; maaLukke=luk; const r=el('div','raekke'); knapper.forEach(([t,f,k])=>{const b=el('button',k||'knap',t);b.onclick=()=>{d.close();f&&f();};r.append(b);}); d.append(r); if(!d.open)d.showModal(); return d; }
$('#boks').addEventListener('cancel',e=>{if(!maaLukke)e.preventDefault();});
$('#boks').addEventListener('click',e=>{if(maaLukke&&e.target===$('#boks'))$('#boks').close();});
function moed(n){
  const m=MOD[n-1],d=boks(`<div class="portraet">${m.svg()}</div><h2>${m.navn}</h2><p>Hvem vil du være?</p>`,[
    [tegn('k','w'),()=>start({slags:'borg',n,farve:0}),'vaelg'],[tegn('k','b'),()=>start({slags:'borg',n,farve:8}),'vaelg']]);
  const b=d.querySelectorAll('.vaelg'); b[0].setAttribute('aria-label','Hvid'); b[1].setAttribute('aria-label','Sort');
}
function vaelgSaet(){
  const d=boks('<h2>Brikker</h2>',[]),r=d.querySelector('.raekke');
  SAET.forEach(s=>{const k=el('button','saetkort',`<div>${[...'kqbnrp'].map(t=>tegn(t,'w',s.id)).join('')}${[...'kqbnrp'].map(t=>tegn(t,'b',s.id)).join('')}</div>`);k.append(s.navn);k.setAttribute('aria-pressed',s===saet());k.onclick=()=>{D.saet=s.id;gem();LYD.flyt();vaelgSaet();if(parti)tegnAlt();};r.append(k);});
  const l=el('div','raekke'),ok=el('button','knap roed','Færdig');ok.style.marginTop='18px';ok.onclick=()=>d.close();l.append(ok);d.append(l);
  if(!parti){const n=el('button','lille','Til voksne: slet alt og start forfra');n.onclick=()=>boks('<h2>Slet alt?</h2><p>Alle vundne borge og opgaver bliver slettet.</p>',[['Nej'],['Slet alt',()=>{D={...NYT,vundet:[],onr:[0,0,0,0,0],saet:D.saet};gem();kort();},'knap roed']]);d.append(n);}
}

/* ---------- Bræt ---------- */
let parti=null,st=null,vend=false,dele={},valgt=-1,tur=0,laast=false,sidst=0;
const pos=s=>{let r=s>>4,k=s&7;if(vend){r=7-r;k=7-k;}return [k*12.5+'%',r*12.5+'%'];};
function felter(){
  const b=$('#braet'); b.innerHTML=''; dele={};
  for(let r=0;r<8;r++)for(let k=0;k<8;k++){const s=r*16+k,f=el('div','felt'+((r+k)%2?'':' ly'));f.dataset.s=s;[f.style.left,f.style.top]=pos(s);if(k===(vend?7:0))f.append(el('i','r',8-r));if(r===(vend?0:7))f.append(el('i','k','abcdefgh'[k]));b.append(f);}
}
function brikEl(s,p){const e=el('div','b',tegn(TEGN[p&7],p&8?'b':'w'));e.dataset.p=p;[e.style.left,e.style.top]=pos(s);if(parti.slags==='to'&&D.overfor&&p&8)e.classList.add('vendt');$('#braet').append(e);return e;}
function ajour(){ // Få brættet til at passe med stillingen
  for(const s in dele)if(+dele[s].dataset.p!==st.b[s]){dele[s].remove();delete dele[s];}
  for(let s=0;s<120;s++){if(s&0x88)continue;if(st.b[s]&&!dele[s])dele[s]=brikEl(s,st.b[s]);}
  document.querySelectorAll('.felt').forEach(f=>{f.classList.toggle('valgt',+f.dataset.s===valgt);f.classList.toggle('sidst',!!sidst&&(+f.dataset.s===fra(sidst)||+f.dataset.s===til(sidst)));});
  tagne();
}
function tegnAlt(){felter();ajour();}
function flytEl(a,z){const e=dele[a];if(!e)return;if(dele[z])dele[z].remove();delete dele[a];dele[z]=e;[e.style.left,e.style.top]=pos(z);}
function tagne(){ const t=$('#taget'); t.innerHTML=''; if(parti.slags==='opg')return; const fuld={1:8,2:2,3:2,4:2,5:1},n={}; for(let s=0;s<120;s++)if(!(s&0x88)&&st.b[s])n[st.b[s]]=(n[st.b[s]]||0)+1;
  for(const f of [8,0])for(const k of [5,4,3,2,1])for(let i=n[k|f]||0;i<fuld[k];i++)t.insertAdjacentHTML('beforeend',tegn(TEGN[k],f?'b':'w')); }
function mere(){ let v=0; for(let s=0;s<120;s++)if(!(s&0x88)&&st.b[s])v+=VAERDI[st.b[s]&7]*(st.b[s]&8?-1:1); return v; }

let ned=null;
const feltVed=e=>{const r=$('#braet').getBoundingClientRect(),b=8,x=Math.floor((e.clientX-r.left-b)/(r.width-2*b)*8),y=Math.floor((e.clientY-r.top-b)/(r.height-2*b)*8);if(x<0||y<0||x>7||y>7)return -1;return vend?(7-y)*16+7-x:y*16+x;};
const minTur=()=>parti&&!laast&&(parti.slags==='to'||st.tur===(parti.farve||0));
$('#braet').addEventListener('pointerdown',e=>{
  if(!e.isPrimary||!minTur())return; const s=feltVed(e);if(s<0)return; const p=st.b[s];
  if(p&&(p&8)===st.tur){ const igen=valgt===s; valgt=s; ajour(); ned={s,igen,x:e.clientX,y:e.clientY,el:dele[s],flyttet:false}; try{$('#braet').setPointerCapture(e.pointerId);}catch(_){} }
  else if(valgt>=0){ const a=valgt; proev(a,s); }
});
$('#braet').addEventListener('pointermove',e=>{ if(!ned||!e.isPrimary)return; const dx=e.clientX-ned.x,dy=e.clientY-ned.y; if(!ned.flyttet&&Math.hypot(dx,dy)<9)return; ned.flyttet=true; ned.el.classList.add('traek'); ned.el.style.translate=`${dx}px ${dy}px`; });
const slip=(e,af)=>{ if(!ned||!e.isPrimary)return; const n=ned;ned=null; n.el.classList.remove('traek');n.el.style.translate='';
  if(af)return; if(n.flyttet){const z=feltVed(e);if(z>=0&&z!==n.s)proev(n.s,z);} else if(n.igen){valgt=-1;ajour();} };
$('#braet').addEventListener('pointerup',e=>slip(e)); $('#braet').addEventListener('pointercancel',e=>slip(e,true));
function proev(a,z){
  const L=st.traek().filter(m=>fra(m)===a&&til(m)===z);
  if(!L.length){ const e=dele[a]; e.classList.remove('nej');void e.offsetWidth;e.classList.add('nej'); LYD.nej(); sig(st.iSkak()?'Skak! Pas på kongen.':'Det må den ikke.'); return; }
  if(L.length>1){ const f=st.tur?'b':'w'; const d=boks('<h2>Vælg brik</h2>',[5,4,3,2].map(k=>[tegn(TEGN[k],f),()=>udfoer(L.find(m=>forv(m)===k)),'vaelg']),false); d.querySelectorAll('.vaelg').forEach((b,i)=>b.setAttribute('aria-label',['Dronning','Tårn','Løber','Springer'][i])); return; }
  udfoer(L[0]);
}
function spilTraek(m){ // Flyt på brættet og i stillingen
  const slag=st.b[til(m)]||Skak.flag(m)===1; st.flyt(m); parti.traek.push(m); parti.noegler.push(st.noegle()); sidst=m; valgt=-1;
  flytEl(fra(m),til(m)); if(Skak.flag(m)===2){const z=til(m);z>fra(m)?flytEl(z+1,z-1):flytEl(z-2,z+1);} ajour();
  st.iSkak()?LYD.skak():slag?LYD.slag():LYD.flyt();
}
function udfoer(m){ if(parti.slags==='opg')return opgTraek(m); spilTraek(m); videre(); }

/* ---------- Parti ---------- */
const sig=t=>{$('#status').textContent=t;};
function slut(){ if(!st.traek().length)return st.iSkak()?'mat':'pat'; if(st.halv>=100||st.forLidt())return 'remis'; const k=parti.noegler; return k.filter(x=>x===k[k.length-1]).length>=3?'remis':''; }
function start(p,gamle){
  tur++; parti={...p,traek:[],noegler:[]}; st=new Stilling(); parti.noegler.push(st.noegle()); sidst=0;valgt=-1;laast=false;vend=p.farve===8;
  (gamle||[]).forEach(m=>{st.flyt(m);parti.traek.push(m);parti.noegler.push(st.noegle());sidst=m;});
  vis('spil'); $('#skjolde').innerHTML=''; tegnAlt();
  $('#modstander').innerHTML=p.slags==='borg'?MOD[p.n-1].svg()+MOD[p.n-1].navn:'To spillere';
  knapper(p.slags==='borg'?[['Kort',kort],['Giv op',()=>boks('<h2>Giv op?</h2>',[['Nej'],['Ja',()=>faerdig('opgivet'),'knap roed']])]]
    :[['Kort',kort],['Vend sort',()=>{D.overfor=!D.overfor;gem();tegnAlt();}],['Nyt spil',()=>boks('<h2>Nyt spil?</h2>',[['Nej'],['Ja',()=>start({slags:'to'}),'knap roed']])]]);
  videre();
}
function genoptag(){const p=D.parti;try{start({slags:p.slags,n:p.n,farve:p.farve},p.traek);}catch(e){D.parti=null;gem();kort();}}
function knapper(L){const k=$('#spilknapper');k.innerHTML='';L.forEach(([t,f,c])=>{const b=el('button',c||'knap',t);b.onclick=f;k.append(b);});}
function videre(){
  D.parti={slags:parti.slags,n:parti.n,farve:parti.farve,traek:parti.traek};gem();
  const s=slut(); if(s)return faerdig(s);
  const skak=st.iSkak()?'Skak! ':'';
  if(parti.slags==='to')return sig(skak+(st.tur?'Sort':'Hvid')+' skal rykke.');
  if(st.tur===parti.farve)return sig(skak+'Din tur.');
  sig(skak+MOD[parti.n-1].navn+' tænker …');
  const t=tur,t0=Date.now();
  taenk(st.fen(),parti.n-(parti.n===D.aaben?D.mildere:0),parti.noegler).then(m=>setTimeout(()=>{if(t!==tur||!parti)return;spilTraek(m);videre();},Math.max(0,750-(Date.now()-t0))));
}
let arb,nr=0,venter={};
try{arb=new Worker('worker.js');arb.onmessage=e=>{venter[e.data.id]?.(e.data.m);delete venter[e.data.id];};arb.onerror=()=>{arb=null;for(const i in venter)venter[i](0);venter={};};}catch(e){arb=null;}
async function taenk(fen,styrke,gamle){ let m=0; if(arb)m=await new Promise(r=>{const id=++nr;venter[id]=r;arb.postMessage({id,fen,styrke,gamle});}); return m||Skak.vaelgTraek(fen,styrke,gamle,1200); }
function faerdig(s){
  tur++; laast=true; D.parti=null;
  if(parti.slags==='to'){gem();const t=s==='mat'?(st.tur?'Hvid':'Sort')+' vandt!':'Uafgjort';sig(t);if(s==='mat'){LYD.vind();konfetti();}return setTimeout(()=>boks(`<h2>${t}</h2>`,[['Kort',kort],['Nyt spil',()=>start({slags:'to'}),'knap roed']],false),900);}
  const n=parti.n,m=MOD[n-1],vandt=s==='mat'&&st.tur!==parti.farve,uaf=s==='pat'||s==='remis'; let h,p,k;
  const igen=['Spil igen',()=>start({slags:'borg',n,farve:parti.farve})];
  if(vandt){
    const foer=D.aaben,klar=mere()*(parti.farve?-1:1)>=900;
    if(!D.vundet.includes(n))D.vundet.push(n); D.tabt=0;
    if(n===D.aaben){ // Klar sejr åbner to borge
      const hop=klar&&!D.mildere&&n<11?2:1; if(hop===2)D.vundet.push(n+1); D.aaben=Math.min(12,n+hop); D.mildere=0; }
    LYD.vind();konfetti(); h='Du vandt!'; p=n===12?'Du slog Dragekongen!':D.aaben-foer===2?'Flot! To borge er dine.':D.aaben>foer?'Borgen er din.':'Godt spillet.';
    k=[['Kort',kort]]; if(D.aaben>foer)k.push(['Næste borg',()=>{const x=D.aaben;kort();moed(x);},'knap roed']); else k.push([...igen,'knap roed']);
  } else {
    if(!uaf&&n===D.aaben&&++D.tabt>=2){D.tabt=0;D.mildere=Math.min(3,D.mildere+1);} // To nederlag: blidere modstander
    LYD.tab(); h=uaf?'Uafgjort':m.navn+' vandt'; p=uaf?'Det var tæt!':'Prøv igen. Du kan godt!'; k=[['Kort',kort],[...igen,'knap roed']];
  }
  gem(); sig(h); setTimeout(()=>boks(`<div class="portraet">${m.svg()}</div><h2>${h}</h2><p>${p}</p>`,k,false),1000);
}
function konfetti(){ if(matchMedia('(prefers-reduced-motion:reduce)').matches)return; const f=['#c8372d','#f0b429','#3a62a8','#fff','#4e8350'];for(let i=0;i<60;i++){const e=el('div','konfetti');e.style.cssText=`left:${Math.random()*100}vw;background:${f[i%5]};animation-delay:${Math.random()*.9}s`;document.body.append(e);setTimeout(()=>e.remove(),3700);} }

/* ---------- Opgaver ---------- */
function opgave(){
  tur++; const T=OPGAVER[D.otrin],i=D.onr[D.otrin]%T.length,o=T[i];
  parti={slags:'opg',o,farve:0,fejl:false,trin:o.n,traek:[],noegler:[]}; st=new Stilling(o.fen); sidst=0;valgt=-1;laast=false;vend=false;
  vis('spil'); tegnAlt(); $('#modstander').textContent='Opgaver, trin '+(D.otrin+1); skjolde();
  knapper([['Kort',kort],['Ny opgave',()=>{D.onr[D.otrin]++;gem();opgave();}]]);
  sig(o.n?`Du er hvid. Mat i ${o.n} træk.`:'Du er hvid. Vind en brik.');
}
function skjolde(){ $('#skjolde').innerHTML=[0,1,2,3,4].map(i=>`<svg viewBox="0 0 40 44"><path d="M4 5q16 3 32 0v17q0 13-16 19Q4 35 4 22z" fill="${i<D.opoint?'#f0b429':'#fbf0d6'}" stroke="#2b2a3a" stroke-width="3" stroke-linejoin="round"/></svg>`).join(''); }
function opgTraek(m){
  const o=parti.o; let ok;
  if(o.n){ st.flyt(m); const svar=st.traek(); ok=!svar.length?st.iSkak():parti.trin>1&&svar.every(r=>{st.flyt(r);const g=Skak.matI(st,parti.trin-1).length>0;st.tilbage();return g;}); st.tilbage(); }
  else ok=Skak.uci(m)===o.l;
  const t=tur; laast=true;
  if(!ok){ const f=st.fen(); spilTraek(m); LYD.nej(); sig('Prøv igen.'); if(!parti.fejl){parti.fejl=true;D.opoint--;if(D.opoint<=-3){D.otrin=Math.max(0,D.otrin-1);D.opoint=D.otrin?2:0;}gem();}
    skjolde(); return setTimeout(()=>{if(t!==tur)return;st=new Stilling(f);sidst=0;ajour();laast=false;},900); }
  spilTraek(m); const L=st.traek();
  if(o.n&&L.length){ parti.trin--; sig('Ja! Et træk mere.'); return setTimeout(()=>{if(t!==tur)return;spilTraek(L[0]);laast=false;},800); }
  loest(t);
}
function loest(t){
  const trin=D.otrin; D.onr[trin]++; let nyt=false;
  if(!parti.fejl){D.opoint=Math.max(0,D.opoint)+1;}
  skjolde(); if(D.opoint>=5){ if(D.otrin<4){D.otrin++;nyt=true;} D.opoint=0; } gem();
  LYD.vind(); sig(nyt?'Flot! Nu bliver det sværere.':'Rigtigt!'); if(nyt)konfetti();
  knapper([['Kort',kort],['Næste',opgave,'knap roed']]);
}

/* ---------- Start ---------- */
$('#lyd').onclick=()=>{D.lyd=!D.lyd;gem();kort();LYD.flyt();};
$('#laes').innerHTML=IK.lyd; $('#laes').onclick=()=>laes($('#status').textContent);
$('#tilOpgaver').onclick=opgave; $('#tilTo').onclick=()=>D.parti&&D.parti.slags==='to'?genoptag():start({slags:'to'}); $('#tilSaet').onclick=vaelgSaet;
document.addEventListener('gesturestart',e=>e.preventDefault());
Promise.all(SAET_FILER.map(f=>new Promise(r=>{const s=el('script');s.src='saet/'+f+'.js';s.onload=s.onerror=r;document.head.append(s);}))).then(()=>{SAET.sort((a,b)=>SAET_FILER.indexOf(a.id)-SAET_FILER.indexOf(b.id));kort();});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
