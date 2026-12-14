const rg={ph:0,sg:1,k:0};let rpx=0,rpz=0;
pb.visible=ph.visible=pt.visible=ps2.visible=false;
const mr=M({color:K(0x8a1a1a),metalness:.35,roughness:.45}),mrd=M({color:K(0x8a1a1a),metalness:.35,roughness:.45,side:T.DoubleSide}),ms=M({color:K(0x2b2f38),metalness:.6,roughness:.4}),mc=M({color:K(0x1c1a22),roughness:.9}),mk=M({color:K(0xe0bfa0),roughness:.6});
const ub=new T.Group();ub.position.y=1;pm.add(ub);
const AP=(m,x,y,z)=>{m.position.set(x,y-1,z);m.castShadow=true;ub.add(m);return m};
AP(new T.Mesh(new T.BoxGeometry(.82,.95,.5),mr),0,1.5,0);
AP(new T.Mesh(new T.CylinderGeometry(.14,.14,.04,16),goldM),0,1.58,.27).rotation.x=Math.PI/2;
AP(new T.Mesh(new T.TorusGeometry(.4,.06,6,14),goldM),0,1.02,0).rotation.x=Math.PI/2;
for(const s of[-1,1]){const p=AP(new T.Mesh(new T.SphereGeometry(.3,10,8,0,6.283,0,1.7),mr),s*.58,1.9,0);p.scale.y=.8;p.rotation.z=-s*.5}
AP(new T.Mesh(new T.SphereGeometry(.28,12,10),mk),0,2.12,0);AP(new T.Mesh(new T.SphereGeometry(.34,12,10,0,6.283,0,1.75),ms),0,2.18,0);
AP(new T.Mesh(new T.CylinderGeometry(.34,.52,.3,10,1,true),mrd),0,2.0,-.05);AP(new T.Mesh(new T.ConeGeometry(.07,.55,6),mr),0,2.62,-.05);
AP(new T.Mesh(new T.TorusGeometry(.27,.035,6,16,Math.PI),goldM),0,2.3,.3);AP(new T.Mesh(new T.BoxGeometry(.36,.18,.1),ms),0,2.02,.26);
const eyeM=new T.MeshBasicMaterial({color:new T.Color(3,.5,.2)});for(const s of[-1,1])AP(new T.Mesh(new T.BoxGeometry(.09,.03,.02),eyeM),s*.1,2.13,.3);
const cape=AP(new T.Mesh(new T.PlaneGeometry(.95,1.5,3,8),M({color:K(0x9a1522),roughness:.85,side:T.DoubleSide})),0,1.95,-.3),cg=cape.geometry;cg.translate(0,-.75,0);const cp=cg.attributes.position,cb=Float32Array.from(cp.array);
function arm(sx){const a=new T.Group();a.position.set(sx*.6,.85,0);ub.add(a);const u=new T.Mesh(new T.CylinderGeometry(.1,.09,.55,8),mc);u.position.y=-.27;u.castShadow=true;a.add(u);
const lw=new T.Group();lw.position.y=-.55;a.add(lw);const f=new T.Mesh(new T.CylinderGeometry(.09,.08,.5,8),ms);f.position.y=-.25;f.castShadow=true;lw.add(f);const h=new T.Mesh(new T.SphereGeometry(.09,8,6),mk);h.position.y=-.52;lw.add(h);return{a,lw}}
function leg(sx){const a=new T.Group();a.position.set(sx*.2,1.0,0);pm.add(a);const u=new T.Mesh(new T.CylinderGeometry(.14,.12,.5,8),mc);u.position.y=-.25;u.castShadow=true;a.add(u);
const lw=new T.Group();lw.position.y=-.5;a.add(lw);const f=new T.Mesh(new T.CylinderGeometry(.12,.1,.5,8),ms);f.position.y=-.25;f.castShadow=true;lw.add(f);const b=new T.Mesh(new T.BoxGeometry(.2,.12,.34),mc);b.position.set(0,-.52,.06);lw.add(b);return{a,lw}}
const aL=arm(-1),aR=arm(1),lL=leg(-1),lR=leg(1);aR.a.rotation.order='YXZ';
const sk=new T.Mesh(new T.CylinderGeometry(.34,.58,.55,12,1,true),mrd);sk.position.y=.85;sk.castShadow=true;pm.add(sk);
aR.lw.add(piv);piv.position.set(0,-.5,0);piv.rotation.set(-1,0,0);const gd=new T.Mesh(new T.BoxGeometry(.3,.05,.08),goldM);gd.position.z=.05;piv.add(gd);
function updateRig(dt,t){const sp=Math.hypot(PL.pos.x-rpx,PL.pos.z-rpz)/Math.max(dt,.001);rpx=PL.pos.x;rpz=PL.pos.z;
const k=Math.min(1,sp/8);rg.k=k;rg.ph+=dt*(5+sp*1.1);const ph_=rg.ph,s=Math.sin(ph_)*.9*k,sg=Math.sign(Math.sin(ph_));
if(k>.3&&sg!==rg.sg&&PL.dg<=0)AU.sfx('step');rg.sg=sg;
lL.a.rotation.x=s;lR.a.rotation.x=-s;lL.lw.rotation.x=k*Math.max(0,-Math.cos(ph_))*1.1;lR.lw.rotation.x=k*Math.max(0,Math.cos(ph_))*1.1;
ub.rotation.x=k*.18+(PL.dg>0?.7:0)+(PL.atk>=0?.1:0);ub.position.y=1-(PL.dg>0?.3:0)+Math.abs(Math.sin(ph_))*.04*k+Math.sin(t*2)*.008;
aL.a.rotation.set(-s*.7,0,.08);aL.lw.rotation.x=-.5;
if(PL.sw){aR.a.rotation.set(PL.sw[0],PL.sw[1],PL.sw[2]);aR.lw.rotation.x=-.5}else{aR.a.rotation.set(-.35+s*.5,0,-.08);aR.lw.rotation.x=-1}
if(PL.bl){aR.a.rotation.set(-1.3,.5,0);aR.lw.rotation.x=-1.4;aL.a.rotation.x=-.4}
if(PL.draw){aL.a.rotation.set(-1.55,0,0);aL.lw.rotation.x=0;aR.a.rotation.set(-1.45,.35,0);aR.lw.rotation.x=-1.9}
for(let i=0;i<cp.count;i++){const y=cb[i*3+1],d=-y/1.5;cp.setZ(i,-(k*.5+.1)*d*1.2+Math.sin(t*5+y*4+cb[i*3]*2)*.1*d)}cp.needsUpdate=true}
