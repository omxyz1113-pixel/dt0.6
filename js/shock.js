const SH={r:-1,x:0,z:0,hit:false};
const shM=new T.Mesh(new T.RingGeometry(.8,1,48),new T.MeshBasicMaterial({color:new T.Color(3,1.4,.5),transparent:true,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));shM.rotation.x=-Math.PI/2;shM.visible=false;S.add(shM);
function shock(x,z){SH.r=0;SH.x=x;SH.z=z;SH.hit=false;shM.position.set(x,.4,z);shM.visible=true;PL.shake=1.2;AU.sfx('hit');spark(DV.set(x,1,z))}
function updateShock(dt){if(SH.r<0)return;SH.r+=dt*26;shM.scale.setScalar(SH.r);shM.material.opacity=Math.max(0,1-SH.r/24);
const d=Math.hypot(PL.pos.x-SH.x,PL.pos.z-SH.z);if(!SH.hit&&PL.dg<=0&&Math.abs(d-SH.r)<2.2){SH.hit=true;hurtPlayer(20)}
if(SH.r>24){SH.r=-1;shM.visible=false}}
const UW={on:false,v:new T.Vector3(),life:0};
const uwM=new T.Mesh(new T.TorusGeometry(2.2,.14,6,28,Math.PI),new T.MeshBasicMaterial({color:new T.Color(4,2,.8),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));uwM.visible=false;S.add(uwM);
function ultimate(){if(!PL.hasWave||PL.ult<100||PL.dead||intro>0||state!=='play'||UW.on)return;PL.ult=0;if(SV.st.spec)specialCut();else launchWave()}
function launchWave(){UW.on=true;UW.life=3;uwM.visible=true;uwM.position.set(PL.pos.x+Math.sin(PL.face)*1.5,PL.pos.y+1.6,PL.pos.z+Math.cos(PL.face)*1.5);UW.v.set(Math.sin(PL.face),0,Math.cos(PL.face)).multiplyScalar(50);AU.sfx('roar');flash('SWORD WAVE!')}
function updateUW(dt){if(!UW.on)return;DV.copy(DR.pos).sub(uwM.position).normalize().multiplyScalar(55);UW.v.lerp(DV,1-Math.exp(-dt*3));uwM.position.addScaledVector(UW.v,dt);uwM.lookAt(DV.copy(uwM.position).add(UW.v));uwM.rotateZ(Math.PI);UW.life-=dt;
if(!DR.dead)for(let i=0;i<=SG;i++){const r=prof(i/SG)+3;if(PP[i].distanceToSquared(uwM.position)<r*r){DR.fl=0;dragonHurt(45*(1+.5*SV.up.wave));for(let n=0;n<3;n++)spark(PP[i]);PL.shake=1;UW.life=0;break}}
if(UW.life<=0){UW.on=false;uwM.visible=false}}
