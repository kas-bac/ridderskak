/* Skakregler og modstander. Bruges af siden, af worker.js og af node-testen. */
(function (G) {
'use strict';
const P=1,N=2,B=3,R=4,Q=5,K=6, SORT=8;
const TEGN='.pnbrqk';
const HOP=[-33,-31,-18,-14,14,18,31,33], DIAG=[-17,-15,15,17], LIGE=[-16,-1,1,16], ALLE=DIAG.concat(LIGE);
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
// Felt: række*16+kolonne, række 0 = 8. række.
const feltNavn=s=>'abcdefgh'[s&7]+(8-(s>>4));
const feltNr=n=>(8-+n[1])*16+'abcdefgh'.indexOf(n[0]);
const ROK=new Int32Array(128).fill(15);
ROK[feltNr('e1')]=12; ROK[feltNr('h1')]=14; ROK[feltNr('a1')]=13;
ROK[feltNr('e8')]=3; ROK[feltNr('h8')]=11; ROK[feltNr('a8')]=7;

const fra=m=>m&127, til=m=>(m>>7)&127, forv=m=>(m>>14)&7, flag=m=>(m>>17)&3; // flag: 1 en passant, 2 rokade, 3 dobbelttræk
const lav=(f,t,p,x)=>f|(t<<7)|((p||0)<<14)|((x||0)<<17);

class Stilling {
  constructor(fen){ this.b=new Int32Array(128); this.konge=[0,0]; this.hist=[]; this.laes(fen||START); }
  laes(fen){
    const [br,tur,rok,ep,halv,hel]=fen.split(' ');
    this.b.fill(0); this.hist=[]; let s=0;
    for(const c of br){
      if(c==='/') s=(s&0x70)+16;
      else if(c>='1'&&c<='8') s+=+c;
      else { const l=c.toLowerCase(), t=TEGN.indexOf(l), f=c===l?SORT:0; this.b[s]=t|f; if(t===K)this.konge[f>>3]=s; s++; }
    }
    this.tur=tur==='b'?SORT:0;
    this.rok=(rok.includes('K')?1:0)|(rok.includes('Q')?2:0)|(rok.includes('k')?4:0)|(rok.includes('q')?8:0);
    this.ep=ep&&ep!=='-'?feltNr(ep):-1; this.halv=+(halv||0); this.hel=+(hel||1);
  }
  noegle(){
    let o='';
    for(let r=0;r<8;r++){ let t=0; for(let k=0;k<8;k++){ const p=this.b[r*16+k]; if(!p){t++;continue;} if(t){o+=t;t=0;} const c=TEGN[p&7]; o+=p&8?c:c.toUpperCase(); } if(t)o+=t; if(r<7)o+='/'; }
    const c=(this.rok&1?'K':'')+(this.rok&2?'Q':'')+(this.rok&4?'k':'')+(this.rok&8?'q':'');
    // En passant tæller kun med, når slaget faktisk er lovligt.
    let ep='-';
    if(this.ep>=0 && this.traek(true).some(m=>flag(m)===1)) ep=feltNavn(this.ep);
    return o+' '+(this.tur?'b':'w')+' '+(c||'-')+' '+ep;
  }
  fen(){ return this.noegle()+' '+this.halv+' '+this.hel; }
  angrebet(s,af){
    const b=this.b, d=af?-1:1;
    // Hvid bonde står rækken under (s+15/s+17) og slår opad.
    let t=s+15*d; if(!(t&0x88)&&b[t]===(P|af))return true;
    t=s+17*d; if(!(t&0x88)&&b[t]===(P|af))return true;
    for(const h of HOP){t=s+h; if(!(t&0x88)&&b[t]===(N|af))return true;}
    for(const h of ALLE){t=s+h; if(!(t&0x88)&&b[t]===(K|af))return true;}
    for(const h of DIAG){ for(t=s+h;!(t&0x88);t+=h){const p=b[t]; if(p){ if(p===(B|af)||p===(Q|af))return true; break; }} }
    for(const h of LIGE){ for(t=s+h;!(t&0x88);t+=h){const p=b[t]; if(p){ if(p===(R|af)||p===(Q|af))return true; break; }} }
    return false;
  }
  iSkak(f){ if(f===undefined)f=this.tur; return this.angrebet(this.konge[f>>3],f^8); }
  pseudo(kunSlag){
    const b=this.b,f=this.tur,ud=[];
    for(let s=0;s<120;s++){
      if(s&0x88){s+=7;continue;}
      const p=b[s]; if(!p||(p&8)!==f)continue;
      const t=p&7;
      if(t===P){
        const d=f?16:-16, sidste=f?7:0, start=f?1:6;
        const put=(z,x)=>{ if((z>>4)===sidste){ud.push(lav(s,z,Q),lav(s,z,N));if(!kunSlag)ud.push(lav(s,z,R),lav(s,z,B));} else ud.push(lav(s,z,0,x)); };
        let z=s+d;
        if(!b[z]&&(!kunSlag||(z>>4)===sidste)){ put(z); if(!kunSlag&&(s>>4)===start&&!b[z+d])ud.push(lav(s,z+d,0,3)); }
        for(const e of [d-1,d+1]){ z=s+e; if(z&0x88)continue; if(b[z]&&(b[z]&8)!==f)put(z); else if(z===this.ep&&!b[z])ud.push(lav(s,z,0,1)); }
      } else {
        const D=t===N?HOP:t===B?DIAG:t===R?LIGE:ALLE, glid=t>=B&&t<=Q;
        for(const h of D){ let z=s+h; while(!(z&0x88)){ const q=b[z]; if(q){ if((q&8)!==f)ud.push(lav(s,z)); break; } if(!kunSlag)ud.push(lav(s,z)); if(!glid)break; z+=h; } }
        if(t===K&&!kunSlag){
          const kk=f?4:1,kd=f?8:2,m=f^8;
          if((this.rok&kk)&&!b[s+1]&&!b[s+2]&&!this.angrebet(s,m)&&!this.angrebet(s+1,m))ud.push(lav(s,s+2,0,2));
          if((this.rok&kd)&&!b[s-1]&&!b[s-2]&&!b[s-3]&&!this.angrebet(s,m)&&!this.angrebet(s-1,m))ud.push(lav(s,s-2,0,2));
        }
      }
    }
    return ud;
  }
  flyt(m){
    const b=this.b,a=fra(m),z=til(m),x=flag(m),f=this.tur,p=b[a];
    let slag=b[z], ss=z; if(x===1){ss=z+(f?-16:16);slag=b[ss];b[ss]=0;}
    this.hist.push(m,slag,this.rok,this.ep,this.halv);
    b[a]=0; b[z]=forv(m)?(forv(m)|f):p;
    if((p&7)===K){ this.konge[f>>3]=z; if(x===2){ if(z>a){b[z-1]=b[z+1];b[z+1]=0;}else{b[z+1]=b[z-2];b[z-2]=0;} } }
    this.rok&=ROK[a]&ROK[z]; this.ep=x===3?(a+z)>>1:-1;
    this.halv=(slag||(p&7)===P)?0:this.halv+1; if(f)this.hel++; this.tur=f^8;
    if(this.angrebet(this.konge[f>>3],f^8)){this.tilbage();return false;}
    return true;
  }
  tilbage(){
    const h=this.hist,b=this.b; this.halv=h.pop();this.ep=h.pop();this.rok=h.pop(); const slag=h.pop(),m=h.pop();
    this.tur^=8; const f=this.tur,a=fra(m),z=til(m),x=flag(m); if(f)this.hel--;
    b[a]=forv(m)?(P|f):b[z]; b[z]=0;
    if(x===1)b[z+(f?-16:16)]=slag; else b[z]=slag;
    if((b[a]&7)===K){ this.konge[f>>3]=a; if(x===2){ if(z>a){b[z+1]=b[z-1];b[z-1]=0;}else{b[z-2]=b[z+1];b[z+1]=0;} } }
  }
  traek(kunSlag){ return this.pseudo(kunSlag).filter(m=>{ if(!this.flyt(m))return false; this.tilbage(); return true; }); }
  forLidt(){
    const lette=[]; for(let s=0;s<120;s++){ if(s&0x88)continue; const t=this.b[s]&7; if(!t||t===K)continue; if(t===P||t===R||t===Q)return false; lette.push([t,((s>>4)+s)&1]); }
    if(lette.length<2)return true;
    return lette.every(l=>l[0]===B&&l[1]===lette[0][1]);
  }
}

/* ---------- Vurdering ---------- */
const VAERDI=[0,100,320,330,500,900,0];
const T={
 1:[0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
 2:[-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
 3:[-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
 4:[0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
 5:[-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
 6:[-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]
};
const midte=s=>{const r=s>>4,k=s&7;return Math.max(3-r,r-4)+Math.max(3-k,k-4);};
function vurder(st){
  const b=st.b; let v=0,tung=[0,0],mat=[0,0];
  for(let s=0;s<120;s++){ if(s&0x88){s+=7;continue;} const p=b[s]; if(!p)continue; const t=p&7,c=p>>3; if(t!==P)tung[c]+=VAERDI[t]; mat[c]+=VAERDI[t]; if(t===K)continue;
    const r=s>>4,k=s&7,i=(c?7-r:r)*8+k,x=VAERDI[t]+T[t][i]; v+=c?-x:x; }
  const slut=tung[0]+tung[1]<=2600;
  for(const c of [0,1]){ const s=st.konge[c],r=s>>4,k=s&7; const x=slut?-midte(s)*10:T[6][(c?7-r:r)*8+k]; v+=c?-x:x; }
  if(slut&&Math.abs(mat[0]-mat[1])>=400){ // Jag kongen ud til kanten
    const c=mat[0]>mat[1]?0:1,a=st.konge[c],z=st.konge[1-c];
    const x=midte(z)*14+(14-Math.abs((a>>4)-(z>>4))-Math.abs((a&7)-(z&7)))*6; v+=c?-x:x; }
  return st.tur?-v:v;
}
const MAT=100000;
let stop=0,knuder=0,STOPPET={};
function sorter(st,L,foerst){ const b=st.b; return L.map(m=>{const s=b[til(m)]&7; return [m===foerst?1e6:s?VAERDI[s]*10-(b[fra(m)]&7)+1000:forv(m)===Q?900:0,m];}).sort((a,z)=>z[0]-a[0]).map(x=>x[1]); }
function ro(st,a,z,d){
  if((++knuder&1023)===0&&stop&&Date.now()>stop)throw STOPPET;
  const v=vurder(st); if(v>=z)return v; if(v>a)a=v; if(d<=0)return a;
  for(const m of sorter(st,st.pseudo(true))){ if(!st.flyt(m))continue; const x=-ro(st,-z,-a,d-1); st.tilbage(); if(x>=z)return x; if(x>a)a=x; }
  return a;
}
function soeg(st,d,a,z,ply){
  if((++knuder&1023)===0&&stop&&Date.now()>stop)throw STOPPET;
  if(st.halv>=100||st.forLidt())return 0;
  const skak=st.iSkak(); if(skak&&ply<12)d++;
  if(d<=0)return ro(st,a,z,6);
  let n=0;
  for(const m of sorter(st,st.pseudo())){ if(!st.flyt(m))continue; n++; const x=-soeg(st,d-1,-z,-a,ply+1); st.tilbage(); if(x>=z)return x; if(x>a)a=x; }
  if(!n)return skak?-MAT+ply:0;
  return a;
}
// Alle træk med præcis score. Bruges til de bløde niveauer og til opgaver.
function rodScorer(st,d){ return st.traek().map(m=>{st.flyt(m);const v=-soeg(st,d-1,-MAT*2,MAT*2,1);st.tilbage();return {m,v};}).sort((a,z)=>z.v-a.v); }

/* Styrke 1-12 (kommatal er ok). tilf = chance for helt tilfældigt træk, stoej = hvor upræcist den dømmer. */
const TRIN=[
 [1,.18,130],[2,.14,120],[2,.08,85],[2,.05,65],[2,.03,45],[3,.03,45],
 [3,.015,32],[3,.005,20],[3,0,8],[4,0,8],[4,0,0],[6,0,0]];
// Under 1 bruges kun, når modstanderen skal være blidere efter nederlag på de første borge.
function niveau(s){ s=Math.max(-2,Math.min(12,s)); if(s<1)return {dybde:1,tilf:TRIN[0][1]+(1-s)*.14,stoej:TRIN[0][2]+(1-s)*70};
  const i=Math.floor(s)-1,j=Math.min(11,i+1),r=s-1-i,a=TRIN[i],z=TRIN[j]; return {dybde:a[0],tilf:a[1]+(z[1]-a[1])*r,stoej:a[2]+(z[2]-a[2])*r}; }
function vaelgTraek(fen,styrke,gamle,ms,rnd){
  rnd=rnd||Math.random; const st=new Stilling(fen),L=st.traek(); if(!L.length)return 0;
  const n=niveau(styrke); stop=0;
  if(rnd()<n.tilf)return L[Math.floor(rnd()*L.length)];
  const set=new Set(gamle||[]);
  const gentag=m=>{ st.flyt(m); const x=set.has(st.noegle()); st.tilbage(); return x; };
  stop=Date.now()+(ms||1800); let bedst=null;
  try{
    for(let d=1;d<=n.dybde;d++){
      let res;
      if(n.stoej>0) res=rodScorer(st,d);
      else { let a=-MAT*2; res=[]; const orden=bedst?bedst.map(x=>x.m):sorter(st,L);
        for(const m of orden){ st.flyt(m); let v; try{ v=-soeg(st,d-1,-MAT*2,-a,1);} finally{ st.tilbage(); } res.push({m,v}); if(v>a)a=v; }
        res.sort((x,y)=>y.v-x.v); }
      bedst=res; if(bedst[0].v>MAT-100)break;
    }
  }catch(e){ if(e!==STOPPET)throw e; }
  stop=0;
  if(!bedst)return sorter(new Stilling(fen),L)[0];
  let top=-1e9,valg=bedst[0].m; st.laes(fen);
  for(const {m,v} of bedst){ let x=v+(n.stoej?(rnd()+rnd()-1)*n.stoej*1.6:0); if(set.size&&v>150&&gentag(m))x-=200; if(x>top){top=x;valg=m;} }
  return valg;
}
// Findes der tvungen mat i n træk? Returnerer de første træk, der virker.
function matI(st,n){
  const ok=[]; for(const m of st.traek()){ st.flyt(m); const s=st.traek(); let god;
    if(!s.length)god=st.iSkak();
    else if(n<=1)god=false;
    else god=s.every(r=>{st.flyt(r);const g=matI(st,n-1).length>0;st.tilbage();return g;});
    st.tilbage(); if(god)ok.push(m); }
  return ok;
}
G.Skak={Stilling,START,feltNavn,feltNr,fra,til,forv,flag,TEGN,VAERDI,MAT,vurder,rodScorer,vaelgTraek,matI,
 uci:m=>feltNavn(fra(m))+feltNavn(til(m))+(forv(m)?TEGN[forv(m)]:'')};
if(typeof module!=='undefined')module.exports=G.Skak;
})(typeof self!=='undefined'?self:globalThis);
