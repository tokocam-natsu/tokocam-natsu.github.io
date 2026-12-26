// Two places for the last chapters of 「ぼくらの話」: a lecture room where everyone wears a straw hat (hung above the real roof, invented, not a survey),
// and the festival plaza: eight stalls, a stage and a crowd that comes in its own clothes and puts hats on as the day goes.
import * as T from 'three';
import {canvasTex,ground} from './world.js';
import {solids,decks} from './campus.js';
import {figure} from './crowd.js';
import {dress} from './club.js';
import {bake} from './people.js';
import {throng} from './mass.js';
import {stall,stage,bunting} from './fest.js';
const F='"M PLUS Rounded 1c","Hiragino Maru Gothic ProN",sans-serif';let SEAT=null;
const sitdown=p=>{for(const[k,l]of[[-1,p.l[0]],[1,p.l[1]]]){l[0].rotation.set(-1.5,0,k*.05);l[1].rotation.x=1.45}p.a[0].rotation.set(-.95,0,.1)};
const seats=()=>SEAT||=[0,1,6,3,12,7,15,9].map((k,i)=>{const p=dress(figure(k),i);sitdown(p);p.a[1].rotation.set(-1.15+(i%3)*.12,0,-.12);bake(p);let g=null;p.g.traverse(o=>{if(o.isMesh)g=o.geometry});return g});
export function classroom(A,scene){const ox=A.wx(412.5),oz=A.wz(600),oy=ground(A.wx(400),A.wz(612))+46,g=new T.Group,S0=[],W=6.6,Z0=-7,Z1=9.5,H=3.6,sea=.46;scene.add(g);
  const deck={f:(x,z)=>Math.abs(x-ox)<W+.4&&z>oz+Z0-.4&&z<oz+Z1+.4?oy:null};decks.push(deck);
  const stop=(a,b,c,d)=>{const w=[[ox+a,oz+b],[ox+c,oz+d]],s={wall:w,b:[Math.min(w[0][0],w[1][0])-.6,Math.min(w[0][1],w[1][1])-.6,Math.max(w[0][0],w[1][0])+.6,Math.max(w[0][1],w[1][1])+.6],y0:oy-1,y1:oy+6};solids.push(s);S0.push(s)};
  const in_=new T.Group;in_.position.set(ox,oy,oz);g.add(in_);const B=(m,o={})=>new T.MeshBasicMaterial(m.isTexture?{map:m,...o}:{color:m,...o}),pl=(m,w,h,x,y,z,ry=0,rx=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);in_.add(q);return q},box=(m,x,y,z,w,h,d)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y+h/2,z);in_.add(q);return q};
  const rep=(t,x,y)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t},D=Z1-Z0,mz=(Z0+Z1)/2;
  const fl=rep(canvasTex(256,256,(c,w,h)=>{c.fillStyle='#a88a66';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){c.fillStyle=`hsl(${30+i%3*2},30%,${46+(i*7%5)*2}%)`;c.fillRect(0,i*32,w,31)}}),4,5),wl=canvasTex(64,256,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#cfcbc0');q.addColorStop(.15,'#ece8dd');q.addColorStop(1,'#b5ae9e');c.fillStyle=q;c.fillRect(0,0,w,h)}),ce=rep(canvasTex(256,256,(c,w,h)=>{c.fillStyle='#dedbd2';c.fillRect(0,0,w,h);c.strokeStyle='#bdb9ae';c.strokeRect(0,0,w,h);c.fillStyle='#fffef4';c.fillRect(96,26,64,204)}),4,5),
    win=rep(canvasTex(512,256,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#bfe0f5');q.addColorStop(.55,'#eef9ff');q.addColorStop(.56,'#7fa35e');q.addColorStop(1,'#4f7a42');c.fillStyle=q;c.fillRect(0,0,w,h);for(let i=0;i<50;i++){c.fillStyle=`hsl(${90+i%30},34%,${30+i%22}%)`;c.beginPath();c.ellipse(Math.random()*w,h*(.5+Math.random()*.2),22,16,0,0,7);c.fill()}c.fillStyle='#e6e6e0';for(let i=0;i<=4;i++)c.fillRect(i*w/4-5,0,10,h);c.fillRect(0,0,w,9);c.fillRect(0,h-9,w,9)}),2,1);
  pl(B(fl),W*2,D,0,0,mz,0,-Math.PI/2);const sh=pl(new T.ShadowMaterial({opacity:.2}),W*2,D,0,.012,mz,0,-Math.PI/2);sh.receiveShadow=true;pl(B(ce),W*2,D,0,H,mz,0,Math.PI/2);pl(B(wl),W*2,H,0,H/2,Z0);pl(B(wl),W*2,H,0,H/2,Z1,Math.PI);pl(B(wl),D,H,-W,H/2,mz,Math.PI/2);pl(B(wl),D,H,W,H/2,mz,-Math.PI/2);pl(B(win),D-2,1.75,-W+.02,1.95,mz,Math.PI/2);
  stop(-W,Z0,-W,Z1);stop(W,Z0,W,Z1);stop(-W,Z0,W,Z0);stop(-W,Z1,W,Z1);
  const bd=B(canvasTex(1536,384,(c,w,h)=>{c.fillStyle='#7b5a3a';c.fillRect(0,0,w,h);c.fillStyle='#255040';c.fillRect(14,14,w-28,h-28);for(let i=0;i<30;i++){c.fillStyle='#ffffff08';c.fillRect(Math.random()*w,14,Math.random()*160,h-28)}c.fillStyle='#f3f4ea';c.font=`800 62px ${F}`;c.fillText('行動観察法　第9回',54,96);c.font=`700 46px ${F}`;['・網は、たてて持つ','・前の人に、あてない','・ねない'].forEach((t,i)=>c.fillText(t,70,176+i*68));c.strokeStyle='#f3f4ea';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(1010,330);c.lineTo(1120,130);c.stroke();c.beginPath();c.ellipse(1150,92,58,30,-.5,0,7);c.stroke();c.beginPath();c.moveTo(1100,112);c.quadraticCurveTo(1240,250,1204,70);c.stroke();c.fillStyle='#ffd75e';c.font=`800 44px ${F}`;c.fillText('テストに出る',1240,320)}),{toneMapped:false});pl(bd,8.4,2.1,0,1.95,Z0+.04);
  const wood=B(0xc29a68),leg=B(0x70757a),gy=B(0x5a6f86);box(wood,2.6,0,-4.9,1.5,1.02,.6);stop(1.8,-4.9,3.4,-4.9);
  const R=[-2.6,-.7,1.2,3.1,5],X=[1.45,2.5,3.6,4.7,5.75],L=[];for(const z of R)for(const s of[-1,1]){box(wood,s*3.6,.7,z-.62,5.1,.05,.5);box(leg,s*3.6,.2,z-.85,5,.5,.03);stop(s*1.05,z-.62,s*6.1,z-.62);for(const x of X){box(gy,s*x,.4,z,.42,.05,.42);box(gy,s*x,.55,z+.24,.42,.4,.04);if(z==3.1&&x==1.45||z==1.2&&x==1.45&&s==1||z==5&&s==1&&x<3)continue;L.push({x:ox+s*x,z:oz+z,y:oy-sea+.04,h:Math.PI})}}
  const m=throng(A,L,{kit:seats(),still:true});g.add(m.g);
  // the one asleep in front: the net sinks backwards, bit by bit
  const zz=dress(figure(4),2);sitdown(zz);zz.a[1].rotation.set(-1.3,0,-.1);zz.g.position.set(1.45,-sea+.04,1.2);zz.g.rotation.y=Math.PI;in_.add(zz.g);let lean=0,to=0;
  return{g,m,at:(x,z)=>[ox+x,oz+z],y:oy,sea,zz:v=>{to=v},tick(dt,cam){m.tick(dt,cam);lean+=(to-lean)*Math.min(1,dt*.9);zz.a[1].rotation.x=-1.3-lean*1.1;zz.g.rotation.x=lean*.06},
    remove(){scene.remove(g);decks.splice(decks.indexOf(deck),1);for(const s of S0)solids.splice(solids.indexOf(s),1);in_.traverse(o=>{if(o.isMesh)o.geometry.dispose()});for(const t of[fl,wl,ce,win])t.dispose()}}}
export function plaza(A,scene){const g=new T.Group,S0=[],{wx,wz}=A,fy=(x,z)=>A.floorAt(x,z,99);scene.add(g);
  const SP=[[452.5,996.5],[461.5,1001.5],[470.8,1005.4],[480.4,1007.6],[490,1009.2],[494,1029.4],[484.5,1032.6],[475,1036.4]],N=[['スポ科筋肉やきそば','目玉焼きのせ 大盛り'],['山の上のかき氷','10月でも、かき氷'],['虫とり名人の綿あめ','色がえらべる綿あめ'],['森のフランク堂','ジャンボフランク'],['おばけの忘れもの屋','お面、手描きです'],['投げて入れ部','輪投げ 3回'],['坂の途中レモネード','しぼりたて'],['虫取り少年少女隊','帽子 無料']],C=[0xb3263c,0x3c86b8,0xd9719b,0xd9822b,0x4a3a6b,0x2f7a55,0xe0b22e,0x7a5a34];
  const put=(o,x,z,h)=>{o.position.set(x,fy(x,z),z);o.rotation.y=h;g.add(o)},wall=(x,z,h,w,d,top)=>{const c=Math.cos(h),s=Math.sin(h),y=fy(x,z),p=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>[x+a/2*c+b/2*s,z-a/2*s+b/2*c]),o={p,y0:y-1,y1:y+top};o.b=[Math.min(...p.map(v=>v[0]))-.6,Math.min(...p.map(v=>v[1]))-.6,Math.max(...p.map(v=>v[0]))+.6,Math.max(...p.map(v=>v[1]))+.6];S0.push(o)};
  const L=[];let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  SP.forEach(([X,Y],i)=>{const x=wx(X),z=wz(Y),h=Math.atan2(wx(i<5?X+2:X-3)-x,wz(i<5?1019:1016)-z);put(stall(i,{name:N[i][0],goods:N[i][1],color:C[i]}),x,z,h);wall(x,z,h,3.2,2,2.6);const kx=x-Math.sin(h)*.35,kz=z-Math.cos(h)*.35;if(i<7)L.push({x:kx,z:kz,y:fy(x,z),h,fix:1});
    if(i<7)for(let k=0;k<4;k++){const a=x+Math.sin(h)*(2+k*.85)+Math.cos(h)*(.2+k*.12),b=z+Math.cos(h)*(2+k*.85)-Math.sin(h)*(.2+k*.12);L.push({x:a,z:b,y:fy(a,b),h:h+Math.PI+(rnd()-.5)*.4})}});
  const sx=wx(455.5),sz=wz(1047),st=stage({title:'とこ祭'});put(st,sx,sz,Math.PI);const sy=st.position.y,dk={f:(x,z)=>Math.abs(x-sx)<3.4&&Math.abs(z-sz)<2.1?sy+.7:null};
  const top=SP.map(([X,Y])=>new T.Vector3(wx(X),fy(wx(X),wz(Y))+3.3,wz(Y)));for(const[a,b]of[[4,5],[3,6],[2,7],[1,7],[0,7]])g.add(bunting(top[a],top[b],{n:26,night:true}));
  solids.push(...S0);for(let X=436;X<506;X+=2.7)for(let Y=999;Y<1044;Y+=2.7){const x=wx(X+(rnd()-.5)*2),z=wz(Y+(rnd()-.5)*2),y=fy(x,z),ds=Math.hypot(x-sx,z-sz+5);if(ds>4.5&&rnd()<.42||A.hit(x,z,y)||Math.hypot(x-sx,z-sz)<3.4||L.some(p=>Math.hypot(p.x-x,p.z-z)<1))continue;L.push({x,z,y,h:ds<9?Math.atan2(sx-x,sz-z):rnd()*6.3})}
  decks.push(dk);for(const p of L)p.hat=false;const m=throng(A,L,{mixed:true});g.add(m.g);
  return{g,m,stage:[sx,sz,sy+.7],tick:m.tick,remove(){scene.remove(g);for(const s of S0)solids.splice(solids.indexOf(s),1);decks.splice(decks.indexOf(dk),1);g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)o.geometry.dispose()})}}}
