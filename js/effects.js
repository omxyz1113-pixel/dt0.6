const FN=420,fp=new Float32Array(FN*3),fc=new Float32Array(FN*3),fv=[],fl2=new Float32Array(FN);for(let i=0;i<FN;i++)fv.push(new T.Vector3());
const fg=new T.BufferGeometry();fg.setAttribute('position',new T.BufferAttribute(fp,3));fg.setAttribute('color',new T.BufferAttribute(fc,3));
const fire=new T.Points(fg,new T.PointsMaterial({map:glowTex,size:5,vertexColors:true,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));fire.frustumCulled=false;S.add(fire);
let fi=0;const FF=new T.Vector3();
const EN=250,ep=new Float32Array(EN*3);for(let i=0;i<EN;i++){ep[i*3]=rnd(-20,20);ep[i*3+1]=rnd(0,25);ep[i*3+2]=rnd(-75,-35)}
const eg=new T.BufferGeometry();eg.setAttribute('position',new T.BufferAttribute(ep,3));S.add(new T.Points(eg,new T.PointsMaterial({map:glowTex,size:1.6,color:K(0xffa050),blending:T.AdditiveBlending,depthWrite:false,transparent:true})));
const pa=pg.attributes.position.array;
function spark(p){for(let n=0;n<16;n++){const i=fi++%FN;fp[i*3]=p.x;fp[i*3+1]=p.y;fp[i*3+2]=p.z;fv[i].set(rnd(-9,9),rnd(0,9),rnd(-9,9));fl2[i]=.7}}
function updateFx(dt,t,br,aim){
if(br)for(let n=0;n<9;n++){const i=fi++%FN;fp[i*3]=FF.x;fp[i*3+1]=FF.y;fp[i*3+2]=FF.z;fv[i].copy(aim).multiplyScalar(22+rnd(0,6)).add(B.set(rnd(-2.5,2.5),rnd(-2.5,2.5),rnd(-2.5,2.5)));fl2[i]=1}
let hit=false;const P=PL.pos;WT.value=t;
for(let i=0;i<FN;i++){if(fl2[i]>0){fl2[i]-=dt*.8;fp[i*3]+=fv[i].x*dt;fp[i*3+1]+=fv[i].y*dt;fp[i*3+2]+=fv[i].z*dt;fv[i].y-=dt*4;fv[i].multiplyScalar(1-dt*.3);const k=Math.max(0,fl2[i]);fc[i*3]=k*1.6;fc[i*3+1]=k*k*.7;fc[i*3+2]=k*k*k*.2;
if(k>.3&&fv[i].lengthSq()>300){const dx=fp[i*3]-P.x,dy=fp[i*3+1]-P.y-1,dz=fp[i*3+2]-P.z;if(dx*dx+dy*dy+dz*dz<5)hit=true}}else fc[i*3]=fc[i*3+1]=fc[i*3+2]=0}
fg.attributes.position.needsUpdate=fg.attributes.color.needsUpdate=true;dl.position.copy(FF);dl.intensity=br?5+Math.random()*2:0;
fl.forEach((l,i)=>l.intensity=2.5+Math.sin(t*9+i*3)*.6+Math.random()*.4);
for(let i=0;i<EN;i++){ep[i*3+1]+=dt*(.8+(i%5)*.3);ep[i*3]+=Math.sin(t+i)*dt*.6;if(ep[i*3+1]>28)ep[i*3+1]=0}eg.attributes.position.needsUpdate=true;
streak.offset.y-=dt*.9;for(let i=0;i<PN;i++){pa[i*3+1]-=dt*(1+(i%4)*.3);pa[i*3]+=dt*(1.2+Math.sin(t+i));if(pa[i*3+1]<0){pa[i*3+1]=40;pa[i*3]=rnd(-40,40)}if(pa[i*3]>45)pa[i*3]=-40}pg.attributes.position.needsUpdate=true;
cl.forEach(m=>{m.position.x+=dt*.6;if(m.position.x>45)m.position.x=-45});rays.forEach((m,i)=>m.material.opacity=.18+.1*Math.sin(t*.4+i*1.7));ps.forEach((s,i)=>s.material.opacity=.75+.25*Math.sin(t*3+i*2));
return hit}
