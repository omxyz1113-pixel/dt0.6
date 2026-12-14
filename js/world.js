const T=THREE,cv=document.getElementById('c');
const R=new T.WebGLRenderer({canvas:cv,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,Q.pr));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
R.outputEncoding=T.sRGBEncoding;
const S=new T.Scene();S.fog=new T.FogExp2(0xb4c8e4,.0058);
const cam=new T.PerspectiveCamera(60,1,.5,900);
const HT=R.capabilities.isWebGL2&&R.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType;
const rt=(w,h,ms)=>new (ms&&T.WebGLMultisampleRenderTarget&&R.capabilities.isWebGL2?T.WebGLMultisampleRenderTarget:T.WebGLRenderTarget)(w,h,{type:HT,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
const rS=rt(2,2,1),rA=rt(2,2),rB=rt(2,2);
const FQ=new T.Scene(),FC=new T.OrthographicCamera(-1,1,1,-1,0,1),fm=new T.Mesh(new T.PlaneGeometry(2,2));FQ.add(fm);
const vs='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const sm=(f,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
const mBr=sm('varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=(texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb)*.25;c=vec3(c.r<1e4&&c.r>=0.?min(c.r,8.):0.,c.g<1e4&&c.g>=0.?min(c.g,8.):0.,c.b<1e4&&c.b>=0.?min(c.b,8.):0.);float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*max(0.,l-.9)/max(l,.001),1.);}',{t:{value:null},px:{value:new T.Vector2()}});
const mBl=sm('varying vec2 vUv;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;vec2 o=d*1.3846;c+=(texture2D(t,vUv+o).rgb+texture2D(t,vUv-o).rgb)*.3162;o=d*3.2308;c+=(texture2D(t,vUv+o).rgb+texture2D(t,vUv-o).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new T.Vector2()}});
const mFi=sm(`varying vec2 vUv;uniform sampler2D tS,tB;uniform vec2 sun,res;uniform float time,sunOn;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 uv=vUv,d=uv-.5;float r=dot(d,d);vec2 ca=d*r*.025;
vec3 c=vec3(texture2D(tS,uv+ca).r,texture2D(tS,uv).g,texture2D(tS,uv-ca).b);c=vec3(c.r<1e4&&c.r>=0.?c.r:0.,c.g<1e4&&c.g>=0.?c.g:0.,c.b<1e4&&c.b>=0.?c.b:0.);
vec3 bl=texture2D(tB,uv).rgb,g=vec3(0.);vec2 st=(sun-uv)/28.,p=uv;float w=1.;
for(int i=0;i<28;i++){p+=st*.95;g+=texture2D(tB,p).rgb*w;w*=.95;}
bl=vec3(bl.r<1e4&&bl.r>=0.?bl.r:0.,bl.g<1e4&&bl.g>=0.?bl.g:0.,bl.b<1e4&&bl.b>=0.?bl.b:0.);g=vec3(g.r<1e4&&g.r>=0.?g.r:0.,g.g<1e4&&g.g>=0.?g.g:0.,g.b<1e4&&g.b>=0.?g.b:0.);c+=bl*.8+g*.06*sunOn;c*=vec3(1.1,1.06,1.0);c=aces(c);c=mix(c,c*c*(3.-2.*c),.35);c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,1.3);c=pow(c,vec3(.4545));
c*=1.-r*1.2;c+=(fract(sin(dot(uv*res+time,vec2(12.9898,78.233)))*43758.5453)-.5)*.035;
gl_FragColor=vec4(c,1.);}`,{tS:{value:null},tB:{value:null},sun:{value:new T.Vector2(.2,.8)},res:{value:new T.Vector2(1,1)},time:{value:0},sunOn:{value:1}});
const pass=(m,tg)=>{fm.material=m;R.setRenderTarget(tg);R.render(FQ,FC)};
const sv=new T.Vector3();
function post(t){R.setRenderTarget(rS);R.render(S,cam);
mBr.uniforms.t.value=rS.texture;pass(mBr,rA);
for(let i=0;i<3;i++){mBl.uniforms.t.value=rA.texture;mBl.uniforms.d.value.set(1/rA.width,0);pass(mBl,rB);mBl.uniforms.t.value=rB.texture;mBl.uniforms.d.value.set(0,1/rA.height);pass(mBl,rA)}
sv.copy(disc.position).project(cam);const u=mFi.uniforms;u.sun.value.set(sv.x*.5+.5,sv.y*.5+.5);u.sunOn.value=sv.z<1?1:0;u.tS.value=rS.texture;u.tB.value=rA.texture;u.time.value=t%10;pass(mFi,null)}
const rs=()=>{const pr=R.getPixelRatio(),w=Math.floor(innerWidth*pr),h=Math.floor(innerHeight*pr);R.setSize(innerWidth,innerHeight,false);rS.setSize(w,h);rA.setSize(w>>2,h>>2);rB.setSize(w>>2,h>>2);mFi.uniforms.res.value.set(w,h);mBr.uniforms.px.value.set(.5/w,.5/h);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',rs);rs();
const K=h=>new T.Color(h).convertSRGBToLinear(),rnd=(a,b)=>a+Math.random()*(b-a);
const hs=(x,y)=>{const h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return hs(i,j)*(1-u)*(1-v)+hs(i+1,j)*u*(1-v)+hs(i,j+1)*(1-u)*v+hs(i+1,j+1)*u*v};
const fbm=(x,y,o)=>{let a=.5,s=0;for(let i=0;i<o;i++){s+=a*vn(x,y);x*=2.03;y*=2.03;a*=.5}return s};
function cvs(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}

// procedural textures
const rockTex=cvs(256,256,(x,w,h)=>{const d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const n=fbm(i*.05,j*.05,5),s=fbm(i*.01,j*.12,3),v=.3+.55*n+.3*(s-.45),k=(j*w+i)*4;d.data[k]=45+v*170;d.data[k+1]=40+v*150;d.data[k+2]=36+v*130;d.data[k+3]=255}x.putImageData(d,0,0)});
const rockN=cvs(256,256,(x,w,h)=>{const H=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)H.push(fbm(i*.05,j*.05,5)*3+fbm(i*.2,j*.2,3)*.6);const d=x.createImageData(w,h),g=(i,j)=>H[((j+h)%h)*w+(i+w)%w];
for(let j=0;j<h;j++)for(let i=0;i<w;i++){const nx=g(i-1,j)-g(i+1,j),ny=g(i,j-1)-g(i,j+1),l=Math.hypot(nx*2,ny*2,1),k=(j*w+i)*4;d.data[k]=(nx*2/l*.5+.5)*255;d.data[k+1]=(ny*2/l*.5+.5)*255;d.data[k+2]=(1/l*.5+.5)*255;d.data[k+3]=255}x.putImageData(d,0,0)});rockN.encoding=T.LinearEncoding;
const leafTex=cvs(256,256,x=>{for(let i=0;i<90;i++){const px=rnd(10,246),py=rnd(10,246),s=rnd(12,24),r=rnd(0,6.3);x.fillStyle=`hsl(${rnd(0,30)},${rnd(65,85)}%,${rnd(26,46)}%)`;x.beginPath();for(let k=0;k<10;k++){const a=r+k*Math.PI/5,q=k%2?s*.45:s;x.lineTo(px+Math.cos(a)*q,py+Math.sin(a)*q)}x.fill()}});
const blob=(a)=>cvs(128,128,x=>{for(let i=0;i<14;i++){const px=rnd(30,98),py=rnd(30,98),r=rnd(22,40),g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}});
const cloudTex=blob(.35),mistTex=blob(.18);
const glowTex=cvs(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,230,170,1)');g.addColorStop(.25,'rgba(255,150,60,.5)');g.addColorStop(1,'rgba(255,100,20,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
const streak=cvs(64,256,(x,w,h)=>{x.fillStyle='rgba(255,255,255,.22)';x.fillRect(0,0,w,h);for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${rnd(.15,.7)})`;x.fillRect(rnd(0,w),rnd(0,h),rnd(1,3),rnd(30,120))}});streak.repeat.set(1,5);
const scaleTex=cvs(64,64,x=>{x.fillStyle='#bbb';x.fillRect(0,0,64,64);x.strokeStyle='#555';x.lineWidth=2;for(let r=0;r<8;r++)for(let c=0;c<8;c++){x.beginPath();x.arc(c*8+(r%2)*4,r*8+8,6,Math.PI,0);x.stroke()}});
const tileTex=cvs(64,64,x=>{x.fillStyle='#6a5a58';x.fillRect(0,0,64,64);x.fillStyle='#2a1e20';for(let i=0;i<8;i++)x.fillRect(0,i*8,64,2);for(let i=0;i<64;i+=6)x.fillRect(i,0,1,64)});
const rayTex=cvs(8,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,240,200,.5)');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});

let skyM;
// sky + lights
{const g=new T.SphereGeometry(700,24,16),p=g.attributes.position,c=[],a=K(0x2f6fd0),b=K(0xd8e6fa),o=new T.Color();
for(let i=0;i<p.count;i++){o.copy(b).lerp(a,Math.pow(Math.max(0,p.getY(i)/700),.5));c.push(o.r,o.g,o.b)}
g.setAttribute('color',new T.Float32BufferAttribute(c,3));skyM=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,toneMapped:false}));S.add(skyM)}
const disc=new T.Mesh(new T.SphereGeometry(40,16,12),new T.MeshBasicMaterial({color:new T.Color(7,6,4.5),fog:false}));disc.position.set(-170,130,-420);S.add(disc);
try{const es=new T.Scene();es.add(skyM.clone());es.add(disc.clone());const pg2=new T.PMREMGenerator(R);S.environment=pg2.fromScene(es,0,1,2000).texture;pg2.dispose()}catch(e){}
const hemi=new T.HemisphereLight(K(0xa8c4f0),K(0x9a6a58),.5);S.add(hemi);
const sun=new T.DirectionalLight(K(0xfff0d8),2.6);sun.position.set(-70,90,50);sun.target.position.set(0,10,-30);sun.castShadow=true;sun.shadow.mapSize.set(Q.sh,Q.sh);
const sh=sun.shadow.camera;sh.left=-85;sh.right=85;sh.top=85;sh.bottom=-85;sh.far=300;sun.shadow.bias=-.0006;S.add(sun,sun.target);

// materials
const M=(o)=>new T.MeshStandardMaterial(o);
const stoneM=M({color:K(0xb8b0a2),map:rockTex,normalMap:rockN,roughness:.9}),redM=M({color:K(0xa8281f),roughness:.6}),goldM=M({color:K(0xe0a838),metalness:.3,roughness:.45,emissive:K(0x3a2200)}),
roofM=M({color:K(0x4a3836),map:tileTex,roughness:.7,side:T.DoubleSide}),barkM=M({color:K(0x4a3a32),map:rockTex,roughness:1});
rockTex.repeat.set(8,8);rockN.repeat.set(8,8);

// terrain
const dsp=(u,v,b,a,s)=>b+fbm(u*.03+s,v*.03+s,5)*a+Math.abs(Math.sin(v*.45+fbm(u*.08,v*.08,3)*5))*.9;
function wall(W,H,b,a,s,rot,x,y,z){const g=new T.PlaneGeometry(W,H,140,80),p=g.attributes.position,c=[],co=new T.Color(),rk=K(0x7a6a5e),ms=K(0x4a7a30);
for(let i=0;i<p.count;i++){const u=p.getX(i),yw=p.getY(i)+y;p.setZ(i,dsp(u,yw,b,a,s));const m=fbm(u*.06+s,yw*.06,3),mo=Math.min(1,Math.max(0,(m-.4)/.15));
co.copy(rk).lerp(ms,mo*.8).multiplyScalar(.45+.55*Math.min(1,Math.max(0,(yw+5)/50)));c.push(co.r,co.g,co.b)}
g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();g.rotateY(rot);
const m=new T.Mesh(g,M({map:rockTex,vertexColors:true,roughness:.95,normalMap:rockN,normalScale:new T.Vector2(2.2,2.2)}));m.position.set(x,y,z);m.receiveShadow=true;m.castShadow=true;S.add(m)}
wall(170,110,4,14,3,Math.PI/2,-58,45,-25);wall(170,110,4,14,7,-Math.PI/2,58,45,-25);wall(170,110,8,18,5,0,0,45,-100);
{const g=new T.PlaneGeometry(130,170,90,110);g.rotateX(-Math.PI/2);const p=g.attributes.position,c=[],co=new T.Color(),mo=K(0x5e7240),dt=K(0x7a6a50),pa=K(0xa59f90);
for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i)-25,e=Math.min(1,Math.max(0,(Math.abs(x)-6)/6));p.setY(i,(fbm(x*.07,z*.07,4)-.45)*2.2*e);
co.copy(mo).lerp(dt,fbm(x*.1,z*.1,3)).lerp(pa,1-e);c.push(co.r,co.g,co.b)}
g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();const m=new T.Mesh(g,M({map:rockTex,vertexColors:true,roughness:1,normalMap:rockN,normalScale:new T.Vector2(1.5,1.5)}));m.position.set(0,0,-25);m.receiveShadow=true;S.add(m)}

// foliage cards
const LN=Q.leaves,leaf=new T.InstancedMesh(new T.PlaneGeometry(4.2,4.2),new T.MeshLambertMaterial({map:leafTex,alphaTest:.45,side:T.DoubleSide,emissive:K(0x2a0606)}),LN);
const WT={value:0};leaf.material.onBeforeCompile=s=>{s.uniforms.uT=WT;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=vec3(position);\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.3+instanceMatrix[3].y*.2+instanceMatrix[3].z*.25;transformed.x+=sin(uT*1.8+ph)*.45;transformed.y+=cos(uT*1.4+ph)*.3;\n#endif')};
let li=0;const D=new T.Object3D(),co=new T.Color();
function cluster(cx,cy,cz,r,n){n=Math.floor(n*Q.k);for(let i=0;i<n&&li<LN;i++){let x,y,z;do{x=rnd(-1,1);y=rnd(-1,1);z=rnd(-1,1)}while(x*x+y*y+z*z>1);
D.position.set(cx+x*r,cy+y*r*.7,cz+z*r);D.rotation.set(rnd(0,6.3),rnd(0,6.3),rnd(0,6.3));D.scale.setScalar(rnd(.7,1.5));D.updateMatrix();leaf.setMatrixAt(li,D.matrix);
co.setHSL(rnd(0,.07),.35,rnd(.7,1)).convertSRGBToLinear();leaf.setColorAt(li++,co)}}
for(const sd of[-1,1])for(let i=0;i<22;i++){const zw=rnd(-95,40),yw=rnd(6,70),u=sd<0?-(zw+25):zw+25;cluster(sd*(58-dsp(u,yw,4,14,sd<0?3:7)+1.5)*1,yw,zw,rnd(9,15),400)}
for(let i=0;i<6;i++){const x=rnd(-50,50),y=rnd(10,60);cluster(x,y,-100+dsp(x,y,8,18,5)-2,rnd(8,12),220)}
function tree(x,z,h,sd){const pts=[[x,0,z],[x-sd*1.2,h*.35,z+rnd(-2,2)],[x-sd*3,h*.7,z+rnd(-2,2)],[x-sd*2,h,z]].map(a=>new T.Vector3(...a));
const t=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),20,.8,6),barkM);t.castShadow=true;S.add(t);
cluster(x-sd*2,h+3,z,11,640);cluster(x-sd*5,h*.7,z+3,7,280);cluster(x-sd*1,h*.6,z-4,7,280)}
[[-16,6],[-24,22],[-30,-6],[17,10],[26,26],[31,-8],[-12,30],[-36,12],[13,31],[38,8]].forEach(([x,z])=>tree(x,z,rnd(12,16),x<0?-1:1));
leaf.count=li;leaf.instanceMatrix.needsUpdate=true;leaf.instanceColor.needsUpdate=true;S.add(leaf);

for(let i=0;i<40;i++){const g=new T.IcosahedronGeometry(rnd(1,3.5),3),p=g.attributes.position,sd=rnd(0,99);for(let k=0;k<p.count;k++){const n=1+fbm(p.getX(k)*.6+sd,(p.getY(k)+p.getZ(k))*.6,3)*.7;p.setXYZ(k,p.getX(k)*n,p.getY(k)*n*.7,p.getZ(k)*n)}g.computeVertexNormals();
const m=new T.Mesh(g,M({map:rockTex,color:K(0x8a8478),roughness:1,normalMap:rockN,normalScale:new T.Vector2(2.5,2.5)}));let bx=rnd(-40,40);if(Math.abs(bx)<8)bx+=bx<0?-10:10;m.position.set(bx,.3,rnd(-70,35));m.castShadow=m.receiveShadow=true;S.add(m)}
// architecture
function roofGeo(w,d,h,lift){const n=16,P=[],U=[],I=[];
for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=i/n*2-1,z=j/n*2-1,m=Math.max(Math.abs(x),Math.abs(z));P.push(x*w/2,h*Math.pow(1-m,1.5)+lift*Math.pow(m,5)*Math.min(1,Math.abs(x*z)*2.2),z*d/2);U.push(i/n*5,j/n*5)}
for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;I.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g}
const winM=new T.MeshBasicMaterial({color:K(0xffb050)});
function add(G,m){m.castShadow=m.receiveShadow=true;G.add(m);return m}
function tier(G,w,d,y,h,rh){const b=add(G,new T.Mesh(new T.BoxGeometry(w,h,d),redM));b.position.y=y+h/2;
for(const s of[1,-1]){const a=new T.Mesh(new T.PlaneGeometry(w*.3,h*.45),winM);a.position.set(0,y+h/2,s*(d/2+.03));a.rotation.y=s>0?0:Math.PI;G.add(a)}
const r=add(G,new T.Mesh(roofGeo(w*1.7,d*1.7,rh,rh*.9),roofM));r.position.y=y+h-.2;
const tr=add(G,new T.Mesh(new T.BoxGeometry(w*1.02,.25,d*1.02),goldM));tr.position.y=y+h}
function temple(x,y,z,tiers,w0,d0,h){const G=new T.Group();let yy=0;
for(let i=0;i<tiers;i++){const k=1-i*.11;tier(G,w0*k,d0*k,yy,h,h*.8);yy+=h+h*.5}
const f=add(G,new T.Mesh(new T.CylinderGeometry(.1,.3,4,6),goldM));f.position.y=yy+1.3;const o=add(G,new T.Mesh(new T.SphereGeometry(.7,10,8),goldM));o.position.y=yy+3.4;
G.position.set(x,y,z);S.add(G)}
for(let k=0;k<8;k++){const b=add(S,new T.Mesh(new T.BoxGeometry(22-k*.9,.7,3),stoneM));b.material=stoneM;b.position.set(0,k*.7+.35,-34-k*2.4)}
const ps=[];const gl=(x,y,z,s)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:glowTex,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));sp.scale.set(s,s,1);sp.position.set(x,y,z);S.add(sp);ps.push(sp)};
temple(0,5.6,-56,2,18,10,4);temple(-6,0,-68,7,9,9,3.2);temple(-22,0,-14,2,5,5,2.6);temple(23,0,-30,3,6,6,2.8);
for(let i=0;i<14;i++){const a=i/14*6.28,x=Math.cos(a)*10-6,z=Math.sin(a)*10-68,l=new T.Mesh(new T.SphereGeometry(.45,8,6),new T.MeshBasicMaterial({color:K(0xff4a20)}));l.scale.y=1.3;l.position.set(x,4.5+(i%3),z);S.add(l);gl(x,4.5+(i%3),z,3.2)}
for(let k=0;k<10;k++){const sd=k%2?1:-1,z=-30+Math.floor(k/2)*-5,L=new T.Group();const b=add(L,new T.Mesh(new T.CylinderGeometry(.25,.35,1.6,6),stoneM));b.position.y=.8;const t=add(L,new T.Mesh(new T.BoxGeometry(.8,.8,.8),stoneM));t.position.y=2;L.position.set(sd*8,0,z+30);S.add(L);gl(sd*8,2,z+30,3)}

const fl=[[-6,5,-60],[10,4,-50],[-20,3,-12],[22,3,-28]].map(a=>{const l=new T.PointLight(K(0xff8a40),3,30,2);l.position.set(...a);S.add(l);return l});
const dl=new T.PointLight(K(0xff6a20),0,60,2);S.add(dl);
// waterfalls
const wfs=[];for(const x0 of[-14,15]){const N=40,pos=[],uv=[],id=[];for(let i=0;i<=N;i++){const y=i/N*80;for(const dx of[-3.5,3.5]){const x=x0+dx;pos.push(x,y,-100+dsp(x,y,8,18,5)+.7);uv.push(dx>0?1:0,y/16)}if(i<N){const a=i*2;id.push(a,a+1,a+2,a+1,a+3,a+2)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);
const m=new T.Mesh(g,new T.MeshBasicMaterial({map:streak,transparent:true,depthWrite:false,side:T.DoubleSide,fog:true,opacity:.75}));S.add(m);wfs.push(m);
for(let i=0;i<4;i++){const s=new T.Sprite(new T.SpriteMaterial({map:mistTex,transparent:true,opacity:.7,depthWrite:false}));s.scale.set(40,22,1);s.position.set(x0+rnd(-4,4),rnd(2,7),-80+rnd(-3,3));S.add(s)}}
streak.repeat.set(1,1);

// clouds, mist, god rays
const cl=[];for(let i=0;i<46;i++){const s=new T.Sprite(new T.SpriteMaterial({map:cloudTex,color:K(i%3?0xffffff:0xdde6f6),transparent:true,opacity:.85,depthWrite:false,fog:false}));
const L=i<30;s.scale.set(rnd(60,110),rnd(60,110),1);s.position.set(L?rnd(-160,-40):rnd(40,150),rnd(30,150),rnd(-250,-140));S.add(s)}
for(let i=0;i<16;i++){const s=new T.Sprite(new T.SpriteMaterial({map:mistTex,transparent:true,opacity:.5,depthWrite:false}));s.scale.set(rnd(40,70),rnd(12,22),1);s.position.set(rnd(-35,35),rnd(2,9),rnd(-80,30));S.add(s);cl.push(s)}
const rays=[];for(let i=0;i<5;i++){const m=new T.Mesh(new T.PlaneGeometry(rnd(8,16),130),new T.MeshBasicMaterial({map:rayTex,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,opacity:.25}));
m.position.set(-45+i*14,40,-20-i*10);m.rotation.z=-.55;m.rotation.y=.4;S.add(m);rays.push(m)}

// petals
const PN=500,pp=new Float32Array(PN*3);for(let i=0;i<PN;i++){pp[i*3]=rnd(-40,40);pp[i*3+1]=rnd(0,40);pp[i*3+2]=rnd(-60,35)}
const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));S.add(new T.Points(pg,new T.PointsMaterial({color:K(0xd02a20),size:.5})));

