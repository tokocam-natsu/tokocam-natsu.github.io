// The day the whole campus turns up in straw hats (last chapter of 「ぼくらの話」). Eight detailed figures near the statue and one very plain one further out,
// each drawn many times over, so that a phone can carry the crowd. They face the captain, step out of the player's way and jump when nets go up.
import * as T from 'three';
import {figure,mat} from './crowd.js';
import {bake} from './people.js';
import {dress} from './club.js';
let KIT=null;
function plain(){const P=[],C=[],N=[],add=(g,c)=>{g=g.toNonIndexed();const k=new T.Color(c),n=g.attributes.position.count;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(let i=0;i<n;i++)C.push(k.r,k.g,k.b)};
  for(const s of[-1,1])add(new T.CylinderGeometry(.075,.06,.84,6).translate(s*.09,.42,0),'#3a4152');add(new T.CylinderGeometry(.17,.15,.6,8).scale(1,1,.68).translate(0,1.12,0),'#ffffff');add(new T.CylinderGeometry(.045,.04,.55,5).rotateZ(2.7).translate(.3,1.6,0),'#eeeeee');add(new T.CylinderGeometry(.045,.04,.5,5).translate(-.21,1.12,.03),'#eeeeee');
  add(new T.SphereGeometry(.115,8,6).translate(0,1.56,0),'#eab892');add(new T.CylinderGeometry(.21,.215,.02,12).translate(0,1.645,0),'#d9b872');add(new T.CylinderGeometry(.1,.12,.11,10).translate(0,1.7,0),'#d9b872');add(new T.CylinderGeometry(.012,.012,1.3,4).translate(.42,2.15,0),'#b8965a');add(new T.ConeGeometry(.16,.38,8,1,true).rotateX(-Math.PI/2).translate(.42,2.8,-.18),'#eef4ea');
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g}
const kit=()=>KIT||=[...[0,1,6,3,12,7,15,9].map((k,i)=>{const p=dress(figure(k),i);if(i%2)p.a[0].rotation.set(-2.7,0,.2);p.a[1].rotation.x=i%3?-1.9:-1;bake(p);let g=null;p.g.updateMatrixWorld(true);p.g.traverse(o=>{if(o.isMesh)g=o.geometry});return g}),plain()];
export function mass(A,cx,cz){const G=new T.Group,K=kit(),L=[],near=[],far=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let x=-36;x<=12;x+=.95)for(let z=-14;z<=13;z+=.95){const X=cx+x+(rnd()-.5)*.7,Z=cz+z+(rnd()-.5)*.7,d=Math.hypot(X-cx,Z-cz);const f=-(X-cx)*.9-(Z-cz)*.436;if(d<3.4||f<1.5&&d<16||f<-6||Math.hypot(X-cx-1.9,Z-cz-.9)<3.6)continue;const y=A.floorAt(X,Z,99);if(Math.abs(y-A.floorAt(cx,cz,99))>3.2||A.hit(X,Z,y))continue;(d<9.5?near:far).push({x:X,z:Z,y,d})}
  const cut=(l,n)=>{while(l.length>n)l.splice(rnd()*l.length|0,1);return l};cut(near,44);far.sort((a,b)=>a.d-b.d);far.length=Math.min(far.length,330);
  const tint=['#ffffff','#b0ccdb','#f1deb9','#e79e98','#c0d4b7','#ebd494','#9ec4ab','#e0dfe6'],M=K.map((g,i)=>{const n=i<8?near.filter((_,j)=>j%8==i).length:far.length,m=new T.InstancedMesh(g,mat,Math.max(1,n));m.count=n;m.frustumCulled=false;m.castShadow=i==8;G.add(m);return m});
  near.forEach((p,j)=>L.push({...p,m:M[j%8],i:j/8|0}));far.forEach((p,j)=>{L.push({...p,m:M[8],i:j});M[8].setColorAt(j,new T.Color(tint[j%8]))});for(const p of L){p.h=Math.atan2(cx-p.x,cz-p.z)+(rnd()-.5)*.5;p.s=.93+rnd()*.13;p.j=9;p.o=rnd()*6}
  const q=new T.Object3D;let w=null;
  return{g:G,L,n:L.length,jump(x,z){w={x,z};for(const p of L)p.j=-Math.hypot(p.x-x,p.z-z)*.045-rnd()*.1},
    tick(dt,cam){const P=A.P;for(const p of L){p.j+=dt;const u=p.j>0&&p.j<.55?Math.sin(p.j/.55*Math.PI)*.42:0,dx=p.x-P.x,dz=p.z-P.z,d=Math.hypot(dx,dz)||.01,k=d<1.25?(1.25-d)/d:0,X=p.x+dx*k,Z=p.z+dz*k,c=Math.hypot(X-cam.position.x,Z-cam.position.z);q.position.set(X,p.y+u,Z);q.rotation.set(0,p.h+Math.sin(A.time()*.7+p.o)*.12,0);q.scale.setScalar(c<1.7&&cam.position.y<p.y+3?0:p.s);q.updateMatrix();p.m.setMatrixAt(p.i,q.matrix)}for(const m of M)m.instanceMatrix.needsUpdate=true}}}
