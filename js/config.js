const MOB=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches;
let HS=0;const DMAX=300;
let Q={leaves:MOB?13000:32000,k:MOB?.4:1,sh:MOB?1024:2048,pr:MOB?1.25:1.75};
try{const qs=localStorage.getItem('dftq');if(qs==='0')Q={leaves:8000,k:.3,sh:512,pr:1};if(qs==='1')Q={leaves:16000,k:.55,sh:1024,pr:1.25};if(qs==='2')Q={leaves:32000,k:1,sh:2048,pr:1.75}}catch(e){}
