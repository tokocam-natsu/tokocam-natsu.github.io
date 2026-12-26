// 「ぼくらの話」: the club's own story in eight short comic chapters. The people and the outline are the club's (December 2026); the scenes are made up with their leave.
// Two people in the dining-hall queue (udon and curry) watch every day and take the club for one course or another. In the last chapter they come over.
import {cage} from './lunch.js';
import {mass} from './mass.js';
export const CHR=[['集合','昼','だれも来ない'],['大隈さん','昼','漫才の相方が、まったく動じない'],['インタビュー調査法','昼','課題で話を聞きに来た人'],['そろった','昼','副隊長と軍師と特攻隊長と、あと1人'],['ラケットは','朝','t;Mの練習に、網を持ってきた'],['売らない','夕','とこ祭の看板を運ぶ'],['送別会','夕','まだいる'],['春','昼','だいと、帰る'],['超えた','昼','とこ祭の日']];
export function real(K){const{A,P,view,talk,band,cast,W,until,sec,reach,goal,sub,item,say,ask,book,bring,walk,follow,stand,beside,card,fade,catchN}=K,C=[];
  const gear=(id,on)=>{const m=cast.get(id).m;if(m.net)m.net.visible=on;if(m.straw)m.straw.visible=on},kit=(...L)=>L.forEach(id=>gear(id,true));
  const PIN=(k,x,y,r)=>A.pin(k,...W(x,y),r),front=()=>{for(const q of[['min',313,1420,5],['abura',326,1421,5],['mon',330,1424,3],['shio',318,1426,3],['suji',324,1427,4]])PIN(...q)};
  const any=()=>true,done=async(i,line)=>{K.S.onGot=K.S.each=null;goal('');if(line)await book('活動記録\n'+line);const c=A.store.get('cr',0);if(c<i+1)A.store.set('cr',i+1);band.cheer();await card(`ぼくらの話 ${i+1}`,'おわり')};
  // three butterflies let go: up and away
  const free=()=>{A.unpin();box.empty();for(let i=0;i<3;i++){const b=A.pin(['mon','shio','ageha'][i],P.x,P.z,0),x=P.x,z=P.z;b.up=99;b.path=q=>[x+Math.sin(q*1.3+i*2)*(.4+q*.35),z+Math.cos(q*1.1+i*2)*(.4+q*.3)+q*.3,1.2+q*(.9+i*.15)]}A.se('fresh')};
  let box=null;K.S.box=()=>box;const start=(X,Y,h)=>{A.as='あさと';if(!box){box=cage();box.scale.setScalar(.92);box.position.set(-.235,.93,.04);box.rotation.y=Math.PI/2;A.man().body.add(box)}box.empty();box.visible=true;K.S.kept=e=>box.put(e.k,e.mm);stand(X,Y,h)};
  const day=async(n,f)=>{await fade(()=>{A.unpin();f()});A.toast(`${n}日目`,'',1500)};
  const queue=(X=345,Y=1427)=>{const a=bring('toorib',X,Y),b=bring('tooric',X+2.4,Y+.6);a.look=b.look=P;return a};
  const U=(t,o)=>say('toorib',t,o),R=(t,o)=>say('tooric',t,o),AS=(t,o)=>say('me',t,o),RY=(t,o)=>say('ryoma',t,o),TS=(t,o)=>say('tsuka',t,o),KO=(t,o='grin')=>say('kouki',t,{kind:'shout',face:'grin',...(typeof o=='string'?{}:o)}),DA=t=>say('daito',t,{kind:'shout',face:'grin'}),HI=(t,o)=>say('hito',t,o);
  // ================= 1
  C[0]=async()=>{A.setT('noon');start(341,1424,0);band.play('walk');await card('ぼくらの話 1','集合');
    await AS('集合ー');await sec(2);await AS('よし');await reach('食堂の前へ行く',326,1424,4);queue();for(const q of[['min',313,1420,5],['mon',330,1424,3],['shio',318,1426,3]])PIN(...q);
    await U('なにあれ','def');await R('虫取りじゃない？','calm');await U('大学で？','shock');await R('なんかの実習とか');await U('食堂の前で？');await R('じゃあ違うか');await catchN(any,1,'虫を1匹とる');
    await day(2,()=>{start(330,1424,1.2);queue();front()});await U('今日もいる');await R('里山保全論？',{ge:'think'});await U('里山ないじゃん');await R('うしろ、全部そうだよ',{ge:'point'});await U('あ、ほんとだ','shock');await catchN(any,1,'虫を1匹とる');
    await day(3,()=>{start(352,1392,2.9);queue()});await U('今日、いなくない？');await R('休講？');await U('休講とかあんの');await reach('走って、食堂の前へ',334,1424,5);await AS('すいません、寝坊しました');await U('え、うちらに言った？','shock');await R('出席とってると思われてる');
    await day(4,()=>{start(330,1424,1.2);queue();front()});await catchN(any,2,'虫を2匹とる');await U('あれ、単位出んのかな');await R('出ないでしょ','calm');await U('出ないのに毎日来てんの？','shock');await R('うちら、出るのに行ってないよ','calm');await U('やめて','sad');
    await done(0,'参加者　1人\n備考　寝坊1')};
  // ================= 2
  C[1]=async()=>{A.setT('noon');start(341,1423.5,0);band.play('walk');await card('ぼくらの話 2','大隈さん');view.yaw=Math.PI;P.h=0;
    const u=queue(346,1427.5);await AS('どうもー、よろしくお願いしますー');await sec(1.6);await AS('いや、なんでだよ');await sec(1.4);
    await R('だれに言ってんの');await U('大隈さんじゃない？');await R('大隈さん、ボケたの？','shock');await U('間が長いね');
    await K.S.find('見ていた2人に話しかける','こっち来た',u);await AS('見てました？');await U('見てないです','serious');await R('見てました','calm');const c=await K.S.pick(['どうでした？','どっちがおもしろかったですか','もう1本やります']);await AS(['どうでした？','どっちがおもしろかったですか','もう1本やります'][c]);await R(['大隈さんのほうが、落ち着いてました','大隈さん','あ、うどんのびるんで'][c],'calm');if(c==2)await U('のびるの、わたしのなんだけど','angry');
    const b=PIN('abura',341,1419,1.6);await sec(.4);await AS('あ');await U('大隈さんにセミとまってる',{ge:'point'});await R('網かまえてるよ','shock');await U('え、大隈さんに？');await R('退学じゃない？','serious');await catchN(any,1,'大隈さんのセミを、そっととる');await AS('セーフ');await U('なにが');
    front();await AS('大隈さん、ありがとうございました');await R('コンビなんだ','smile');await catchN(any,2,'虫を2匹とる');await U('ねえ、いま、ちょっと笑ってなかった？');await R('だれが');await U('大隈さん','serious');await R('こわいこわい','shock');
    await done(1,'参加者　1人（大隈さんを入れて2人）\n備考　怒られてない')};
  // ================= 3
  C[2]=async()=>{A.setT('noon');start(405,503,2.2);band.play('walk');gear('hito',false);await card('ぼくらの話 3','インタビュー調査法');for(const q of[['abura',350,512,9],['min',375,508,10],['kana',395,512,9],['kama',402,508,6]])PIN(...q);
    await catchN(any,2,'101号館の裏で、2匹とる');const h=bring('hito',P.x>A.wx(380)?372:392,506);h.look=P;A.talk.mark(h,'！');await K.S.find('呼ばれているほうへ行く','すいませーん',h);
    await HI('何してるんですか');let c=await K.S.pick(['虫取りです','仕事です','逆に、何に見えます？']);await AS(['虫取りです','仕事です','逆に、何に見えます？'][c]);await HI(['ですよね','え、時給いくらですか','就活、だめだった人'][c],c==1?'shock':'calm');
    await HI('インタビュー調査法の課題で、変な人に話を聞かないといけなくて');await AS('変な人って言いました？');await HI('言ってないです','serious');await HI('いつからやってるんですか',{ge:'think'});await AS('6月28日');await HI('きっかけは');await AS('網が売ってた');await HI('ほかには');await AS('いや、売ってたから');await HI('これ、レポート2000字いけるかな……','sad');
    await AS('持ってみます？');gear('hito',true);cast.get('hito').m.straw.visible=false;await HI('え、いいです、虫むりなんで','shock');await HI('……意外と軽い');await sec(.5);A.se('smash');A.burst(h.x,h.y+1.3,h.z,.8);await HI('とれた！　え、どうしよう！　これどうするんですか！',{kind:'shout',face:'shock'});await AS('かご、かご');await HI('かごどこ！！',{kind:'shout',face:'shock'});
    await fade(()=>{A.unpin();start(330,1424,1.2);queue();bring('hito',326,1423).look=P;front()});A.toast('次の週','',1500);await AS('あれ、課題は？');await HI('出しました','calm');await AS('じゃあ、なんで帽子かぶってるんですか');gear('hito',true);await HI('再提出で','shy');follow('hito');await U('ふえてる','shock');await R('グループワークになった');await catchN(any,2,'ふたりで、2匹とる');
    await done(2,'参加者　2人\n備考　1人は再提出')};
  // ================= 4
  C[3]=async()=>{A.setT('noon');start(341,1425,0);band.play('march');kit('hito','ryoma','tsuka','daito','kouki');for(const id of['ryoma','tsuka','daito','kouki'])gear(id,false);const r=bring('ryoma',349,1422),t=bring('tsuka',318,1424),d=bring('daito',300,1421);await card('ぼくらの話 4','そろった');
    await K.S.find('りょうまに会う','あさとー',r);await RY('それ、なに');await AS('網');await RY('見ればわかる。なんで持ってんの');await AS('買った');await RY('だからなんで');await AS('りょうまのもあるよ');await RY('なんであんの','shock');gear('ryoma',true);A.se('stamp');A.toast('副隊長　りょうま','聞いてない',1900);await RY('え、いま、なんか決まった？');follow('ryoma');
    await K.S.find('つかけんに会う','うわ、ほんとにやってる',t);await AS('つかけん、軍師やって');await TS('軍師ってなにすんの','grin');await AS('作戦たてる');await TS('じゃあ、食堂の前で待つ',{ge:'think'});await AS('なんで？');await TS('おなかすいたから','calm');await AS('採用');await TS('いいんだ','shock');gear('tsuka',true);A.se('stamp');A.toast('軍師　つかけん','作戦：食堂の前で待つ',1900);follow('ryoma','tsuka');
    queue();await U('金髪の人、入ったね');await R('虫、寄ってきそう');await U('あ、帽子でかくした','shock');
    PIN('ageha',312,1424,3);await K.S.find('だいとに会う','とってきます！！',d);A.scatter();await walk('daito',[[312,1425],[324,1425.5],[313,1423.5]],6.6);await DA('チョウ、思ったより速いです！！');await RY('手ぶらじゃん');await DA('網、忘れました！！');await RY('スポ科、こういう人ばっかりだと思われるから、やめて','sad');gear('daito',true);A.se('stamp');A.toast('特攻隊長　だいと','足は速い',1900);follow('ryoma','tsuka','daito');
    const o=beside('kouki',3,Math.PI);A.talk.mark(o,'！');await KO('はじめまして！！　t;Mのこうきです！！',{ge:'cheer'});await RY('昨日もいたじゃん、練習','calm');await KO('あらためて！！');await KO('自分、なにやればいいですか！！');await AS('とりあえず、水飲んで');await KO('はい！！');gear('kouki',true);A.se('stamp');A.toast('こうき','水を飲む係',1900);follow('ryoma','tsuka','daito','kouki');
    front();await catchN(any,3,'みんなで、3匹とる');await KO('飲みました！！');await TS('まだ飲んでたの？','shock');
    await done(3,'参加者　6人\n備考　こうき、水飲みすぎ')};
  // ================= 5: t;M (no insects on the court)
  C[4]=async()=>{A.setT('morn');start(501,389,.24);band.play('walk');const L=['ryoma','tsuka','kouki'];L.forEach((id,i)=>{gear(id,false);bring(id,[504,498,507][i],[394,394,391][i]).look=P});await card('ぼくらの話 5','ラケットは');
    await RY('あさと、ラケットは？');await AS('これ');await RY('網じゃん');await TS('テニスコートに網持ってきた人、はじめて見た','grin');const c=await K.S.pick(['ネットがいるって聞いて','ガット張りかえた','打てる打てる']);await AS(['ネットがいるって聞いて','ガット張りかえた','打てる打てる'][c]);await (c==0?TS('ネットはあるよ。真ん中に',{ge:'point'}):c==1?RY('張りかえすぎ'):KO('見たいです！！'));
    await RY('とりあえず、球ひろって');const it=[[497,396],[508,398],[503,402],[496,403]].map(q=>item(...q,'テニスボール',0xd8ee4a,.2));goal('ボールを4つ、ひろう');await until(()=>{const n=it.filter(o=>o.got).length;sub(`${n} / 4`);return n==4});goal('');for(const id of L)cast.get(id).look=P;
    await KO('いきます！！　サーブ！！',{ge:'cheer'});A.se('smash');await sec(.7);A.se('got');A.burst(P.x,P.y+1.6,P.z,.7);await sec(.6);await RY('いま、とった？','shock');await AS('とった');await TS('テニスって、とったらだめなんだよ','calm');await KO('すごいです！！');await RY('すごくない','serious');await KO('もう1球！！');await RY('とるから、だめ');
    await TS('あ、12時10分','shock');await AS('集合！');await RY('ここにいるじゃん、全員');await AS('走れ！');
    await fade(()=>{A.setT('noon');start(352,1390,2.9);L.forEach((id,i)=>{gear(id,id!='tsuka');bring(id,[354,350,356][i],[1386,1385,1383][i])});cast.get('tsuka').m.straw.visible=true;follow('kouki','ryoma','tsuka')});band.play('march');await reach('大隈像の前まで走る',341,1424,3.5);queue(346,1427.5);
    await KO('12時20分、ぴったりです！！');await RY('つかけん、網は？');await TS('ラケット持ってきちゃった','sad');await U('今日、1人ちがう');await R('バドミントンじゃない？','calm');front();await catchN(any,2,'虫を2匹とる');await TS('ラケットって、虫とれないね');await AS('ガット張りかえたら？');
    await done(4,'参加者　4人\n備考　網3、ラケット1')};
  // ================= 6
  C[5]=async()=>{A.setT('eve');start(341,1425,0);band.play('dusk');const L=['ryoma','tsuka','kouki'];kit(...L);gear('iin',false);L.forEach((id,i)=>{bring(id,[345,337,349][i],1421.8).look=P});await card('ぼくらの話 6','売らない');
    const w=bring('iin',330,1425);w.look=P;A.talk.mark(w,'！');await say('iin','ねえ、とこ祭の看板はこぶの手伝って','sad');await RY('何枚？');await say('iin','ぜんぶ','calm');await RY('枚数で言って');await KO('やります！！');await RY('枚数聞いてからにして','sad');follow(...L,'iin');
    const it=[[326,1424,'とこ祭の看板'],[312,1425,'とこ祭の看板　2枚目'],[352,1412,'段ボール（なぞ）']].map(q=>item(q[0],q[1],q[2],0xffb24a,.5));goal('荷物を3つ、集める');await until(()=>{const n=it.filter(o=>o.got).length;sub(`${n} / 3`);return n==3});
    await say('iin','網、置いてきたら？');const c=await K.S.pick(['これがないと、手がさびしい','看板のほうを置いていく','なにかいるかもしれない']);await AS(['これがないと、手がさびしい','看板のほうを置いていく','なにかいるかもしれない'][c]);await say('iin',['いま、両手ふさがってるけど','運んで','とこ祭に？'][c],c==1?'angry':'def');
    await reach('荷物を、坂の上へ運ぶ',362,1360,4);const q=queue(365,1354);await U('看板の人たち、網持ってない？');await R('里山保全論の出店じゃない？',{ge:'think'});await U('なに売るの');await R('カブトムシ？');await U('買う','grin');await say('iin','売らないから！',{kind:'shout',face:'angry'});await AS('いくらまで出せます？');await say('iin','売らないから！！',{kind:'shout',face:'angry'});await KO('自分も、ほしいです！！');await RY('とりに行くほうだろ');
    await AS('うち、いつか、とこ祭よりでかくなるから','smile');await say('iin','いま何人？');await AS('7人');await say('iin','とこ祭、何人来ると思ってんの',{ge:'arms'});await AS('8人？');await say('iin','もういい。運んで','calm');await TS('9人じゃない？','grin');await say('iin','運んで！！',{kind:'shout',face:'angry'});
    await done(5,'参加者　5人　虫　0匹\n備考　売らない')};
  // ================= 7
  C[6]=async()=>{A.setT('eve');start(341,1425,0);band.play('dusk');const L=['ryoma','tsuka','kouki'];kit(...L);L.forEach((id,i)=>{bring(id,[345,337,349][i],1421.8).look=P});await card('ぼくらの話 7','送別会');
    await RY('だいとから連絡きた？');await TS('こない。海外着いたのかな');await KO('写真なら1枚きました！！');await RY('見せて');await KO('空です！！');await RY('どこの？');await KO('空です！！');await RY('うん、もういいや','calm');follow(...L);for(const q of[['tsuku',313,1420,6],['abura',326,1421,5],['nii',330,1424,6]])PIN(...q);await catchN(any,2,'だいとのぶんも、2匹とる');
    await TS('ぼく、来年いないかも','calm');await RY('え、なんで','shock');await TS('文キャン行きたくて。転部');await KO('虫取りは！？');await TS('アカペラもっとやりたいんだよね、本キャンで');await KO('虫取りは！？');await TS('いま、しゃべってるから','sad');await RY('昼休み、来れなくなるじゃん','sad');await TS('そう。それが、ふつうに、さみしい','shy');
    const c=await K.S.pick(['文キャンにも、虫いる？','セミとハモればいいじゃん','帽子は返して']);await AS(['文キャンにも、虫いる？','セミとハモればいいじゃん','帽子は返して'][c]);await TS(['知らないけど、たぶん、だれもとってない','やったことある。セミ、主旋律とってくる','ひどくない？'][c],'grin');
    await TS('だから、いるうちは毎日来るよ','smile');await RY('毎日は来てないじゃん');await TS('え、来てるよ');await RY('先週、寝てたじゃん','calm');await TS('じゃあ、起きてるうちは来る','grin');
    await KO('送別会しましょう！！');await TS('まだいるって');await KO('色紙、書きました！！',{ge:'give'});await TS('早いって','shock');await sec(.5);await TS('1人だけ「さようなら」って書いてる');await RY('こうき');await KO('はい！！');
    cast.get('tsuka').look=null;const go=walk('tsuka',[[350,1412],[358,1392],[361,1370]],1.5);await sec(3.2);await KO('さようならーー！！',{ge:'wave'});await RY('明日もいるよ','calm');await say('tsuka','まだいるってー！',{kind:'shout'});
    await done(6,'参加者　4人\n備考　送別会（早い）')};
  // ================= 8
  C[7]=async()=>{A.setT('noon');start(341,1425,0);band.play('march');const L=['ryoma','kouki','hito'];kit(...L,'tsuka','daito');gear('fresh',false);L.forEach((id,i)=>{bring(id,[345,349,333][i],1421.8).look=P});await card('ぼくらの話 8','春');
    await AS('集合ー');await KO('はい！！');const t=bring('tsuka',337,1421.8);t.look=P;await TS('ごめん、寝てた','calm');await RY('起きてるうちは来るんじゃなかったの');await TS('だから、起きたから来た','grin');await RY('だいとは？');await KO('昨日、写真きました！！');await RY('見せて');await KO('空です！！');await RY('もう空はいいって','calm');await HI('この空、ここじゃないですか？',{ge:'point'});await RY('え','shock');
    const d=bring('daito',352,1398);d.look=P;await walk('daito',[[349,1410],[344,1424.5]],6.6);await DA('ただいま戻りました！！');await RY('いるじゃん','shock');await DA('昨日からいました！！');await RY('連絡してよ');await DA('写真、送りました！！');await TS('空じゃん');follow('ryoma','tsuka','kouki','daito','hito');
    queue();front();await reach('食堂の前へ行く',326,1424,4);await U('1人、すごい日焼けしてる');await R('森林科学野外実習じゃない？','calm');await U('どこの森林','shock');await catchN(any,2,'虫を2匹とる');
    const s=bring('fresh',340,1427);await K.S.find('新入生に話しかける','あの、すいません',s);await say('fresh','サークル、さがしてて','shy');await RY('ここ以外にも、いっぱいあるよ','calm');await TS('正直だな','grin');await say('fresh','ここって、なにするんですか');const c=await K.S.pick(['虫取り','昼休みをつぶす','やってみる？']);await AS(['虫取り','昼休みをつぶす','やってみる？'][c]);await say('fresh',['え、それだけですか','え、だけですか','いや、虫はちょっと'][c],'shock');await HI('わたしも、虫むりだよ','smile');
    await say('fresh','友だち、できますか','shy');await TS('ぼくは、できたよ','smile');await RY('え、だれ');await TS('りょうま','calm');await RY('急にやめて','shy');await KO('自分は、毎日います！！');await RY('こわがってるから','calm');await say('fresh','じゃあ、今日だけ','smile');await RY('みんな、そう言ってた','smile');
    const it=item(341,1423,'麦わら帽子と、網',0xffd75e,.5);goal('大隈像の前の、帽子と網をとる');await until(()=>it.got);goal('');await fade(()=>{A.unpin();start(341,1425,0);['ryoma','tsuka','kouki','daito','hito'].forEach((id,i)=>{bring(id,[345,337,349,353,333][i],1421.8).look=P});bring('fresh',341,1421.8).look=P;gear('fresh',true);queue(334,1427.6)});A.se('stamp');
    await U('また人ふえてる');await R('あれ、単位出ないんだよ');await U('出ないのに、あんないるの？','shock');await R('行く？','smile');await U('うどん、のびる');await R('もう食べたじゃん','calm');await U('……見学だけ','shy');await walk('toorib',[[338,1424.6]],1.5);await U('すいません、見学だけ');await RY('みんな、そう言ってた','smile');await AS('集合ー');await KO('全員います！！',{ge:'cheer'});
    await done(7,'参加者　9人\n備考　2人は見学')};
  // ================= 9: bigger than the festival
  C[8]=async()=>{A.setT('noon');start(361,1352,.1);band.play('walk');const L=['ryoma','tsuka','kouki'];kit(...L,'daito','hito','fresh','iin');const[cx,cz]=W(341,1422.6),m=mass(A,cx,cz);m.g.visible=false;K.S.extra=m.g;K.scene.add(m.g);K.S.quiet=true;A.alone(true);until(dt=>{m.tick(dt,A.cam3());return false});
    bring('ryoma',364,1349).look=P;bring('tsuka',358,1348).look=P;await card('ぼくらの話 9','超えた');A.toast('何年かあと','とこ祭の日',1900);
    await RY('今日、静かじゃない？');await TS('とこ祭なのにね');await RY('屋台も、だれもいないし');await TS('おなかすいたのに','sad');follow('ryoma','tsuka');
    await reach('大隈像の前へ行く',341,1424.5,5);const F=[-.9,-.436],at=(f,q)=>[P.x+F[0]*f-F[1]*q,P.z+F[1]*f+F[0]*q],turn=()=>{P.h=Math.atan2(...F);view.yaw=P.h+Math.PI};await fade(()=>{start(341,1422.2,0);turn();m.g.visible=true;[['ryoma',1.3],['tsuka',-1.3],['daito',2.5],['hito',-2.5]].forEach(([id,q])=>{const a=at(-.3,q),o=bring(id,341,1422.2);o.x=a[0];o.z=a[1];o.h=P.h;o.look=null})});
    // the first morning again, seen from above
    const y0=P.y;let u=0,front1=true;K.S.cam=c=>{if(front1){const a=at(2.5,-.5),b=at(0,0);if(c.fov!=46){c.fov=46;c.updateProjectionMatrix()}c.position.set(a[0],y0+1.35,a[1]);c.lookAt(b[0],y0+1.45,b[1]);return}const k=Math.min(1,u),e=k*k*(3-2*k);if(c.fov!=62){c.fov=62;c.updateProjectionMatrix()}const a=at(-3.3-e*4.7,.5*(1-e)),b=at(1+e*7,0);c.position.set(a[0],y0+1.9+e*5.6,a[1]);c.lookAt(b[0],y0+1.45-e*1.2,b[1])};A.lock=true;band.play('');
    await sec(1.1);A.talk.chat(A.me,'集合ー',1.8);await sec(2.6);front1=false;m.jump(P.x,P.z);A.se('clap');band.cheer();until(dt=>(u+=dt/3.4)>=1);await sec(.5);A.talk.chat({head3:()=>({x:at(5,0)[0],y:y0+2.6,z:at(5,0)[1],clone(){return this}}),name:'みんな',x:P.x,y:y0,z:P.z+5},'はーーーい！！！！',2.4);await sec(3.4);K.S.cam=null;A.lock=false;band.play('march');
    const w=bring('iin',338,1426);w.look=P;await say('iin','ねえ、とこ祭に、人がいないんだけど','sad');await AS('え、今日とこ祭？');await say('iin','屋台の人もいないんだけど');await RY('そこで網持ってる',{ge:'point'});await say('iin','ステージの人は！？',{kind:'shout',face:'shock'});await TS('さっき、こうきに水もらってた','calm');bring('kouki',346,1424).look=P;await KO('全員に配りました！！');
    await say('iin','何人いるの、これ','shock');await AS('8人？');await say('iin','数えて','angry');
    goal('せーので、網をふる');for(let i=0;i<3;i++){sub(`${i} / 3`);await until(()=>P.sw>0&&!A.busy());m.jump(P.x,P.z);A.se('clap');A.burst(P.x,P.y+1.8,P.z,1.2);A.talk.chat({head3:()=>({x:at(3,1)[0],y:y0+2.6,z:at(3,1)[1],clone(){return this}}),name:'みんな',x:P.x,y:y0,z:P.z+3},['せーの！','もう1回！','とれたーーー！！！'][i],1.6);await sec(1.1)}goal('');
    turn();A.unpin();for(let i=0;i<14;i++){const b=A.pin(['mon','shio','ageha','kuro'][i%4],P.x,P.z,0),a=i*.45,x=P.x+Math.sin(a)*(2+i*.4),z=P.z+Math.cos(a)*(2+i*.3);b.up=99;b.path=q=>[x+Math.sin(q*1.3+i)*(.5+q*.4),z+Math.cos(q*1.1+i)*(.5+q*.4),.8+q*(.8+(i%5)*.14)]}A.se('fresh');u=0;K.S.cam=c=>{const e=Math.min(1,u);if(c.fov!=62){c.fov=62;c.updateProjectionMatrix()}const a=at(-8,0),b=at(8,0);c.position.set(a[0],y0+7.5-e,a[1]);c.lookAt(b[0],y0+.3+e*4.5,b[1])};A.lock=true;until(dt=>(u+=dt/3)>=1);await sec(3.6);K.S.cam=null;A.lock=false;
    const s=beside('daito',2.4,.7);s.look=P;await DA('すいません！！　行方不明の人が出ました！！');await RY('だれ');await DA('自分です！！');await RY('いるじゃん','calm');
    beside('fresh',2,-.9).look=P;await say('fresh','「今日だけ」って言って、もう3年です','smile');await HI('わたし、まだ再提出','calm');
    beside('iin',2,.3).look=P;await say('iin','数えてきた');await AS('何人だった？');await say('iin','とこ祭が、8人','sad');await AS('勝った？');await say('iin','8人とも、実行委員','angry');await TS('手伝いに行く？','smile');await AS('行くか。全員で');await say('iin','全員で来たら、またこっちが0人になるでしょ','def');await RY('それ、もう、とこ祭じゃん','smile');
    await fade(()=>{queue(344,1426.4);cast.get('toorib').look=cast.get('tooric').look=P});await U('ねえ、あれ、単位出るようになったらしいよ');await R('え','shock');await U('来年から');await R('じゃあ、行くのやめる','calm');await U('わかる','calm');
    await done(8,'参加者　数えてない\n備考　とこ祭、8人')};
  return C}
