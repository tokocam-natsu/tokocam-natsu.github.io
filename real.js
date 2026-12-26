// 「ぼくらの話」: how the club grew, in five short chapters, told from the captain's side. The outline is the club's own account (December 2026):
// alone at first, people laughing and asking, the first who joined, the officers, one of them abroad and out of reach, one who wants to change faculties, and what they aim for.
// The lines themselves are written for the game, and the first companion is left without a name.
import {cage} from './lunch.js';
export const CHR=[['ひとり','昼','網を1本買って、大隈像の前に立った日'],['何してるんですか？','昼','聞いてくれた人が、最初の仲間になる'],['そろった','昼','副隊長、軍師、特攻隊長、そしてやる気'],['空いた席','夕','ひとりは海外へ。ひとりは、本キャンをめざす'],['まちがいない','昼','サークルで迷ったら、ここ']];
export function real(K){const{A,P,view,talk,band,cast,W,until,sec,reach,goal,sub,item,say,ask,book,bring,walk,follow,stand,beside,card,fade,catchN}=K,C=[];
  const gear=(id,on)=>{const m=cast.get(id).m;if(m.net)m.net.visible=on;if(m.straw)m.straw.visible=on},kit=(...L)=>L.forEach(id=>gear(id,true));
  const PIN=(k,x,y,r)=>A.pin(k,...W(x,y),r),front=()=>{for(const q of[['min',313,1420,5],['abura',326,1421,5],['mon',330,1424,3],['shio',318,1426,3],['suji',324,1427,4]])PIN(...q)};
  const any=()=>true,done=async(i,line)=>{K.S.onGot=K.S.each=null;goal('');await book(line);const c=A.store.get('cr',0);if(c<i+1)A.store.set('cr',i+1);band.cheer();await card(`ぼくらの話 ${i+1}`,'おわり')};
  // three butterflies let go: up and away
  const free=()=>{A.unpin();box.empty();for(let i=0;i<3;i++){const b=A.pin(['mon','shio','ageha'][i],P.x,P.z,0),x=P.x,z=P.z;b.up=99;b.path=q=>[x+Math.sin(q*1.3+i*2)*(.4+q*.35),z+Math.cos(q*1.1+i*2)*(.4+q*.3)+q*.3,1.2+q*(.9+i*.15)]}A.se('fresh')};
  let box=null;K.S.box=()=>box;const start=(X,Y,h)=>{A.as='あさと';if(!box){box=cage();box.scale.setScalar(.92);box.position.set(-.235,.93,.04);box.rotation.y=Math.PI/2;A.man().body.add(box)}box.empty();box.visible=true;K.S.kept=e=>box.put(e.k,e.mm);stand(X,Y,h)};
  // ================= 1: alone
  C[0]=async()=>{A.setT('noon');start(341,1424,0);band.play('walk');await card('ぼくらの話 1','ひとり');
    await book('この話は、*虫取り少年少女隊*の\nほんとうの歩みをもとにした物語。\nセリフは、想像です。'.replace(/\*/g,''));await book('きみは、*あさと*。\n6月28日に、網を1本買った。'.replace(/\*/g,''));
    await say('me','……よし。*12時20分*。');await say('me','虫取り少年少女隊、*集合ーー！！*',{kind:'shout'});await sec(1.4);await say('me','…………。');await say('me','うん。*全員そろった*な。ひとりだけど。');
    await say('me','昼休みは、みんな*食堂*に来る。だから、*食堂の前*で虫を取る。……それだけ。');await reach('食堂の前へ行く',326,1424,4);front();
    const a=bring('hito',345,1427),b=bring('toori',347,1428);b.look=P;gear('hito',false);a.look=P;let c=0;K.S.each=n=>{if(n==1&&!c++)talk.chat(a,'え、虫取り……？　大学で？',2.6)};await catchN(any,2,'虫を2匹とる');
    await say('hito','……ねえ、見て。あの人、*本気で虫取りしてる*。',{kind:'whis',face:'shock'});await say('toori','ふふっ。……なんか、*元気でた*。',{face:'smile'});walk('hito',[[320,1425.5],[300,1425]],1.5);walk('toori',[[321,1426.5],[301,1426]],1.5);
    const r=await K.S.pick(['……笑われた。','……笑わせた！','……午後の授業、がんばって。']);await say('me',['笑われた。……でも、*笑ってた*。それって、いいことじゃないか？','そう。いま、*ふたり笑わせた*。……やった。','退屈な日に、*ちょっと笑える*ものがある。……それで、いいんだ。'][r]);
    await reach('大隈像の前へもどる',341,1424,3.5);await say('me','*13時10分*。今日の成果、虫2匹。……よし、*またなー！*');free();await sec(3.2);await say('me','それじゃ、*解散*！');await say('me','明日も、*12時20分*。');
    await done(0,'一日目。\n虫、2匹。笑った人、ふたり。\n仲間、まだ0人。')};
  // ================= 2: somebody asks
  C[1]=async()=>{A.setT('noon');start(405,503,2.2);band.play('walk');gear('hito',false);await card('ぼくらの話 2','何してるんですか？');
    await say('me','次の日も、その次の日も、*12時20分*。……今日は、101号館の*裏*。');await say('me','1階の大きい窓。みんな、ごはん中。……*見られてる*な。よーし。');for(const q of[['abura',350,512,9],['min',375,508,10],['kana',395,512,9],['kama',402,508,6]])PIN(...q);
    await catchN(any,2,'101号館の裏で、2匹とる');const h=bring('hito',P.x>A.wx(380)?372:392,506);h.look=P;A.talk.mark(h,'！');await K.S.find('声のするほうへ行く','あの……！',h);
    await say('hito','あの……*何してるんですか？*',{face:'def'});const c=await ask('hito','ずっと、窓から見えてて。……気になって、*ごはんの味しなくて*。',['虫取りです！','みんなを、笑顔にしてます','いっしょに、どうですか？'],{face:'shy'});await say('hito',['見ればわかります。……いや、*見てもわからない*です。','……あ。*わたし、さっき笑いました*。','え。……*え？*　いいんですか？'][c],{face:c==0?'shock':'smile'});
    await say('hito','でも、虫、*さわれない*んですけど……。',{face:'sad'});await say('me','*さわれなくても、大丈夫！* 必要なのは、*帽子と網*だけ。');await say('me','大隈像の前に、*もう1本*あるんだ。いつか、だれか来ると思って。');
    await fade(()=>{A.unpin();start(326,1424,-1.57);bring('hito',324.5,1426).look=P});const it=item(341,1423,'麦わら帽子と、もう1本の網',0xffd75e,.5);goal('大隈像の前の、帽子と網をとる');await until(()=>it.got);follow('hito');await say('me','はい。*麦わら帽子*と、*網*。……うちの制服！');gear('hito',true);A.se('stamp');A.burst(cast.get('hito').x,cast.get('hito').y+1.6,cast.get('hito').z,1);cast.get('hito').name='最初の仲間';
    await say('hito','……どうですか。',{face:'shy'});const d=await ask('hito','……変じゃないですか？',['変だよ。だから、いい','にあってる！','世界でふたりだけの制服だ'],'shy');await say('hito',['あははっ。……*それ、いちばんうれしい*かも。','……えへへ。','*ふたりだけ*。……悪くないですね。'][d],{face:'grin',ge:'cheer'});front();await catchN(any,2,'ふたりで、2匹とる');
    await say('hito','隊長！　いま、向こうの人、*笑ってました*！',{face:'grin',ge:'point'});await say('me','*隊長*……。そうか。ふたりいると、*隊*なんだ。');await done(1,'仲間、1人。\n網が2本になると、\n昼休みが、急にせまくなった。')};
  // ================= 3: the officers
  C[2]=async()=>{A.setT('noon');start(341,1425,0);band.play('march');kit('ryoma','tsuka','daito','kouki','hito');const r=bring('ryoma',349,1422),t=bring('tsuka',318,1424),k=bring('daito',300,1421);r.look=P;await card('ぼくらの話 3','そろった');
    await say('me','聞かれて、答えて、帽子をわたして。……気づいたら、*仲間がふえてた*。');await K.S.find('帽子がまっすぐな人に会う','隊長、こっちです',r);
    await say('ryoma','隊長。帽子、よし。網、よし。……*隊長の帽子だけ、曲がってます*。',{face:'serious',ge:'point'});await say('me','……*副隊長*、たのむ。');await say('ryoma','はい。*笑顔も、よし*。',{face:'smile'});r.name='副隊長 りょうま';A.se('stamp');A.toast('副隊長　りょうま','',1700);follow('ryoma');
    await K.S.find('木かげで考えている人に会う','……ふむ',t);await say('tsuka','人が来るのは、*12時20分から*。通るのは、*食堂の前*。……つまり。',{face:'serious',ge:'think'});const c=await ask('tsuka','ここで虫を取れば、どうなると思います？',['全員に見られる','虫が、にげる','おなかがすく'],'calm');await say('tsuka',['*全員が、笑います。* ……計算どおりです。','にげた虫を追えば、*もっと見られます*。……計算どおりです。','……それは、*計算に入れてませんでした*。'][c],{face:c==2?'shock':'smile'});await say('me','*軍師*だ……！');t.name='軍師 つかけん';A.se('stamp');A.toast('軍師　つかけん','',1700);follow('ryoma','tsuka');
    for(const q of[['ageha',312,1424,3],['mon',318,1426,3]])PIN(...q);await K.S.find('走りまわっている人に会う','うおおおお！',k);A.scatter();await say('daito','隊長！！ *突撃、してもいいですか！！*',{kind:'shout',face:'grin',ge:'cheer'});await say('me','え、うん。');await walk('daito',[[312,1425],[324,1425.5],[313,1423.5]],6.6);await say('daito','*虫、ぜんぶにげました！！*',{kind:'shout',face:'grin'});await say('ryoma','……*特攻隊長*、ですね。',{face:'calm'});k.name='特攻隊長 だいと';A.se('stamp');A.toast('特攻隊長　だいと','',1700);follow('ryoma','tsuka','daito');
    const o=beside('kouki',3,Math.PI);A.talk.mark(o,'！');await say('kouki','あの！　*自分も、やります！！*',{kind:'shout',face:'grin'});await say('me','お、なにができる？');await say('kouki','*なんでもやります！！*　虫も！　荷物も！　明日も！',{kind:'shout',face:'grin',ge:'cheer'});await say('tsuka','役職は……*やる気*、でいいのでは。',{face:'calm',ge:'think'});A.se('stamp');A.toast('やる気　こうき','',1700);follow('ryoma','tsuka','daito','kouki');
    front();await catchN(any,3,'みんなで、3匹とる');await done(2,'隊長、副隊長、軍師、特攻隊長。\nそれと、やる気。\nひとつも、欠けてない。')};
  // ================= 4: an empty place
  C[3]=async()=>{A.setT('eve');start(341,1425,0);band.play('dusk');kit('ryoma','tsuka','kouki');const r=bring('ryoma',345,1422),k=bring('kouki',337,1422);r.look=k.look=P;await card('ぼくらの話 4','空いた席');
    await say('ryoma','隊長。*特攻隊長*、海外に着いた……はず、です。',{face:'calm'});await say('me','はず？');await say('ryoma','連絡が、*ありません*。',{face:'serious'});await say('kouki','えっ、*行方不明*！？',{kind:'shout',face:'shock'});await say('me','……あいつのことだ。*虫、追いかけてる*だけだよ。');await say('kouki','じゃあ、だいとさんのぶんも、*自分が走ります！！*',{face:'grin',ge:'cheer'});
    follow('ryoma','kouki');for(const q of[['tsuku',313,1420,6],['abura',326,1421,5],['nii',330,1424,6]])PIN(...q);await catchN(any,2,'だいとのぶんも、2匹とる');
    const t=bring('tsuka',296,1424);t.name='軍師 つかけん';await say('ryoma','そういえば、*軍師*は……？',{face:'def'});await K.S.find('ひとりでいる、つかけんのところへ','……',t);for(const id of['ryoma','kouki'])cast.get(id).follow=0;
    await say('tsuka','……隊長。じつは、ひとつ、*計算が合わない*んです。',{face:'sad'});await say('tsuka','*文化構想学部*に、転部したいんです。……*本キャン*に、行くことになる。',{face:'serious'});await say('me','*本キャン*か……！',{kind:'shout'});await say('tsuka','本キャンから、ここの12時20分に、*まにあう方法がない*。何回計算しても。',{face:'sad',ge:'think'});
    const c=await ask('tsuka','……どうしたら、いいと思いますか。',['行ってこい。応援する','昼休みは、12時20分だぞ','さみしい。でも、行け'],'shy');await say('me',['やりたいことが、あるんだろ。……*行ってこい*。','時間は、変えない。*いつ来ても、わかる*ように。','さみしいに、*決まってる*。……でも、行け。'][c]);await say('me','帽子は、*持ってけ*。本キャンでも、*虫取り隊の軍師*だ。');await say('tsuka','…………。本キャンに、虫、いますかね。',{face:'smile'});await say('me','*さがすのが、軍師の仕事*だろ。');
    await say('tsuka','……計算、しなおします。*休みの日なら、来られます*。',{face:'grin'});cast.get('tsuka').look=null;follow('tsuka','ryoma','kouki');await reach('みんなで、大隈像の前へもどる',341,1424,3.5);free();await sec(3);await say('kouki','だいとさーーん！！　*見てますかーー！！*',{kind:'shout',face:'grin',ge:'wave'});await say('ryoma','見てないと思います。',{face:'calm'});
    await done(3,'空いた席は、空けておく。\nいつ帰ってきても、\n12時20分なら、ここにいる。')};
  // ================= 5: what it is for
  C[4]=async()=>{A.setT('noon');start(341,1425,0);band.play('march');kit('ryoma','tsuka','kouki','hito');const L=['ryoma','tsuka','kouki','hito'];cast.get('ryoma').name='副隊長 りょうま';L.forEach((id,i)=>{bring(id,[345,337,349,333][i],1421.8).look=P});cast.get('hito').name='最初の仲間';await card('ぼくらの話 5','まちがいない');
    await say('me','*12時20分*。……集合！！',{kind:'shout'});await say('kouki','*はい！！！*',{kind:'shout',face:'grin',ge:'cheer'});await say('hito','はーい。',{face:'smile'});await say('me','……返事が、*返ってくる*。それだけで、もう、すごい。');follow(...L);front();await catchN(any,3,'食堂の前で、3匹とる');
    gear('fresh',false);const s=bring('fresh',345,1426);await K.S.find('こっちを見ている人に、声をかける','あ……',s);await say('fresh','あ、あの。新入生、なんですけど。',{face:'shy'});await say('fresh','サークル、*どこに入ればいいか*、わからなくて。知り合いも、まだ、いなくて……。',{face:'sad'});
    const c=await ask('fresh','ここって……どんなサークル、ですか？',['虫取りをして、みんなを笑顔にする','友だちができる','入ればわかる'],{face:'shy'});await say('ryoma',['*奉仕活動*も、あります。','それは、*保証します*。','隊長、*説明になってません*。'][c],'calm');await say('hito','わたしもね、*最初は聞いただけ*だったんだ。何してるんですか、って。',{face:'smile'});
    await say('me','*サークルで迷ったら、ここ。*');await say('me','友だちができて、毎日が楽しくて。……*まちがいない*。それを、所キャンの*常識*にするんだ。');await say('fresh','……虫、さわれないんですけど。',{face:'shy'});await say('kouki','*さわれなくても、大丈夫です！！*',{kind:'shout',face:'grin'});
    const it=item(341,1423,'麦わら帽子と、網',0xffd75e,.5);goal('新しい帽子と網をとる');await until(()=>it.got);goal('');await fade(()=>{A.unpin();start(341,1425,0);L.forEach((id,i)=>{bring(id,[345,337,349,333][i],1421.8).look=P});bring('fresh',341,1422).look=P});await say('me','はい。*麦わら帽子*と、*網*。……*ようこそ*。');A.burst(s.x,s.y+1.6,s.z,1.2);A.se('stamp');gear('fresh',true);await say('fresh','……*はい！*',{face:'grin',ge:'cheer'});
    await say('kouki','隊長！　いつか、*とこ祭もこえましょう！！*',{kind:'shout',face:'grin'});await say('ryoma','……実行委員の人もいるので、*もう少し小さい声*で。',{kind:'whis',face:'calm'});await say('tsuka','まだ小さなサークルです。……でも、*計算では、いけます*。',{face:'smile',ge:'think'});await say('me','よし。じゃあ、*今日の活動*、はじめるぞ！');
    await done(4,'ひとりで立った場所に、\nいまは、みんながいる。\nつづきは、今日の12時20分。')};
  return C}
