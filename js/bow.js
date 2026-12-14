let bdown=false;const G9=9,bt=new T.Vector3(),AR=[];
addEventListener('keydown',e=>{if(e.code==='KeyF'||e.code==='KeyE')bdown=true;if(e.code==='KeyQ')ultimate()});
addEventListener('keyup',e=>{if(e.code==='KeyF'||e.code==='KeyE')bdown=false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{if(e.button===2&&state==='play')bdown=true});
addEventListener('pointerup',e=>{if(e.button===2||e.pointerType==='touch')bdown=false});
$('bB').addEventListener('pointerdown',e=>{e.stopPropagation();bdown=true});
const bowG=new T.Group(),bowM=new T.Mesh(new T.TorusGeometry(.75,.035,6,20,Math.PI),M({color:K(0x5a3a22),roughness:.6})),strM=new T.Mesh(new T.CylinderGeometry(.01,.01,1.5,4),new T.MeshBasicMaterial({color:0xffffff}));
bowM.rotation.z=-Math.PI/2;bowG.rotation.y=-Math.PI/2;
const arG=new T.CylinderGeometry(.03,.03,1.6,5),ahG=new T.ConeGeometry(.08,.3,5);arG.rotateX(Math.PI/2);ahG.rotateX(Math.PI/2);ahG.translate(0,0,.9);
const arM=M({color:K(0x8a6b3a)}),ahM=new T.MeshBasicMaterial({color:new T.Color(2,2.5,3)});
const nock=new T.Group();nock.add(new T.Mesh(arG,arM),new T.Mesh(ahG,ahM));nock.position.z=.1;
bowG.add(bowM,strM,nock);bowG.position.set(-.6,1.85,1.3);bowG.visible=false;pm.add(bowG);
for(let i=0;i<12;i++){const m=new T.Group();m.add(new T.Mesh(arG,arM),new T.Mesh(ahG,ahM));m.visible=false;S.add(m);AR.push({m,v:new T.Vector3(),life:0,pw:1})}
function fireArrow(pw){const a=AR.find(x=>x.life<=0);if(!a)return;const sp=45+50*pw;
a.m.position.set(PL.pos.x+Math.sin(PL.face)*.8,PL.pos.y+1.7,PL.pos.z+Math.cos(PL.face)*.8);
const ne=nearEnemy();if(ne)a.v.set(ne.x-a.m.position.x,1.3+gh(ne.x,ne.z)-a.m.position.y,ne.z-a.m.position.z).normalize().multiplyScalar(sp);else if(DR.dead)a.v.set(Math.sin(PL.face),.08,Math.cos(PL.face)).multiplyScalar(sp);
else{const t=a.m.position.distanceTo(DR.pos)/sp;bt.copy(DR.pos).addScaledVector(DR.vel,t);bt.y+=.5*G9*t*t;a.v.subVectors(bt,a.m.position).normalize().multiplyScalar(sp)}
a.life=3;a.pw=pw;a.m.visible=true;PL.st-=10;AU.sfx('swing')}
function updateBow(dt){
if(state==='play'&&intro<=0&&!PL.dead){
if(bdown&&PL.hasBow&&PL.atk<0&&PL.dg<=0&&PL.st>=10&&PL.stun<=0){PL.draw=true;PL.dr=Math.min(1,PL.dr+dt*1.4)}
else{if(PL.draw&&PL.dr>.25)fireArrow(PL.dr);PL.draw=false;PL.dr=0}
if(PL.draw){const ne=nearEnemy();let d=Math.atan2((ne?ne.x:DR.pos.x)-PL.pos.x,(ne?ne.z:DR.pos.z)-PL.pos.z)-PL.face;d=Math.atan2(Math.sin(d),Math.cos(d));PL.face+=d*Math.min(1,dt*12);pm.rotation.y=PL.face}
}else{PL.draw=false;PL.dr=0}
bowG.visible=PL.draw;piv.visible=!PL.draw;strM.position.z=-.5*PL.dr;nock.position.z=.1-.5*PL.dr;
$('ch').hidden=!PL.draw;$('chi').style.width=PL.dr*100+'%';
for(const a of AR){if(a.life<=0)continue;a.life-=dt;a.v.y-=G9*dt;a.m.position.addScaledVector(a.v,dt);a.m.lookAt(bt.copy(a.m.position).add(a.v));
for(const e of ENM){if(!e.dead&&Math.hypot(e.x-a.m.position.x,e.z-a.m.position.z)<1.3&&a.m.position.y<3){dmgEnemy(e,Math.round(16*(.5+a.pw)*(1+.4*SV.up.bow)),0,0);a.life=0;break}}
if(a.life>0&&!DR.dead)for(let i=0;i<=SG;i++){const r=prof(i/SG)+1.1;if(PP[i].distanceToSquared(a.m.position)<r*r){dragonHurt(Math.round((i<30?14:6)*(.5+a.pw)*(1+.4*SV.up.bow)));spark(a.m.position);a.life=0;break}}
if(a.m.position.y<0)a.life=0;if(a.life<=0)a.m.visible=false}}
$('bU').addEventListener('pointerdown',e=>{e.stopPropagation();ultimate()});$('bK').addEventListener('pointerdown',e=>{e.stopPropagation();KY.KeyK=2});addEventListener('pointerup',()=>{if(KY.KeyK===2)KY.KeyK=0});
