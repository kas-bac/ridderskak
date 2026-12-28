// Lader niveauerne spille mod hinanden, fordelt på halvdelen af maskinens kerner. Niveau n+2 skal slå niveau n.
const {Worker,isMainThread,workerData,parentPort}=require('worker_threads'),S=require('../motor.js');
if(!isMainThread){
  const [n,N]=workerData; let p=0;
  const parti=(a,b)=>{const s=new S.Stilling(),g=[];for(let i=0;i<120;i++){const L=s.traek();if(!L.length)return s.iSkak()?(s.tur?1:0):.5;if(s.halv>=100||s.forLidt())return .5;s.flyt(S.vaelgTraek(s.fen(),s.tur?b:a,g,250));g.push(s.noegle());}const v=S.vurder(s)*(s.tur?-1:1);return v>300?1:v<-300?0:.5;};
  for(let i=0;i<N;i++)p+=i%2?parti(n+2,n):1-parti(n,n+2);
  parentPort.postMessage(p);
}else{
  const job=[],sum={},mgl={},N=n=>n<7?20:8;
  for(let n=10;n>0;n--){sum[n]=0;mgl[n]=4;for(let i=0;i<4;i++)job.push([n,N(n)/4]);}
  // Ulige antal pr. bid ville give skæv farvefordeling, så bidder på 5 skiftes til 4 og 6.
  let skift=0;for(const j of job)if(j[1]%2)j[1]+=skift++%2?1:-1;
  const naeste=()=>{const j=job.shift();if(!j)return;const n=j[0];new Worker(__filename,{workerData:j}).on('message',p=>{sum[n]+=p;if(--mgl[n])return;const r=sum[n]/N(n),ok=r>.55;if(!ok)process.exitCode=1;console.log(ok?'ok  ':'FEJL','niveau',n+2,'slår',n,Math.round(r*100)+'%');}).on('exit',naeste);};
  for(let i=0;i<Math.max(2,require('os').cpus().length>>1);i++)naeste();
}
