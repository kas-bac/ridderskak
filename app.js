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
function tegnInd(t,f,id,egen){ // t: 'p'..., f: 'w'/'b'
  const s=saet(id); return Grafik.brik((s.brikker.w?s.brikker[f]:s.brikker)[t],{...s.farver[f],...egen},s.lys,t==='p'?.88:1);
}
const tegn=(...a)=>`<svg class="brik" viewBox="0 0 100 100" aria-hidden="true">${tegnInd(...a)}</svg>`;
let ac;
function tone(...n){ if(!D.lyd)return; try{ ac=ac||new (self.AudioContext||self.webkitAudioContext)(); ac.resume(); n.forEach(([hz,ved,l])=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+ved;o.type='triangle';o.frequency.value=hz;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+l);}); }catch(e){} }
const LYD={flyt:()=>tone([260,0,.09]),slag:()=>tone([180,0,.12],[120,.05,.14]),skak:()=>tone([520,0,.12],[660,.1,.18]),nej:()=>tone([150,0,.12]),vind:()=>tone([523,0,.2],[659,.15,.2],[784,.3,.2],[1047,.45,.5]),tab:()=>tone([330,0,.25],[262,.22,.4])};
function laes(t){ if(!('speechSynthesis' in self))return; speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='da-DK'; const v=speechSynthesis.getVoices().find(v=>/^da/i.test(v.lang)); if(v)u.voice=v; u.rate=.9; speechSynthesis.speak(u); }

/* ---------- Modstandere og kort ---------- */
const MOD=['Pip','Ulf','Gnist','Rap','Mos','Ask','Luna','Kong Bo','Torn','Storm','Ilda','Dragekongen'].map((navn,i)=>({navn,svg:(h,k)=>Figurer.svg(i+1,h,k)}));
const scenefil=t=>`billeder/${t}-${innerHeight>innerWidth?'h':'l'}.webp`;
const TEGN_IK={
 Kort:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>','Giv op':'<path d="M6 21V4"/><path d="M6 4q5-3 9 0t5 0v9q-3 2-6 0t-8 0z" fill="#fff"/>',
 Opgaver:'<path d="M12 2.500l2.900 6 6.600.8-4.900 4.500 1.300 6.500-5.900-3.300-5.900 3.300 1.300-6.500L2.500 9.300l6.600-.8z" fill="#ffe07a"/>','To spillere':'<path d="M4 3l12 13M20 3L8 16M13.500 18.500l5-5M10.500 18.500l-5-5M17 17l3.500 3.500M7 17l-3.500 3.500"/>',
 Brikker:'<circle cx="12" cy="7" r="4" fill="#fffaf0"/><path d="M9.500 11h5q0 5 3.500 8H6q3.500-3 3.500-8zM5 21.500h14" fill="#fffaf0"/>','Spil videre':'<path d="M7 4l12 8-12 8z" fill="#fff"/>','Næste':'<path d="M7 4l12 8-12 8z" fill="#fff"/>','Næste borg':'<path d="M7 4l12 8-12 8z" fill="#fff"/>',
 'Ny opgave':'<path d="M20 11a8 8 0 1 0-1.500 6M20 4v7h-7"/>','Nyt spil':'<path d="M20 11a8 8 0 1 0-1.500 6M20 4v7h-7"/>','Spil igen':'<path d="M20 11a8 8 0 1 0-1.500 6M20 4v7h-7"/>','Vend sort':'<path d="M7 20V5M3 9l4-4 4 4M17 4v15M13 15l4 4 4-4"/>'};
const medIkon=t=>TEGN_IK[t]?`<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${TEGN_IK[t]}</svg><span>${t}</span>`:t;
function vis(id){ for(const s of ['kort','spil'])$('#'+s).hidden=s!==id; }
let nyeBorge=[];
function kort(){
  parti=null; tur++; vis('kort'); $('#lyd').innerHTML=D.lyd?IK.lyd:IK.stum; $('#lyd').setAttribute('aria-label',D.lyd?'Slå lyd fra':'Slå lyd til');
  const pl=Grafik.plads(innerWidth,innerHeight),[rx,ry,rw,rh]=pl.ramme;
  let h=`<img class="verden" src="billeder/${pl.fil}.webp" alt="" style="left:${rx}px;top:${ry}px;width:${rw}px;height:${rh}px"><canvas></canvas><div class="sky s1">${Grafik.SKY}</div><div class="sky s2">${Grafik.SKY}</div><div class="flyver">${Grafik.DRAGE}</div>`;
  MOD.map((m,i)=>i).sort((a,b)=>pl.p[a][1]-pl.p[b][1]).forEach(i=>{ const n=i+1,l=n>D.aaben,v=D.vundet.includes(n),nu=n===D.aaben&&!v,b=Grafik.borg(n,l,v),ny=nyeBorge.includes(n);
    h+=`<button class="borg${l?' laast':''}${nu?' nu':''}${ny?' ny':''}" data-n="${n}" aria-disabled="${l}" aria-label="Borg ${n}, ${MOD[i].navn}${l?', låst':v?', vundet':''}" style="left:${pl.p[i][0]}px;top:${pl.p[i][1]}px;--s:${pl.s}">${nu?'<i class="ring"></i>':''}${b.svg}${v?`<span class="flagstang" style="left:${b.top[0]}px;top:${b.top[1]}px">${Grafik.FLAG}</span>`:''}<span class="nr">${Grafik.SKJOLD(l)}<b>${n}</b></span>${nu?`<span class="medalje" style="top:${b.top[1]}px">${MOD[i].svg()}</span>`:''}</button>`; });
  $('#land').innerHTML=h; const ks=new Fx.Lag($('#land canvas')); ks.vis(Fx.kort(pl));
  $('#land').querySelectorAll('.borg').forEach(b=>{b.onclick=()=>{const n=+b.dataset.n;n>D.aaben?LYD.nej():moed(n);};});
  nyeBorge.forEach((n,i)=>setTimeout(()=>{if(!$('#kort').hidden)Fx.glimt(pl.p[n-1][0],pl.p[n-1][1]-50*pl.s,['#ffe07a','#ffffff','#e2453a'],40,1.200);},450+i*350)); nyeBorge=[];
  $('#fortsaet')?.remove();
  if(D.parti){const k=el('button','knap guld',medIkon('Spil videre'));k.id='fortsaet';k.onclick=genoptag;$('#kort nav').prepend(k);}
}

/* ---------- Dialog ---------- */
let maaLukke=true;
function boks(html,knapper,luk=true){ const d=$('#boks'); d.innerHTML=html; maaLukke=luk; const r=el('div','raekke'); knapper.forEach(([t,f,k])=>{const b=el('button',k||'knap',medIkon(t));b.onclick=()=>{d.close();f&&f();};r.append(b);}); d.append(r); if(!d.open)d.showModal(); return d; }
$('#boks').addEventListener('cancel',e=>{if(!maaLukke)e.preventDefault();});
$('#boks').addEventListener('click',e=>{if(maaLukke&&e.target===$('#boks'))$('#boks').close();});
function moed(n){
  const m=MOD[n-1],d=boks(`<div class="banner"><img src="${scenefil(Grafik.LAND[n-1])}" alt="">${m.svg('glad')}</div><h2 class="baand"><span>${m.navn}</span></h2><p>Hvem vil du være?</p>`,[
    [tegn('k','w'),()=>start({slags:'borg',n,farve:0}),'vaelg'],[tegn('k','b'),()=>start({slags:'borg',n,farve:8}),'vaelg']]);
  new Image().src=`billeder/braet-${Grafik.LAND[n-1]}.webp`;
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
let bagNu='',tema='eng',bagLag=null;
function baggrund(t){ tema=t; const f=scenefil(t); if(bagNu===f)return; bagNu=f; $('#bag').innerHTML=`<img src="${f}" alt=""><canvas></canvas>`; bagLag=new Fx.Lag($('#bag canvas')); bagLag.vis(Fx.STEMNING[t]); }
function felter(){
  const b=$('#braet'); b.innerHTML=`<img class="plade" src="billeder/braet-${tema}.webp" alt="">`; dele={};
  for(let r=0;r<8;r++)for(let k=0;k<8;k++){const s=r*16+k,f=el('div','felt'+((r+k)%2?'':' ly'));f.dataset.s=s;[f.style.left,f.style.top]=pos(s);if(k===(vend?7:0))f.append(el('i','r',8-r));if(r===(vend?0:7))f.append(el('i','k','abcdefgh'[k]));b.append(f);}
}
function brikEl(s,p){const e=el('div','b',tegn(TEGN[p&7],p&8?'b':'w'));e.dataset.p=p;[e.style.left,e.style.top]=pos(s);if(parti.slags==='to'&&D.overfor&&p&8)e.classList.add('vendt');$('#braet').append(e);return e;}
function ajour(){ // Få brættet til at passe med stillingen
  for(const s in dele)if(+dele[s].dataset.p!==st.b[s]){dele[s].remove();delete dele[s];}
  for(let s=0;s<120;s++){if(s&0x88)continue;if(st.b[s]&&!dele[s])dele[s]=brikEl(s,st.b[s]);}
  document.querySelectorAll('.felt').forEach(f=>{f.classList.toggle('valgt',+f.dataset.s===valgt);f.classList.toggle('sidst',!!sidst&&(+f.dataset.s===fra(sidst)||+f.dataset.s===til(sidst)));});
  const kk=st.iSkak()?st.konge[st.tur>>3]:-1; for(const s in dele)dele[s].classList.toggle('skakket',+s===kk);
  tagne();
}
function tegnAlt(){felter();ajour();}
function flytEl(a,z){const e=dele[a];if(!e)return;if(dele[z]){const g=dele[z];g.classList.add('slaaet');setTimeout(()=>g.remove(),520);}delete dele[a];dele[z]=e;e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop');[e.style.left,e.style.top]=pos(z);}
function tagne(){ const t=$('#taget'); t.innerHTML=''; if(parti.slags==='opg')return; const fuld={1:8,2:2,3:2,4:2,5:1},n={}; for(let s=0;s<120;s++)if(!(s&0x88)&&st.b[s])n[st.b[s]]=(n[st.b[s]]||0)+1;
  for(const f of [8,0])for(const k of [5,4,3,2,1])for(let i=n[k|f]||0;i<fuld[k];i++)t.insertAdjacentHTML('beforeend',tegn(TEGN[k],f?'b':'w')); }
function mere(){ let v=0; for(let s=0;s<120;s++)if(!(s&0x88)&&st.b[s])v+=VAERDI[st.b[s]&7]*(st.b[s]&8?-1:1); return v; }

let ned=null;
const feltVed=e=>{const r=$('#braet').getBoundingClientRect(),b=$('#braet').clientLeft,x=Math.floor((e.clientX-r.left-b)/(r.width-2*b)*8),y=Math.floor((e.clientY-r.top-b)/(r.height-2*b)*8);if(x<0||y<0||x>7||y>7)return -1;return vend?(7-y)*16+7-x:y*16+x;};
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
  if(slag){const q=$('#braet').getBoundingClientRect(),[a,b]=pos(til(m)).map(parseFloat);setTimeout(()=>Fx.glimt(q.left+(a+6.25)/100*q.width,q.top+(b+6.25)/100*q.height,st.tur?['#5fd4f0','#ffffff','#ffe07a']:['#ff7a2e','#ffd34d','#e2453a']),170);}
  if(parti.slags==='borg'){ const barn=(st.tur^8)===parti.farve; if(barn&&st.iSkak())humor('chok',1800); else if(slag)humor(barn?'ked':'glad',2300); }
  st.iSkak()?LYD.skak():slag?LYD.slag():LYD.flyt();
}
function udfoer(m){ if(parti.slags==='opg')return opgTraek(m); spilTraek(m); videre(); }

/* ---------- Parti ---------- */
let hum='rolig',humTid=0;
function humor(h,ms){ // ms: kun et øjeblik, ellers varer det ved
  if(!ms){hum=h;if(humTid)return;} else {clearTimeout(humTid);humTid=setTimeout(()=>{humTid=0;humor(hum);},ms);}
  const f=$('#modstander .fig'); if(f&&f.dataset.h!==h){f.dataset.h=h;f.innerHTML=Figurer.svg(+f.dataset.n,h);} }
function vaert(n,navn,h='rolig'){ clearTimeout(humTid);humTid=0;hum=h; $('#modstander').innerHTML=`<div class="fig" data-n="${n}" data-h="${h}">${Figurer.svg(n,h)}</div><div class="baand"><span>${navn}</span></div>`; }
const sig=t=>{$('#status').textContent=t;};
function slut(){ if(!st.traek().length)return st.iSkak()?'mat':'pat'; if(st.halv>=100||st.forLidt())return 'remis'; const k=parti.noegler; return k.filter(x=>x===k[k.length-1]).length>=3?'remis':''; }
function start(p,gamle){
  tur++; parti={...p,traek:[],noegler:[]}; st=new Stilling(); parti.noegler.push(st.noegle()); sidst=0;valgt=-1;laast=false;vend=p.farve===8;
  (gamle||[]).forEach(m=>{st.flyt(m);parti.traek.push(m);parti.noegler.push(st.noegle());sidst=m;});
  vis('spil'); baggrund(p.slags==='to'?'eng':Grafik.LAND[p.n-1]); $('#skjolde').innerHTML=''; tegnAlt();
  if(p.slags==='borg')vaert(p.n,MOD[p.n-1].navn); else $('#modstander').innerHTML=`<div class="duel"><div class="ramme">${tegn('k','w')}</div><div class="ramme">${tegn('k','b')}</div></div>`;
  knapper(p.slags==='borg'?[['Kort',kort],['Giv op',()=>boks('<h2>Giv op?</h2>',[['Nej'],['Ja',()=>faerdig('opgivet'),'knap roed']])]]
    :[['Kort',kort],['Vend sort',()=>{D.overfor=!D.overfor;gem();tegnAlt();}],['Nyt spil',()=>boks('<h2>Nyt spil?</h2>',[['Nej'],['Ja',()=>start({slags:'to'}),'knap roed']])]]);
  videre();
}
function genoptag(){const p=D.parti;try{start({slags:p.slags,n:p.n,farve:p.farve},p.traek);}catch(e){D.parti=null;gem();kort();}}
function knapper(L){const k=$('#spilknapper');k.innerHTML='';L.forEach(([t,f,c])=>{const b=el('button',c||'knap',medIkon(t));b.onclick=f;k.append(b);});}
function videre(){
  D.parti={slags:parti.slags,n:parti.n,farve:parti.farve,traek:parti.traek};gem();
  const s=slut(); if(s)return faerdig(s);
  const skak=st.iSkak()?'Skak! ':'';
  if(parti.slags==='to'){document.querySelectorAll('.duel .ramme').forEach((x,i)=>x.classList.toggle('tur',i===st.tur>>3));return sig(skak+(st.tur?'Sort':'Hvid')+' skal rykke.');}
  if(st.tur===parti.farve){humor('rolig');return sig(skak+'Din tur.');}
  humor('taenker');
  sig(skak+MOD[parti.n-1].navn+' tænker …');
  const t=tur,t0=Date.now();
  taenk(st.fen(),parti.n-(parti.n===D.aaben?D.mildere:0),parti.noegler).then(m=>setTimeout(()=>{if(t!==tur||!parti)return;spilTraek(m);videre();},Math.max(0,750-(Date.now()-t0))));
}
let arb,nr=0,venter={};
try{arb=new Worker('worker.js');arb.onmessage=e=>{venter[e.data.id]?.(e.data.m);delete venter[e.data.id];};arb.onerror=()=>{arb=null;for(const i in venter)venter[i](0);venter={};};}catch(e){arb=null;}
async function taenk(fen,styrke,gamle){ let m=0; if(arb)m=await new Promise(r=>{const id=++nr;venter[id]=r;arb.postMessage({id,fen,styrke,gamle});}); return m||Skak.vaelgTraek(fen,styrke,gamle,1200); }
function faerdig(s){
  tur++; laast=true; D.parti=null;
  if(parti.slags==='to'){gem();const t=s==='mat'?(st.tur?'Hvid':'Sort')+' vandt!':'Uafgjort';sig(t);if(s==='mat'){LYD.vind();Fx.konfetti();}return setTimeout(()=>boks(`<h2>${t}</h2>`,[['Kort',kort],['Nyt spil',()=>start({slags:'to'}),'knap roed']],false),900);}
  const n=parti.n,m=MOD[n-1],vandt=s==='mat'&&st.tur!==parti.farve,uaf=s==='pat'||s==='remis'; let h,p,k;
  const igen=['Spil igen',()=>start({slags:'borg',n,farve:parti.farve})];
  if(vandt){
    const foer=D.aaben,klar=mere()*(parti.farve?-1:1)>=900;
    if(!D.vundet.includes(n))D.vundet.push(n); D.tabt=0;
    if(n===D.aaben){ // Klar sejr åbner to borge
      const hop=klar&&!D.mildere&&n<11?2:1; if(hop===2)D.vundet.push(n+1); D.aaben=Math.min(12,n+hop); D.mildere=0; }
    if(n===foer)nyeBorge=D.vundet.filter(x=>x>=n);
    LYD.vind();Fx.konfetti();humor('chok'); h='Du vandt!'; p=n===12?'Du slog Dragekongen!':D.aaben-foer===2?'Flot! To borge er dine.':D.aaben>foer?'Borgen er din.':'Godt spillet.';
    k=[['Kort',kort]]; if(D.aaben>foer)k.push(['Næste borg',()=>{const x=D.aaben;kort();moed(x);},'knap roed']); else k.push([...igen,'knap roed']);
  } else {
    if(!uaf&&n===D.aaben&&++D.tabt>=2){D.tabt=0;D.mildere=Math.min(3,D.mildere+1);} // To nederlag: blidere modstander
    LYD.tab();humor(uaf?'rolig':'glad'); h=uaf?'Uafgjort':m.navn+' vandt'; p=uaf?'Det var tæt!':'Prøv igen. Du kan godt!'; k=[['Kort',kort],[...igen,'knap roed']];
  }
  gem(); sig(h); setTimeout(()=>boks(`<div class="portraet${vandt?' sejr':''}">${m.svg(vandt?'chok':uaf?'rolig':'glad')}</div><h2 class="baand"><span>${h}</span></h2><p>${p}</p>`,k,false),1000);
}

/* ---------- Opgaver ---------- */
function opgave(){
  tur++; const T=OPGAVER[D.otrin],i=D.onr[D.otrin]%T.length,o=T[i];
  parti={slags:'opg',o,farve:0,fejl:false,trin:o.n,traek:[],noegler:[]}; st=new Stilling(o.fen); sidst=0;valgt=-1;laast=false;vend=false;
  vis('spil'); baggrund(['eng','soe','skov','sne','ruin'][D.otrin]); tegnAlt(); vaert(6,'Trin '+(D.otrin+1)); skjolde();
  knapper([['Kort',kort],['Ny opgave',()=>{D.onr[D.otrin]++;gem();opgave();}]]);
  sig(o.n?`Du er hvid. Mat i ${o.n} træk.`:'Du er hvid. Vind en brik.');
}
function skjolde(){ $('#skjolde').innerHTML=[0,1,2,3,4].map(i=>`<svg viewBox="0 0 40 44"><path d="M4 5q16 3 32 0v17q0 13-16 19Q4 35 4 22z" fill="${i<D.opoint?'#f0b429':'#fbf0d6'}" stroke="#2b2a3a" stroke-width="3" stroke-linejoin="round"/></svg>`).join(''); }
function opgTraek(m){
  const o=parti.o; let ok;
  if(o.n){ st.flyt(m); const svar=st.traek(); ok=!svar.length?st.iSkak():parti.trin>1&&svar.every(r=>{st.flyt(r);const g=Skak.matI(st,parti.trin-1).length>0;st.tilbage();return g;}); st.tilbage(); }
  else ok=Skak.uci(m)===o.l;
  const t=tur; laast=true;
  if(!ok){ const f=st.fen(); spilTraek(m); LYD.nej(); humor('ked',1400); sig('Prøv igen.'); if(!parti.fejl){parti.fejl=true;D.opoint--;if(D.opoint<=-3){D.otrin=Math.max(0,D.otrin-1);D.opoint=D.otrin?2:0;}gem();}
    skjolde(); return setTimeout(()=>{if(t!==tur)return;st=new Stilling(f);sidst=0;ajour();laast=false;},900); }
  spilTraek(m); const L=st.traek();
  if(o.n&&L.length){ parti.trin--; sig('Ja! Et træk mere.'); return setTimeout(()=>{if(t!==tur)return;spilTraek(L[0]);laast=false;},800); }
  loest(t);
}
function loest(t){
  const trin=D.otrin; D.onr[trin]++; let nyt=false;
  if(!parti.fejl){D.opoint=Math.max(0,D.opoint)+1;}
  skjolde(); if(D.opoint>=5){ if(D.otrin<4){D.otrin++;nyt=true;} D.opoint=0; } gem();
  LYD.vind(); humor('glad'); sig(nyt?'Flot! Nu bliver det sværere.':'Rigtigt!'); nyt?Fx.konfetti():Fx.glimt(innerWidth/2,innerHeight*.4,['#ffe07a','#ffffff','#5fd4f0'],40,1.500);
  knapper([['Kort',kort],['Næste',opgave,'knap roed']]);
}

/* ---------- Start ---------- */
$('#lyd').onclick=()=>{D.lyd=!D.lyd;gem();kort();LYD.flyt();};
$('#laes').innerHTML=IK.lyd; $('#laes').onclick=()=>laes($('#status').textContent);
$('#tilOpgaver').onclick=opgave; $('#tilTo').onclick=()=>D.parti&&D.parti.slags==='to'?genoptag():start({slags:'to'}); $('#tilSaet').onclick=vaelgSaet;
for(const [id,t] of [['tilOpgaver','Opgaver'],['tilTo','To spillere'],['tilSaet','Brikker']])$('#'+id).innerHTML=medIkon(t);
let maalTid; addEventListener('resize',()=>{clearTimeout(maalTid);maalTid=setTimeout(()=>{if(!SAET.length)return;if(!$('#kort').hidden)kort();else baggrund(tema);},180);});
document.addEventListener('gesturestart',e=>e.preventDefault());
Promise.all(SAET_FILER.map(f=>new Promise(r=>{const s=el('script');s.src='saet/'+f+'.js';s.onload=s.onerror=r;document.head.append(s);}))).then(()=>{SAET.sort((a,b)=>SAET_FILER.indexOf(a.id)-SAET_FILER.indexOf(b.id));kort();});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
