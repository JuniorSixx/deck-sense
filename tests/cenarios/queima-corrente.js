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
const DECK=[24068492,24068492,27053506,27053506,36468556,62279055,67095270,29843091,91623717,83968380,37576645,98444741,30461781,12607053,36361633,19665973,3657444];
const SZ=(code,faceup=false)=>({code,known:true,faceup});
const M=(code,atk,atkPos=true)=>({code,known:true,faceup:true,atkPos,atk,def:1000,seq:0});
const base=(oppLp,oppMons,mySpells,hand=[])=>({players:[
  {lp:oppLp,handSize:3,monsters:[...oppMons.map((m,i)=>m&&({...m,seq:i})),...Array(5-oppMons.length).fill(null)],spells:[SZ(0),null,null,null,null],grave:[],removed:[]},
  {lp:8000,monsters:[null,null,null,null,null],spells:mySpells.concat(Array(5-mySpells.length).fill(null)),grave:[],removed:[],hand:H(hand),deck:DECK}
]});
const ch=(codes)=>({type:16,player:1,selects:codes.map(c=>({code:c,location:8}))});

// 1) ele ativa uma carta (elo 1): compra primeiro, corrente por último
S.state=base(8000,[M(70902743,3000),M(58820853,1800)],[SZ(83968380),SZ(37576645),SZ(91623717),SZ(24068492)]);
S.chainLen=1;S.lastEvent=ev(5318639,0);S.prompt=ch([83968380,37576645,91623717,24068492]);
show('elo 1 (Tufão dele): compra primeiro');

// 1b) Tempestade Pesada dele: tudo entra nesta corrente
S.lastEvent=ev(19613556,0);
show('Tempestade dele: usa tudo agora');

// 2) corrente já com 3 elos, só sobra o Ataque de Corrente
S.chainLen=3;S.lastEvent=ev(5318639,0);S.prompt=ch([91623717]);
show('elo 4: Ataque de Corrente');

// 3) letal: 2000 de LP, Apenas Sobremesas (2 monstros) + corrente
S.state=base(2000,[M(70902743,3000),M(58820853,1800)],[SZ(91623717),SZ(24068492),SZ(83968380)]);
S.chainLen=1;S.prompt=ch([91623717,24068492,83968380]);
show('queima letal');

// 4) ataque direto de 2400: Cilindro Mágico antes da Barreira e do Waboku
S.state=base(8000,[M(77585513,2400)],[SZ(62279055),SZ(67095270),SZ(12607053)]);
S.chainLen=0;S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null};S.turnPlayer=0;S.phase=8;
S.prompt=ch([62279055,67095270,12607053]);
show('ataque direto: Cilindro');

// 5) seu turno, ninguém ativou nada: guarde
S.state=base(8000,[M(58820853,1800)],[SZ(91623717),SZ(83968380),SZ(24068492)]);
S.chainLen=0;S.lastEvent=null;S.turnPlayer=1;S.phase=4;
S.prompt=ch([91623717,83968380,24068492]);
show('seu turno sem resposta: guardar');

// 6) seu turno, Main: armadilhas da mão vão todas pro campo; Lava Golem tira 2 monstros dele
S.state=base(8000,[M(70902743,3000),M(58820853,1800)],[SZ(12607053)],[102380,24068492,27053506,91623717,37576645]);
S.prompt={type:11,player:1,summons:[],special_summons:[{code:102380,location:2}],monster_sets:[],activates:[{code:12607053,location:8}],spell_sets:[{code:24068492},{code:27053506},{code:91623717},{code:37576645}],pos_changes:[],to_bp:false,to_ep:true};
show('Main: baixar tudo e Lava Golem');

// 7) seu turno, Main: a corrente armada já mata (1800 de LP)
S.state=base(1800,[M(70902743,3000),M(58820853,1800)],[SZ(91623717),SZ(24068492),SZ(83968380)]);
S.prompt={type:11,player:1,summons:[],special_summons:[],monster_sets:[],activates:[{code:91623717,location:8},{code:24068492,location:8},{code:83968380,location:8}],spell_sets:[],pos_changes:[],to_bp:false,to_ep:true};
show('Main: queima letal armada');
// 8) duelo contra Monarcas: fim do turno dele com dano baixado parado -> usa tudo (Ojama sozinho também)
S.state=base(8000,[M(70095154,2100)],[SZ(29843091),SZ(27053506),SZ(24068492)]);
S.chainLen=0;S.lastEvent=null;S.turnPlayer=0;S.phase=512;
S.prompt=ch([29843091,27053506,24068492]);
show('fim do turno dele: usa o dano parado');

// 9) ataque direto de 2100 com Waboku: segura (deck de queima não troca LP por nada)
S.state=base(8000,[M(70095154,2100)],[SZ(12607053),SZ(29843091)]);
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null};S.phase=8;
S.prompt=ch([12607053,29843091]);
show('ataque direto 2100: Waboku');
// 10) Cyber Valley sozinho em campo: nada de "destrói" e nada do efeito que só bane carta sua
S.state=base(8000,[M(70095154,2100)],[]);S.state.players[1].monsters[0]={code:3657444,known:true,faceup:true,atkPos:true,atk:0,def:0,seq:0};
S.lastEvent=null;S.turnPlayer=1;S.phase=4;
S.prompt={type:11,player:1,summons:[],special_summons:[],monster_sets:[],activates:[{code:3657444,location:4},{code:3657444,location:4}],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true};
show('Cyber Valley sozinho');

// 11) Cyber Valley + Battle Fader com 1200 de LP contra 4700 de ATK: não compra, segura
S.state=base(4700,[M(70095154,2400),M(70095154,2300)],[]);S.state.players[1].lp=1200;
S.state.players[1].monsters[0]={code:3657444,known:true,faceup:true,atkPos:true,atk:0,def:0,seq:0};
S.state.players[1].monsters[1]={code:19665973,known:true,faceup:true,atkPos:false,atk:0,def:0,seq:1};
show('Cyber Valley com LP baixo');

// 12) ataque de 200 (Ryko): Barreira guarda pra ataque maior
S.state=base(8000,[M(70095154,200)],[SZ(67095270)]);
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null};S.turnPlayer=0;S.phase=8;
S.prompt=ch([67095270]);
show('ataque de 200: guarda a Barreira');
process.exit(0);
