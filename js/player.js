const gh=(x,z)=>{const e=Math.min(1,Math.max(0,(Math.abs(x)-6)/6));return(fbm(x*.07,z*.07,4)-.45)*2.2*e};
const PL={stun:0,maxhp:100,hasBow:false,hasWave:false,cmb:0,cw:0,q:false,sw:null,ult:0,blT:9,hp:100,st:100,pos:new T.Vector3(0,0,28),face:Math.PI,atk:-1,done:false,dg:0,dcd:0,inv:0,dead:false,yaw:0,pit:.36,kx:0,kz:0,shake:0,fcd:0,bl:false,dd:new T.Vector3()};
const pm=new T.Group(),pM=c=>M({color:K(c),roughness:.7});
const pb=new T.Mesh(new T.CylinderGeometry(.42,.6,1.5,10),pM(0x7a1c24));pb.position.y=1.15;
const ph=new T.Mesh(new T.SphereGeometry(.32,12,10),pM(0xe0bfa0));ph.position.y=2.15;
const pt=new T.Mesh(new T.ConeGeometry(.75,.4,12),pM(0x8a6b3a));pt.position.y=2.45;
const ps2=new T.Mesh(new T.TorusGeometry(.5,.08,6,14),goldM);ps2.rotation.x=Math.PI/2;ps2.position.y=1.15;
const piv=new T.Group();piv.position.set(.55,1.4,.2);
const blade=new T.Mesh(new T.BoxGeometry(.07,.07,1.9),new T.MeshBasicMaterial({color:new T.Color(3,4,5)}));blade.position.z=.95;piv.add(blade);
for(const o of[pb,ph,pt,ps2])o.castShadow=true;pm.add(pb,ph,pt,ps2,piv);S.add(pm);
const KY={};let drag=null,jid=null,jo=null,jx=0,jz=0;const joy=$('joy'),knob=$('knob');
addEventListener('keydown',e=>{KY[e.code]=1;if(state==='play'){if(e.code==='Space'){dodge();e.preventDefault()}if(e.code==='KeyJ')attack()}});
addEventListener('keyup',e=>KY[e.code]=0);
cv.addEventListener('pointerdown',e=>{if(state!=='play')return;
if(e.pointerType==='touch'&&e.clientX<innerWidth/2){jid=e.pointerId;jo=[e.clientX,e.clientY];joy.style.display='block';joy.style.left=jo[0]+'px';joy.style.top=jo[1]+'px'}
else drag={id:e.pointerId,x:e.clientX,y:e.clientY,m:0,touch:e.pointerType==='touch'};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{
if(e.pointerId===jid){let dx=e.clientX-jo[0],dy=e.clientY-jo[1];const l=Math.hypot(dx,dy);if(l>50){dx*=50/l;dy*=50/l}jx=dx/50;jz=dy/50;knob.style.transform=`translate(${dx}px,${dy}px)`}
else if(drag&&e.pointerId===drag.id){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m+=Math.abs(dx)+Math.abs(dy);PL.yaw-=dx*.005;PL.pit=Math.max(-.1,Math.min(1.2,PL.pit+dy*.004));drag.x=e.clientX;drag.y=e.clientY}});
const pu=e=>{if(e.pointerId===jid){jid=null;jx=jz=0;joy.style.display='none';knob.style.transform=''}else if(drag&&e.pointerId===drag.id){if(drag.m<6&&!drag.touch&&e.button===0)attack();drag=null}};
cv.addEventListener('pointerup',pu);cv.addEventListener('pointercancel',pu);
$('bA').addEventListener('pointerdown',e=>{e.stopPropagation();attack()});$('bD').addEventListener('pointerdown',e=>{e.stopPropagation();dodge()});
function attack(){if(intro>0||PL.stun>0||PL.dead||PL.st<10)return;if(PL.atk>=0){if(PL.atk>.15)PL.q=true;return}
PL.cmb=PL.cw>0?(PL.cmb+1)%3:0;PL.atk=0;PL.done=false;PL.q=false;PL.st-=PL.cmb===2?18:10;AU.sfx('swing');
let bi=-1,bd=14;for(let i=0;i<=SG;i+=3){const d=PP[i].distanceTo(PL.pos);if(d<bd){bd=d;bi=i}}if(bi>=0)PL.face=Math.atan2(PP[bi].x-PL.pos.x,PP[bi].z-PL.pos.z);const ne=nearEnemy();if(ne&&Math.hypot(ne.x-PL.pos.x,ne.z-PL.pos.z)<8)PL.face=Math.atan2(ne.x-PL.pos.x,ne.z-PL.pos.z)}
function dodge(){if(intro>0||PL.stun>0||PL.dead||PL.dg>0||PL.dcd>0||PL.st<20)return;PL.dg=.3;PL.dcd=.6;PL.inv=.45;PL.st-=22;PL.dd.set(Math.sin(PL.face),0,Math.cos(PL.face));AU.sfx('dodge')}
function hurtPlayer(n){if(PL.inv>0||PL.dead)return;if(PL.bl&&PL.blT<.25){PL.inv=.6;PL.st=100;PL.ult=Math.min(100,PL.ult+25);AU.sfx('hit');spark(PL.pos);flash('PARRY!');return}PL.hp-=PL.bl?n*.3:n;PL.inv=.6;PL.shake=.5;AU.sfx('hurt');if(PL.hp<=0){PL.hp=0;PL.dead=true}}
const sw=new T.Vector3(),cl2=(v,a,b)=>Math.max(a,Math.min(b,v));
function swordHit(){swordEnemies();sw.set(PL.pos.x+Math.sin(PL.face)*2.4,PL.pos.y+1.4,PL.pos.z+Math.cos(PL.face)*2.4);
for(let i=0;i<=SG;i++){if(PP[i].distanceTo(sw)<prof(i/SG)+2.6+(PL.cmb===2?1:0)){dragonHurt((i<30?10:4)*(PL.cmb===2?2:1));spark(PP[i]);AU.sfx('hit');PL.shake=.35;return}}}
function updatePlayer(dt){if(PL.dead)return;if(PL.stun>0){PL.stun-=dt;PL.sw=null;pm.position.copy(PL.pos);return}
let ix=(KY.KeyD||KY.ArrowRight?1:0)-(KY.KeyA||KY.ArrowLeft?1:0)+jx,iz=(KY.KeyS||KY.ArrowDown?1:0)-(KY.KeyW||KY.ArrowUp?1:0)+jz;
const il=Math.hypot(ix,iz);if(il>1){ix/=il;iz/=il}{const nb=!!(KY.ShiftLeft||KY.ShiftRight||KY.KeyK);if(nb&&!PL.bl)PL.blT=0;PL.bl=nb;PL.blT+=dt}
const sy=Math.sin(PL.yaw),cy=Math.cos(PL.yaw);let mx=ix*cy+iz*sy,mz=-ix*sy+iz*cy,sp=PL.atk>=0?3:(PL.bl||PL.draw)?4:8;
if(PL.dg>0){PL.dg-=dt;mx=PL.dd.x;mz=PL.dd.z;sp=20}
PL.pos.x=cl2(PL.pos.x+(mx*sp+PL.kx)*dt,-44,44);PL.pos.z=cl2(PL.pos.z+(mz*sp+PL.kz)*dt,-30,40);PL.kx*=.9;PL.kz*=.9;PL.pos.y=gh(PL.pos.x,PL.pos.z);
if(il>.1&&PL.dg<=0){let d=Math.atan2(mx,mz)-PL.face;d=Math.atan2(Math.sin(d),Math.cos(d));PL.face+=d*Math.min(1,dt*14)}
PL.cw-=dt;if(PL.atk>=0){const c=PL.cmb,dur=c===2?.55:.38;PL.atk+=dt;const k=Math.min(1,PL.atk/dur),e=k*k*(3-2*k);
PL.sw=c===0?[-2.6+e*2.4,-.5+e*.7,.2]:c===1?[-1.5,1.3-e*2.6,0]:[-2.9+e*3,0,0];
if(c===2&&k<.5){PL.pos.x+=Math.sin(PL.face)*9*dt;PL.pos.z+=Math.cos(PL.face)*9*dt}
if(!PL.done&&k>.5){PL.done=true;swordHit()}
if(k>=1){PL.atk=-1;PL.sw=null;PL.cw=.6;if(PL.q){PL.q=false;attack()}}}else PL.sw=null;
if(PL.atk<0&&PL.dg<=0)PL.st=Math.min(100,PL.st+22*dt);PL.inv-=dt;PL.dcd-=dt;PL.fcd-=dt;
pm.position.copy(PL.pos);pm.rotation.y=PL.face;pm.scale.y=1}
