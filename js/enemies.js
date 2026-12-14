const ENM=[],HZ=[],PJ=[];
const eM=M({color:K(0x14101c),roughness:.8,metalness:.2}),eE=new T.MeshBasicMaterial({color:new T.Color(3,.4,.3)}),pjM=new T.MeshBasicMaterial({color:new T.Color(3,.6,.3)});
function flame(x,z){const i=fi++%FN;fp[i*3]=x;fp[i*3+1]=gh(x,z)+.3;fp[i*3+2]=z;fv[i].set(rnd(-1,1),rnd(5,9),rnd(-1,1));fl2[i]=.9}
function mkEnemy(ty,x,z){const g=new T.Group(),sc=ty==='b'?1.5:1,b=new T.Mesh(new T.CylinderGeometry(.35*sc,.55*sc,1.6*sc,8),eM),h=new T.Mesh(new T.SphereGeometry(.3*sc,8,6),eM);b.position.y=.9*sc;h.position.y=1.95*sc;b.castShadow=true;g.add(b,h);
for(const s of[-1,1]){const e=new T.Mesh(new T.BoxGeometry(.1*sc,.04,.03),eE);e.position.set(s*.12*sc,2*sc,.27*sc);g.add(e)}
const au=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:0x8844ff,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.45}));au.scale.set(3.2*sc,3.2*sc,1);au.position.y=1.2*sc;g.add(au);
const w=new T.Mesh(ty==='a'?new T.BoxGeometry(.05,.05,1.3):new T.BoxGeometry(.08,.08,ty==='b'?2.2:1.4),eM);w.position.set(.5*sc,1.2*sc,.5);g.add(w);
g.position.set(x,gh(x,z),z);S.add(g);ENM.push({g,ty,hp:ty==='b'?90:ty==='a'?22:35,x,z,cd:rnd(.6,2),sp:ty==='b'?3:ty==='a'?3.5:5,dead:0,vx:0,vz:0,fl:0})}
function dmgEnemy(e,n,dx,dz){if(e.dead)return;e.hp-=n;e.vx=dx*9;e.vz=dz*9;e.fl=.2;spark(DV.set(e.x,1.4,e.z));AU.sfx('hit');HS=.05;PL.ult=Math.min(100,PL.ult+4);if(e.hp<=0){e.dead=.001;PL.ult=Math.min(100,PL.ult+6)}}
function swordEnemies(){for(const e of ENM){if(e.dead)continue;const dx=e.x-PL.pos.x,dz=e.z-PL.pos.z,d=Math.hypot(dx,dz)||1;if(d<3.6+(PL.cmb===2?1:0)&&(dx*Math.sin(PL.face)+dz*Math.cos(PL.face))/d>.2)dmgEnemy(e,PL.cmb===2?34:18,dx/d,dz/d)}}
function nearEnemy(){let b=null,bd=1e9;for(const e of ENM){if(e.dead)continue;const d=Math.hypot(e.x-PL.pos.x,e.z-PL.pos.z);if(d<bd){bd=d;b=e}}return b}
function clearEnemies(){ENM.forEach(e=>S.remove(e.g));ENM.length=0;PJ.forEach(p=>{S.remove(p.m)});PJ.length=0}
function updateEnemies(dt,play){const P=PL.pos;
for(let i=ENM.length-1;i>=0;i--){const e=ENM[i];
if(e.dead>0){e.dead+=dt;e.g.scale.setScalar(Math.max(.01,1-e.dead*1.5));if(e.dead>.7){S.remove(e.g);ENM.splice(i,1)}continue}
if(!play||PL.dead)continue;
const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz)||1;e.cd-=dt;e.fl-=dt;
let mv=0;if(e.ty==='a'){if(d<11)mv=-1;else if(d>17)mv=1}else if(d>1.8)mv=1;
e.x+=(dx/d*mv*e.sp+e.vx)*dt;e.z+=(dz/d*mv*e.sp+e.vz)*dt;e.vx*=.88;e.vz*=.88;e.x=Math.max(-44,Math.min(44,e.x));e.z=Math.max(-32,Math.min(40,e.z));
e.g.position.set(e.x,gh(e.x,e.z),e.z);e.g.rotation.y=Math.atan2(dx,dz);
if(e.ty==='a'){if(e.cd<=0&&d<28){e.cd=2.3;const m=new T.Mesh(new T.SphereGeometry(.25,8,6),pjM);m.position.set(e.x,1.6,e.z);S.add(m);PJ.push({m,v:new T.Vector3(dx,P.y+1.2-1.6,dz).normalize().multiplyScalar(18),life:3})}}
else if(d<2.3&&e.cd<=0){e.cd=1.5;hurtPlayer(e.ty==='b'?18:8)}}
for(let i=PJ.length-1;i>=0;i--){const p=PJ[i];p.m.position.addScaledVector(p.v,dt);p.life-=dt;
if(PL.pos.distanceTo(DV.set(p.m.position.x,PL.pos.y+1.2,p.m.position.z))<1.2&&p.m.position.y<3){hurtPlayer(8);p.life=0}
if(p.life<=0){S.remove(p.m);PJ.splice(i,1)}}}
const hzG=new T.RingGeometry(.9,1,32),rkM=M({map:rockTex,color:K(0x6a5f58),roughness:1});
function hazard(ty,x,z,r){const m=new T.Mesh(hzG,new T.MeshBasicMaterial({color:0xff3a1a,transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.scale.setScalar(r);m.position.set(x,gh(x,z)+.15,z);S.add(m);
let rk=null;if(ty==='rock'){rk=new T.Mesh(new T.DodecahedronGeometry(1.6,0),rkM);rk.position.set(x,30,z);rk.castShadow=true;S.add(rk)}HZ.push({ty,x,z,r,t:0,m,rk,hit:false})}
function clearHZ(){HZ.forEach(h=>{S.remove(h.m);if(h.rk)S.remove(h.rk)});HZ.length=0}
function updateHZ(dt){const P=PL.pos;for(let i=HZ.length-1;i>=0;i--){const h=HZ[i];h.t+=dt;const tel=1.1,d=Math.hypot(P.x-h.x,P.z-h.z);
if(h.ty==='rock'){h.rk.position.y=Math.max(gh(h.x,h.z)+1,30-(h.t/tel)*30);if(h.t>=tel&&!h.hit){h.hit=true;if(d<h.r&&PL.dg<=0)hurtPlayer(15);PL.shake=.5;spark(h.rk.position)}}
else if(h.t<tel)h.m.material.opacity=.4+.3*Math.sin(h.t*14);
else{h.m.material.color.setHex(0xff8a20);if(d<h.r&&PL.fcd<=0&&PL.dg<=0&&state==='play'){hurtPlayer(6);PL.fcd=.4}for(let k=0;k<2;k++)flame(h.x+rnd(-h.r,h.r)*.8,h.z+rnd(-h.r,h.r)*.8)}
if(h.t>tel+(h.ty==='rock'?2.5:4.5)){S.remove(h.m);if(h.rk)S.remove(h.rk);HZ.splice(i,1)}}}
