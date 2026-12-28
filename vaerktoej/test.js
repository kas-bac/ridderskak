const S=require('../motor.js'); let fejl=0; const tjek=(n,ok,x)=>{console.log((ok?'ok   ':'FEJL ')+n+(x?'  '+x:''));if(!ok)fejl++;};
const perft=(st,d)=>{let n=0;for(const m of st.pseudo()){if(!st.flyt(m))continue;n+=d>1?perft(st,d-1):1;st.tilbage();}return n;};
for(const [f,d,n] of [[S.START,4,197281],['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',3,97862],['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',5,674624],['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1',4,422333],['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8',3,62379]]){
  const s=new S.Stilling(f),x=perft(s,d); tjek('perft '+d,x===n,x+' af '+n); tjek('stilling uændret',s.fen()===new S.Stilling(f).fen()); }
// Styrke måles i styrke.js
const O=require('../opgaver.js');
O.forEach((t,i)=>{let ok=0;for(const o of t){const q=new S.Stilling(o.fen);let l;if(o.n)l=S.matI(q,o.n).map(S.uci);else{const r=S.rodScorer(q,4);l=r[0].v-r[1].v>=120?[S.uci(r[0].m)]:[];}if(l.length===1&&l[0]===o.l)ok++;else if(process.argv[2]==='-v')console.log(i,o,l);}tjek('opgaver trin '+(i+1),ok===t.length&&t.length>=20,ok+'/'+t.length);});
// Skaksæt: alle seks brikker i begge farver
globalThis.self=globalThis; globalThis.SAET=[]; require('../saet/liste.js');
for(const f of SAET_FILER){require('../saet/'+f+'.js');const x=SAET.find(z=>z.id===f);tjek('skaksæt '+f,!!x&&!!x.navn&&['w','b'].every(c=>x.farver[c]&&[...'pnbrqk'].every(t=>(x.brikker.w?x.brikker[c]:x.brikker)[t])));}
process.exit(fejl?1:0);
