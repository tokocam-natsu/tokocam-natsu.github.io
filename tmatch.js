// Rules, ball flight and opponents of the t;M ladder. No drawing here, so thousands of matches can be played in a test.
// Court coordinates: x to the right, z towards us (we stand at z>0, the opponent at z<0), h height. Metres and seconds.
export const W=4.115,L=11.885,SV=6.4,NET=.95,DT=1/120,DIVE=.95;
const G=9.8,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,hyp=Math.hypot;
// how each kind of ball leaves the ground: bounce, forward speed kept
const SPIN={d:[.74,.70],l:[.60,.42],s:[.46,.34],m:[.62,.8],x:[.7,.78],v:[.68,.72],w:[.70,.60]};
export const RACKET={
  rental:{n:'貸しラケット',d:'くせがなくて、使いやすい',reach:1,pow:1,just:1,chg:1},
  big:{n:'デカラケ',d:'面が大きくて、すごく届く。ただし、球は軽い',reach:1.34,pow:.86,just:1,chg:1},
  wood:{n:'部室の木のラケット',d:'重くて速い球。ジャストがせまい',reach:.94,pow:1.17,just:.72,chg:.9,need:2},
  green:{n:'t;Mの緑ラケット',d:'ジャストが広くて、のりがたまりやすい',reach:1.05,pow:1.04,just:1.35,chg:1.2,need:5}};
// everybody has a shot of their own; beat them and it is yours to use
export const TECH={
  base:{n:'夏いちばんの一球',d:'まっすぐ、とにかく速い'},
  sora:{n:'ふらふら球',d:'ゆれながら飛ぶ。相手は、ねらいが定まらない'},
  momo:{n:'空のかなた',d:'見えなくなるほど高い。落ちてから、もう1回とぶ'},
  iwa:{n:'がんせき球',d:'返した相手が、うしろへふっとぶ'},
  ren:{n:'すきま風',d:'逆へ行くと見せて、ぐいっと曲がる'},
  sen:{n:'まったり球',d:'空中で、のんびりする。相手も、つられる'}};
// what a camp opponent is like: a little stronger every time, and from the fourth on something is different that day
export const TW={wind:{n:'強風',d:'球が、横にながされる'},fast:{n:'速い球の日',d:'ラリーが、どんどん速くなる'},full:{n:'のり全開',d:'はじめから、2人とも、のりがいっぱい'},big:{n:'相手がデカラケ',d:'すごく、とどく'},heavy:{n:'あつい日',d:'2人とも、すぐつかれる'}};
// two cards that belong together make a set with a name, and do a little more than the two alone
export const SET={orochi:['dup','magaru','ヤマタノ打法','分身に、もっとだまされる'],tengoku:['stop','sky','天国と地獄','ドロップとロブで、相手がおくれる'],zenshin:['tobi','nori','全身全霊','飛びつきで、のりが満タン'],noriso:['nori','again','のりすぎ','のりが、ほとんどへらない'],kabe:['deka','net','前のめりの壁','前にいると、もっと届く'],uchiage:['hana','sky','打ち上げ大会','ロブのあと、打ちごろの球が来る'],mu:['yukkuri','just2','無の境地','もっとゆっくり。のりも、2倍たまる'],oni:['ashi','omoi','部活の鬼','相手が、どんどんつかれる'],mada:['mamori','gyaku','まだ負けてない','おまもりが、もう1回きく'],asa:['serve','heat','朝から沸騰','1球目から、ラリーが熱い'],yuka:['suberu','stop','ゆかツルツル','ドロップでも、すべって転ぶ']};
export const setsOf=m=>Object.keys(SET).filter(k=>m[SET[k][0]]&&m[SET[k][1]]);
export function campFoe(i,lv){const F={...FOE[i]},u=Math.min(lv,24),q=Math.max(0,u-2);F.sp=Math.min(9.5,Math.max(F.sp,3.4+.28*u)*(1+.028*u));F.react=F.react/(1+.13*u);F.err=F.err/(1+.5*u);F.pow=Math.min(1.3,F.pow+.10+.05*u);F.aim=Math.min(.99,F.aim+.10+.03*u);if(F.wall)F.wall=.45;F.reach+=.055*u;F.calm=1/(1+.09*q);F.fast=1-Math.min(.5,.02+.03*u);F.firm=1/(1+.17*q);F.sup=Math.min(1.6,F.sup*(1+.06*u));return F}
// five people, five puzzles
export const FOE=[
  {id:'sora',n:'ソラ',t:'今日で、テニス2回目',fig:11,col:0x8a6ad0,hint:'走らせよう。*左右にふる*と、追いつけない。',sp:3.5,react:0.36,reach:1.4,pow:0.3,err:0.095,aim:0.42,lob:.06,drop:0,vol:0,just:0,sup:.45,tire:.9,home:-11.2,to:2,assist:0.6,win:'「わたしより、球ひろいがうまい」',lose:'「やった！ 今日、*バイト休んでよかった*！」'},
  {id:'momo',n:'モモ',t:'空がすきな、ロブの人',fig:7,col:0xd9719b,hint:'高い球は、*星の下*で待って*スマッシュ*。',sp:4.2,react:0.28,reach:1.55,pow:0.6,err:0.045,aim:0.74,lob:0.5,drop:.05,vol:0,just:.03,sup:.7,tire:.9,home:-11.5,to:2,assist:0.42,win:'「空、見てる場合じゃなかったー！」',lose:'「ね。上を見ると、*いい天気*でしょ」'},
  {id:'iwa',n:'イワ',t:'ぜんぶ返す、かべの人',fig:14,col:0x3c8a5a,hint:'強い球は、効かない。*ドロップ*で前に、*ロブ*でうしろに。走らせて*体力*をけずろう。',sp:5.3,react:0.17,reach:1.8,pow:0.68,err:0.015,aim:0.82,lob:.12,drop:0,vol:0,just:.05,sup:.6,tire:1.75,wall:.75,home:-12.4,to:2,assist:0.36,win:'「……かべにも、*とびら*があったか」',lose:'「かべは、うごかない」'},
  {id:'ren',n:'レン',t:'すぐ前に出てくる、左きき',fig:13,col:0xd3563c,hint:'前に出てきたら、*頭の上をロブ*。それか、*横を抜く*。',sp:5.4,react:0.15,reach:1.75,pow:0.76,err:0.034,aim:0.80,lob:.05,drop:.16,vol:.72,just:.14,tire:1,sup:1,home:-11,to:2,assist:0.4,win:'「出すぎた！ *でも、次も出る*！」',lose:'「前が、いちばん*風がきもちいい*んだよ」'},
  {id:'sen',n:'先輩',t:'ふだんは、まったりしてる人',fig:9,col:0x2b5f9e,hint:'同じところばかりねらうと、*読まれる*。のりは、とっておこう。',sp:5.7,react:0.12,reach:1.85,pow:0.84,err:0.016,aim:0.88,lob:.12,drop:.13,vol:.25,just:.24,tire:.95,sup:1,read:1,home:-11.4,to:3,assist:0.36,win:'「……*本気、ひさしぶりに出した*。楽しかった！」',lose:'「*またおいで*。毎日いるから」'}];

export function ballAt(b,t){if(t<=b.T){let s=t/b.T;if(b.wp){s+=b.wp*Math.sin(s*6.2832)/6.2832;t=s*b.T}return{x:mix(b.x0,b.x1,s)+b.cv*4*s*(1-s)+(b.wb?b.wb*Math.sin(s*17)*4*s*(1-s):0),z:mix(b.z0,b.z1,s),h:Math.max(0,b.h0+b.vy*t-G*t*t/2)}}
  let u=t-b.T,v=b.vb,x=b.x1,z=b.z1,k=1;const vx=(b.x1-b.x0-b.cv*4)/b.T*b.kf,vz=(b.z1-b.z0)/b.T*b.kf;for(let i=0;i<4;i++){const d=2*v/G;if(u<=d||v<.7){const h=v<.7?0:v*u-G*u*u/2;return{x:x+vx*k*u,z:z+vz*k*u,h:Math.max(0,h),n:i+1}}x+=vx*k*d;z+=vz*k*d;u-=d;v*=.6;k*=.7}return{x,z,h:0,n:5}}
// how somebody's own shot flies; d is -1 when seen from the other side of the net
export function own(B,t,d=1){if(t=='sora')B.wb=1.2*d;if(t=='sen')B.wp=.76;if(t=='momo'){B.vb=8.1;B.T2=B.T+2*B.vb/G}return B}
export function throwBall(p,x1,z1,T,kind='d',cv=0){const b={x0:p.x,z0:p.z,h0:Math.max(.25,p.h),x1,z1,T,kind,cv,by:Math.sign(p.z)||1};if(Math.sign(p.z)!=Math.sign(z1))for(let i=0;i<60;i++){b.vy=G*b.T/2-b.h0/b.T;const tn=b.T*p.z/(p.z-z1),hn=b.h0+b.vy*tn-G*tn*tn/2;if(hn>NET+.13)break;b.T*=1.03}
  b.vy=G*b.T/2-b.h0/b.T;const[e,k]=SPIN[kind];b.vb=Math.min(8.2,(G*b.T-b.vy)*e);b.kf=k;b.T2=b.T+2*b.vb/G;return b}

export class Match{
  constructor({foe=0,racket='rental',mode='match',rnd=Math.random,easy=0,tech='base',mods=null,race=0,lv=0,tw=null}={}){Object.assign(this,{o:FOE[foe],k:RACKET[racket],mode,rnd,easy,tech,M:mods||{},race,tw,wind:0,used:0});this.Z={};for(const z of setsOf(this.M))this.Z[z]=1;if(race){this.o=campFoe(foe,lv);const M=this.M,k=this.k={...this.k};if(M.deka)k.reach*=1+.32*M.deka;if(M.just2)k.just*=1+.8*M.just2;if(tw=='big')this.o.reach+=.35;if(tw=='wind')this.wind=rnd()<.5?-1:1;if(tw=='heavy')this.o.tire*=1.5}this.me={x:1,z:12.3,st:1,sp:0,hold:0,type:null,rec:0};this.op={x:-1,z:-12.3,st:1,sp:0,rec:0};this.pt=[0,0];this.gm=[0,0];this.pow=race?[Math.min(100,(this.M.nori||0)*50),0]:[0,0];if(tw=='full')this.pow=[100,100];this.srv=0;this.ev=[];this.rally=0;this.hist=[];this.stat={just:0,smash:0,ace:0,max:0,win:0,sup:0,run:0};this.time=mode=='mato'?60:0;this.score=0;this.combo=0;this.best=0;this.acc=0;this.slow=1;this.n=0;this.state='wait';this.wt=1.4;if(mode=='mato')this.marks()}
  emit(t,o={}){this.ev.push({t,...o})}
  get heat(){return this.race?1-Math.min(.5,this.rally*.022*(this.tw=='fast'?1.7:1))-(this.tw=='fast'?.06:0):1-Math.min(.2,this.rally*.009)}
  get last1(){return this.race>0&&this.pt[1]>=this.race-1&&this.pt[1]>this.pt[0]}
  // where a shot goes for a direction (x right, y towards us, both -1..1): the marker on the court and the ball both use this
  target(k,x,y,sm){const u=Math.max(0,-y),n=Math.max(0,y);return k=='sup'?[x*3.85,-(9.7+u*1.1-n*1.6)]:k=='l'?[x*3.7,-(10.3+u*.6-n*3.2)]:k=='s'?[x*3.75,-(2.7+u*1.5-n*.6)]:sm?[x*3.85,-(8.4+u*2.4-n*3.6)]:[x*3.85,-(9+u*2.1-n*4.2)]}
  serveTo(x,y){const s=this.deuce;return[clamp(-s*2+x*1.9,s>0?-3.85:.3,s>0?-.3:3.85),-(5.7+Math.max(0,-y)*.4-Math.max(0,y)*1.7)]}
  get deuce(){return(this.pt[0]+this.pt[1])%2==0?1:-1}
  // ---- time runs in small equal steps whatever the frame rate
  step(dt,I){this.slow+=((this.armed&&this.ti!=null&&this.ti-this.now<.62&&this.ti>this.now?.34:this.M.yukkuri&&this.by==1&&this.state=='play'&&this.ti!=null&&this.ti-this.now<.45&&this.ti>this.now?this.Z.mu?.28:.42:1)-this.slow)*Math.min(1,dt*14);this.acc+=dt*this.slow;if(I.up)this.upq=I.up;let n=0;while(this.acc>=DT&&n++<14){this.acc-=DT;this.tick(DT,I)}if(n>13)this.acc=0}
  tick(d,I){const m=this.me,o=this.op;if(this.state=='over')return;if(this.mode=='mato'&&this.state!='wait0'){this.time-=d;if(this.time<=0&&this.state!='play'){this.state='over';this.emit('over');return}}
    m.rec=Math.max(0,m.rec-d);o.rec=Math.max(0,o.rec-d);
    if(I.hold&&!this.ph)this.prs=I.hold;this.ph=I.hold;if(I.hold&&!m.type){m.type=I.hold;m.hold=0;m.held=1}if(m.type&&I.hold)m.hold+=d*this.k.chg;
    if(this.state=='wait'){this.walk(m,m.hx??1,12.3,d,3);this.walk(o,o.hx??-1,-12.3,d,3);m.st=Math.min(1,m.st+d*.12);o.st=Math.min(1,o.st+d*.10);this.upq=null;if((this.wt-=d)<=0)this.setup();return}
    if(this.state=='serve'){this.serveTick(d,I);return}
    if(this.state=='dead'){this.now+=d;m.sp*=.95;o.sp*=.95;if((this.wt-=d)<=0)this.next();return}
    this.now+=d;this.moveMe(d,I);this.moveOp(d);this.judge()}
  walk(p,x,z,d,v){const a=x-p.x,b=z-p.z,l=hyp(a,b),s=Math.min(l,v*d);if(l>1e-4){p.x+=a/l*s;p.z+=b/l*s}p.sp=l>.03?v:0;p.dx=a}
  setup(){this.upq=null;this.me.type=null;this.me.hold=0;this.rally=0;this.armed=0;this.b=null;this.ti=null;if(this.mode=='mato'){this.feed();return}this.state='serve';this.st=0;this.toss=null;this.sv2=0;const s=this.deuce;if(this.srv==0){this.me.x=1.1*s;this.me.z=12.15;this.op.x=-2.7*s;this.op.z=this.o.home-.4}else{this.op.x=-1.1*s;this.op.z=-12.15;this.me.x=2.7*s;this.me.z=12.4}this.emit('ready',{srv:this.srv})}
  serveTick(d,I){const m=this.me,o=this.op,s=this.deuce;this.st+=d;if(this.srv==0){m.x=clamp(m.x+(m.type?0:I.x||0)*d*2.4,s>0?.35:-3.7,s>0?3.7:-.35);m.sp=0;if(m.type&&this.toss==null){this.toss=0;this.prs=null;this.emit('toss')}if(this.toss!=null){this.toss+=d;/* a tap throws the ball up, a second tap strikes it; holding and letting go works as well */if(this.upq&&this.toss<.34){this.upq=null;this.sv2=1}if(this.sv2){this.upq=null;if(this.prs)this.upq=this.prs}this.prs=null;if(this.upq||this.toss>1.25){const v=this.meter,just=Math.abs(this.toss-.78)<.055*this.k.just*(this.M.serve?1.7:1),p={x:m.x+.25,z:m.z-.3,h:2.5};this.upq=null;const w=just?1:clamp(v,.15,.9)*.8,A=I.a||{x:I.x||0,y:0},[x,z]=this.serveTo(A.x,A.y),r=just?.12:.4;m.type=null;m.hold=0;m.rec=.25;this.shoot(0,throwBall(p,x+(this.rnd()-.5)*r,z+(this.rnd()-.5)*r,mix(1.0,.60,w)/this.k.pow*(this.M.serve?just?.68:.86:1),just?'x':'v'),{just,serve:1,pow:w})}}}
    else if(this.st>1.15){const w=this.o.pow,p={x:o.x,z:o.z+.3,h:2.5},wide=this.rnd()<.5?1:-1;this.shoot(1,throwBall(p,s*(2+wide*1.35*this.o.aim),5.4,mix(1.18,.72,w*(.7+.3*this.rnd())),'v'),{serve:1,pow:w})}else if(this.st>.45&&!this.tossed){this.tossed=1;this.emit('otoss')}}
  get meter(){return this.toss==null?0:Math.max(0,1-Math.abs(this.toss-.78)/.6)}
  shoot(by,b,o={}){if(this.wind&&!o.serve)b.cv+=this.wind*.85;this.b=b;this.fool=0;this.qd=null;this.now=0;this.state='play';this.by=by;this.tossed=0;this.info=o;this.toss=null;this.bounced=0;if(!o.serve)this.rally++;this.stat.max=Math.max(this.stat.max,this.rally);b.out=Math.abs(b.x1)>W+.06||Math.abs(b.z1)>L+.06;this.emit('hit',{by,kind:b.kind,...o});if(by==1){this.ti=null;this.plan()}else{this.ti=null;this.think(o)}}
  // ---- where is it best to stand? shown on the court, and followed when no direction is given
  plan(){const b=this.b,m=this.me;let best=null,star=null;for(let t=b.T+.06;t<b.T2+.05;t+=.03){const q=ballAt(b,t);if(q.n>1||q.z>15.2)break;if(q.h<.35||q.h>1.75)continue;const side=q.x-m.x>=0?1:-1,X=q.x-side*.72,Z=q.z+.3,l=hyp(X-m.x,Z-m.z),c=l+Math.abs(q.h-1)*.9+Math.max(0,Z-13.4)*1.2;if(!best||c<best.c)best={x:X,z:Z,t,c,h:q.h}}
    if(b.T>1.25)for(let t=b.T*.6;t<b.T;t+=.02){const q=ballAt(b,t);if(q.h<2.35&&q.z>.9){if(q.z<10.5)star={x:q.x-.45,z:q.z+.25,t,h:q.h};break}}
    if(!best){const q=ballAt(b,b.T+.12);best={x:q.x-.6,z:Math.min(14,q.z+.4),t:b.T+.12,h:q.h}}this.spot=best;this.star=star}
  near(p,reach){let r=null;const b=this.b,a=Math.max(0,this.now-.35);for(let t=a;t<Math.min(b.T2,this.now+3);t+=.025){const q=ballAt(b,t);if(q.h>2.62||q.n>1)continue;const s=Math.sign(p.z);if(q.z*s<.15)continue;const dx=Math.abs(q.x-p.x),l=hyp(Math.max(0,dx-.75),(q.z-(p.z-s*.3))*.85)+(q.h>1.9?.15:0)+(q.h<.25?.4:0);if(!r||l<r.l-.004)r={l,t,dx,q}}return r}
  moveMe(d,I){const m=this.me,inc=this.by==1;if(m.dv){const q=m.dv,k=Math.min(d,q.t);m.x+=q.x*k;m.z+=q.z*k;if((q.t-=d)<=0)m.dv=null}let x=I.x||0,y=I.y||0;const l=hyp(x,y);if(l>1){x/=l;y/=l}const hold=!!(m.type&&I.hold),v=5.05*(.60+.40*m.st)*(1+.2*(this.M.ashi||0));
    if(m.rec>0){x*=.35;y*=.35}let ax=x,ay=y;
    if(hold&&I.a&&l>=.12){ax*=.88;ay*=.88}
    if(l<.12||hold&&!I.a){let X=0,Z=12.1,k=.55;if(inc&&this.spot){const s=this.star&&(this.useStar||hyp(this.star.x-m.x,this.star.z-m.z)<1.7)?this.star:this.spot;X=s.x;Z=s.z;k=hold?.5:.22+this.o.assist*.62}else if(!inc){k=.5;Z=m.z<8?m.z:12.1}const a=X-m.x,b=Z-m.z,g=hyp(a,b),q=Math.min(1,g/(v*k*d+1e-6));ax=g>.04?a/g*k*q:0;ay=g>.04?b/g*k*q:0;if(hold){ax*=.75;ay*=.75}}
    const s=hyp(ax,ay);m.x=clamp(m.x+ax*v*d,-6.6,6.6);m.z=clamp(m.z+ay*v*d,1.3,15.4);m.sp=s*v;m.dx=ax;m.st=clamp(m.st+(s>.75?-.075*(s*s)*(this.tw=='heavy'?1.6:1)*(this.M.ashi?.5:1):.05)*d,0,1);this.stat.run+=s*v*d;
    if(!inc){this.prs=null;if(this.upq){this.upq=null;m.type=null;m.hold=0}this.ti=null;return}
    const r=this.near(m);this.ti=r?r.t:null;this.gap=r?hyp(r.dx,Math.max(0,Math.abs(r.q.z-m.z)-.5)):9;if(r)this.con=r.q;
    // a press just as the ball arrives strikes at once; too early a release waits for the ball, and is the weaker for it
    if(this.prs){const ty=this.prs;this.prs=null;this.qd=null;if(r&&r.t-this.now<=.105&&!m.rec){this.upq=null;m.type=null;m.hold=0;this.swing(ty,.46,I,r,false);return}}
    if(this.upq&&r&&r.t-this.now>.17){const e=r.t-this.now;if(e<1.15&&!m.rec)this.qd={ty:m.type||this.upq,c:clamp((m.hold-.08)/.72,0,1)*.8,e,a:I.a};this.upq=null;m.type=null;m.hold=0;m.held=0}
    if(this.qd&&r&&this.now>=r.t-.015){const q=this.qd;this.qd=null;this.swing(q.ty,q.c,q.a?{...I,a:q.a}:I,r,true,-(.09+Math.min(.13,q.e*.2)));return}
    // letting go swings; holding on to the end swings by itself, a little late
    if(this.upq||hold&&r&&this.now-r.t>.12){const auto=!this.upq,type=m.type||this.upq,c=clamp((m.hold-.08)/.72,0,1);this.upq=null;m.type=null;m.hold=0;m.held=0;if(m.rec>.0)return;this.swing(type,c,I,r,auto)}}
  spread(c,just,qt,qr,type){return just?.10:.20+(1-qt)*.95+(1-qr)*.7+c*.22+(type=='s'?-.06:0)}
  swing(type,c,I,r,auto,pen){let R=2.05*this.k.reach;const m=this.me,b=this.b,q=ballAt(b,this.now),d=pen??(r?this.now-r.t:-9),dist=hyp(q.x-m.x,(q.z-m.z)*.8);m.side=Math.sign(q.x-m.x)||1;
    const X=this.M,dive=r&&Math.abs(d)<=.27&&dist>R+.2&&dist<=R+DIVE+(X.tobi?.9:0)&&q.h<1.6&&!(b.n>1)&&(m.st>.25||X.tobi);if(dive){const l=hyp(q.x-m.x,q.z-m.z)||1,g=Math.max(0,l-1.35)/l/.2;m.dv={x:(q.x-m.x)*g,z:(q.z-m.z)*g,t:.2}}
    if(!dive&&(!r||Math.abs(d)>.27||dist>R+.35||q.h>2.75||b.n>1)){m.rec=.32;this.emit('whiff',{d,far:dist>R,early:d<-.27});return}
    const just=!auto&&!dive&&Math.abs(d)<.062*this.k.just&&dist<R*.8,qt=clamp(1-Math.max(0,Math.abs(d)-.06)/.24,0,1),qr=clamp(1-(dist-1.15*this.k.reach)/(R-1.15*this.k.reach),.12,1),heavy=(this.info.pow||0)*(just?0:.25),air=this.now<b.T,hard=this.info.sup,front=X.net&&m.z<7.5;if(this.Z.kabe&&m.z<7.5)R+=.55;
    const A=I.a||I,x=clamp(A.x||0,-1,1),y=clamp(A.y||0,-1,1),P={x:q.x,z:q.z,h:q.h};let sup=0,T,k='d',tx,tz,p=clamp((.28+.72*c)*(.45+.55*qr)*(.7+.3*m.st)-heavy+(just?.2:0),0,1.1);const spr=this.spread(c,just,qt,qr,type)+(hard&&!just?.8:0)+(dive?.25:0);
    if(this.armed&&this.pow[0]>=100){sup=1;this.pow[0]=X.again?this.Z.noriso?80:55:0;this.armed=0;this.stat.sup++;[tx,tz]=this.target('sup',x,y);T=.62;k='x';const t=this.tech;if(t=='sora')T=.92;else if(t=='momo'){k='l';T=2.9}else if(t=='iwa')T=.78;else if(t=='ren'){T=.92;tx=(Math.abs(x)>.2?Math.sign(x):this.op.x>0?-1:1)*3.8}else if(t=='sen')T=1.3}
    else if(dive&&X.tobi){k='d';tx=x*3.72;tz=-9.6;T=.92;p=.85;m.rec=.4}
    else if(dive){k='d';tx=x*3.1;tz=-(8.6-Math.max(0,y)*3);T=type=='l'?2:1.62;p=.05;m.rec=.7}
    else if(type=='l'){k='l';[tx,tz]=this.target('l',x,y);T=X.sky?2.8:2.05}
    else if(type=='s'){k='s';[tx,tz]=this.target('s',x,y);T=1.12}
    else if((q.h>1.72&&air||X.hana&&q.h>1.22)&&qr>.4){k='m';[tx,tz]=this.target('d',x,y,1);T=(.56+(1-qt)*.2)*(X.hana?.85:1);p=1.1;this.stat.smash++}
    else{[tx,tz]=this.target('d',x,y);T=mix(1.36,.80,Math.min(1,p))*this.heat;tz=mix(Math.max(-6.6,tz),tz,clamp(p*2.1,0,1));if(air)T*=.9}
    if(!dive&&(k=='d'||k=='x'||k=='m'))T*=(.38+.62*hyp(tx-q.x,tz-q.z)/22)/(k=='m'?Math.sqrt(this.k.pow):this.k.pow);/* one perfect hit after another: each is faster than the last */if(!sup)this.jc=just?(this.jc||0)+1:0;if(this.jc>1&&(k=='d'||k=='m'))T*=1-Math.min(.2,(this.jc-1)*.045);if(!sup&&k=='d'||k=='m'){if(X.heat)T*=1-Math.min(.36,(this.rally+(this.Z.asa?5:0))*.032*X.heat);if(front)T*=.76;if(X.gyaku&&this.last1){T*=.8;p=Math.max(p,.95)}}
    if(!sup)[tx,tz]=this.pull(tx,tz);const a=this.rnd()*6.283,e=Math.sqrt(this.rnd())*(sup?.12:spr);tx+=Math.cos(a)*e;tz+=Math.sin(a)*e*1.05;if(k=='s'&&tz>-.6)tz=-.9;
    this.pow[0]=clamp(this.pow[0]+(just?this.Z.mu?40:20:dive?X.nori?this.Z.zenshin?100:55:16:5)*(sup?0:1)*(this.k.just>1.2?1.2:1)+(hard?15:0),0,100);if(just)this.stat.just++;m.rec=dive?X.tobi?.4:.85:.12;m.st=Math.max(0,m.st-(dive?X.tobi?.04:.20:sup?.08:k=='m'?.03:c*.025));
    this.hist.push(Math.sign(Math.round(tx/1.4)));let cv=sup?(x>=0?1:-1)*-1.5:0;const T_=sup?this.tech:'',mg=X.magaru&&!sup&&k=='d'&&(just||c>.45);if(T_=='ren')cv=-Math.sign(tx)*3.4;else if(T_&&T_!='base')cv=0;if(mg)cv=-(Math.sign(tx)||1)*1.9;
    const B=throwBall(P,tx,tz,T,k,cv);own(B,T_);if(!T_&&k=='l'&&X.sky){B.vb=7.4;B.T2=B.T+2*B.vb/G}if(k=='s'&&X.stop){B.vb=1.1;B.kf=.15;B.T2=B.T+2*B.vb/G}
    this.stat.jc=Math.max(this.stat.jc||0,this.jc||0);this.shoot(0,B,{tech:T_,chain:just?this.jc:0,dup:just&&!!X.dup,curve:mg,sky:k=='l'&&!!X.sky,stop:k=='s'&&!!X.stop,front,just,pow:p,kind2:k,sup,smash:k=='m',dive,weak:dive||qr<.45,c,late:d>.12,early:d<-.12,counter:hard&&just})}
  // ---- the other side of the net
  think(o){const b=this.b,p=this.op,F=this.o;this.react=F.react*(1.15-.15*p.st)*(o.sup?1.7:1)+(o.just?.06:0)+(o.smash?.1:0);
    const X=this.M,t=o.tech,r0=this.react;const Z=this.Z;if(o.dup)this.react+=.20+.22*this.rnd()*X.dup+(Z.orochi?.18:0);if(Z.tengoku&&(o.kind2=='l'||o.kind2=='s'))this.react+=.22;if(Z.yuka&&o.kind2=='s'&&!b.out){this.react+=.6;this.emit('wrong',{slip:true})}if(Z.oni)p.st=Math.max(0,p.st-.07);if(o.curve)this.react+=.16;if(o.sky||t=='momo'){this.react+=1.25;this.fool=.55}if(t=='sora'){this.react+=.22;this.fool=.5}if(t=='ren')this.react+=.42;if(t=='sen')this.fool=.72;if(X.hana&&o.smash)this.react+=.2;if(X.omoi&&(o.c>.45||o.just)){p.st=Math.max(0,p.st-.17*X.omoi)}this.react=r0+(this.react-r0)*(F.firm||1);if(this.fool)this.fool=mix(1,this.fool,F.firm||1);
    // already running the other way when the ball is struck: it takes a moment to turn round
    if(this.mode!='mato'&&p.sp>1.6&&Math.abs(b.x1-p.x)>1.3&&Math.sign(p.dx)==-Math.sign(b.x1-p.x)&&(o.pow||0)>.32&&!b.out){this.react+=.13+.10*(o.pow||0)+(X.suberu?.75:0);this.emit('wrong',{slip:!!X.suberu})}
    // has the same corner been used again and again? a good player leaves early
    if(F.read&&this.hist.length>2){const h=this.hist.slice(-4,-1),s=h[h.length-1];if(s&&h.every(q=>q==s)&&s==Math.sign(Math.round(b.x1/1.4))){this.react*=.35;this.emit('read')}}
    const v=F.sp*(.5+.5*p.st);let g=null;const vol=this.net;for(let t=.15;t<b.T2;t+=.03){const q=ballAt(b,t);if(q.n>1)break;if(q.z>-.6||q.h>2.35||q.h<.2)continue;const air=t<b.T;if(air&&!vol&&!(b.T>1.5&&F.pow>.5))continue;const l=Math.max(0,hyp(q.x-p.x,(q.z-p.z)*.9)-.7),need=l/Math.max(.05,t-this.react),c=need+Math.abs(q.h-1.05)*.35+(q.z<-14?(-14-q.z)*2:0);if(!g||c<g.c)g={c,t,x:q.x,z:q.z,h:q.h,air}}this.goal=g;p.leave=b.out&&this.rnd()<.35+F.pow*.6}
  moveOp(d){const p=this.op,F=this.o,v=F.sp*(.5+.5*p.st)*(this.mode=='mato'?0:1)*(this.by==0&&this.info.tech=='sen'?.42:1);let X,Z;if(this.by==0&&this.goal){if(this.now<this.react){p.sp*=.9;return}const g=this.goal,s=g.x-p.x>=0?1:-1;X=g.x-s*.55;Z=g.z-.25}else{const c=ballAt(this.b,Math.min(this.b.T,this.now)).x;X=clamp(-c*.12,-1,1);if(this.net){Z=-3.1;X=c*.35}else Z=F.home}
    const a=X-p.x,b=Z-p.z,l=hyp(a,b),k=this.by==0?1:.72,s=Math.min(l,v*k*d);if(l>.02){p.x+=a/l*s;p.z+=b/l*s}p.sp=l>.06?v*k:0;p.dx=a;p.st=clamp(p.st-(p.sp>2?.040*F.tire:-.05)*d,.05,1);
    if(this.by==0&&this.goal&&this.now>=this.goal.t&&!p.leave&&!this.done){this.done=1;const g=this.goal,q=ballAt(this.b,this.now),dist=hyp(q.x-p.x,(q.z-p.z)*.85);p.side=Math.sign(q.x-p.x)||1;if(dist<=F.reach*(this.fool||1)){this.reply(q,dist/F.reach,g.air)}else this.emit('miss1',{dist})}}
  reply(q,gp,air){const F=this.o,p=this.op,I=this.info,m=this.me,hv=(I.pow||0)*(1-(F.wall||0));this.done=0;let ql=clamp(1.12-Math.max(0,gp-.45)*1.15-hv*.42-(I.sup?I.tech=='iwa'?1.3:.55:0)-(I.front?.12:0)-(I.just?.12:0)-(1-p.st)*.38+F.pow*.1,0,1);const R=this.rnd;p.rec=.2;if(I.tech=='iwa'){p.z=Math.max(-15.5,p.z-2.2);p.st=Math.max(0,p.st-.45);this.emit('blow')}
    this.pow[1]=clamp(this.pow[1]+(F.sup?(7+ql*6)*F.sup:0),0,100);
    const soft=I.dive?1.15:clamp((.55-(I.pow||0))*2,0,.9)*(I.kind2=='d'?1:0);if(this.Z.uchiage&&I.sky)ql=Math.min(ql,.3);const e=F.err*(1+(1-p.st)*1.5)+this.rally*.0052*(F.calm||1)+(this.race?Math.max(0,this.rally-7)*.014*(F.calm||1):0)+(1-ql)*(1-ql)*.40*(F.calm||1)+(this.easy?.05:0);let tx,tz,T,k='d',sup=0,pow=clamp(F.pow*ql+soft*(F.pow*.7+.12),0,1);
    if(R()<e){if(R()<.45){this.b=throwBall(q,(R()-.5)*4,8,1.1);this.b.netat=1;this.fail(q);return}const wide=R()<.5;tx=wide?(R()<.5?-1:1)*(W+.3+R()*.7):(R()-.5)*5;tz=wide?9:L+.35+R()*1.1;T=1.15;this.shoot(1,throwBall(q,tx,tz,T),{pow:.2});return}
    const open=m.x>0?-1:1;let s=R()<.5+F.aim*.42+soft*.1?open:-open;const wd=mix(1.0,3.6,clamp(F.aim*(.55+.45*ql)+soft*(F.aim*.5+.08),0,1))*(.75+.25*R());tx=s*wd*(R()<F.aim*.8+.2?1:.35);tz=mix(7.4,10.4,.3*R()+.7*ql);
    if(ql<.42){k='w';T=mix(1.95,1.5,ql/.42);tz=mix(4.4,7.6,R());tx*=.6;pow=0;this.net=0}
    else if(this.pow[1]>=100&&ql>.6){sup=1;this.pow[1]=0;k='x';T=.86;tx=s*3.3;tz=9.6;pow=1;const t=F.id;if(t=='sora')T=1.3;else if(t=='momo'){k='l';T=2.5;tz=10}else if(t=='iwa')T=1.0;else if(t=='ren'){T=1.12;tx=s*3.5}else if(t=='sen')T=1.45}
    else if(q.h>1.75&&F.pow>.4&&air){k='m';T=.62;tz=8.6;pow=1}
    else if(R()<F.lob||m.z<6.5&&R()<.4+F.aim*.3){k='l';T=1.95;tz=10}
    else if(R()<F.drop*(m.z>11?1.4:.4)){k='s';T=1.15;tz=2.9}
    else{T=mix(1.42,.86,clamp(pow*(R()<F.just?1.35:1),0,1))*this.heat*(.45+.55*hyp(tx-q.x,tz-q.z)/22);if(air)T*=.92}
    if(ql>.55&&!sup&&!air&&F.vol&&(k=='d'||k=='l')&&R()<F.vol*(q.z>-9.5?1:.6))this.net=1;else if(k=='l'&&!air)this.net=0;
    const t=sup&&!this.online?F.id:'',B=throwBall(q,tx,tz,T,k,!sup?0:t=='ren'?s*-3.1:t=='sen'||t=='momo'||t=='sora'?0:s*-1.3);if(t=='sora')B.wb=1.0;if(t=='sen')B.wp=.72;if(t=='momo'){B.vb=8;B.T2=B.T+2*B.vb/G}
    if(F.fast&&!sup&&k!='w'){const m_=k=='l'?.5:1,T2=B.T*(1-(1-F.fast)*m_)*(k=='l'?1:1-Math.min(.24,Math.max(0,this.rally-6)*.022)),B2=throwBall(q,tx,tz,T2,k,0);this.shoot(1,B2,{pow,sup,smash:k=='m',weak:false,tech:t});return}
    this.shoot(1,B,{pow,sup,tech:t,smash:k=='m',weak:k=='w'})}
  fail(q){this.now=0;this.by=1;this.state='play';this.info={};this.ti=null;this.spot=null;this.star=null;this.emit('hit',{by:1,kind:'n'})}
  judge(){const b=this.b,q=ballAt(b,this.now);if(b.netat&&q.z>-.12){this.point(0,'ネット');return}
    if(!this.bounced&&this.now>=b.T){this.bounced=1;this.emit('bounce',{x:b.x1,z:b.z1,out:b.out,kind:b.kind});if(this.mode=='mato'&&this.by==0){this.mark(b);return}if(b.out){this.point(this.by==0?1:0,'アウト');return}}
    if(this.now>=b.T2||q.n>1){if(this.mode=='mato'){this.combo=0;this.emit('combo0');this.state='dead';this.wt=.35;return}this.point(this.by,this.info.serve&&this.by==0?'サービスエース':this.info.sup?'きまった！':this.info.smash?'スマッシュ！':'ナイスショット')}}
  point(w,why){const a=this.info;if(w==1&&this.M.mamori+(this.Z.mada?1:0)>this.used){this.used++;this.done=0;this.net=0;this.goal=null;this.armed=0;this.emit('mamori');this.last={w,why};this.over=null;this.state='dead';this.wt=1.7;return}if(w==0&&!/アウト|ネット/.test(why)){this.stat.win++;if(a.serve)this.stat.ace++;this.pow[0]=clamp(this.pow[0]+8,0,100)}this.pow[1]=clamp(this.pow[1]+(w?4:9*(this.o.sup||0)),0,100);this.done=0;this.net=0;this.goal=null;this.armed=0;this.pt[w]++;this.last={w,why,rally:this.rally,serve:a.serve};let g=null;const D=this.race||4,win=this.pt[w]>=D&&this.pt[w]-this.pt[1-w]>=2;if(this.pt[0]>=D&&this.pt[1]>=D)this.pt=[D-1,D-1];const due=this.pt[0]==D-1&&this.pt[1]==D-1,adv=!win&&this.pt[w]>=D;if(this.race){this.over=win?w:null;if(this.over==null)this.srv=1-this.srv}else if(win){this.gm[w]++;g=w}if(!this.race)this.over=this.gm[w]>=this.o.to?w:null;this.emit('point',{w,why,g,race:this.race,rally:this.rally,over:this.over,due,adv,pt:[...this.pt],gm:[...this.gm],sup:a.sup,smash:a.smash});if(g!=null){this.pt=[0,0];this.srv=1-this.srv;this.hist=[]}this.state='dead';this.wt=g!=null?2.3:1.55}
  next(){if(this.over!=null){this.state='over';this.emit('over',{w:this.over});return}this.b=null;this.ti=null;this.spot=null;this.star=null;if(this.mode=='mato'){this.setup();return}const s=this.deuce;this.state='wait';this.wt=.75;this.me.hx=(this.srv==0?1.1:2.7)*s;this.op.hx=(this.srv==0?-2.7:-1.1)*s}
  // ---- target practice: one minute, chains multiply
  marks(){const R=this.rnd,L_=[[1.75,10],[1.3,30],[.95,50]];this.mk=L_.map(([r,p],i)=>({r,p,x:(R()-.5)*6.6,z:-(i==2?(R()<.5?2.8:10.6):4.5+R()*6)}));for(let k=0;k<20;k++)for(const a of this.mk)for(const c of this.mk)if(a!=c&&hyp(a.x-c.x,a.z-c.z)<a.r+c.r+.3){a.x=(R()-.5)*6.6;a.z=-(3.4+R()*7.2)}}
  feed(){const R=this.rnd,n=this.n++,p={x:0,z:-9,h:1.1};this.op.x=0;this.op.z=-9;const hi=n%5==4;this.shoot(1,throwBall(p,(R()-.5)*(3.6+Math.min(3,n*.16)),hi?6:8+R()*2,hi?1.9:Math.max(.98,1.3-n*.012),hi?'w':'d'),{pow:0,serve:1})}
  // aim is drawn gently towards a target it nearly covers
  pull(x,z){if(this.mode!='mato')return[x,z];let g=null;for(const a of this.mk){const l=hyp(a.x-x,a.z-z);if(l<a.r+.75&&(!g||l-a.r<g.l))g={l:l-a.r,a}}return g?[mix(x,g.a.x,.6),mix(z,g.a.z,.6)]:[x,z]}
  mark(b){let hit=null;for(const a of this.mk)if(hyp(a.x-b.x1,a.z-b.z1)<a.r+.05&&(!hit||a.p>hit.p))hit=a;if(hit){this.combo++;const k=Math.min(5,this.combo),v=hit.p*k*(this.info.just?2:1);this.score+=v;this.best=Math.max(this.best,this.combo);this.emit('mark',{v,k,x:hit.x,z:hit.z,just:this.info.just});this.marks()}else{this.combo=0;this.emit('combo0',{out:b.out})}this.state='dead';this.wt=.28}
}
