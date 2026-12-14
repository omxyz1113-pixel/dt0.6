const WX=[{top:0x3a2a44,hor:0xff8a4a,fog:0xc87a50,fd:.007,sun:0xff9a60,si:1.9,dp:[-170,50,-420],fire:1},
{top:0x6a88c0,hor:0xf0e0d8,fog:0xd8d4d8,fd:.011,sun:0xffe0c0,si:1.8,dp:[-170,80,-420]},
{top:0x3a4a6a,hor:0xa8a0b0,fog:0x9a98a8,fd:.008,sun:0xd0c0ff,si:1.4,dp:[-170,100,-420]},
{top:0x1c2030,hor:0x70607a,fog:0x4a4658,fd:.010,sun:0xffc0a0,si:1.1,dp:[-170,60,-420],rain:1},
{top:0x3a5a9a,hor:0xffb060,fog:0xe0a070,fd:.006,sun:0xffb070,si:2.0,dp:[-170,30,-420]}];
let lf=0,lt=5;
const RN=900,rp=new Float32Array(RN*3);for(let i=0;i<RN;i++){rp[i*3]=rnd(-30,30);rp[i*3+1]=rnd(0,30);rp[i*3+2]=rnd(-30,30)}
const rg2=new T.BufferGeometry();rg2.setAttribute('position',new T.BufferAttribute(rp,3));
const rain=new T.Points(rg2,new T.PointsMaterial({color:0xaab8d0,size:.18,transparent:true,opacity:.6}));rain.visible=false;rain.frustumCulled=false;S.add(rain);
const bolt=new T.Mesh(new T.BoxGeometry(.6,140,.6),new T.MeshBasicMaterial({color:new T.Color(6,6,8),fog:false}));bolt.visible=false;S.add(bolt);
const VN=260,vp=new Float32Array(VN*3),vc=new Float32Array(VN*3);for(let i=0;i<VN;i++){vp[i*3]=(Math.random()<.5?-1:1)*rnd(8,16);vp[i*3+1]=rnd(0,10);vp[i*3+2]=rnd(-25,40)}
const vg=new T.BufferGeometry();vg.setAttribute('position',new T.BufferAttribute(vp,3));vg.setAttribute('color',new T.BufferAttribute(vc,3));
const vfx=new T.Points(vg,new T.PointsMaterial({map:glowTex,size:4,vertexColors:true,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));vfx.visible=false;vfx.frustumCulled=false;S.add(vfx);
const vl=[[9,3,10],[-10,3,-4],[8,3,-14]].map(a=>{const l=new T.PointLight(K(0xff7a30),0,32,2);l.position.set(...a);S.add(l);return l});
function setWeather(i){const w=WX[i],p=skyM.geometry.attributes.position,c=skyM.geometry.attributes.color,a=K(w.top),b=K(w.hor),o=new T.Color();
for(let k=0;k<p.count;k++){o.copy(b).lerp(a,Math.pow(Math.max(0,p.getY(k)/700),.5));c.setXYZ(k,o.r,o.g,o.b)}c.needsUpdate=true;
S.fog.color.set(w.fog);S.fog.density=w.fd;sun.color.set(w.sun);sun.intensity=w.si;disc.position.set(...w.dp);rain.visible=!!w.rain;vfx.visible=!!w.fire;vl.forEach(l=>l.visible=!!w.fire)}
function updateWeather(dt,t){
if(rain.visible){const P=PL.pos;rain.position.set(P.x,0,P.z);for(let i=0;i<RN;i++){rp[i*3+1]-=dt*28;if(rp[i*3+1]<0)rp[i*3+1]=30}rg2.attributes.position.needsUpdate=true;
lt-=dt;if(lt<=0){lt=rnd(5,11);lf=1;bolt.visible=true;bolt.position.set(rnd(-60,60),60,rnd(-120,-40));AU.sfx('thunder')}}
if(lf>0){lf-=dt*5;hemi.intensity=.5+Math.max(0,lf)*3;if(lf<.5)bolt.visible=false;if(lf<=0)hemi.intensity=.5}
if(vfx.visible){for(let i=0;i<VN;i++){vp[i*3+1]+=dt*(3+(i%5));if(vp[i*3+1]>14)vp[i*3+1]=0;const k=1-vp[i*3+1]/14;vc[i*3]=k*1.5;vc[i*3+1]=k*k*.6;vc[i*3+2]=k*k*k*.15}
vg.attributes.position.needsUpdate=vg.attributes.color.needsUpdate=true;vl.forEach((l,i)=>l.intensity=2.2+Math.sin(t*8+i)*.8+Math.random()*.5)}}
