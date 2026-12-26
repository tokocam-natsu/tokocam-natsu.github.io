// The day the whole campus turns up in straw hats (last chapter of 「ぼくらの話」). Eight detailed figures near the statue and one very plain one further out,
// each drawn many times over, so that a phone can carry the crowd. They face the captain, step out of the player's way and jump when nets go up.
import * as T from 'three';
import {figure,mat} from './crowd.js';
import {bake} from './people.js';
import {dress} from './club.js';
let KIT=null,BARE=null;
function plain(hat=true){const P=[],C=[],N=[],add=(g,c)=>{g=g.toNonIndexed();const k=new T.Color(c),n=g.attributes.position.count;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(let i=0;i<n;i++)C.push(k.r,k.g,k.b)};
  for(const s of[-1,1])add(new T.CylinderGeometry(.075,.06,.84,6).translate(s*.09,.42,0),'#3a4152');add(new T.CylinderGeometry(.17,.15,.6,8).scale(1,1,.68).translate(0,1.12,0),'#ffffff');add(hat?new T.CylinderGeometry(.045,.04,.55,5).rotateZ(2.7).translate(.3,1.6,0):new T.CylinderGeometry(.045,.04,.5,5).translate(.21,1.12,.03),'#eeeeee');add(new T.CylinderGeometry(.045,.04,.5,5).translate(-.21,1.12,.03),'#eeeeee');
  add(new T.SphereGeometry(.115,8,6).translate(0,1.56,0),'#eab892');if(!hat)add(new T.SphereGeometry(.122,8,5,0,6.3,0,1.7).translate(0,1.585,-.012),'#33262a');else{add(new T.CylinderGeometry(.21,.215,.02,12).translate(0,1.645,0),'#d9b872');add(new T.CylinderGeometry(.1,.12,.11,10).translate(0,1.7,0),'#d9b872');add(new T.CylinderGeometry(.012,.012,1.3,4).translate(.42,2.15,0),'#b8965a');add(new T.ConeGeometry(.16,.38,8,1,true).rotateX(-Math.PI/2).translate(.42,2.8,-.18),'#eef4ea')}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g}
const one=p=>{bake(p);let g=null;p.g.traverse(o=>{if(o.isMesh)g=o.geometry});return g};
// the same eight and the plain one, in what they came in
const bare=()=>BARE||=[...[0,1,6,3,12,7,15,9].map((k,i)=>{const p=figure(k);if(i%3==1){p.a[0].rotation.x=-1.1;p.a[1].rotation.x=-.9}return one(p)}),plain(false)];
const kit=()=>KIT||=[...[0,1,6,3,12,7,15,9].map((k,i)=>{const p=dress(figure(k),i);if(i%2)p.a[0].rotation.set(-2.7,0,.2);p.a[1].rotation.x=i%3?-1.9:-1;bake(p);let g=null;p.g.updateMatrixWorld(true);p.g.traverse(o=>{if(o.isMesh)g=o.geometry});return g}),plain()];
const tint=['#ffffff','#b0ccdb','#f1deb9','#e79e98','#c0d4b7','#ebd494','#9ec4ab','#e0dfe6'].map(c=>new T.Color(c));
// L: people {x,z,y,h}. Whoever is near the camera is drawn in detail, the rest plainly.
export function throng(A,L,{near=10,cap=7,kit:K=kit(),still=false,mixed=false}={}){if(mixed)K=[...K,...bare()];const G=new T.Group,M=K.map((g,i)=>{const m=new T.InstancedMesh(g,mat,i%9<8?Math.min(L.length,cap+(still?9:0)):L.length);m.frustumCulled=false;m.castShadow=i%9==8;m.receiveShadow=false;G.add(m);return m});
  L.forEach((p,j)=>{p.v=j%8;p.s=.93+(j*37%13)/100;p.j=9;p.o=j*1.7;p.hat??=true});let sway=0,beat=0;const q=new T.Object3D,n=[];
  return{g:G,L,n:L.length,sway(v,b){sway=v;beat=b},
    // the k people nearest to a spot who have no hat yet put one on
    wear(x,z,k){const l=L.filter(p=>!p.hat&&!p.keep).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z)).slice(0,k);for(const p of l){p.in=Math.hypot(p.x-x,p.z-z)*.09}return l.length},jump(x,z){for(const p of L)p.j=-Math.hypot(p.x-x,p.z-z)*.045-Math.random()*.1},
    tick(dt,cam){const P=A.P,C=cam.position;n.length=0;for(let i=0;i<M.length;i++)n.push(0);for(const p of L){p.j+=dt;if(p.in!=null&&(p.in-=dt)<0){p.in=null;p.hat=true;p.j=0}const o=p.hat?0:9,u=p.j>0&&p.j<.55?Math.sin(p.j/.55*Math.PI)*(still?.2:.42):0,dx=p.x-P.x,dz=p.z-P.z,d=Math.hypot(dx,dz)||.01,k=!still&&d<1.25&&Math.abs(p.y-P.y)<2?(1.25-d)/d:0,X=p.x+dx*k,Z=p.z+dz*k,c=Math.hypot(X-C.x,Z-C.z);
        if(c<(still?.9:1.7)&&C.y<p.y+3)continue;const v=o+(still||c<near&&n[o+p.v]<M[o+p.v].instanceMatrix.count?p.v:8),m=M[v];if(!m||n[v]>=m.instanceMatrix.count)continue;q.position.set(X,p.y+u+(sway?Math.abs(Math.sin(beat*Math.PI))*.05*sway:0),Z);q.rotation.set(0,p.h+Math.sin(A.time()*.7+p.o)*(still?.05:.12),sway?Math.sin(beat*Math.PI+(p.x+p.z)*.05)*.17*sway:0);q.scale.setScalar(p.s);q.updateMatrix();m.setMatrixAt(n[v],q.matrix);if(v%9==8)m.setColorAt(n[v],tint[p.v]);n[v]++}
      M.forEach((m,i)=>{m.count=n[i];m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true})}}}
// the crowd in front of the statue, all looking at the captain
export function mass(A,cx,cz){const L=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,y0=A.floorAt(cx,cz,99);
  for(let x=-36;x<=12;x+=.95)for(let z=-14;z<=13;z+=.95){const X=cx+x+(rnd()-.5)*.7,Z=cz+z+(rnd()-.5)*.7,d=Math.hypot(X-cx,Z-cz),f=-(X-cx)*.9-(Z-cz)*.436;if(d<3.4||f<1.5||Math.hypot(X-cx-1.9,Z-cz-.9)<3.6||d<9&&rnd()<.35)continue;const y=A.floorAt(X,Z,99);if(Math.abs(y-y0)>3.2||A.hit(X,Z,y))continue;L.push({x:X,z:Z,y,d,h:Math.atan2(cx-X,cz-Z)+(rnd()-.5)*.5})}
  L.sort((a,b)=>a.d-b.d);L.length=Math.min(L.length,374);return throng(A,L)}
