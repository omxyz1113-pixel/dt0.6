const AU={c:null,tense:0,root:220,sc:[0,2,4,7,9],
init(){if(this.c)return;const c=this.c=new(window.AudioContext||window.webkitAudioContext)();const m=this.m=c.createGain();m.gain.value=.6;m.connect(c.destination);
const nb=this.nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
const w=c.createBufferSource();w.buffer=nb;w.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=450;const g=c.createGain();g.gain.value=.1;w.connect(f);f.connect(g);g.connect(m);w.start();
let n=0;setInterval(()=>{const t=c.currentTime,fr=this.root*Math.pow(2,this.sc[(Math.random()*5)|0]/12)*(Math.random()<.3?2:1);this.tone(fr,t,2.4,.05+this.tense*.04,'triangle');if(this.tense>.5&&n++%2===0)this.tone(55,t,.4,.5,'sine')},800)},
tone(f,t,d,v,ty){const c=this.c,o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(this.m);o.start(t);o.stop(t+d+.1)},
nz(d,fr,v,t){const c=this.c,s=c.createBufferSource();s.buffer=this.nb;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=fr;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(this.m);s.start(t,Math.random(),d)},
sfx(n){if(!this.c)return;const c=this.c,t=c.currentTime;
if(n==='thunder'){this.nz(1.4,110,.7,t);this.tone(48,t,1.2,.4,'sine')}if(n==='swing')this.nz(.18,1800,.3,t);if(n==='step')this.nz(.07,500+Math.random()*200,.12,t);if(n==='dodge')this.nz(.2,3000,.2,t);if(n==='fire')this.nz(.8,300,.4,t);
if(n==='hit'){this.nz(.12,600,.5,t);this.tone(90,t,.2,.4,'sine')}if(n==='hurt')this.tone(120,t,.25,.35,'square');
if(n==='roar'){const o=c.createOscillator(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(35,t+1.6);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+1.7);o.connect(g);g.connect(this.m);o.start(t);o.stop(t+1.8)}}};
