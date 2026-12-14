const SV={ch:0,max:0,up:{hp:0,bow:0,wave:0},mercy:0,st:{narr:1,sub:1,spec:1,vol:.6}};
try{const o=JSON.parse(localStorage.getItem('dft')||'{}');Object.assign(SV,o);SV.st=Object.assign({narr:1,sub:1,spec:1,vol:.6},o.st);SV.up=Object.assign({hp:0,bow:0,wave:0},o.up)}catch(e){}
const save=()=>{try{localStorage.setItem('dft',JSON.stringify(SV))}catch(e){}};
const FIN={need:false},CS={on:false,ts:1,t:0,i:0,shots:[],s:null,done:null},CHN=['The Burning Village','The Crimson Gorge','Trial of the Temple','Dragonfall'];
let CH=0,ST={},endAct=null,ATK=false;
const arr=v=>Array.isArray(v)?v:[v.x,v.y,v.z],ev=x=>arr(typeof x==='function'?x():x);
function speak(tx){if(!SV.st.narr||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(tx);u.rate=.95;u.pitch=.8;u.volume=SV.st.vol;speechSynthesis.speak(u)}catch(e){}}
function panel(title,items,back){$('pt').textContent=title;const b=$('pb');b.innerHTML='';items.forEach(it=>{const e=document.createElement('button');e.textContent=it.t;e.onclick=it.fn;b.appendChild(e)});$('pback').hidden=!back;$('pback').onclick=back||null;show('pan',1)}
const freeze=()=>{state='cut';show('hud',0)};
function cut(shots,done){CS.shots=shots;CS.i=-1;CS.done=done;CS.on=true;state='cut';show('bars',1);show('hud',0);show('skip',1);nextShot()}
function nextShot(){CS.i++;if(CS.i>=CS.shots.length){endCut();return}const s=CS.s=CS.shots[CS.i];CS.t=0;if(s.s&&!s.sc){s.sc=1;s.d=Math.max(s.d,1.5+s.s.split(' ').length*.38)}if(s.run)s.run();$('sub').textContent=s.s?(s.w?s.w+': ':'')+s.s:'';$('sub').style.opacity=SV.st.sub&&s.s?1:0;if(s.s)speak(s.s)}
function endCut(){CS.on=false;CS.ts=1;cv.style.filter='';show('bars',0);show('skip',0);$('sub').style.opacity=0;try{speechSynthesis.cancel()}catch(e){}state='play';show('hud',1);const d=CS.done;CS.done=null;if(d)d()}
function skipCut(){while(CS.on&&CS.i<CS.shots.length-1){CS.i++;const s=CS.shots[CS.i];if(s.run)s.run()}endCut()}
function updateCut(dt){const s=CS.s;CS.t+=dt;const k=Math.min(1,CS.t/s.d),e=k*k*(3-2*k);if(s.tick)s.tick(k);const a=ev(s.a),b=s.b?ev(s.b):a,l=ev(s.l);
cam.position.set(a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e);cam.lookAt(l[0],l[1],l[2]);cam.fov+=((s.f||60)-cam.fov)*Math.min(1,dt*6);cam.updateProjectionMatrix();if(CS.t>=s.d&&!(SV.st.narr&&window.speechSynthesis&&speechSynthesis.speaking&&CS.t<s.d+8))nextShot()}
function npc(c,sc){const g=new T.Group(),b=new T.Mesh(new T.ConeGeometry(.6*sc,1.8*sc,8),M({color:K(c),roughness:.8})),h=new T.Mesh(new T.SphereGeometry(.28*sc,8,6),mk);b.position.y=.9*sc;h.position.y=2*sc;b.castShadow=true;g.add(b,h);g.visible=false;S.add(g);return g}
const master=npc(0x555060,1),spirit=new T.Group();
spirit.add(new T.Mesh(new T.SphereGeometry(.6,16,12),new T.MeshBasicMaterial({color:new T.Color(2.5,3,4)})),new T.Mesh(new T.TorusGeometry(1,.04,6,24),new T.MeshBasicMaterial({color:new T.Color(2,3,4)})));spirit.visible=false;S.add(spirit);
const Pp=PL.pos,Df=()=>[Math.sin(PL.face),Math.cos(PL.face)];
const INTRO=[
[{d:4,a:[0,9,50],b:[0,11,43],l:[0,20,-20],f:55,s:'Dusk over Hongye. The harvest bells were still ringing when the sky split open.',run:()=>{master.visible=true;master.rotation.x=0;master.position.set(0,0,24);dragonReset();DR.inv=true;DR.st='script';DR.pos.set(40,55,-90);DR.sgt.set(-6,30,10);DR.sgs=20}},
{d:3.4,a:[5,3,36],b:[3,4,33],l:()=>DR.pos,f:45,s:'RUN, Ren! The gorge, the old temple, go! I will hold it!',w:'Master Lin',run:()=>{DR.sgt.set(0,12,22);DR.sgs=26;AU.sfx('roar');PL.shake=1}},
{d:3.6,a:[-5,2,34],b:[-5,2.6,31],l:[0,6,22],f:42,s:'A single blade against the dragon. It was not enough.',run:()=>{DR.bf=true;DR.fireT=3;DR.aim.set(0,-.35,1).normalize()}},
{d:3,a:[0,2.2,33],b:[0,1.8,31],l:[0,1,24],f:38,s:'Master…!',w:'Ren',run:()=>{master.rotation.x=-1.4;master.position.y=.3}}],
[{d:4.2,a:[0,1.6,40],b:[0,2.4,32],l:[0,22,-60],f:50,s:'At dawn Ren reached the foot of the Crimson Gorge, carrying only his master’s blade.',run:()=>{master.visible=false;dragonReset();DR.inv=true;DR.st='circle'}},
{d:3.6,a:[10,6,10],b:[4,9,0],l:()=>DR.pos,f:50,s:'Above the mist, the great shadow circled the temple, endlessly.'}],
[{d:4,a:[0,3,-6],b:[0,6,-14],l:[0,10,-40],f:55,s:'The temple tests all who climb to it. Its trial calls up the shadows of everyone it failed to protect.',run:()=>{dragonReset();DR.inv=true;DR.st='circle'}},
{d:2.6,a:[-8,2,4],b:[-4,2,2],l:[0,2,-4],f:40,s:'Survive the shadows. Earn the mountain’s bow.'}],
[{d:3.4,a:[0,2,16],b:[0,3,14],l:[0,20,-50],f:50,s:'The sky darkened. The old bell cracked, and the Guardian came down.',run:()=>{dragonReset();DR.inv=false;DR.st='script';DR.pos.set(0,70,-90);DR.sgt.set(0,26,-30);DR.sgs=18}},
{d:3,a:[-6,3,10],b:[-3,3,8],l:()=>DR.pos,f:40,s:'Hui. The guardian. The monster.',w:'Ren',run:()=>{AU.sfx('roar');PL.shake=1.2;DR.sgt.set(0,14,-20)}},
{d:2.6,a:[0,4,22],b:[0,3,20],l:()=>DR.pos,f:60,s:'D R A G O N F A L L',run:()=>{DR.sgt.set(0,34,-40)}}]];
const SPIRIT=[{d:4,a:[0,3,-14],b:[0,3.4,-20],l:[0,3,-30],f:48,s:'A light gathered at the temple gate.',run:()=>{spirit.visible=true;spirit.position.set(0,2.6,-31)}},
{d:5,a:[3,2.6,-24],b:[1.5,2.8,-26.5],l:[0,2.8,-31],f:40,s:'That beast is Hui, once the guardian of this temple, until grief devoured him.',w:'Temple Spirit'},
{d:4.5,a:[8,4,-30],b:[6,3.6,-36],l:[0,5,-40],f:45,s:'Long ago Master Lin and Hui kept this gorge together…',run:()=>{cv.style.filter='sepia(1) contrast(1.1)';master.visible=true;master.rotation.x=0;master.position.set(3,0,-36);DR.inv=true;DR.st='script';DR.pos.set(-8,7,-44);DR.vel.set(0,0,0);DR.sgt.set(-1,6,-42);DR.sgs=3;DR.gold=true}},
{d:3.4,a:[-3,2.4,-25],b:[-1.5,2.6,-26],l:[0,2.8,-31],f:40,s:'Take the Guardian’s Wave. Slay him, or free him. The choice will be yours.',w:'Temple Spirit',run:()=>{cv.style.filter='';master.visible=false;DR.gold=false;DR.st='circle';flash('SWORD WAVE EARNED')}}];
const BOWC=[{d:4,a:[0,3,-4],b:[0,3,-10],l:[0,3,-18],f:48,s:'The last shadow dissolved, and the temple fell silent.',run:()=>{spirit.visible=true;spirit.position.set(0,2.6,-14)}},
{d:4.4,a:[3,2.4,-8],b:[1.5,2.6,-10],l:[0,2.8,-14],f:40,s:'You have endured. Take the Mountain’s Bow, and your arrows will fly truer. Be ready. He is coming.',w:'Temple Spirit',run:()=>flash('ARROWS UPGRADED')}];
function specialCut(){CS.ts=.3;cut([
{d:.7,a:()=>{const f=Df();return[Pp.x+f[0]*2.8,Pp.y+1.9,Pp.z+f[1]*2.8]},l:()=>[Pp.x,Pp.y+1.8,Pp.z],f:34,run:()=>{PL.sw=[-2.6,0,0];flash('SWORD WAVE!')}},
{d:.6,a:()=>{const f=Df();return[Pp.x+f[1]*5,Pp.y+1.6,Pp.z-f[0]*5]},b:()=>{const f=Df();return[Pp.x+f[1]*4+f[0]*2,Pp.y+2,Pp.z-f[0]*4+f[1]*2]},l:()=>[Pp.x,Pp.y+1.5,Pp.z],f:45,run:()=>{PL.sw=[-1.5,0,0]}},
{d:.9,a:()=>{const f=Df();return[Pp.x-f[0]*5,Pp.y+3,Pp.z-f[1]*5]},b:()=>{const f=Df();return[Pp.x-f[0]*14,Pp.y+7,Pp.z-f[1]*14]},l:()=>{const f=Df();return[Pp.x+f[0]*10,Pp.y+2,Pp.z+f[1]*10]},f:62,run:()=>{PL.sw=[.3,0,0];launchWave()}}],()=>{CS.ts=1;PL.sw=null;state='play'})}
function finishing(){if(state!=='play'||!ATK)return;cut([{d:2.6,a:()=>[DR.pos.x+9,DR.pos.y+4,DR.pos.z+11],b:()=>[DR.pos.x+5,DR.pos.y+2,DR.pos.z+7],l:()=>DR.pos,f:42,s:'Hui… the guardian kneels, his fire guttering out.',run:()=>{DR.st='stun';DR.open=false;DR.inv=true;DR.bf=false;PL.sw=null;CS.ts=.5}}],()=>{freeze();
panel('Hui kneels before you.',[{t:'Strike the final blow',fn:()=>{show('pan',0);strikeCut()}},{t:'Lower your sword, free him',fn:()=>{show('pan',0);freeCut()}}])})}
function strikeCut(){const f=Df();cut([
{d:1.3,a:()=>[Pp.x+Math.cos(CS.t*1.6)*6,Pp.y+2.4,Pp.z+Math.sin(CS.t*1.6)*6],l:()=>[Pp.x,Pp.y+1.6,Pp.z],f:50,s:'Forgive me, Hui.',w:'Ren',run:()=>{DR.pos.set(Pp.x+f[0]*7,2.5,Pp.z+f[1]*7);DR.vel.set(0,0,0);PL.sw=[-2.9,0,0]}},
{d:.9,a:()=>[Pp.x+f[1]*5,2.2,Pp.z-f[0]*5],l:()=>DR.pos,f:40,tick:k=>{PL.pos.y=Math.sin(k*Math.PI)*2.4;PL.sw=[-2.9+k*3,0,0]},run:()=>{CS.ts=.35}},
{d:1.4,a:()=>[Pp.x-f[0]*6,4,Pp.z-f[1]*6],b:()=>[Pp.x-f[0]*16,9,Pp.z-f[1]*16],l:()=>DR.pos,f:60,run:()=>{PL.pos.y=gh(Pp.x,Pp.z);DR.inv=false;DR.fl=0;FIN.need=false;dragonHurt(99999);for(let n=0;n<4;n++)spark(DR.pos);HS=.2;flash('DRAGONFALL')}},
{d:4.6,a:[-12,6,-8],b:[-6,10,0],l:()=>DR.pos,f:50,s:'The roar faded into the wind. Hui’s long vigil was over.',run:()=>{CS.ts=1;setWeather(4);PL.sw=null}},
{d:4,a:[0,3,10],b:[0,8,18],l:[0,10,-30],f:55,s:'And in the valley below, the bells of Hongye began to ring again.'}],()=>theEnd('THE END','Ending: The Fallen Guardian'))}
function freeCut(){cut([
{d:3.4,a:()=>[Pp.x+4,Pp.y+2,Pp.z+6],b:()=>[Pp.x+2,Pp.y+1.8,Pp.z+4],l:()=>DR.pos,f:42,s:'You were never a monster, Hui. You were grieving.',w:'Ren',run:()=>{CS.ts=1;PL.sw=null;DR.pos.set(Pp.x,2.5,Pp.z-8);DR.vel.set(0,0,0)}},
{d:3.6,a:[10,4,-6],b:[8,10,-12],l:()=>DR.pos,f:50,s:'The fire in his eyes turned back to gold.',run:()=>{DR.gold=true;DR.st='script';DR.sgt.set(0,40,-70);DR.sgs=10}},
{d:5,a:[0,3,10],b:[0,6,6],l:()=>DR.pos,f:55,s:'The guardian rose into the dawn, and the temple bell rang for the first time in a hundred years.',run:()=>{setWeather(1);DR.sgt.set(30,80,-130);DR.sgs=16}}],()=>theEnd('THE END','Ending: The Freed Guardian'))}
function theEnd(t,s){state='over';$('et').textContent=t;$('ep').textContent=s;$('again').textContent='Main menu';endAct=toMenu;show('end',1);show('hud',0)}
const goal=new T.Mesh(new T.CylinderGeometry(1.2,1.2,45,16,1,true),new T.MeshBasicMaterial({color:new T.Color(2,1.6,.6),transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));goal.visible=false;S.add(goal);
function tip(){$('tip').textContent=MOB?'SLASH: tap to attack (tap again to combo) · BOW: hold to aim, release to shoot · DODGE · BLOCK':'Click: slash (click again to combo) · Hold F or right-click: draw bow, release to shoot · Space: dodge · Shift: block · Esc: pause';$('tip').style.opacity=1;clearTimeout(tip.t);tip.t=setTimeout(()=>$('tip').style.opacity=0,14000)}
function pausePanel(){panel('Paused',[{t:'Resume',fn:()=>{show('pan',0);state='play'}},{t:'Settings',fn:()=>settings(pausePanel)},{t:'Main menu',fn:()=>{show('pan',0);toMenu()}}])}
function pauseToggle(){if(state==='play'){state='pause';pausePanel()}else if(state==='pause'){show('pan',0);state='play'}}
function toMenu(){goal.visible=false;state='menu';show('end',0);show('pan',0);show('title',1);show('hud',0);document.body.className='';cv.style.filter='';clearEnemies();clearHZ();master.visible=spirit.visible=false;setWeather(1);dragonReset();DR.inv=true;DR.gold=false;DR.mood=1;PL.hasBow=PL.hasWave=false;$('bC').hidden=!SV.max&&!SV.ch}
function startChapter(i,skip){CH=i;SV.ch=i;SV.max=Math.max(SV.max,i);save();show('title',0);show('pan',0);show('end',0);clearEnemies();clearHZ();master.visible=spirit.visible=false;cv.style.filter='';
Object.assign(PL,{hp:100,st:100,atk:-1,dg:0,dcd:0,inv:0,dead:false,yaw:0,pit:.36,kx:0,kz:0,face:Math.PI,shake:0,draw:false,dr:0,cmb:0,cw:0,q:false,sw:null,ult:0,blT:9,stun:0});
PL.pos.set(0,0,i===0?28:i===1?34:i===2?5:10);PL.maxhp=100+25*SV.up.hp;PL.hp=PL.maxhp;PL.hasWave=i>=2;PL.hasBow=true;goal.visible=i<2;goal.position.set(0,22,i===0?-18:-27);$('boss').style.display=i===3?'':'none';tip();AR.forEach(a=>{a.life=0;a.m.visible=false});UW.on=false;uwM.visible=false;
dragonReset();DR.inv=i===0||i===1||i===2;DR.mode=i===0?'fire':'';DR.mood=i===3?(SV.mercy?.9:1.15):1;DR.gold=false;FIN.need=i===3;ATK=i===0||i===3;
setWeather([0,1,2,3][i]);AU.root=[196,220,174,146][i];AU.sc=[[0,3,5,7,10],[0,2,4,7,9],[0,1,5,7,8],[0,3,7,10,12]][i];
ST={t:1,w:0,wait:2,done:0};$('obj').textContent=['Escape to the gorge!','Climb to the temple gate','Defeat the shadows','Defeat the Dragon of the Crimson Gorge'][i];
const go=()=>{state='play';DR.st='circle';DR.t=0;DR.cd=2.5;DR.bf=false;if(i===0){master.visible=false}document.body.className='play'+(PL.hasBow?'':' nobow')+(PL.hasWave?'':' nowave');show('hud',1)};
if(skip)go();else{document.body.className='';cut(INTRO[i],go)}}
function chapterEnd(i){freeze();flash('Chapter complete');SV.ch=i+1;SV.max=Math.max(SV.max,i+1);save();
panel('Choose an upgrade',[{t:'+25 Max Health',fn:()=>{SV.up.hp++;nx()}},{t:'Stronger Bow (+40% damage)',fn:()=>{SV.up.bow++;nx()}},{t:'Wave Power (+50% damage)',fn:()=>{SV.up.wave++;nx()}}]);
function nx(){show('pan',0);save();startChapter(i+1)}}
function spiritScene(){cut(SPIRIT,()=>{freeze();panel('Your vow?',[{t:'I will free Hui',fn:()=>done(1)},{t:'I will slay the dragon',fn:()=>done(0)}]);
function done(m){SV.mercy=m;show('pan',0);spirit.visible=false;PL.hasWave=true;chapterEnd(1)}})}
function updateStory(dt){const P=PL.pos;ST.t-=dt;
if(CH===0){if(ST.t<=0){ST.t=1.4;hazard('fire',P.x+rnd(-4,4),P.z-rnd(4,9),2.6)}if(P.z<-16&&!ST.done){ST.done=1;chapterEnd(0)}}
else if(CH===1){if(ST.t<=0){ST.t=2.2;hazard('rock',P.x+rnd(-5,5),P.z-rnd(2,10),3)}spirit.position.y=2.6+Math.sin(performance.now()/500)*.2;if(P.z<-24&&Math.abs(P.x)<10&&!ST.done){ST.done=1;spiritScene()}}
else if(CH===2&&!ST.done){if(!ENM.length){ST.wait-=dt;if(ST.wait<=0){if(ST.w>=3){ST.done=1;cut(BOWC,()=>{spirit.visible=false;SV.up.bow++;PL.hasBow=true;chapterEnd(2)})}else{const W=[['g','g','g'],['g','g','a','a'],['g','g','b','a','a','g']][ST.w++];W.forEach(ty=>{const a=rnd(0,6.28),r=rnd(16,22);mkEnemy(ty,Math.max(-40,Math.min(40,P.x+Math.cos(a)*r)),Math.max(-28,Math.min(36,P.z+Math.sin(a)*r)))});flash('WAVE '+ST.w+'/3');ST.wait=2}}}$('obj').textContent='Defeat the shadows  '+Math.min(ST.w,3)+'/3'}
else if(CH===3){$('obj').textContent=DR.hp<DMAX/2?'The dragon is enraged!':'Defeat the Dragon of the Crimson Gorge'}}
function chaptersPanel(){panel('Chapters',Array.from({length:Math.min(4,SV.max+1)},(_,i)=>({t:(i+1)+'. '+CHN[i],fn:()=>startChapter(i)})),()=>show('pan',0))}
function settings(back){const o=v=>v?'On':'Off',q=localStorage.getItem('dftq'),sv=SV.st;panel('Settings',[
{t:'Subtitles: '+o(sv.sub),fn:()=>{sv.sub=+!sv.sub;save();settings(back)}},{t:'Narrator voice: '+o(sv.narr),fn:()=>{sv.narr=+!sv.narr;save();settings(back)}},
{t:'Cinematic special attack: '+o(sv.spec),fn:()=>{sv.spec=+!sv.spec;save();settings(back)}},
{t:'Volume: '+Math.round(sv.vol*100)+'%',fn:()=>{sv.vol=sv.vol>=1?.2:Math.round((sv.vol+.2)*10)/10;save();if(AU.m)AU.m.gain.value=sv.vol;settings(back)}},
{t:'Graphics: '+(['Low','Medium','High'][q]||'Auto')+' (tap to change, reloads)',fn:()=>{localStorage.setItem('dftq',((+q||0)+(q===null?0:1))%3);location.reload()}}],back||(()=>show('pan',0)))}
function newGame(){AU.init();AU.m.gain.value=SV.st.vol;SV.ch=0;SV.up={hp:0,bow:0,wave:0};SV.mercy=0;startChapter(0)}
$('bN').onclick=newGame;$('bC').onclick=()=>{AU.init();AU.m.gain.value=SV.st.vol;startChapter(SV.ch)};$('bS').onclick=()=>{AU.init();chaptersPanel()};$('bT').onclick=()=>settings();$('bP').onclick=pauseToggle;$('skip').onclick=skipCut;$('again').onclick=()=>endAct&&endAct();
$('bC').hidden=!SV.max&&!SV.ch;
