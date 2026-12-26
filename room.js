// Inside building 101, only for the lunch break: the second floor behind the bridge entrance with its drinking fountain, the stairs down,
// the ground floor where people eat, and the door to the woodland behind. Hung above the real roof, so the map still says "101".
// Every wall is one-sided and seen only from within: the camera may stand behind it. Layout and furniture are a guess, not a survey.
import * as T from 'three';
import {canvasTex,ground} from './world.js';
import {solids,decks} from './campus.js';
import {figure} from './crowd.js';
import {bake} from './people.js';
const F2=4.1,W2=5,W1=7,Z=[1,-12.5,-20,-31.5],SW=2.1,H=3.3;
export function indoors(A,root){const ox=A.wx(412.5),oz=A.wz(594),oy=ground(A.wx(400),A.wz(612))+32,g=new T.Group,S0=[];g.position.set(ox,oy,oz);root.add(g);
  const level=z=>z>Z[1]?F2:z<Z[2]?0:F2*(z-Z[2])/(Z[1]-Z[2]),inside=(x,z)=>z<Z[0]&&z>Z[3]&&Math.abs(x)<(z>Z[1]?W2:z>Z[2]?SW:W1)+.3;
  const deck={f:(x,z)=>inside(x-ox,z-oz)?oy+level(z-oz):null};decks.push(deck);
  const stop=(a,b,c,d)=>{const w=[[ox+a,oz+b],[ox+c,oz+d]],s={wall:w,b:[Math.min(w[0][0],w[1][0])-.6,Math.min(w[0][1],w[1][1])-.6,Math.max(w[0][0],w[1][0])+.6,Math.max(w[0][1],w[1][1])+.6],y0:oy-1,y1:oy+9};solids.push(s);S0.push(s)};
  const B=(m,o={})=>new T.MeshBasicMaterial(m.isTexture?{map:m,...o}:{color:m,...o}),rep=(t,x,y=1)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t};
  // a plane given by its four corners, seen from the side where they run counter-clockwise
  const Q=(m,a,b,c,d,u=1,v=1)=>{const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...d],3));q.setAttribute('uv',new T.Float32BufferAttribute([0,0,u,0,u,v,0,v],2));q.setIndex([0,1,2,0,2,3]);q.computeVertexNormals();const o=new T.Mesh(q,m);g.add(o);return o};
  const box=(m,x,y,z,l,h,d)=>{const q=new T.Mesh(new T.BoxGeometry(l,h,d),m);q.position.set(x,y+h/2,z);g.add(q);return q};
  const wallT=canvasTex(512,512,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#cfcbc0');q.addColorStop(.12,'#e9e5da');q.addColorStop(.8,'#dcd6c8');q.addColorStop(1,'#a9a294');c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle='#00000010';c.fillRect(0,0,2,h);c.fillStyle='#8c8577';c.fillRect(0,h-20,w,20)}),
    floorT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#b9b4a8';c.fillRect(0,0,w,h);for(let i=0;i<900;i++){c.fillStyle=Math.random()<.5?'#ffffff16':'#00000012';c.fillRect(Math.random()*w,Math.random()*h,3,2)}c.strokeStyle='#8f897c';c.lineWidth=2;for(let i=0;i<4;i++)for(let j=0;j<4;j++)c.strokeRect(i*128,j*128,128,128)}),
    ceilT=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#d8d5cc';c.fillRect(0,0,w,h);c.strokeStyle='#b8b4a9';c.strokeRect(0,0,w,h);c.fillStyle='#fffdf2';c.fillRect(w*.36,20,w*.28,h-40)}),
    stepT=canvasTex(64,64,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#d2ccbd');q.addColorStop(.62,'#b3ac9c');q.addColorStop(.64,'#4a4a44');q.addColorStop(.74,'#4a4a44');q.addColorStop(.76,'#8d8778');q.addColorStop(1,'#7d7769');c.fillStyle=q;c.fillRect(0,0,w,h)}),
    glassT=canvasTex(512,512,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#cfe6f5');q.addColorStop(.45,'#f3fbff');q.addColorStop(.62,'#dfe9e4');q.addColorStop(.63,'#e8e4da');q.addColorStop(1,'#c9c4b6');c.fillStyle=q;c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle=`hsla(${95+Math.random()*30},32%,${38+Math.random()*22}%,.8)`;c.beginPath();c.ellipse((i%2?Math.random()*.3:.7+Math.random()*.3)*w,h*(.5+Math.random()*.13),18+Math.random()*24,12+Math.random()*18,0,0,7);c.fill()}c.fillStyle='#39444a';for(let i=0;i<=4;i++)c.fillRect(i*w/4-5,0,10,h);c.fillRect(0,h*.2,w,8);c.fillRect(0,0,w,10);c.fillRect(0,h-14,w,14)}),
    woodT=canvasTex(512,512,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#a9c98a');q.addColorStop(.6,'#5d8a4c');q.addColorStop(.72,'#4d5a36');q.addColorStop(1,'#5b4d38');c.fillStyle=q;c.fillRect(0,0,w,h);for(let i=0;i<9;i++){c.fillStyle='#4c4034';c.fillRect(Math.random()*w,0,8+Math.random()*12,h*.76)}for(let i=0;i<420;i++){c.fillStyle=`hsla(${82+Math.random()*40},${40+Math.random()*20}%,${26+Math.random()*40}%,.75)`;c.beginPath();c.ellipse(Math.random()*w,Math.random()*h*.7,9+Math.random()*16,6+Math.random()*10,Math.random()*3,0,7);c.fill()}c.fillStyle='#39444a';for(let i=0;i<=3;i++)c.fillRect(i*w/3-5,0,10,h);c.fillRect(0,0,w,12);c.fillRect(0,h-12,w,12)}),
    sign=(t,bg,fg,w=512,h=128)=>B(canvasTex(w,h,c=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.font=`800 ${h*.56}px "M PLUS Rounded 1c","Hiragino Maru Gothic ProN",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h*.53)}),{toneMapped:false});
  const wall=B(wallT),fl=B(floorT),ce=B(ceilT),st=B(stepT),gl=B(glassT),wd=B(woodT),fr=B(0x39444a);for(const t of[wallT,floorT,ceilT,stepT])rep(t,1);
  const f2=F2,h2=F2+H,[a,b,c,d]=Z,sh=new T.ShadowMaterial({opacity:.2});
  const floor=(w,z0,z1,y0,y1,m,u,v)=>{Q(m,[-w,y0,z0],[w,y0,z0],[w,y1,z1],[-w,y1,z1],u,v);const s=Q(sh,[-w,y0+.012,z0],[w,y0+.012,z0],[w,y1+.012,z1],[-w,y1+.012,z1]);s.receiveShadow=true};
  floor(W2,a,b,f2,f2,fl,W2,6.7);floor(SW,b,c,f2,0,st,1,24);floor(W1,c,d,0,0,fl,W1,5.7);
  const side=(w,z0,z1,lo0,lo1,hi,u)=>{Q(wall,[-w,lo0,z0],[-w,lo1,z1],[-w,hi,z1],[-w,hi,z0],u);Q(wall,[w,lo1,z1],[w,lo0,z0],[w,hi,z0],[w,hi,z1],u);stop(-w,z0,-w,z1);stop(w,z0,w,z1)};
  side(W2,a,b,f2,f2,h2,4);side(SW,b,c,f2,0,h2,2);side(W1,c,d,0,0,H,3);
  for(const s of[-1,1]){const p=[s*W2,b],q=[s*SW,b],L=s<0?[p,q]:[q,p];Q(wall,[L[0][0],f2,b],[L[1][0],f2,b],[L[1][0],h2,b],[L[0][0],h2,b]);stop(...p,...q);
    const M=s<0?[-SW,-W1]:[W1,SW];Q(wall,[M[0],0,c],[M[1],0,c],[M[1],H,c],[M[0],H,c]);stop(s*W1,c,s*SW,c)}
  Q(wall,[SW,H,c],[-SW,H,c],[-SW,h2,c],[SW,h2,c]);Q(wall,[-SW,H,c],[SW,H,c],[SW,h2,c],[-SW,h2,c]);
  const ceil=(w,z0,z1,y,u,v)=>Q(ce,[-w,y,z1],[w,y,z1],[w,y,z0],[-w,y,z0],u,v);ceil(W2,a,b,h2,3,5);ceil(SW,b,c,h2,1,3);ceil(W1,c,d,H,4,4);
  Q(gl,[W2,f2,a],[-W2,f2,a],[-W2,h2,a],[W2,h2,a]);stop(-W2,a,W2,a);Q(wd,[-W1,.5,d],[-1.2,.5,d],[-1.2,H,d],[-W1,H,d]);Q(wd,[1.2,.5,d],[W1,.5,d],[W1,H,d],[1.2,H,d]);for(const s of[-1,1])Q(wall,[s<0?-W1:1.2,0,d],[s<0?-1.2:W1,0,d],[s<0?-1.2:W1,.5,d],[s<0?-W1:1.2,.5,d]);stop(-W1,d,W1,d);
  // the door to the back
  const dr=wd.clone();Q(dr,[-1.2,0,d+.01],[1.2,0,d+.01],[1.2,2.5,d+.01],[-1.2,2.5,d+.01]);for(const x of[-1.2,0,1.2])box(fr,x,0,d+.05,.09,2.5,.08);box(fr,0,2.45,d+.05,2.5,.1,.08);for(const x of[-.16,.16])box(B(0xe8ecec),x,.85,d+.12,.04,.6,.05);Q(wall,[-1.2,2.5,d+.01],[1.2,2.5,d+.01],[1.2,H,d+.01],[-1.2,H,d+.01]);
  Q(sign('出入口','#1f8a55','#fff',256,96),[-.55,2.62,d+.06],[.55,2.62,d+.06],[.55,3.03,d+.06],[-.55,3.03,d+.06]);Q(sign('↓ 1階','#2b4a6b','#fff',256,96),[-.6,f2+2.62,b+.03],[.6,f2+2.62,b+.03],[.6,f2+3.07,b+.03],[-.6,f2+3.07,b+.03]);
  // handrails, a notice board, benches, tables
  for(const s of[-1,1])for(let i=0;i<8;i++){const z=b-(i+.5)*(b-c)/8,q=box(fr,s*(SW-.09),level(z)+.82,z,.05,.05,(b-c)/8*1.16);q.rotation.x=-Math.atan2(F2,b-c)}
  const nt=B(canvasTex(512,256,(k,w,h)=>{k.fillStyle='#7c5b3c';k.fillRect(0,0,w,h);k.fillStyle='#b98f63';k.fillRect(10,10,w-20,h-20);for(let i=0;i<9;i++){const x=24+(i%5)*96,y=22+(i/5|0)*112;k.fillStyle=['#fff','#ffe9a3','#cfe8f7','#f7c9c2','#d6efc6'][i*3%5];k.fillRect(x,y,78,98);k.fillStyle='#4448';for(let j=0;j<5;j++)k.fillRect(x+9,y+14+j*15,j?60-j*6:46,j?4:9)}}));
  Q(nt,[-W2+.02,f2+1,-3],[-W2+.02,f2+1,-7],[-W2+.02,f2+2.5,-7],[-W2+.02,f2+2.5,-3]);
  // class-room doors, a wooden band, plants
  const doorT=canvasTex(256,512,(k,w,h)=>{k.fillStyle='#5f4a37';k.fillRect(0,0,w,h);const q=k.createLinearGradient(0,0,w,0);q.addColorStop(0,'#a77a4d');q.addColorStop(1,'#bb8f60');k.fillStyle=q;k.fillRect(12,12,w-24,h-12);for(let i=0;i<40;i++){k.fillStyle='#6b451f18';k.fillRect(14+Math.random()*(w-30),12,2,h)}k.fillStyle='#dfeaf0';k.fillRect(w*.62,60,46,190);k.fillStyle='#d8dcdc';k.fillRect(30,h*.52,12,70)}),dm=B(doorT),band=B(canvasTex(512,128,(k,w,h)=>{for(let i=0;i<16;i++){k.fillStyle=`hsl(${30+Math.random()*5},${34+Math.random()*8}%,${50+Math.random()*9}%)`;k.fillRect(i*32,0,31,h);k.fillStyle='#5b412a';k.fillRect(i*32+31,0,1,h)}}));
  const strip=(s,w,y,z0,z1,h,u)=>{const x=s*(w-.015),L=s<0?[z0,z1]:[z1,z0];Q(band,[x,y,L[0]],[x,y,L[1]],[x,y+h,L[1]],[x,y+h,L[0]],u)};for(const s of[-1,1]){strip(s,W2,f2,a,b,1,4);strip(s,W1,0,c,d,1,4)}
  for(const[s,z]of[[-1,-1.2],[1,-1.6],[1,-5.4]]){const x=s*(W2-.03),L=s<0?[z,z-1]:[z-1,z];Q(dm,[x,f2,L[0]],[x,f2,L[1]],[x,f2+2.15,L[1]],[x,f2+2.15,L[0]])}
  const leaf=B(0x4f8a45),leaf2=B(0x6fa755),pot=B(0xe9e4d8);for(const[x,y,z]of[[-4.4,f2,-11.8],[4.4,f2,-11.8],[-6.4,0,-20.8],[6.4,0,-20.8]]){box(pot,x,y,z,.36,.36,.36);for(let i=0;i<11;i++){const q=new T.Mesh(new T.ConeGeometry(.07,.95,4),i%2?leaf:leaf2),A0=i*2.4,t=.2+(i%4)*.16;q.position.set(x+Math.cos(A0)*t*.45,y+.72,z+Math.sin(A0)*t*.45);q.rotation.set(Math.sin(A0)*t,0,-Math.cos(A0)*t);g.add(q)}}
  const wo=B(0xb58d5f),tb=B(0xc99a63),lg=B(0x6b6f70);box(wo,-W2+.35,f2+.4,-5,.45,.07,2.6);for(const z of[-6,-4])box(lg,-W2+.35,f2,z,.35,.4,.08);stop(-W2+.35,-6.3,-W2+.35,-3.7);
  const P=[],seat=(i,x,y,z,h,up)=>{const f=figure(i);if(!up){for(const[k,l]of[[-1,f.l[0]],[1,f.l[1]]]){l[0].rotation.set(-1.5,0,k*.05);l[1].rotation.x=1.45}f.a[0].rotation.set(-.9,0,.1);f.a[1].rotation.set(-1.15,0,-.1)}else{f.a[0].rotation.set(-.5,0,.1);f.a[1].rotation.x=-.2}bake(f);f.g.position.set(x,y+(up?0:-.42),z);f.g.rotation.y=h;g.add(f.g);P.push(f)};
  let n=0;for(const s of[-1,1])for(const z of[-23.6,-28]){const x=s*4.3;box(tb,x,.7,z,1.7,.05,.8);box(lg,x,0,z,.1,.7,.5);for(const k of[-1,1]){box(lg,x-.35+(n%2)*.7,.38,z+k*.85,.42,.05,.42);box(tb,x-.35+(n%2)*.7,.75,z+k*.2,.34,.05,.24);seat((n*3+1)%16,x-.35+(n%2)*.7,0,z+k*.85,k>0?Math.PI:0);n++}stop(x-.95,z,x+.95,z);stop(x,z-1,x,z+1)}
  seat(9,-3.6,f2,-9.6,1.9,1);seat(12,-2.75,f2,-9.9,-1.25,1);stop(-3.7,-9.6,-2.65,-9.9);
  const ar=new T.Mesh(new T.ConeGeometry(.2,.36,4),new T.MeshBasicMaterial({color:0xffcf2e,toneMapped:false}));ar.rotation.x=Math.PI;ar.visible=false;g.add(ar);
  return{ar,start:[ox,oz-1.6],tap:[ox+W2-.32,oz-9.6,-Math.PI/2],door:[ox,oz+d],sign(){Q(sign('水飲み場','#2f7fc4','#fff',256,72),[W2-.02,f2+1.75,-10.2],[W2-.02,f2+1.75,-9],[W2-.02,f2+2.09,-9],[W2-.02,f2+2.09,-10.2])},plug(){stop(W2-.6,-10,W2-.6,-9.2)},
    tick(t){ar.position.set(0,2.15+Math.sin(t*4)*.09,d+.9)},remove(){root.remove(g);decks.splice(decks.indexOf(deck),1);for(const s of S0)solids.splice(solids.indexOf(s),1);for(const t of[wallT,floorT,ceilT,stepT,glassT,woodT])t.dispose();g.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}}}
