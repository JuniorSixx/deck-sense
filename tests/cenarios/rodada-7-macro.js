const fs=require('fs'), path=require('path');
const el=()=>({style:{},classList:{toggle(){}},addEventListener(){},textContent:'',innerHTML:'',querySelector:()=>el(),querySelectorAll:()=>[],appendChild(){},getBoundingClientRect:()=>({})});
global.window=globalThis;global.addEventListener=()=>{};global.removeEventListener=()=>{};
global.document={createElement:()=>({...el(),attachShadow:()=>el()}),querySelector:()=>null,querySelectorAll:()=>[],body:el(),documentElement:el()};
global.getComputedStyle=()=>({fontFamily:''});
const store={};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]};
performance.getEntriesByType=()=>[];
eval(fs.readFileSync(path.join(__dirname,'..','.build','test.js'),'utf8'));
const {S}=window.__DA_TEST();
for(const c of JSON.parse(fs.readFileSync(path.join(__dirname,'..','cards.json'),'utf8'))) S.byCode.set(+c.id,c);
const C=c=>S.byCode.get(c);
const H=(arr)=>arr.map(c=>({code:c,atk:+C(c).atk,def:+C(c).def,level:+C(c).level}));
const show=(t)=>{console.log('\n### '+t);console.log(window.__DA_SUG(S.state).join('\n'));};
S.me=1;S.meConfirmed=true;S.turn=6;S.turnPlayer=0;S.duel={};S.phase=4;S.attackedSeqs=new Set();
const DECK=[24068492,24068492,27053506,27053506,36468556,62279055,67095270,29843091,91623717,83968380,37576645,98444741,30461781,12607053,36361633,19665973,3657444,73915051,26202165,9748752,33508719,31305911];
const SZ=(code,faceup=false)=>({code,known:true,faceup});
const M=(code,atk,atkPos=true,faceup=true)=>({code,known:true,faceup,atkPos,atk,def:+C(code).def||1000,seq:0});
const base=(myLp,oppLp,oppHand,oppMons,myMons,mySpells,hand=[])=>({players:[
  {lp:oppLp,handSize:oppHand,monsters:[...oppMons.map((m,i)=>m&&({...m,seq:i})),...Array(5-oppMons.length).fill(null)],spells:[SZ(0),null,null,null,null],grave:[],removed:[]},
  {lp:myLp,monsters:[...myMons.map((m,i)=>m&&({...m,seq:i})),...Array(5-myMons.length).fill(null)],spells:mySpells.concat(Array(5-mySpells.length).fill(null)),grave:[],removed:[],hand:H(hand),deck:DECK}
]});
const ch=(items)=>({type:16,player:1,selects:items.map(c=>typeof c==='number'?{code:c,location:8}:c)});

// 1) Ojama Trio sozinho no fim do turno dele -> ativa pra travar zonas
S.turnPlayer=0;S.phase=512;S.chainLen=0;S.chainCodes=[];S.lastEvent=null;S.myAct=null;
S.state=base(7000,8000,3,[M(58820853,1800)],[],[SZ(29843091)]);
S.prompt=ch([29843091]);
show('1) Ojama Trio sozinho no fim do turno dele');

// 2) Secret Barrel com handSize=3 e 2 cartas no campo dele (1000 de dano) no fim do turno dele
S.turnPlayer=0;S.phase=512;S.chainLen=0;S.chainCodes=[];S.lastEvent=null;
S.state=base(7000,8000,3,[M(58820853,1800)],[],[SZ(27053506)]);
S.prompt=ch([27053506]);
show('2) Secret Barrel calcula mão + campo (1000) e usa no fim do turno dele');

// 3a) Threatening Roar contra ataque já declarado (sem outros atacantes) -> NÃO desperdiçar
S.turnPlayer=0;S.phase=8;S.chainLen=0;S.chainCodes=[];S.attackedSeqs=new Set();
S.state=base(6000,8000,2,[M(58820853,1800)],[],[SZ(36361633)]);
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null};
S.prompt=ch([36361633]);
show('3a) Threatening Roar em ataque já declarado (sem outro atacante): não para este golpe');

// 3b) Threatening Roar na Main 1 dele antes da Battle Phase com 2100 ATK -> ativar!
S.turnPlayer=0;S.phase=4;S.chainLen=0;S.chainCodes=[];S.lastEvent=null;
S.state=base(6000,8000,2,[M(9748752,2400)],[],[SZ(36361633)]);
S.prompt=ch([36361633]);
show('3b) Threatening Roar na Main 1 dele com 2400 ATK: ativar antes da Battle Phase');

// 3c) Waboku contra ataque de 1200 quando LP cairia a 2800 -> ativar
S.turnPlayer=0;S.phase=8;S.chainLen=0;S.chainCodes=[];
S.state=base(4000,8000,2,[M(58820853,1200)],[],[SZ(12607053)]);
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null};
S.prompt=ch([12607053]);
show('3c) Waboku contra ataque de 1200 que derrubaria LP pra 2800');

// 4a) Cyber Valley com 2 entradas em activates (desc bom + desc prejudicial) -> identifica 1ª opção e descarta 2ª
S.turnPlayer=1;S.phase=4;S.chainLen=0;S.chainCodes=[];S.lastEvent=null;
S.state=base(8000,8000,3,[M(70902743,3000)],[M(3657444,0,true,true),M(19665973,0,false,true)],[]);
S.prompt={type:11,player:1,summons:[],special_summons:[],monster_sets:[],activates:[
  {code:3657444,location:4,description:3657444*16+1},
  {code:3657444,location:4,description:3657444*16+2}
],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true};
show('4a) Cyber Valley com 2 descrições: aponta 1ª opção exata e descarta efeito prejudicial');

// 4b) Cyber Valley + Battle Fader com 1200 LP contra 4700 ATK -> NÃO esvaziar o campo
S.state=base(1200,8000,2,[M(70902743,3000),M(58820853,1700)],[M(3657444,0,true,true),M(19665973,0,false,true)],[]);
S.prompt={type:11,player:1,summons:[],special_summons:[],monster_sets:[],activates:[
  {code:3657444,location:4,description:3657444*16+1},
  {code:3657444,location:4,description:3657444*16+2}
],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true};
show('4b) Cyber Valley + Battle Fader com 1200 LP vs 4700 ATK: proibido deixar campo vazio');

// 4c) SEL_OPTION com descrições do ocgcore (Poison of the Old Man + Cyber Valley)
S.myAct=8842266;S.state=base(6500,2500,2,[M(58820853,1800)],[],[SZ(8842266)]);
S.prompt={type:14,player:1,options:[8842266*16+0,8842266*16+1]};
show('4c) SEL_OPTION Poison of the Old Man com desc do ocgcore -> 2ª opção');
S.myAct=3657444;
S.prompt={type:14,player:1,options:[3657444*16+1,3657444*16+2]};
show('4d) SEL_OPTION Cyber Valley com desc do ocgcore -> 1ª opção e alerta sobre 2ª');
S.myAct=null;

// 5) Dimension Wall contra ataque de 200 -> segurar (safetyFilter + chainBurnAdvice)
S.turnPlayer=0;S.phase=8;S.chainLen=0;S.chainCodes=[];
S.state=base(7500,8000,2,[M(19665973,200)],[],[SZ(67095270)]);
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null};
S.prompt=ch([67095270]);
show('5) Dimension Wall contra ataque de 200: segurar');

// 6) Scapegoat: Main própria -> baixar; fim do turno dele -> ativar; ataque direto -> ativar
S.turnPlayer=1;S.phase=4;S.lastEvent=null;
S.state=base(7000,8000,3,[M(58820853,1800)],[],[],[73915051]);
S.prompt={type:11,player:1,summons:[],special_summons:[],monster_sets:[],activates:[{code:73915051,location:2}],spell_sets:[{code:73915051,location:2}],pos_changes:[],to_bp:true,to_ep:true};
show('6a) Scapegoat na Main própria: baixar e guardar');

S.turnPlayer=0;S.phase=512;S.lastEvent=null;
S.state=base(7000,8000,3,[M(58820853,1800)],[],[SZ(73915051)]);
S.prompt=ch([73915051]);
show('6b) Scapegoat no fim do turno dele com 4 zonas livres: ativar');

S.turnPlayer=0;S.phase=8;
S.state=base(5000,8000,2,[M(58820853,1800)],[],[SZ(73915051)]);
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null};
S.prompt=ch([73915051]);
show('6c) Scapegoat contra ataque direto: ativar pra botar 4 escudos');

// 7) Sangan no Chain Burn: baixar em defesa; busca no deck por papel (Battle Fader vs Morphing Jar)
S.turnPlayer=1;S.phase=4;S.lastEvent=null;
S.state=base(7000,8000,3,[],[],[],[26202165]);
S.prompt={type:11,player:1,summons:[{code:26202165,sequence:0}],special_summons:[],monster_sets:[{code:26202165,sequence:0}],activates:[],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true};
show('7a) Sangan no Chain Burn: baixar em defesa');

S.myAct=26202165;
S.state=base(1500,6000,2,[M(70902743,3000)],[],[],[24068492]);
S.prompt={type:15,player:1,min:1,max:1,cards:[
  {code:19665973,controller:1,location:1,sequence:0},
  {code:3657444,controller:1,location:1,sequence:1},
  {code:31305911,controller:1,location:1,sequence:2},
  {code:33508719,controller:1,location:1,sequence:3}
]};
show('7b) Sangan buscando do deck com LP crítico (1500 vs 3000): busca Battle Fader');

S.state=base(7500,6000,3,[M(58820853,1800)],[M(31305911,300,false,true)],[],[]);
S.prompt={type:15,player:1,min:1,max:1,cards:[
  {code:19665973,controller:1,location:1,sequence:0},
  {code:3657444,controller:1,location:1,sequence:1},
  {code:33508719,controller:1,location:1,sequence:2}
]};
show('7c) Sangan buscando do deck com mão vazia e LP seguro: busca Morphing Jar');
S.myAct=null;

// 8) Caius: tributo prefere Sangan e protege Marshmallon; alvo prioriza Jinzo ou DARK letal
S.turnPlayer=1;S.phase=4;S.myAct=9748752;
S.state=base(7000,6000,2,[M(77585513,2400)],[M(31305911,300,false,true),M(26202165,1000,false,true)],[],[9748752]);
S.prompt={type:20,player:1,min:1,max:1,cards:[
  {code:31305911,controller:1,location:4,sequence:0},
  {code:26202165,controller:1,location:4,sequence:1}
]};
show('8a) Tributo pro Caius: prefere Sangan e preserva Marshmallon');

S.state=base(7000,1000,2,[M(77585513,2400),M(26202165,1000)],[M(9748752,2400,true,true)],[]);
S.prompt={type:15,player:1,min:1,max:1,cards:[
  {code:77585513,controller:0,location:4,sequence:0},
  {code:26202165,controller:0,location:4,sequence:1}
]};
show('8b) Alvo do Caius com 1000 LP no oponente: Jinzo ou DARK letal');
S.myAct=null;

// 9) Snapshot seguro: não vaza mão, deck nem carta virada do oponente
S.turnPlayer=0;S.phase=512;S.lastEvent=null;
S.state={players:[
  {lp:8000,handSize:2,hand:[{code:44095762},{code:5318639}],deck:[1,2,3],monsters:[{code:58820853,known:true,faceup:true,atkPos:true,atk:1800,def:1000,seq:0},null,null,null,null],spells:[{code:44095762,known:true,faceup:false,seq:0},null,null,null,null],grave:[],removed:[]},
  {lp:7000,handSize:1,hand:H([19665973]),deck:DECK,monsters:[null,null,null,null,null],spells:[SZ(29843091),null,null,null,null],grave:[],removed:[]}
]};
S.prompt=ch([29843091]);
const snap=window.__DA_SNAP(S.state,S.prompt);
const oppSnap=snap.state.players[0];
console.log('\n### 9) Snapshot sanitizado (privacidade)');
console.log('opp.hand ausente:', !('hand' in oppSnap), '| opp.deck ausente:', !('deck' in oppSnap), '| opp.handSize:', oppSnap.handSize, '| opp.spell virada code:', oppSnap.spells[0].code, 'known:', oppSnap.spells[0].known);

process.exit(0);
