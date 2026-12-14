(function(){
const GN=MOB?3500:10000,gg=new T.ConeGeometry(.09,1.1,3);gg.translate(0,.55,0);
const gm=new T.InstancedMesh(gg,new T.MeshLambertMaterial({color:0xffffff}),GN),o=new T.Object3D(),c=new T.Color();
for(let i=0;i<GN;i++){let x,z;do{x=rnd(-48,48);z=rnd(-32,42)}while(Math.abs(x)<5.5);o.position.set(x,gh(x,z),z);o.rotation.set(rnd(-.25,.25),rnd(0,6.3),rnd(-.25,.25));o.scale.set(1,rnd(.5,1.6),1);o.updateMatrix();gm.setMatrixAt(i,o.matrix);c.setHSL(rnd(.17,.3),.45,rnd(.22,.4)).convertSRGBToLinear();gm.setColorAt(i,c)}
S.add(gm);
const wm=new T.Mesh(new T.CircleGeometry(8,40),new T.MeshStandardMaterial({color:K(0x16323d),roughness:.04,metalness:.7}));wm.rotation.x=-Math.PI/2;wm.position.set(-17,.25,-6);S.add(wm);
})();
