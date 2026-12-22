const fs=require('fs');
const el=()=>({style:{},classList:{toggle(){}},addEventListener(){},textContent:'',innerHTML:'',querySelector:()=>el(),querySelectorAll:()=>[],appendChild(){},getBoundingClientRect:()=>({})});
global.window=globalThis;global.addEventListener=()=>{};global.removeEventListener=()=>{};
global.document={createElement:()=>({...el(),attachShadow:()=>el()}),querySelector:()=>null,querySelectorAll:()=>[],body:el(),documentElement:el()};
global.getComputedStyle=()=>({fontFamily:''});
const store={};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
performance.getEntriesByType=()=>[];
eval(fs.readFileSync(require('path').join(__dirname,'..','.build','test.js'),'utf8'));
const {S}=window.__DA_TEST();
for(const c of JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','cards.json'),'utf8'))) S.byCode.set(+c.id,c);
const C=c=>S.byCode.get(c);
const H=(arr)=>arr.map(c=>({code:c,atk:+C(c).atk,def:+C(c).def,level:+C(c).level}));
const ev=(code,p,fromGrave=false)=>({kind:'activate',player:p,fromGrave,card:{code,nameEn:C(code).name,name:C(code).name,textEn:C(code).desc,type:+C(code).type}});
const show=(t)=>{console.log('\n### '+t);console.log(window.__DA_SUG(S.state).join('\n'));};
S.me=1;S.meConfirmed=true;S.turn=6;S.turnPlayer=0;S.duel={};S.phase=4;
const DECK=[24068492,24068492,27053506,27053506,36468556,62279055,67095270,29843091,91623717,83968380,37576645,98444741,30461781,12607053,36361633,19665973,3657444,8842266];
const SZ=(code,faceup=false)=>({code,known:true,faceup});
const M=(code,atk,atkPos=true,faceup=true)=>({code,known:true,faceup,atkPos,atk,def:+C(code).def||1000,seq:0});
const base=(myLp,oppLp,oppHand,oppMons,myMons,mySpells,hand=[])=>({players:[
  {lp:oppLp,handSize:oppHand,monsters:[...oppMons.map((m,i)=>m&&({...m,seq:i})),...Array(5-oppMons.length).fill(null)],spells:[SZ(0),null,null,null,null],grave:[],removed:[]},
  {lp:myLp,monsters:[...myMons.map((m,i)=>m&&({...m,seq:i})),...Array(5-myMons.length).fill(null)],spells:mySpells.concat(Array(5-mySpells.length).fill(null)),grave:[],removed:[],hand:H(hand),deck:DECK}
]});
const ch=(codes)=>({type:16,player:1,selects:codes.map(c=>({code:c,location:8}))});

// 1) Poison of the Old Man: LP baixo / ataque letal -> ganhar LP; LP alto -> dano (incluindo SEL_OPTION)
S.state=base(1500,6000,2,[M(58820853,1800)],[],[SZ(8842266)]);
S.chainLen=0;S.chainCodes=[];S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null};S.turnPlayer=0;S.phase=8;
S.prompt=ch([8842266]);
show('1a) Poison of the Old Man: ataque letal -> ganhar 1200 LP');

S.myAct=8842266;S.prompt={type:14,player:1,options:[1,2]};
show('1b) Poison of the Old Man (SEL_OPTION): LP baixo -> ganhar LP');

S.state=base(6500,2500,2,[M(58820853,1800)],[],[SZ(8842266)]);
S.lastEvent=null;S.prompt={type:14,player:1,options:[1,2]};
show('1c) Poison of the Old Man (SEL_OPTION): LP seguro -> causar 800 de dano');
S.myAct=null;

// 2) Morphing Jar: virar baixando magias antes vs NÃO virar com mão cheia contra mão vazia dele
S.turnPlayer=1;S.phase=4;S.chainLen=0;S.chainCodes=[];S.lastEvent=null;
S.state=base(8000,8000,4,[M(58820853,1800)],[M(33508719,700,false,false)],[],[24068492,83968380]);
S.prompt={type:11,player:1,summons:[],special_summons:[],monster_sets:[],activates:[],spell_sets:[{code:24068492},{code:83968380}],pos_changes:[{code:33508719,sequence:0}],to_bp:true,to_ep:true};
show('2a) Morphing Jar: baixar armadilhas antes e virar');

S.state=base(8000,8000,1,[M(58820853,1800)],[M(33508719,700,false,false)],[],[19665973,31305911,3657444,26202165]);
S.prompt={type:11,player:1,summons:[{code:3657444,sequence:2}],special_summons:[],monster_sets:[{code:31305911,sequence:1}],activates:[],spell_sets:[],pos_changes:[{code:33508719,sequence:0}],to_bp:true,to_ep:true};
show('2b) Morphing Jar: mão cheia vs 1 carta dele -> NÃO virar');

// 3) Cyber Valley: invocar em ataque; 2º efeito banindo Battle Fader (comprar 2); NÃO banir Marshmallon; batalha
S.state=base(8000,8000,3,[M(70902743,3000)],[],[],[3657444]);
S.prompt={type:11,player:1,summons:[{code:3657444,sequence:0}],special_summons:[],monster_sets:[{code:3657444,sequence:0}],activates:[],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true};
show('3a) Cyber Valley: invocar em ataque (não baixar)');

S.state=base(8000,8000,3,[M(70902743,3000)],[M(3657444,0,true,true),M(19665973,0,false,true)],[]);
S.prompt={type:11,player:1,summons:[],special_summons:[],monster_sets:[],activates:[{code:3657444,location:4}],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true};
show('3b) Cyber Valley + Battle Fader em campo: banir os dois pra comprar 2');

S.state=base(8000,8000,3,[M(70902743,3000)],[M(3657444,0,true,true),M(31305911,300,false,true)],[]);
S.prompt={type:11,player:1,summons:[],special_summons:[],monster_sets:[],activates:[{code:3657444,location:4}],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true};
show('3c) Cyber Valley + Marshmallon em campo: NÃO banir Marshmallon');

S.turnPlayer=0;S.phase=8;S.chainLen=0;S.chainCodes=[];
S.state=base(8000,8000,3,[M(58820853,1800)],[M(3657444,0,true,true)],[]);
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:{controller:1,sequence:0}};
S.prompt={type:16,player:1,selects:[{code:3657444,location:4}]};
show('3d) Cyber Valley atacado na batalha: banir, comprar 1 e encerrar Battle Phase');

// 4) Accumulated Fortune (elo 4+) baixada mas fora de raw no elo 1: entra no planejamento
S.turnPlayer=0;S.phase=512;S.chainLen=1;S.chainCodes=[5318639];S.lastEvent=ev(5318639,0);
S.state=base(8000,8000,3,[M(58820853,1800)],[],[SZ(83968380),SZ(37576645),SZ(98444741),SZ(91623717)]);
S.prompt=ch([83968380,37576645,91623717]); // Accumulated Fortune ainda fora de selects no elo 1!
show('4) Accumulated Fortune planejada antes de liberar (elo 4 + Chain Strike elo 5)');

// 5) Secret Barrel e Just Desserts: campo/mão rasos -> guardar (não torrar em MST)
S.turnPlayer=0;S.phase=4;S.chainLen=1;S.chainCodes=[5318639];S.lastEvent=ev(5318639,0);
S.state=base(8000,8000,1,[M(58820853,1800)],[],[SZ(24068492),SZ(27053506),SZ(91623717)]);
S.prompt=ch([24068492,27053506,91623717]);
show('5) Tufão dele com campo/mão rasos: NÃO torrar corrente');

// 6) Ordem quando ele responde no meio (elo 2, Jar of Greed já usado + 2ª cópia disponível)
S.turnPlayer=0;S.phase=512;S.chainLen=2;S.chainCodes=[83968380,5318639];S.lastEvent=ev(5318639,0);
S.state=base(8000,8000,4,[M(70902743,3000),M(58820853,1800)],[],[SZ(83968380),SZ(24068492),SZ(98444741),SZ(91623717)]);
S.prompt=ch([83968380,24068492,91623717]);
show('6) Ele responde no meio: não repetir Jar of Greed pra liberar Accumulated Fortune + Chain Strike');

// 7) Ceasefire + Ojama Trio juntos + Morphing Jar virado pra baixo
S.turnPlayer=0;S.phase=512;S.chainLen=0;S.chainCodes=[];S.lastEvent=null;
S.state=base(8000,8000,3,[M(58820853,1800)],[M(33508719,700,false,false)],[SZ(24068492),SZ(29843091),SZ(36468556)]);
S.prompt=ch([24068492,29843091,36468556]);
show('7a) Just Desserts + Ojama Trio (ordem LIFO) e Ceasefire cuidando do Morphing Jar virado');

S.state=base(8000,8000,3,[M(58820853,1800)],[],[SZ(29843091),SZ(36468556)]);
S.prompt=ch([29843091,36468556]);
show('7b) Ceasefire + Ojama Trio sozinhos: fichas não são Effect Monster (não soma)');

// 8) Battle Fader e Marshmallon na decisão de baixar monstro
S.turnPlayer=1;S.phase=4;S.chainLen=0;S.chainCodes=[];S.lastEvent=null;
S.state=base(8000,8000,3,[M(70902743,3000)],[],[],[19665973]);
S.prompt={type:11,player:1,summons:[{code:19665973,sequence:0}],special_summons:[],monster_sets:[{code:19665973,sequence:0}],activates:[],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true};
show('8a) Só Battle Fader na mão: NUNCA baixar/invocar em campo');

S.state=base(8000,8000,3,[M(70902743,3000)],[],[],[19665973,31305911,26202165]);
S.prompt={type:11,player:1,summons:[{code:19665973,sequence:0},{code:31305911,sequence:1},{code:26202165,sequence:2}],special_summons:[],monster_sets:[{code:19665973,sequence:0},{code:31305911,sequence:1},{code:26202165,sequence:2}],activates:[],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true};
show('8b) Marshmallon vs Sangan vs Battle Fader: baixar Marshmallon e guardar Battle Fader');

// 9) Contra Jinzo (trapLock): aviso do deck de queima + Lava Golem tributa Jinzo + sem Normal Summon no mesmo turno
S.turnPlayer=1;S.phase=4;S.chainLen=0;S.chainCodes=[];S.lastEvent=null;
S.state=base(8000,8000,3,[M(77585513,2400),M(58820853,1800)],[],[SZ(12607053),SZ(24068492)],[102380,31305911,27053506]);
S.prompt={type:11,player:1,summons:[{code:31305911,sequence:1}],special_summons:[{code:102380,location:2}],monster_sets:[{code:31305911,sequence:1}],activates:[],spell_sets:[{code:27053506}],pos_changes:[],to_bp:false,to_ep:true};
show('9) Contra Jinzo: Lava Golem tributa Jinzo (destrava armadilhas) e bloqueia Normal Summon no turno');

process.exit(0);
