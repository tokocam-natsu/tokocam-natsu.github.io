// One lunch break with the insect-net club, the way the club itself told it (December 2026):
// 12:20 meet by the statue, nets out in front of the dining hall while everybody comes to eat; to building 101, a drink at the water tap;
// behind 101, where people eating on the ground floor watch through the big windows and get excited; back to the statue for the crowd
// on its way to the third period, until 13:10. Then the catch is counted, the cage is photographed, the insects go free, and that is it for today.
// Passers-by smile, now and then somebody asks what this is, and now and then that somebody stays: the captain hands out a straw hat and a net.
import * as T from 'three';
import {ground,canvasTex} from './world.js';
import {bugMesh} from './bugs.js';
import {figure} from './crowd.js';
import {bake} from './people.js';
import {wipe,fx} from './skin.js';
import {se} from './se.js';
import {indoors} from './room.js';
const pick=L=>L[Math.random()*L.length|0],hm=m=>`${12+((20+m)/60|0)}:${String((20+m)%60|0).padStart(2,'0')}`;
const IN=[[[365,1300],[362,1360],[360,1410],[344,1427],[322,1425],[299,1425]],[[270,1312],[272,1350],[274,1395],[292,1421]]],OUT=IN.map(L=>[...L].reverse());
const ASK=['あの……*何してるんですか？*','すみません、それ、*虫取り*ですか？','毎日ここにいますよね？　*何のサークル*ですか？'],REP=['えっ、*大学で*？　……最高ですね。','ふふっ。……ほんとだ、*いま、笑っちゃいました*。','え、いいんですか？　*虫、さわれない*ですけど……。'];
const SEEN=['とったーー！','おおーっ！','いま、とったよね？','見て見て、外！','がんばれー！','うどん、のびるって','なにあれ、楽しそう','（拍手）'],KEEN=['もう1匹！ もう1匹いけます！','いた！　……葉っぱでした！','今日、*3限なくてもいい*です！'.replace(/\*/g,''),'走ります！！','見てました？ いまの！'],PALS=['t;Mの練習より、走ってるかも','とこ祭の準備、このあと行きます！','兼サー、ぜんぜんいけますよ','いた、そこ！','しずかに、しずかに……','おっ、とれた！','あー、にげた！','そっちいったー！','かご、くださーい！'];

// the cage that always hangs from the captain's shoulder
export function cage(){const g=new T.Group,M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.45,...o}),add=(m,geo,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q);return q},gr=M('#3f9d4c');
  add(gr,new T.BoxGeometry(.31,.03,.19),0,-.1,0);for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])add(gr,new T.BoxGeometry(.014,.18,.014),x*.146,0,z*.086);
  const w=add(M('#dff5ee',{transparent:true,opacity:.2,depthWrite:false,roughness:.1}),new T.BoxGeometry(.29,.18,.17),0,0,0);w.renderOrder=3;
  const lid=new T.Group;lid.position.set(0,.095,-.095);g.add(lid);const l=new T.Mesh(new T.BoxGeometry(.32,.035,.2),gr);l.position.set(0,.012,.095);lid.add(l);const h=new T.Mesh(new T.BoxGeometry(.12,.02,.08),M('#f4f8f2'));h.position.set(0,.036,.095);lid.add(h);
  const strap=new T.Mesh(new T.TorusGeometry(.3,.008,5,26,Math.PI),M('#f2c230'));strap.position.set(0,.1,0);strap.scale.set(.5,1.55,1);g.add(strap);g.lid=lid;g.strap=strap;g.L=[];
  g.put=(k,mm)=>{const m=bugMesh(k),s=new T.Box3().setFromObject(m).getSize(new T.Vector3);m.scale.setScalar((.05+.024*Math.min(1,mm/90))/Math.max(s.x,s.y,s.z));const i=g.L.length;m.position.set((i%5-2)*.054+(i*.37%1-.5)*.012,.054-(i/5|0)*.054,.03+(i%2)*.02);m.rotation.set(1.15,0,(i*.618%1-.5)*.9);m.traverse(o=>{o.castShadow=false});m.k=k;if(i>=15)return;g.add(m);g.L.push(m)};
  g.empty=()=>{for(const m of g.L)g.remove(m);g.L.length=0};return g}

// people having lunch behind the ground-floor windows of building 101: kept almost flat, just behind the glass
export function diners(A,root){const g=new T.Group,g1=ground(A.wx(400),A.wz(612))+.84,a=[A.wx(305),A.wz(528)],b=[A.wx(497),A.wz(518)],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,an=Math.atan2(uz,ux),at=(u,v)=>[a[0]+ux*u+uz*v,a[1]+uz*u-ux*v];
  const room=canvasTex(1024,256,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#8d8067');q.addColorStop(.12,'#d9c49a');q.addColorStop(.62,'#b99c74');q.addColorStop(1,'#6e5a45');c.fillStyle=q;c.fillRect(0,0,w,h);for(let i=0;i<8;i++){const x=i*128+64,r=c.createRadialGradient(x,34,2,x,34,60);r.addColorStop(0,'#fffbe6');r.addColorStop(.2,'#ffe9a8cc');r.addColorStop(1,'#ffe9a800');c.fillStyle=r;c.fillRect(x-64,0,128,110);c.fillStyle='#5b4a3a';c.fillRect(x-40,176,80,7);c.fillRect(x-3,183,6,60);for(let k=0;k<2;k++){const X=x-24+k*48+(i%3)*5;c.fillStyle=['#39465c','#8c3b3b','#4d6a4c','#c9a24b'][(i*3+k)%4]+'59';c.beginPath();c.ellipse(X,160,13,24,0,0,7);c.fill();c.fillStyle='#3a2a2266';c.beginPath();c.arc(X,130,8,0,7);c.fill()}}});
  room.repeat.set(3,1);const board=new T.Mesh(new T.PlaneGeometry(L-.6,3.3),new T.MeshBasicMaterial({map:room,color:0xc8c0b4})),glass=new T.Mesh(new T.PlaneGeometry(L-.6,3.3),new T.MeshBasicMaterial({color:0x9cc4dc,transparent:true,opacity:.13,depthWrite:false}));
  for(const[m,v]of[[board,.016],[glass,.082]]){const[x,z]=at(L/2,v);m.position.set(x,g1+1.65,z);m.rotation.y=Math.PI-an;g.add(m)}
  const fm=new T.MeshBasicMaterial({vertexColors:true,color:0xd6ccbf}),D=[],desk=new T.MeshBasicMaterial({color:0x7d5f42});
  for(let i=0;i<12;i++){const u=L*(.215+.0295*i)+(i%3)*.35,[x,z]=at(u,.045),p={x,z,y:g1,h:Math.PI-an,up:0,ph:i*1.7,name:'101号館の人',g:new T.Group};
    for(const s of[0,1]){const f=figure((i*5+2)%16);if(!s){for(const[k,l]of[[-1,f.l[0]],[1,f.l[1]]]){l[0].rotation.set(-1.5,0,k*.05);l[1].rotation.x=1.45}f.g.position.y=-.42;f.a[0].rotation.set(-.9,0,.1);f.a[1].rotation.set(-1.15,0,-.1)}else{f.a[0].rotation.set(i%3?-2.7:-.3,0,.25);f.a[1].rotation.set(i%2?-2.8:-1.5,0,-.25)}const y=f.g.position.y;f.g.position.y=0;bake(f);f.g.position.y=y;f.g.traverse(o=>{if(o.isMesh){o.material=fm;o.castShadow=false}});f.g.scale.z=.09;f.g.visible=!s;p.g.add(f.g);p[s?'B':'A']=f.g}
    p.g.position.set(x,g1,z);p.g.rotation.y=p.h;g.add(p.g);const t=new T.Mesh(new T.BoxGeometry(1.7,.76,.012),desk),[X,Z]=at(u,.068);t.position.set(X,g1+.38,Z);t.rotation.y=-an;g.add(t);p.head3=()=>new T.Vector3(p.x,p.y+1.7,p.z);D.push(p)}
  {const u=L*.585,an2=Math.PI-an,W=2.4,put=(m,w,h,d,du,y,v)=>{const[x,z]=at(u+du,v),q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,g1+y+h/2,z);q.rotation.y=an2;q.receiveShadow=q.castShadow=true;g.add(q)},fr=new T.MeshStandardMaterial({color:0x4a565c,roughness:.5,metalness:.4}),gl=new T.MeshBasicMaterial({color:0xd8bd8c}),co=new T.MeshStandardMaterial({color:0xaaa69b,roughness:.9});
    put(gl,W,2.5,.04,0,0,.12);for(const x of[-W/2,0,W/2])put(fr,.09,2.5,.1,x,0,.15);put(fr,W+.1,.1,.1,0,2.45,.15);put(new T.MeshBasicMaterial({color:0x1f8a55}),.8,.26,.05,0,2.6,.16);for(let i=0;i<5;i++)put(co,W+.6,.17*(5-i)+.6,.34,0,-.85-.6+.0,.3+i*.32)}
  root.add(g);let hype=0;
  return{D,remove(){root.remove(g);g.traverse(o=>{o.geometry?.dispose?.()});room.dispose()},cheer(n){hype=Math.min(D.length,Math.max(hype,0)+n)},get n(){return Math.ceil(hype)},
    tick(dt,t){hype=Math.max(0,hype-dt*.22);D.forEach((p,i)=>{const on=(i*7)%D.length<hype;p.A.visible=!on;p.B.visible=on;p.g.position.y=g1+(on?Math.abs(Math.sin(t*6+p.ph))*.13:0)})}}}

// the drinking fountain
function tap(A,root,x,z,h){const g=new T.Group,M=(c,r=.3,m=.7)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}),add=(m,geo,X,Y,Z)=>{const q=new T.Mesh(geo,m);q.position.set(X,Y,Z);q.castShadow=true;g.add(q);return q},st=M('#c3cbd0');
  add(M('#8f979b',.6,.3),new T.BoxGeometry(.5,.82,.36),0,.41,0);add(st,new T.BoxGeometry(.6,.07,.46),0,.85,0);add(M('#6f787d'),new T.CylinderGeometry(.19,.15,.03,20),0,.882,0);const s=add(st,new T.CylinderGeometry(.014,.018,.12,8),-.17,.95,0);s.rotation.z=-.4;add(M('#2f7fc4',.5,.1),new T.BoxGeometry(.09,.035,.09),.2,.9,.12);
  const C=new T.QuadraticBezierCurve3(new T.Vector3(-.14,.99,0),new T.Vector3(-.02,1.2,0),new T.Vector3(.1,.89,0)),w=new T.Mesh(new T.TubeGeometry(C,14,.011,6),new T.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.75,roughness:.05}));g.add(w);w.visible=false;const ar=new T.Mesh(new T.ConeGeometry(.16,.3,4),new T.MeshBasicMaterial({color:0xffcf2e,toneMapped:false}));ar.rotation.x=Math.PI;ar.position.y=1.85;g.add(ar);g.position.set(x,A.floorAt(x,z,99),z);g.rotation.y=h;root.add(g);return{x,z,g,w,ar}}

// X: what the club hands over (its people, its walk, its helpers)
export function lunch(A,X){const{P,view,talk,toast,blip,store}=A,{R,cap,root,H}=X;let ph=0,t=0,len=1,m0=0,m1=0,place='',over=null,dead=false,din=null,rm=null,leave=null,tp=null,near=null,ask=null,askT=[],box=[],palT=6,camF=null,fly=null,asked=0,mid=true;
  const wx=A.wx,wz=A.wz,say=(...a)=>talk.say(cap,...a),sec=s=>new Promise(r=>{waits.push([s,r])}),waits=[];
  const stand=(X0,Y0,yaw)=>{P.x=wx(X0);P.z=wz(Y0);A.seat();P.sp=0;P.bike=false;A.bikeOff();view.yaw=yaw;view.pit=.1;P.h=yaw+Math.PI;R.tr=[[P.x+Math.sin(yaw+.7)*9,P.z+Math.cos(yaw+.7)*9],[P.x,P.z]];R.F.forEach((f,i)=>{const d=1.6+i*1.1;f.x=P.x+Math.sin(yaw+.7)*d;f.z=P.z+Math.cos(yaw+.7)*d;f.y=A.floorAt(f.x,f.z,P.y+1);f.to=null})};
  const clear=()=>{for(const w of R.C)root.remove(w.g);R.C.length=0;A.unpin();ask=null;near=null};
  // friends look for insects on their own around a point
  const spread=(X0,Y0,r)=>{R.F.forEach((f,i)=>{f.an=[wx(X0),wz(Y0),r];f.tt=i*.8})},gather=()=>{for(const f of R.F){f.an=null;f.to=null;f.fast=0}};
  const stream=(L,n,v=1.15)=>{for(let i=0;i<n;i++){const w=X.walkers([2,7,9,14,10,13,15,1,3,5,6,11,8,4][i%14],L[i%L.length],.04+i/n*.93,v+(i%4)*.12);w.dir=1;w.one=true;w.fi=[2,7,9,14,10,13,15,1,3,5,6,11,8,4][i%14];R.C.push(w)}};
  const phase=(n,name,secs,a,b)=>{ph=n;t=0;len=secs;m0=a;m1=b;place=name;mid=false;return new Promise(r=>{over=r})};
  const turn=f=>new Promise(r=>{mid=true;wipe(()=>{if(!dead)f();r()})});
  let lit=0;const bright=k=>{if(!k!=!lit)A.shade(k);lit=k};
  const bare=on=>{document.body.classList.toggle('crd',on);if(on)document.getElementById('toast').classList.remove('on')};
  const put=(k,mm,mine)=>{box.push({k,mm,mine});X.cage.put(k,mm)};
  async function meet(w){w.name='通りがかりの人';w.color='#5b6f86';A.focus(w);ask=null;near=null;asked++;await talk.say(w,pick(ASK));const c=await talk.ask(w,'……その網、本気ですね。',['虫取りです！','みんなを、笑顔にしてます','いっしょに、どうですか？']);await talk.say(w,REP[c]);X.smile(w);
    if((c==2||Math.random()<.55)&&X.room()){A.focus(cap);await say(c==2?'さわれなくて、*大丈夫*！':'……よかったら、*いっしょに*どう？');if(c!=2){A.focus(w);await talk.say(w,'……*やります*。ちょっと、気になってたんで。')}A.focus(cap);await say('じゃあ、これ。*麦わら帽子*と、*網*！　うちの制服。');
      const f=X.follower(w.fi,w);root.remove(w.g);R.C.splice(R.C.indexOf(w),1);R.F.push(f);R.add++;f.an=R.F[0].an;f.tt=2;f.wv=1.5;f.name='新しい仲間';f.color='#c4631f';A.burst(f.x,f.y+1.6,f.z,1);se('stamp');A.focus(f);await talk.say(f,pick(['……*似合ってます*？','うわ、これ、*テンション上がる*。','帽子ひとつで、*もう夏*だ。']));toast('仲間がふえた！',`${X.count()}/${X.need}人`,1600)}
    else{await talk.say(w,'午後の授業、*がんばれそう*です。ありがとう！');w.wv=2}w.hold=0;w.done=1}
  async function run(){A.focus(cap);await say('*12時20分*。……よし、*集合！*');const vice=R.F[1],plan=R.F[2],keen=R.F[3];A.focus(vice);await talk.say(vice,'帽子、よし。網、よし。……*笑顔、よし*！');A.focus(plan);await talk.say(plan,'これから、みんなが*食堂*に来ます。……つまり、*食堂の前*で虫を取れば。');A.focus(keen);await talk.say(keen,'*全員に見てもらえる！！*　……早く行きましょう、早く！');if(dead)return;
    const day=store.get('hiru',0)+1;await turn(()=>{X.lift();stand(334,1427,1.35);spread(326,1424,5.5);stream(IN,12);for(const[k,x,y,r]of[['min',313,1420,5],['abura',326,1421,5],['mon',330,1424,3],['shio',318,1426,3],['ageha',338,1423,3],['suji',324,1427,4],['mon',310,1425,3]])A.pin(k,wx(x),wz(y),r)});A.band.play('walk');se('chime');toast('食堂の前で、虫取り！','お昼の人が、つぎつぎ来る',2300);askT=[15];
    await phase(1,'食堂の前',46,0,15);if(dead)return;gather();await say('そろそろ、*101号館*に行こう。……走ると、*のどがかわく*な。');if(dead)return;
    await turn(()=>{clear();rm=indoors(A,root);rm.sign();tp=tap(A,root,...rm.tap);rm.plug();stand((rm.start[0]-wx(0))/(wx(1)-wx(0)),(rm.start[1]-wz(0))/(wz(1)-wz(0)),0)});ph=2;place='101号館 2階';m0=m1=17;t=0;len=1;mid=false;toast('水飲み場','まずは、*水*。'.replace(/\*/g,''),1800);
    await new Promise(r=>{over=r});if(dead)return;await say('……*生き返った*。この裏、いい木があるんだ。');A.focus(plan);await talk.say(plan,'しかも、1階の窓が*大きい*。ごはん中の人から、*まる見え*です。……作戦どおり。');if(dead)return;await say('*階段*で、1階へ。……*1階のドア*から、裏にまわるぞ。');if(dead)return;ph=2.5;mid=false;tp.ar.visible=false;rm.ar.visible=true;await new Promise(r=>{leave=r});if(dead)return;se('door');await turn(()=>{root.remove(tp.g);tp=null;rm.remove();rm=null;din=diners(A,root);bright(2.6);stand(414,503.5,2.3)});if(dead)return;
    for(const[k,x,y,r]of[['abura',350,512,9],['min',375,508,10],['kana',395,512,9],['kuro',385,506,5],['bata',365,508,6],['kama',402,508,6],['nii',420,508,9]])A.pin(k,wx(x),wz(y),r);spread(372,511,8);din.cheer(1.5);toast('101号館の裏','窓の中から、だれか見てる……',2300);
    await phase(3,'101号館の裏',44,18,29);if(dead)return;gather();if(day%2==1){A.focus(plan);await talk.say(plan,'……じつは、*文化構想学部*に、転部したいんです。');A.focus(cap);await say('*脱北*か！？',{kind:'shout'});A.focus(plan);await talk.say(plan,'昼休みには、*帰ってきます*。');A.focus(cap)}await say('おっ、もう*12時50分*。みんな、*3限*に行く時間だ。*大隈の前*に戻るぞ！');if(dead)return;
    await turn(()=>{clear();bright(0);din.remove();din=null;stand(340,1428,1.2);spread(334,1424,6);stream(OUT,14,1.35);for(const[k,x,y,r]of[['ageha',336,1424,4],['abura',326,1421,5],['shio',346,1427,4],['mon',341,1426,3],['min',313,1420,5],['shojo',330,1427,4]])A.pin(k,wx(x),wz(y),r)});A.band.play('march');toast('3限前の、人の波！','13:10まで、ここで虫取り',2300);askT=[8,28];
    await phase(4,'大隈像の前',50,30,50);if(dead)return;mid=true;near=null;se('chime');gather();await say('*13時10分*。昼休み、*おわり！*　……今日の成果を、確認しよう。');A.focus(keen);await talk.say(keen,'え、もう！？　*あと1匹*、いけます！');if(dead)return;await end(day)}
  // ---- count, photograph, let go
  async function end(day){const pos=[[0,0],[.85,-.15],[-.85,-.2],[1.55,-.55],[-1.55,-.6],[.45,-.95],[-.45,-.95],[2.2,-.9],[-2.2,-.9],[1.2,-1.4],[-1.2,-1.4]];await turn(()=>{clear();A.lock=true;bare(true);[P.x,P.z]=[H[0]+pos[1][0],H[1]+pos[1][1]];P.y=A.floorAt(P.x,P.z,99);P.h=0;P.sp=0;let j=1;R.F.forEach((f,i)=>{if(i)j++;const q=pos[i?j:0]||[(j%2?1:-1)*(j*.28),-1.9];f.x=H[0]+q[0];f.z=H[1]+q[1];f.y=A.floorAt(f.x,f.z,99);f.to=[f.x,f.z];f.face=0;f.h=0});X.hold(true);const y=P.y;camF=[[H[0]+.04,y+1.4,H[1]+2.3],[H[0],y+1.33,H[1]],44]});
    await sec(.9);const n=box.length;fx.flash(3);se('snap');blip(2200,1500,.05,.12,true);const img=photo();await sec(.55);const big=box.reduce((a,b)=>!a||b.mm>a.mm?b:a,null);
    store.set('hiru',day);const k=X.join(R.add);R.add=0;if(R.n>store.get('smile',0))store.set('smile',R.n);
    await A.sheet('今日の成果',[['とった虫',n?`${n}匹（自分 ${box.filter(b=>b.mine).length}）`:'0匹。そんな日もある'],...(n?[['大物',`${big.k.n} ${A.cm(big.mm)}`]]:[]),['笑った人',`${R.n}人`],['仲間',k?`＋${k}（いま ${X.count()}人）`:`いま ${X.count()}人`],['活動',`${day}日目`]],n?'虫を、放す':'かごを、あける','hiru',img);if(dead)return;
    A.lock=true;const y=P.y;camF=[[H[0]+.5,y+1.5,H[1]+5.4],[H[0],y+2.1,H[1]],58];await sec(.35);se('back');X.cage.lid.rotation.x=-1.9;const W=[];for(const m of[...X.cage.L]){m.updateWorldMatrix(true,false);const v=new T.Vector3().setFromMatrixPosition(m.matrixWorld),s=m.getWorldScale(new T.Vector3).x;X.cage.remove(m);m.position.copy(v);m.scale.setScalar(s*2.1);m.rotation.set(-.5,Math.random()*6,0);A.scene.add(m);W.push({m,a:Math.random()*6.28,r:.2,v:1.1+Math.random()*.9,d:W.length*.16})}X.cage.L.length=0;fly=W;for(const f of R.F)f.wv=3.4;
    if(n){se('fresh');talk.chat(cap,'*またなー！*'.replace(/\*/g,''),2.2);setTimeout(()=>{if(!dead&&R.F[1])talk.chat(R.F[1],'元気でねー！',2)},900)}await sec(3.6);if(dead)return;for(const w of W)A.scene.remove(w.m);fly=null;X.cage.lid.rotation.x=0;A.lock=false;camF=[[H[0]+.35,y+1.62,H[1]+2.5],[H[0],y+1.42,H[1]],50];
    await say(`*ひとり*でやってた時期も、あったんだ。……いまは、*${X.count()}人*いる。`);await say(['*サークルで迷ったら、ここ*。……それを、所キャンの*常識*にしたいんだ。','まだ、小さい。でも、いつか*とこ祭*だって、こえてみせる。','友だちができて、毎日が楽しい。……*それで、じゅうぶん*だろ？'][day%3]);if(day%2){const v=R.F[1];A.focus(v);await talk.say(v,'なお、特攻隊長の*だいと*からの連絡は、今日も*ありません*。');A.focus(cap)}await say('じゃあ、*明日も12時20分*。……*解散！*');if(dead)return;A.lock=true;camF=[[H[0]+.8,y+1.9,H[1]+6.2],[H[0],y+1.5,H[1]],58];
    R.F.forEach((f,i)=>{if(i){f.face=null;f.to=[f.x+(i%2?14:-14),f.z+3+i];f.fast=1.6}});await sec(2.6);if(dead)return;await turn(()=>{A.lock=false;camF=null;bare(false);X.finish()});if(R.n>=10)A.award('smile');toast('また明日','12:20、大隈像の前で',2600);A.band.play('walk')}
  function photo(){const c0=A.shoot(),W=720,Hh=720,c=document.createElement('canvas');c.width=W;c.height=Hh+90;const g=c.getContext('2d');g.fillStyle='#fffdf6';g.fillRect(0,0,c.width,c.height);const s=Math.min(c0.width,c0.height),sx=(c0.width-s)/2,sy=(c0.height-s)*.5;g.drawImage(c0,sx,sy,s,s,28,28,W-56,Hh-56);g.fillStyle='#3a2f28';g.font='800 40px "M PLUS Rounded 1c","Hiragino Maru Gothic ProN",sans-serif';g.textAlign='center';g.fillText('昼休み　13:10　大隈像の前',W/2,Hh+36);return c.toDataURL('image/jpeg',.86)}
  return{run,near:()=>near,cam(c){if(!camF)return false;const[p,l,f]=camF;if(talk.busy&&ph!=4)return false;if(c.fov!=f){c.fov=f;c.updateProjectionMatrix()}c.position.set(...p);c.lookAt(...l);return true},get posing(){return !!camF},
    onGot(e){if(mid)return;put(e.k,e.mm,true);talk.chat(cap,pick(['かご、あるぞ！','ナイス！','はい、かごへ！','うまい！']),1.7);if(din){din.cheer(3.2);R.n+=2;const L=din.D.filter(d=>d.B.visible||Math.random()<.5);talk.chat(pick(L.length?L:din.D),pick(SEEN),2.2);se('clap')}},
    stop(){dead=true;bare(false);bright(0);for(const w of R.C)root.remove(w.g);if(din)din.remove();if(tp)root.remove(tp.g);rm?.remove();rm=null;if(fly)for(const w of fly)A.scene.remove(w.m);A.unpin();A.exitMark(null);X.cage.empty();X.cage.lid.rotation.x=0;X.hold(false);camF=null},
    tick(dt,free){for(let i=waits.length;i--;)if((waits[i][0]-=dt)<=0)waits.splice(i,1)[0][1]();const now=A.time();din?.tick(dt,now);
      if(fly)for(const w of fly){if((w.d-=dt)>0)continue;w.a+=dt*2.6;w.r=Math.min(1.5,w.r+dt*.42);w.m.position.x+=Math.cos(w.a)*w.r*dt*1.5;w.m.position.z+=Math.sin(w.a)*w.r*dt*1.1+dt*.25;w.m.position.y+=w.v*dt;w.m.rotation.y=-w.a;if(w.m.w){const f=Math.sin(now*34+w.a)*.8;w.m.w[0].rotation.z=-f;w.m.w[1].rotation.z=f}}
      // friends
      R.F.forEach((f,i)=>{if(!f.an)return;if((f.tt-=dt)<0){f.tt=(i==3?1.1:2.5)+Math.random()*(i==3?1.5:3.5);if(i==3)f.fast=4.6;for(let q=0;q<12;q++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*f.an[2],x=f.an[0]+Math.cos(a)*r,z=f.an[1]+Math.sin(a)*r;if(!A.hit(x,z,A.floorAt(x,z,f.y+1))&&Math.hypot(x-P.x,z-P.z)>1.6){f.to=[x,z];break}}if(Math.random()<.5)f.sw=.5}});
      if(tp?.ar)tp.ar.position.y=1.85+Math.sin(now*4)*.09;near=null;if(mid)return;
      rm?.tick(now);if(ph==2.5){X.goal(`${hm(18)}　101号館 ${P.y<tp.g.position.y-2?1:2}階`,'階段で1階へ。ドアから裏に出よう');if(free&&Math.hypot(P.x-rm.door[0],P.z-rm.door[1])<1.7){mid=true;const r=leave;leave=null;r?.()}return}
      if(ph==2){X.goal(`${hm(17)}　101号館 2階`,'水飲み場で、水を飲もう');const d=Math.hypot(P.x-tp.x,P.z-tp.z);if(free&&d<2&&!tp.on)near={d,who:{x:tp.x,y:tp.g.position.y,z:tp.z,head3:()=>new T.Vector3(tp.x,tp.g.position.y+1.3,tp.z)},label:'水を飲む',f:()=>{tp.on=1;tp.w.visible=true;se('drink');toast('ごくごく……ぷはーっ','',1500);sec(1.7).then(()=>{if(dead)return;tp.w.visible=false;const r=over;over=null;r?.()})}};return}
      t+=dt;const u=Math.min(1,t/len);X.goal(`${hm(m0+(m1-m0)*u)}　${place}`,`虫 ${box.length}　笑顔 ${R.n}　仲間 ${X.count()}`);
      if((palT-=dt)<0&&R.F.length>1){palT=9+Math.random()*4;const f=pick(R.F.slice(1));f.sw=.5;const L=A.pinned();if(Math.random()<.6&&L.length){const b=pick(L);put(b.k,b.mm,false);talk.chat(f,`${b.k.n}、とった！`,2);if(din){din.cheer(2);R.n++}}else talk.chat(f,pick(f==R.F[3]?KEEN:PALS),1.8)}
      // somebody stops and comes over
      if(askT.length&&t>askT[0]&&!ask){const L=R.C.filter(w=>!w.done&&w.g.visible&&Math.hypot(w.x-P.x,w.z-P.z)<24).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z));if(L.length&&free){askT.shift();ask=L[0];ask.hold=1;ask.at=0;talk.mark(ask,'？');talk.chat(ask,'あの、すみませーん',2.4)}}
      if(ask){const w=ask,d=Math.hypot(P.x-w.x,P.z-w.z);w.at+=dt;w.app=d>1.9;if(d<2.7&&free)near={d,who:w,label:'話す',f:()=>meet(w)};if(w.at>17){w.hold=0;w.app=false;w.done=1;ask=null}}
      if(t>=len&&!talk.busy&&free){const r=over;over=null;r?.()}}}}
