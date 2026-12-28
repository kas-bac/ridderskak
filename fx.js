/* Partikler: gløder, sne, ildfluer, glimt og konfetti. Tegnes på canvas og står stille, når der intet er at vise. */
'use strict';
const Fx=(()=>{
const ro=matchMedia('(prefers-reduced-motion:reduce)').matches, R=Math.random, mel=(a,b)=>a+R()*(b-a);
const lager={};
function prik(f){ if(lager[f])return lager[f]; const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d'),g=x.createRadialGradient(24,24,0,24,24,24);g.addColorStop(0,'#fff');g.addColorStop(.18,f);g.addColorStop(.4,f+'88');g.addColorStop(1,f+'00');x.fillStyle=g;x.fillRect(0,0,48,48);return lager[f]=c; }
class Lag{
  constructor(c){this.c=c;this.x=c.getContext('2d');this.p=[];this.kilde=null;this.koerer=false;this.sidst=0;}
  maal(){const r=this.c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);this.w=r.width;this.h=r.height;this.c.width=r.width*d;this.c.height=r.height*d;this.x.setTransform(d,0,0,d,0,0);}
  start(){if(ro)return;if(!this.w)this.maal();if(!this.koerer){this.koerer=true;this.sidst=performance.now();requestAnimationFrame(t=>this.trin(t));}}
  vis(k){this.kilde=k;this.p=[];this.maal();if(k){for(let i=0;i<(k.fra||0);i++){const q=k.ny(this,1);q.t=q.liv*R()*.7;this.p.push(q);}this.start();}else this.x.clearRect(0,0,this.w,this.h);}
  trin(t){
    if(!this.c.isConnected||(!this.p.length&&!this.kilde)||this.c.offsetParent===null&&getComputedStyle(this.c).position!=='fixed'){this.koerer=false;this.x.clearRect(0,0,this.w,this.h);return;}
    requestAnimationFrame(u=>this.trin(u)); let d=t-this.sidst; if(d<30)return; this.sidst=t; d=Math.min(d,80)/1000;
    const x=this.x; x.clearRect(0,0,this.w,this.h);
    if(this.kilde&&this.p.length<this.kilde.max&&R()<this.kilde.takt*d)this.p.push(this.kilde.ny(this,0));
    this.p=this.p.filter(q=>(q.t+=d)<q.liv);
    for(const q of this.p){ if(q.t<0)continue; q.vy+=(q.g||0)*d;q.x+=(q.vx+(q.sv?Math.sin(q.t*q.sf+q.fa)*q.sv:0))*d;q.y+=q.vy*d;q.r=(q.r||0)+(q.vr||0)*d;
      const a=q.t/q.liv; let al=Math.min(1,a*6,(1-a)*3)*(q.al||1); if(q.blink)al*=.5+.5*Math.sin(q.t*q.blink+q.fa); x.globalAlpha=Math.max(0,al);
      const s=q.s*(q.vok?1+a*q.vok:1);
      if(q.type==='prik')x.drawImage(prik(q.f),q.x-s,q.y-s,2*s,2*s);
      else if(q.type==='roeg'){x.fillStyle=q.f;x.beginPath();x.arc(q.x,q.y,s,0,7);x.fill();}
      else {x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.f;if(q.type==='papir'){x.scale(1,Math.cos(q.t*7+q.fa));x.fillRect(-s,-s*.6,2*s,1.2*s);}else if(q.type==='blad'){x.beginPath();x.ellipse(0,0,s,s*.5,0,0,7);x.fill();}else{x.beginPath();for(let i=0;i<10;i++){const v=i*Math.PI/5-Math.PI/2,e=i%2?s*.45:s;x.lineTo(Math.cos(v)*e,Math.sin(v)*e);}x.closePath();x.fill();x.lineWidth=1.5;x.strokeStyle='#2b244055';x.stroke();}x.restore();}
    } x.globalAlpha=1;
  }
  ud(L){if(ro)return;this.maalHvis();this.p.push(...L);this.start();}
  maalHvis(){const r=this.c.getBoundingClientRect();if(r.width!==this.w||r.height!==this.h)this.maal();}
}
const P=(type,x,y,vx,vy,s,f,liv,m)=>({type,x,y,vx,vy,s,f,liv,t:0,fa:R()*7,...m});
const STEMNING={
 eng:{fra:10,max:16,takt:3,ny:(l,s)=>P('blad',s?R()*l.w:-10,R()*l.h*.8,mel(18,40),mel(4,16),mel(4,7),['#ffb7cb','#fff','#ffe07a'][R()*3|0],mel(9,16),{sv:16,sf:2,vr:1.5,al:.9})},
 soe:{fra:14,max:22,takt:5,ny:l=>P('prik',R()*l.w,mel(.55,.75)*l.h,0,0,mel(4,9),'#ffffff',mel(1,2.500))},
 skov:{fra:22,max:30,takt:6,ny:l=>P('prik',R()*l.w,mel(.45,1)*l.h,mel(-8,8),mel(-12,-2),mel(6,12),'#e8ff6a',mel(5,9),{sv:18,sf:1.300,blink:2.500})},
 sne:{fra:50,max:70,takt:14,ny:(l,s)=>P('prik',R()*l.w,s?R()*l.h:-10,mel(-6,10),mel(26,60),mel(3,8),'#ffffff',mel(12,20),{sv:14,sf:1.400,al:.95})},
 ruin:{fra:14,max:20,takt:3,ny:l=>P('prik',R()*l.w,mel(.5,1)*l.h,mel(-6,6),mel(-16,-5),mel(7,15),['#b79aff','#7fe0ff'][R()*2|0],mel(5,9),{sv:16,sf:1,blink:1.700,al:.85})},
 ild:{fra:28,max:44,takt:12,ny:(l,s)=>P('prik',R()*l.w,s?R()*l.h:l.h+8,mel(-8,14),mel(-80,-32),mel(4,9),['#ff7a2e','#ffb52e','#ff4a1e'][R()*3|0],mel(5,10),{sv:22,sf:2.200})}};
const kort=pl=>{const [kx,ky]=pl.krater,s=pl.s;return {fra:26,max:60,takt:16,ny:()=>{const q=R();
  if(q<.3)return P('roeg',kx+mel(-20,20)*s,ky-6*s,mel(6,20),mel(-34,-18),mel(9,16)*s,'#6d5a72',mel(4,6.500),{vok:2.200,al:.34});
  if(q<.75)return P('prik',kx+mel(-26,26)*s,ky,mel(-26,30),mel(-70,-30),mel(4,8)*s,R()<.5?'#ffb52e':'#ff6a24',mel(1.500,3.500),{g:22});
  return P('prik',pl.soe[0]+mel(-.8,.8)*pl.soe[2],pl.soe[1]+mel(-.6,.6)*pl.soe[3],0,0,mel(4,8)*s,'#ffffff',mel(.8,1.800));}};};
let front=null; const F=()=>front||(front=new Lag(document.getElementById('fx')));
return {Lag,STEMNING,kort,
  glimt(x,y,farver,n=22,k=1){F().ud(Array.from({length:n},(_,i)=>{const v=R()*7,h=mel(60,260)*k;return P(i%3?'prik':'stjerne',x,y,Math.cos(v)*h,Math.sin(v)*h-50,i%3?mel(6,14):mel(5,10),farver[i%farver.length],mel(.4,.9),{g:320,vr:mel(-6,6)});}));},
  konfetti(){const w=innerWidth,h=innerHeight,f=['#e2453a','#f2b32c','#3f79d0','#ffffff','#4fc07a','#b06ae0'];F().ud(Array.from({length:130},(_,i)=>{const v=i%2;return P(i%5?'papir':'stjerne',v?-10:w+10,h*.75,(v?1:-1)*mel(120,w*.75),mel(-h*1.100,-h*.5),mel(6,11),f[i%6],mel(2.200,4),{g:h*.75,vr:mel(-5,5)});}));
    for(let i=0;i<5;i++)setTimeout(()=>this.glimt(mel(.15,.85)*w,mel(.12,.45)*h,[f[i],'#ffffff','#ffe07a'],34,1.300),i*330);}};
})();
