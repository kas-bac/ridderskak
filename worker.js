importScripts('motor.js');
onmessage=e=>{const {id,fen,styrke,gamle}=e.data; postMessage({id,m:Skak.vaelgTraek(fen,styrke,gamle,1800)});};
