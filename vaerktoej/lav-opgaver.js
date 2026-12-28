// Laver opgaver ud fra partier, hvor computeren spiller mod sig selv. Skriver opgaver.js.
const S=require('../motor.js'),fs=require('fs'),path=require('path');
let x=20261228; const rnd=()=>{x|=0;x=x+0x6D2B79F5|0;let t=Math.imul(x^x>>>15,1|x);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const ANTAL=40, trin=[[],[],[],[],[]], set=new Set();
const spejl=f=>{const p=f.split(' ');return p[0].split('/').reverse().map(r=>[...r].map(c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase()).join('')).join('/')+' w - - 0 1';};
const t0=Date.now();
while(trin.some(t=>t.length<ANTAL)&&Date.now()-t0<420000){
  const st=new S.Stilling(); const brugt=new Set();
  for(let i=0;i<140;i++){
    const m=S.vaelgTraek(st.fen(),2.5+rnd()*5,[],200,rnd); if(!m)break; st.flyt(m);
    if(st.halv>40||st.forLidt())break; if(i<10)continue;
    const fen=st.tur?spejl(st.fen()):st.fen().split(' ')[0]+' w - - 0 1';
    const q=new S.Stilling(fen); if(set.has(fen)||!q.traek().length)continue;
    const brikker=fen.split(' ')[0].replace(/[^a-z]/gi,'').length;
    const gem=(t,l,k)=>{ if(trin[t].length>=ANTAL||brugt.has(t))return; brugt.add(t); set.add(fen); trin[t].push({fen,n:k,l:S.uci(l)}); };
    const m1=S.matI(q,1);
    if(m1.length){ if(m1.length===1)gem(brikker<=14?0:1,m1[0],1); continue; }
    if(!brugt.has(2)&&trin[2].length<ANTAL&&!q.iSkak()){
      const r=S.rodScorer(q,3),nu=S.vurder(q);
      if(r.length>5&&r[0].v<5000&&r[0].v-r[1].v>=250&&r[0].v-nu>=250&&r[0].v>100&&!S.forv(r[0].m)){ gem(2,r[0].m,0); continue; }
    }
    const t2=brikker<=12?3:4;
    if(!brugt.has(t2)&&trin[t2].length<ANTAL){ const m2=S.matI(q,2); if(m2.length===1)gem(t2,m2[0],2); }
  }
}
for(const t of trin)t.sort((a,b)=>a.fen.split(' ')[0].replace(/[^a-z]/gi,'').length-b.fen.split(' ')[0].replace(/[^a-z]/gi,'').length);
fs.writeFileSync(path.join(__dirname,'../opgaver.js'),'// Lavet af vaerktoej/lav-opgaver.js. n: 1 = mat i 1, 2 = mat i 2, 0 = vind en brik.\n(function(G){G.OPGAVER='+JSON.stringify(trin).replace(/\},\{/g,'},\n{')+';if(typeof module!=="undefined")module.exports=G.OPGAVER;})(typeof self!=="undefined"?self:globalThis);\n');
console.log(trin.map(t=>t.length),Math.round((Date.now()-t0)/1000)+'s');
