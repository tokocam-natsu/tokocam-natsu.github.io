import {person} from './person.js';

export const CAST={
  mio:{name:'ミオ',age:20,role:'Human sciences, year 2',height:1.62,build:.93,jaw:.95,eyeTilt:2.4,mouthWidth:16,
    skin:'#f8c7a8',hair:'bob',hairColor:'#292333',hat:'bucket',glasses:true,
    top:'open',topColor:'#a4cbe1',bottom:'wide',bottomColor:'#343445',bag:'recorder',
    expression:{brow:.18,smile:-.12,look:[.18,0]}},
  ken:{name:'ケン',age:20,role:'Sports sciences, year 2',height:1.81,build:1.1,headScale:.95,jaw:1.1,eyeTilt:1,browWeight:1.36,mouthWidth:21,
    skin:'#d59165',hair:'crop',hairColor:'#281f23',width:1.04,eyeSize:.94,
    top:'track',topColor:'#b71d3c',bottom:'shorts',bottomColor:'#25232c',
    expression:{smile:.92,brow:.24}},
  natsu:{name:'ナツ',age:22,role:'Year 4',height:1.68,build:.95,
    skin:'#efb48e',hair:'pony',hairColor:'#49302b',eyeY:72,eyeTilt:-.7,jaw:.92,browWeight:.85,backHat:true,
    top:'work',topColor:'#536e94',bottom:'ankle',bottomColor:'#d6be98',net:true,
    expression:{smile:.48,brow:-.35,look:[-.27,-.15]}},
  iwa:{name:'イワさん',age:62,role:'School bus driver',height:1.71,build:1.04,headScale:.95,
    skin:'#deaa84',hair:'crop',hairColor:'#999593',width:1.07,eyeTilt:-1,jaw:1.15,mouthWidth:21,eyeSize:.84,hat:'driver',
    top:'uniform',topColor:'#fffdfa',bottom:'straight',bottomColor:'#23324b',
    expression:{smile:.6,brow:-.25}},
  shin:{name:'新入生',age:19,role:'Incoming first year',height:1.69,build:.96,
    skin:'#f4bd9b',hair:'sweep',hairColor:'#523531',eyeSize:1.06,eyeTilt:.3,mouthWidth:16,
    top:'jacket',topColor:'#dbd9c4',bottom:'straight',bottomColor:'#495572',bag:'held',
    expression:{brow:-.82,smile:-.51,look:[.22,-.38]}},
  // the club (first names as the club asked for); looks are invented, they are nobody's likeness
  hito:{name:'通りがかりの人',age:19,height:1.6,build:.93,jaw:.94,skin:'#f6caaa',hair:'bob',hairColor:'#3a2924',hat:'straw',net:true,eyeTilt:1,
    top:'shirt',topColor:'#c9dcb4',bottom:'ankle',bottomColor:'#f1e8d2',expression:{smile:.3,brow:-.3}},
  toori:{name:'通りがかりの人',age:20,height:1.73,build:1,skin:'#e9ad87',hair:'sweep',hairColor:'#3a2924',hat:false,
    top:'open',topColor:'#8a9a86',bottom:'straight',bottomColor:'#3d4350',bag:'pack',expression:{smile:.5,brow:-.1}},
  toorib:{name:'通りがかりの人',age:20,height:1.61,build:.93,jaw:.94,skin:'#f6caaa',hair:'long',hairColor:'#332635',hat:'straw',net:true,
    top:'shirt',topColor:'#d8a0a4',bottom:'ankle',bottomColor:'#4a4d5c',bag:'pack',expression:{smile:.1,brow:.2}},
  tooric:{name:'通りがかりの人',age:20,height:1.75,build:1.02,skin:'#efbc98',hair:'crop',hairColor:'#3a2924',hat:'straw',net:true,
    top:'jacket',topColor:'#7d8a5e',bottom:'straight',bottomColor:'#2f333d',expression:{smile:.1,brow:-.6}},
  iin:{name:'実行委員の仲間',age:20,height:1.6,build:.94,jaw:.95,skin:'#f2bc97',hair:'pony',hairColor:'#51332b',hat:'straw',net:true,
    top:'shirt',topColor:'#e88a4a',bottom:'ankle',bottomColor:'#39465c',expression:{smile:.5,brow:-.3}},
  yaki:{name:'焼きそばの人',age:21,height:1.77,build:1.12,skin:'#d69a73',hair:'crop',hairColor:'#231e27',hat:'straw',net:true,
    top:'shirt',topColor:'#c43b34',bottom:'straight',bottomColor:'#2f333d',expression:{smile:.4,brow:-.2}},
  ko:{name:'ふうせんの子',age:6,height:1.12,build:.92,skin:'#f6caaa',hair:'bob',hairColor:'#3a2924',hat:'straw',net:true,eyeSize:1.15,
    top:'shirt',topColor:'#f0b64a',bottom:'ankle',bottomColor:'#4a6a9a',expression:{smile:-.1,brow:-.7}},
  haha:{name:'お母さん',age:36,height:1.6,build:.97,jaw:.95,skin:'#f2bc97',hair:'long',hairColor:'#51332b',hat:'straw',net:true,
    top:'shirt',topColor:'#8a9ac0',bottom:'ankle',bottomColor:'#e8e0cc',expression:{smile:.4,brow:-.3}},
  sensei:{name:'先生',age:52,height:1.72,build:1.05,skin:'#e9b48f',hair:'crop',hairColor:'#8d8a86',hat:'straw',net:true,
    top:'jacket',topColor:'#4c5a66',bottom:'straight',bottomColor:'#3a3f48',expression:{smile:.1,brow:-.2}},
  fresh:{name:'新入生',age:18,height:1.66,build:.95,skin:'#f4bd9b',hair:'sweep',hairColor:'#523531',hat:'straw',net:true,eyeSize:1.06,mouthWidth:16,
    top:'jacket',topColor:'#dbd9c4',bottom:'straight',bottomColor:'#495572',expression:{brow:-.6,smile:-.2}},
  ryoma:{name:'りょうま',age:20,height:1.74,build:.98,skin:'#efbc98',hair:'sweep',hairColor:'#231e27',hat:'straw',net:true,eyeTilt:.4,
    top:'shirt',topColor:'#e9e6f2',bottom:'straight',bottomColor:'#303855',bag:'pack',expression:{smile:.3,brow:.1}},
  tsuka:{name:'つかけん',age:20,height:1.71,build:.95,skin:'#f2bc97',hair:'sweep',hairColor:'#e2b95c',hat:'straw',net:true,eyeTilt:-.2,
    top:'open',topColor:'#5f86b8',bottom:'straight',bottomColor:'#3a3b46',expression:{smile:.6,brow:-.1}},
  daito:{name:'だいと',age:20,height:1.77,build:1.08,skin:'#cf9069',hair:'crop',hairColor:'#231e27',hat:'straw',net:true,jaw:1.08,width:1.03,
    top:'shirt',topColor:'#e0793a',bottom:'shorts',bottomColor:'#2a2a34',expression:{smile:.9,brow:.25}},
  kouki:{name:'こうき',age:19,height:1.69,build:1.02,skin:'#e9ad87',hair:'crop',hairColor:'#51332b',hat:'straw',net:true,eyeSize:1.06,
    top:'shirt',topColor:'#f0cf4a',bottom:'shorts',bottomColor:'#475462',bag:'pack',expression:{smile:1,brow:.3}}
};

export function castPerson(id){
  if(!Object.hasOwn(CAST,id))throw new RangeError('Unknown cast member '+id);
  return person({kind:id,hat:false,bag:false,net:false,...CAST[id]})
}
