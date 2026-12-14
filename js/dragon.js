// dragon
const SG=150,RD=10,dpos=new Float32Array((SG+1)*(RD+1)*3),dcol=[],duv=[],did=[],bel=K(0xe8c070),red=K(0xb01c18),dc=new T.Color();
for(let i=0;i<=SG;i++)for(let j=0;j<=RD;j++){const k=(Math.cos(j/RD*6.283)+1)/2;dc.copy(bel).lerp(red,Math.pow(k,.6));dcol.push(dc.r,dc.g,dc.b);duv.push(j/RD*3,i/SG*50);if(i<SG&&j<RD){const a=i*(RD+1)+j,b=a+RD+1;did.push(a,b,a+1,b,b+1,a+1)}}
const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(dpos,3));dg.setAttribute('color',new T.Float32BufferAttribute(dcol,3));dg.setAttribute('uv',new T.Float32BufferAttribute(duv,2));const dnor=new Float32Array((SG+1)*(RD+1)*3);dg.setAttribute('normal',new T.BufferAttribute(dnor,3));dg.setIndex(did);
scaleTex.repeat.set(1,1);const dm=new T.Mesh(dg,M({vertexColors:true,map:scaleTex,bumpMap:scaleTex,bumpScale:3,roughness:.5,metalness:.12,envMapIntensity:.5,emissive:K(0x200404)}));dm.castShadow=true;dm.frustumCulled=false;S.add(dm);
const head=new T.Group(),skM=M({color:K(0xb01c18),roughness:.5});
const hp=(g,m,x,y,z)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);a.castShadow=true;head.add(a);return a};
hp(new T.SphereGeometry(1.3,14,10),skM,0,0,.2).scale.set(1,.85,1.1);hp(new T.BoxGeometry(1,.65,1.9),skM,0,-.15,1.7);hp(new T.BoxGeometry(.9,.25,1.5),skM,0,-.75,1.5);hp(new T.SphereGeometry(.4,8,6),goldM,0,.05,2.6);
for(const s of[-1,1]){const h=hp(new T.ConeGeometry(.25,2.4,6),M({color:K(0xe8d4a0),roughness:.6}),s*.6,1,-.7);h.rotation.set(-1,0,-s*.3);hp(new T.SphereGeometry(.2,8,6),new T.MeshBasicMaterial({color:K(0xffe070)}),s*.75,.35,1);
const c=new T.CatmullRomCurve3([[s*.6,-.3,2.4],[s*2.5,-.9,4],[s*4.5,-2.8,2.5],[s*6,-5,0]].map(a=>new T.Vector3(...a)));hp(new T.TubeGeometry(c,16,.06,4),goldM,0,0,0)}
for(let k=0;k<7;k++){const m=hp(new T.ConeGeometry(.22,1.6-k*.1,5),goldM,0,1.05-k*.03,-.4-k*.4);m.rotation.x=-.8}
S.add(head);
const SP=[];for(let k=0;k<40;k++){const c=new T.Mesh(new T.ConeGeometry(.28,1.3,5),goldM);c.castShadow=true;S.add(c);SP.push(c)}
const PP=[...Array(SG+1)].map(()=>new T.Vector3()),Y=new T.Vector3(0,1,0),A=new T.Vector3(),B=new T.Vector3(),sd=new T.Vector3(),up=new T.Vector3(),tg=new T.Vector3(),mx=new T.Matrix4();
const FR=[...Array(SG+1)].map(()=>({s:new T.Vector3(),u:new T.Vector3(),t:new T.Vector3()}));
function dpath(s,t,v){const a=2+s*9-t*.22,r=9+5*Math.sin(s*5+t*.3);v.set(r*Math.cos(a),52-s*38+2.5*Math.sin(s*14-t*.8),-62+r*Math.sin(a))}
const prof=s=>Math.max(.28,1.3*Math.pow(1-s,.6));


// ---- boss brain ----
const DR={mood:1,inv:false,mode:'',open:false,gold:false,rd:false,sgt:new T.Vector3(),sgs:20,ang2:0,hp:DMAX,st:'circle',t:0,cd:3,ang:0,pos:new T.Vector3(10,40,-50),vel:new T.Vector3(),tg:new T.Vector3(),aim:new T.Vector3(0,0,1),fireT:0,bf:false,dead:false,landed:false,fl:0};
const SEG=.55,DV=new T.Vector3();
function dragonReset(){Object.assign(DR,{inv:false,mode:'',open:false,gold:false,rd:false,hp:DMAX,st:'circle',t:0,cd:3,ang:0,fireT:0,bf:false,dead:false,landed:false,fl:0});DR.pos.set(10,40,-50);DR.vel.set(0,0,0);for(let i=0;i<=SG;i++)PP[i].set(10-i*SEG,40,-50)}
function dragonHurt(n){if(DR.dead||DR.fl>0||DR.inv)return;n*=DR.open?1.8:1;const o=DR.hp;DR.hp-=n;DR.fl=.25;HS=.08;PL.ult=Math.min(100,PL.ult+8);if(FIN.need&&DR.hp<=DMAX*.1){DR.hp=DMAX*.1;FIN.need=false;setTimeout(finishing,0)}
if(DR.hp<=0){DR.dead=true;DR.st='dead';DR.fireT=0;DR.bf=false;DR.vel.set(0,-4,0);AU.sfx('roar')}
else{if(o>=DMAX/2&&DR.hp<DMAX/2){AU.sfx('roar');PL.shake=1}if(DR.st==='swoop'||DR.st==='breath'){DR.st='climb';DR.t=0;DR.fireT=0;DR.bf=false}}}
function updateDragon(dt,t,play){const d=DR,P=PL.pos,sp=(d.hp<DMAX/2?1.35:1)*d.mood;d.t+=dt;d.fl-=dt;let speed=14*sp;
if(d.st==='dead'){d.vel.y-=dt*10;d.pos.addScaledVector(d.vel,dt);if(d.pos.y<1.3){d.pos.y=1.3;d.landed=true}}
else{
if(d.st==='circle'){d.ang+=dt*.5*sp;d.tg.set(-6+Math.cos(d.ang)*24,34+Math.sin(d.t*.7)*5,-62+Math.sin(d.ang)*24);
if(play&&d.t>d.cd){d.t=0;const r=Math.random(),ph2=d.hp<DMAX/2;if(d.mode==='fire')d.st='breath';else if(r<.25){d.st='swoop';AU.sfx('roar')}else if(r<.45)d.st='breath';else if(r<.6){d.st='slam';d.sp=0;AU.sfx('roar')}else if(r<.75){d.st='sweep';d.ang2=0}else if(r<.9||!ph2)d.st='roar';else d.st='tornado'}}
else if(d.st==='swoop'){d.tg.set(P.x,P.y+1.2,P.z);speed=30*sp;if(d.t>3.2||d.pos.distanceTo(d.tg)<2.5){d.st='climb';d.t=0}}
else if(d.st==='climb'){d.tg.set(d.pos.x,36,d.pos.z-10);speed=20*sp;if(d.t>2||d.pos.y>26){d.st='circle';d.t=0;d.cd=3/sp}}
else if(d.st==='slam'){if(d.sp===0){d.tg.set(P.x,24,P.z);speed=26*sp;if(d.t>1.4){d.sp=1;d.t=0}}else{d.tg.set(P.x,0,P.z);speed=48*sp;if(d.pos.y<3.5||d.t>1.2){d.st='stun';d.t=0;shock(d.pos.x,d.pos.z)}}}
else if(d.st==='roar'){d.tg.copy(d.pos);speed=0;if(d.t>.9&&!d.rd){d.rd=true;AU.sfx('roar');PL.shake=1;if(PL.pos.distanceTo(d.pos)<45&&!PL.bl)PL.stun=.9}if(d.t>1.6){d.rd=false;d.st='climb';d.t=0}}
else if(d.st==='sweep'){d.ang2+=dt*2.2*sp;d.tg.set(P.x+Math.cos(d.ang2)*9,1.6,P.z+Math.sin(d.ang2)*9);speed=26*sp;if(d.t>3){d.st='stun';d.t=0}}
else if(d.st==='tornado'){d.tg.set(P.x,16,P.z-10);speed=14;if(d.t>1&&!d.rd){d.rd=true;AU.sfx('fire');for(let a=0;a<6;a++)hazard('fire',P.x+Math.cos(a*1.05)*7,P.z+Math.sin(a*1.05)*7,3.2);hazard('fire',P.x,P.z,3)}if(d.t>2.2){d.rd=false;d.st='climb';d.t=0}}
else if(d.st==='stun'){d.tg.copy(d.pos);speed=0;d.open=true;if(d.t>2.6){d.open=false;d.st='climb';d.t=0}}
else if(d.st==='script'){d.tg.copy(d.sgt);speed=d.sgs;if(d.bf){d.fireT-=dt;if(d.fireT<=0)d.bf=false}}
else if(d.st==='breath'){
if(!d.bf){d.tg.set(P.x*.6,15,Math.max(-70,P.z-34));speed=22*sp;if(d.pos.distanceTo(d.tg)<5||d.t>4){d.bf=true;d.fireT=2.4;d.t=0;d.aim.set(P.x-FF.x,P.y+1-FF.y,P.z-FF.z).normalize();AU.sfx('fire')}}
else{d.tg.copy(d.pos);d.fireT-=dt;DV.set(P.x-FF.x,P.y+1-FF.y,P.z-FF.z).normalize();d.aim.lerp(DV,Math.min(1,dt*1.6)).normalize();if(d.fireT<=0){d.bf=false;d.st='climb';d.t=0}}}
A.subVectors(d.tg,d.pos);if(A.lengthSq()>.01)A.setLength(speed);else A.set(0,0,0);d.vel.lerp(A,1-Math.exp(-dt*(d.st==='swoop'?4:2)));d.pos.addScaledVector(d.vel,dt);if(d.pos.y<1.3)d.pos.y=1.3}
PP[0].copy(d.pos);for(let i=1;i<=SG;i++){A.subVectors(PP[i],PP[i-1]);if(A.lengthSq()<1e-6)A.set(-1,0,0);A.setLength(SEG);PP[i].copy(PP[i-1]).add(A);if(PP[i].y<.8)PP[i].y=.8}
for(let i=0;i<=SG;i++){tg.subVectors(PP[Math.min(i+1,SG)],PP[Math.max(i-1,0)]).normalize();sd.crossVectors(tg,Y);if(sd.lengthSq()<1e-6)sd.set(1,0,0);sd.normalize();up.crossVectors(sd,tg);const f=FR[i];f.s.copy(sd);f.u.copy(up);f.t.copy(tg);const r=prof(i/SG);
for(let j=0;j<=RD;j++){const a=j/RD*6.283,c=Math.cos(a)*r,s=Math.sin(a)*r,k=(i*(RD+1)+j)*3;dpos[k]=PP[i].x+up.x*c+sd.x*s;dpos[k+1]=PP[i].y+up.y*c+sd.y*s;dpos[k+2]=PP[i].z+up.z*c+sd.z*s;const ca=Math.cos(a),sa=Math.sin(a);dnor[k]=up.x*ca+sd.x*sa;dnor[k+1]=up.y*ca+sd.y*sa;dnor[k+2]=up.z*ca+sd.z*sa}}
dg.attributes.position.needsUpdate=true;dg.attributes.normal.needsUpdate=true;
head.position.copy(PP[0]);A.copy(FR[0].t).multiplyScalar(-1);head.lookAt(B.copy(PP[0]).add(A));if(d.bf)head.lookAt(B.copy(PP[0]).add(d.aim));head.updateMatrixWorld();head.localToWorld(FF.set(0,-.3,2.9));
SP.forEach((c,k)=>{const i=4+k*3,f=FR[i];c.position.copy(PP[i]).addScaledVector(f.u,prof(i/SG)*.95);mx.makeBasis(f.s,f.u,f.t);c.quaternion.setFromRotationMatrix(mx)});
dm.material.emissive.setHex(d.fl>0?0x993322:d.gold?0x886000:0x200404)}
