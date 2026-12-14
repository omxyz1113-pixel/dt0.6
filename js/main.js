let state='menu',intro=0,bear=0,cd=10;const cpos=new T.Vector3(),clook=new T.Vector3(),W1=new T.Vector3(),W2=new T.Vector3(),clk=new T.Clock();let gp=[];
function die(){state='over';$('et').textContent='You have fallen';$('ep').textContent='';$('again').textContent='Retry chapter';endAct=()=>startChapter(CH,true);show('end',1);show('hud',0);document.body.className=''}
function world(dt,t,play){updateDragon(dt,t,play);const fh=updateFx(dt,t,DR.bf&&DR.fireT>0&&!DR.dead,DR.aim);updateShock(dt);updateUW(dt);updateHZ(dt);updateEnemies(dt,state==='play');updateWeather(dt,t);return fh}
function pad(dt){const g=(navigator.getGamepads?Array.from(navigator.getGamepads()):[]).find(x=>x);if(!g)return;const z=v=>Math.abs(v)>.18?v:0,b=i=>g.buttons[i]&&g.buttons[i].pressed;
if(state==='play'){jx=z(g.axes[0]);jz=z(g.axes[1]);PL.yaw-=z(g.axes[2])*dt*2.5;PL.pit=Math.max(-.1,Math.min(1.2,PL.pit+z(g.axes[3])*dt*1.5));
if(b(0)&&!gp[0])dodge();if(b(2)&&!gp[2])attack();if(b(4)&&!gp[4])ultimate();if(b(1))KY.KeyK=3;else if(KY.KeyK===3)KY.KeyK=0;if(b(7))bdown=true;else if(gp[7])bdown=false}
gp=g.buttons.map(x=>x.pressed)}
function step(dt,t){
if(state==='pause')return;
if(state==='play'){updatePlayer(dt);updateBow(dt);updateRig(dt,t);const fh=world(dt,t,ATK);
if(!DR.dead&&DR.st==='swoop'&&DV.set(PL.pos.x,PL.pos.y+1,PL.pos.z).distanceTo(PP[0])<3.6&&PL.inv<=0){hurtPlayer(18);const dx=PL.pos.x-DR.pos.x,dz=PL.pos.z-DR.pos.z,l=Math.hypot(dx,dz)||1;PL.kx=dx/l*14;PL.kz=dz/l*14;DR.st='climb';DR.t=0}
if(DR.st==='sweep'&&PL.inv<=0&&PL.dg<=0)for(let i=0;i<=SG;i+=2)if(PP[i].y<3.2&&PP[i].distanceTo(DV.set(PL.pos.x,PL.pos.y+1,PL.pos.z))<2.4){hurtPlayer(14);break}
if(fh&&PL.fcd<=0){hurtPlayer(7);PL.fcd=.35}
AU.tense=DR.hp<DMAX/2?1:DR.st==='circle'?.2:.7;updateStory(dt,t);hud();$('hurt').style.opacity=Math.max(0,PL.inv-.15)*1.4;if(PL.dead&&state==='play')die()}
else{const sd=dt*(CS.on?CS.ts:1);if(state==='cut'&&CS.on)updateCut(dt);world(sd,t,false);updateBow(sd);pm.position.copy(PL.pos);pm.rotation.y=PL.face;updateRig(sd,t)}
PL.shake=Math.max(0,PL.shake-dt*1.5)}
function loop(){requestAnimationFrame(loop);let dt=Math.min(clk.getDelta(),.05);if(HS>0){HS-=dt;dt*=.08}const t=clk.elapsedTime;pad(dt);step(dt,t);
if(state==='menu'){cam.position.set(Math.sin(t*.1)*6,6+Math.sin(t*.13)*.8,20);cam.lookAt(0,17,-55);cpos.copy(cam.position);clook.set(0,17,-55);cam.fov=60;cam.updateProjectionMatrix()}
else if(state==='over'){const q=PL.dead?PL.pos:DR.pos,rr=PL.dead?12:26;W1.set(q.x+Math.sin(t*.35)*rr,q.y+(PL.dead?5:12),q.z+Math.cos(t*.35)*rr);cpos.lerp(W1,1-Math.exp(-dt*2));clook.lerp(q,1-Math.exp(-dt*3));cam.position.copy(cpos);cam.lookAt(clook)}
else if(state==='play'){const dxz=Math.hypot(DR.pos.x-PL.pos.x,DR.pos.z-PL.pos.z);
if(dxz>10&&ATK&&!drag&&!DR.dead){const b=Math.atan2(PL.pos.x-DR.pos.x,PL.pos.z-DR.pos.z);bear+=Math.atan2(Math.sin(b-bear),Math.cos(b-bear))*Math.min(1,dt*2);PL.yaw+=Math.atan2(Math.sin(bear-PL.yaw),Math.cos(bear-PL.yaw))*Math.min(1,dt*1.2)}else bear=PL.yaw;
cd+=((PL.draw?6.5:10+Math.min(6,dxz*.1))-(PL.atk>=0?1:0)-cd)*(1-Math.exp(-dt*4));const rx=Math.cos(PL.yaw)*1.3,rz=-Math.sin(PL.yaw)*1.3,cp=Math.cos(PL.pit),dist=cd,tx=PL.pos.x,ty=PL.pos.y+2,tz=PL.pos.z;
W1.set(tx+rx+Math.sin(PL.yaw)*cp*dist,Math.max(PL.pos.y+1.5,ty+Math.sin(PL.pit)*dist),tz+rz+Math.cos(PL.yaw)*cp*dist);cpos.lerp(W1,1-Math.exp(-dt*8));
const wk=ATK?1:0;W2.set(tx+rx+(DR.pos.x-tx)*.2*wk,ty+1+Math.min(4,(DR.pos.y-ty)*.08)*wk,tz+rz+(DR.pos.z-tz)*.2*wk);clook.lerp(W2,1-Math.exp(-dt*5));
const s=PL.shake*.12;cam.position.set(cpos.x+Math.sin(t*47)*s,cpos.y+Math.sin(t*53)*s,cpos.z);cam.lookAt(clook);
const tf=60+rg.k*8+(PL.dg>0?12:0)-(PL.draw?12:0)-(PL.atk>=0?3:0);cam.fov+=(tf-cam.fov)*(1-Math.exp(-dt*6));cam.updateProjectionMatrix()}
post(t)}
addEventListener('keydown',e=>{if(e.code==='Escape')pauseToggle()});setWeather(1);toMenu();rs();hud();loop();const ld=$('l');ld.style.opacity=0;setTimeout(()=>ld.remove(),900);
