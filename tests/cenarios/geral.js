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
const mon=(code,seq,o={})=>({seq,faceup:true,atkPos:true,known:true,code,atk:+C(code).atk,def:+C(code).def,level:+C(code).level,...o});
const H=(arr)=>arr.map(c=>({code:c,atk:+C(c).atk,def:+C(c).def,level:+C(c).level}));
const mk=(c,seq,loc=2)=>({code:c,controller:1,location:loc,sequence:seq});
const show=(t)=>{console.log('\n### '+t);console.log(window.__DA_SUG(S.state).join('\n'));};
S.me=1;S.meConfirmed=true;S.turn=3;S.turnPlayer=1;S.duel={};S.phase=4;
const opEmpty={lp:8000,monsters:[null,null,null,null,null],spells:[{faceup:false},{faceup:false},null],grave:[],removed:[]};
// cena 1 (turno 4 do vídeo): Shura virado, mão Kalut x2, Sirocco, Black Whirlwind; ele sem monstro
S.state={players:[opEmpty,{lp:8000,monsters:[mon(58820853,0,{faceup:false,atkPos:false}),null,null,null,null],spells:[null],grave:[],removed:[],hand:H([85215458,85215458,75498415,91351370])}]};
S.prompt={type:11,player:1,summons:[mk(85215458,0),mk(85215458,1),mk(75498415,2)],special_summons:[],pos_changes:[mk(58820853,0,4)],monster_sets:[mk(85215458,0)],spell_sets:[mk(91351370,3)],activates:[mk(91351370,3)],to_bp:true};
show('turno 4: Shura virado');
// cena 2: Sirocco + Kalut em campo, ele com Paladin 1800, efeito do Sirocco no chain
S.state={players:[{...opEmpty,monsters:[mon(47480070,0,{atk:1800}),null]},{lp:8000,monsters:[mon(75498415,0),mon(58820853,1)],spells:[null],grave:[],removed:[],hand:H([85215458])}]};
S.prompt={type:16,player:1,selects:[{code:75498415}]};S.lastEvent=null;
show('Sirocco + Shura vs Paladin 1800 (chain)');
S.state.players[0]={...opEmpty,lp:3500};
show('Sirocco + Shura, campo dele vazio, 3500 LP');
// Kalut na etapa de dano: Shura 1800 ataca Paladin 1900? use defensor
S.state.players[0]={...opEmpty,monsters:[mon(47480070,0,{atk:2000}),null]};
S.prompt={type:16,player:1,selects:[{code:85215458},{code:85215458}]};S.lastEvent={kind:'attack',player:1,attacker:{controller:1,sequence:1},target:{controller:0,sequence:0},turn:S.turn};
S.phase=32;show('Kalut: Shura 1800 ataca Paladin 2000');S.phase=4;
// cena 3: 5 monstros, sincro
S.state={players:[{...opEmpty,lp:700,monsters:[mon(47480070,0),null],spells:[{faceup:false},{faceup:true,known:true,code:44095762}]},{lp:3900,monsters:[mon(75498415,0,{atk:2200}),mon(85215458,1,{atk:1600}),mon(85215458,2,{atk:1600}),mon(22835145,3,{atk:1500}),mon(58820853,4,{atk:2000})],spells:[null],grave:[],removed:[],hand:H([])}]};
S.prompt={type:11,player:1,summons:[],special_summons:[27315304,44508094,73580471,69031175,33236860,70902743].map((c,i)=>mk(c,i,64)),pos_changes:[],monster_sets:[],spell_sets:[],activates:[],to_bp:true};
show('5 monstros: sincro');
S.synchro={code:27315304,plan:null};
const sp=window.__DA_PLAN(S.state,27315304);S.synchro.plan=sp;
S.prompt={type:15,player:1,min:1,max:1,selects:[{code:22835145,controller:1,location:4,sequence:3}]};
show('escolher regulador (Mist Wurm)');
S.prompt={type:26,player:1,select_cards:[0,1,2,4].map(i=>({code:S.state.players[1].monsters[i].code,controller:1,location:4,sequence:i})),unselect_cards:[{code:22835145,controller:1,location:4,sequence:3}]};
show('escolher não-reguladores');
S.synchro=null;
S.state={players:[{...opEmpty,lp:2000},{lp:3900,monsters:[mon(75498415,0),null],spells:[null],grave:[72714392,58820853,85215458,75498415],removed:[],hand:H([]),extra:[69031175,33236860,76913983,44508094]}]};
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[],activates:[mk(72714392,0,16)],to_bp:true};
show('Vayu no cemitério, campo dele vazio com 2 baixadas');

S.synchro=null;S.lastEvent=null;S.attacker=null;S.phase=4;
// turno 3 do log: Shura em campo, campo dele vazio
S.state={players:[{...opEmpty,lp:8000,spells:[null]},{lp:8000,monsters:[mon(58820853,0),null],spells:[{faceup:false}],grave:[],removed:[],hand:H([44330098,75498415]),extra:[69031175,33236860,76913983,44508094,70780151]}]};
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[],activates:[],to_bp:true};
show('turno 3: Shura em campo, ele vazio');
// Shura: escolher do deck
S.prompt={type:15,player:1,min:1,max:1,selects:[2009101,85215458,85215458,85215458].map((c,i)=>({code:c,controller:1,location:1,sequence:i}))};
show('efeito do Shura: escolher do deck');
// tributo turno 7
S.state.players[1].monsters=[mon(58820853,0),mon(72714392,1),mon(85215458,2),mon(49003716,3),null];
S.prompt={type:20,player:1,min:1,max:1,selects:[0,1,2,3].map(i=>({code:S.state.players[1].monsters[i].code,controller:1,location:4,sequence:i}))};
show('tributo pro Sirocco');
// turno 9 batalha: 4 atacantes, 1 virado, 500 LP
S.state={players:[{...opEmpty,lp:500,monsters:[{seq:0,faceup:false,atkPos:false,known:false,code:0},null],spells:[null]},{lp:7600,monsters:[mon(58820853,0),mon(70780151,1),mon(85215458,2),mon(49003716,3),null],spells:[null],grave:[],removed:[],hand:H([])}]};
S.prompt={type:10,player:1,chains:[],attacks:[0,1,2,3].map(i=>({code:S.state.players[1].monsters[i].code,controller:1,location:4,sequence:i})),to_m2:true};
show('turno 9: batalha contra 1 virado, 500 LP');
// MST alvo
S.myAct=5318639;
S.prompt={type:15,player:1,min:1,max:1,selects:[{code:15800838,controller:1,location:8,sequence:1},{code:0,controller:0,location:8,sequence:2}]};
show('alvo do Tufão');

S.myAct=null;S.attacker=null;
S.state={players:[{...opEmpty,lp:8000,handSize:5,monsters:[null,null,null,null,mon(13429800,4)],spells:[null,null,null,null,{faceup:false}]},{lp:8000,monsters:[null,null,null,null,null],spells:[null,null,null,null,null],grave:[],removed:[],hand:H([19613556,5318639,53567095,44330098,64697231,41420027]),extra:[]}]};
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[19613556,5318639,53567095,64697231,41420027].map((c,i)=>mk(c,i)),activates:[mk(19613556,0),mk(5318639,1)],to_bp:false};
show('print: turno 2');
S.state.players[0].spells=[{faceup:false},{faceup:false},{faceup:false},null,null];
show('ele com 3 baixadas');

S.myAct=null;S.attacker=null;
// turno 5 do log: Yubel em campo; tenho Nevasca + Brionac; Ícaro baixado
S.state={players:[{...opEmpty,lp:8000,handSize:3,monsters:[mon(78371393,0),null],spells:[{faceup:true,known:true,code:1},null]},{lp:8000,monsters:[mon(22835145,0),mon(50321796,1),null],spells:[{faceup:false}],grave:[],removed:[],hand:H([44330098]),extra:[70780151,44508094]}]};
S.prompt={type:11,player:1,summons:[],special_summons:[mk(70780151,0,64),mk(44508094,1,64)],pos_changes:[],monster_sets:[],spell_sets:[],activates:[mk(53567095,0,8),mk(50321796,1,4)],to_bp:true};
show('Yubel no campo dele');
S.state.players[0].monsters=[mon(4779091,0),null];
S.state.players[1].monsters=[mon(75498415,0),mon(2009101,1),null];
S.prompt={type:10,player:1,chains:[],attacks:[0,1].map(i=>({code:S.state.players[1].monsters[i].code,controller:1,location:4,sequence:i})),to_m2:true};
show('Batalha contra Encarnação do Terror');

// turno 8: Sirocco em campo (2000), Shura na mão, Pégaso 1800
S.state={players:[{...opEmpty,lp:6000,monsters:[mon(7093411,0),null],spells:[null]},{lp:2000,monsters:[mon(75498415,0),null],spells:[null],grave:[],removed:[],hand:H([58820853]),extra:[]}]};
S.prompt={type:11,player:1,summons:[mk(58820853,0)],special_summons:[],pos_changes:[],monster_sets:[mk(58820853,0)],spell_sets:[],activates:[mk(75498415,0,4)],to_bp:true};
show('turno 8: Sirocco + Shura vs Pegaso');
// sem monstro em campo: Shura + Kalut na mão vs Pegaso
S.state.players[1].monsters=[null,null];S.state.players[1].hand=H([58820853,85215458]);
S.prompt={type:11,player:1,summons:[mk(58820853,0),mk(85215458,1)],special_summons:[],pos_changes:[],monster_sets:[mk(58820853,0)],spell_sets:[],activates:[],to_bp:true};
show('Shura + Kalut na mão vs Pegaso');

// print do turno 4: meu Kalut 1400 em ataque, Shura na mão, ele com Sirocco 2000
S.phase=4;
S.state={players:[{...opEmpty,lp:6600,monsters:[null,null,null,mon(75498415,3),null],spells:[{faceup:false}]},{lp:4600,monsters:[null,mon(85215458,1),null],spells:[null],grave:[],removed:[],hand:H([72714392,58820853,44330098,41420027]),extra:[]}]};
S.prompt={type:11,player:1,summons:[mk(58820853,1),mk(72714392,0)],special_summons:[],pos_changes:[mk(85215458,1,4)],monster_sets:[mk(58820853,1),mk(72714392,0)],spell_sets:[mk(41420027,4)],activates:[],to_bp:true};
show('print turno 4');

S.oppSeen=new Map();S.lastEvent=null;S.turnPlayer=1;S.phase=4;
// mão cheia de armadilhas, nenhuma baixada, ele com 1 monstro
S.state={players:[{...opEmpty,lp:8000,handSize:5,monsters:[mon(7093411,0),null],spells:[null],grave:[],removed:[]},{lp:8000,monsters:[null,null],spells:[null,null,null,null,null],grave:[],removed:[],hand:H([41420027,4206964,44095762,53567095,64697231,30461781]),extra:[]}]};
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[41420027,4206964,44095762,53567095,64697231,30461781].map((c,i)=>mk(c,i)),activates:[],to_bp:false};
show('6 armadilhas na mão');
// ele ativa Tempestade Pesada; eu tenho Solene e Yata baixados
S.turnPlayer=0;S.state.players[1].spells=[{faceup:false},{faceup:false},{faceup:false},null,null];
S.lastEvent={kind:'activate',player:0,card:S.byCode.get(19613556)?{code:19613556,name:'Heavy Storm',textEn:'Destroy all Spell and Trap Cards on the field.',type:2}:null};
S.prompt={type:16,player:1,selects:[{code:41420027,controller:1,location:8,sequence:0},{code:30461781,controller:1,location:8,sequence:1}]};
show('ele ativou Tempestade Pesada');

S.lastEvent=null;S.turnPlayer=1;S.phase=4;
S.state={players:[{...opEmpty,lp:8000,handSize:3,monsters:[null,null],spells:[{faceup:true,known:true,code:44656491},{faceup:false}],grave:[],removed:[]},{lp:8000,monsters:[mon(58820853,0),null],spells:[null],grave:[],removed:[],hand:H([85215458,75498415,5318639,4206964]),extra:[]}]};
S.prompt={type:11,player:1,summons:[mk(85215458,0)],special_summons:[],pos_changes:[],monster_sets:[mk(85215458,0)],spell_sets:[mk(5318639,2),mk(4206964,3)],activates:[mk(5318639,2)],to_bp:true};
show('Mensageiro da Paz');
S.state.players[0].spells=[{faceup:false}];S.state.players[0].monsters=[mon(77585513,0),null];
S.prompt.summons=[];S.prompt.activates=[];
show('Jinzo');

S.state={players:[{...opEmpty,lp:8000,monsters:[mon(12493482,0),null],spells:[null]},{lp:8000,monsters:[null],spells:[null],grave:[],removed:[],hand:H([5556499,42940404,77585513,44330098,85215458]),deck:[70095154,70095154,42940404,42940404,5556499,77585513,77585513,19613556],extra:[64599569]}]};
S.prompt={type:11,player:1,summons:[mk(42940404,1)],special_summons:[mk(5556499,0)],pos_changes:[],monster_sets:[],spell_sets:[],activates:[mk(77565204,5)],to_bp:true};
S.state.players[1].hand.push({code:77565204,atk:0,def:0,level:0});
show('Jinzo: Fortaleza + Fusão Futura');
S.prompt={type:23,player:1,amount:8,selects:[1,2,3,4].map(i=>({code:S.state.players[1].hand[i].code,controller:1,location:2,sequence:i,amount:S.state.players[1].hand[i].level}))};
show('descarte pra Fortaleza');

// turno 2 do Jaden: Cyber Dragon + Jinzo Regressado em campo, Fortaleza Quimeratech disponível
S.state={players:[{...opEmpty,lp:8000,monsters:[null],spells:[null]},{lp:7200,monsters:[mon(70095154,0),mon(58054262,1),null],spells:[null],grave:[],removed:[],hand:H([]),extra:[79229522]}]};
S.prompt={type:11,player:1,summons:[],special_summons:[mk(79229522,0,64)],pos_changes:[],monster_sets:[],spell_sets:[],activates:[],to_bp:true};
show('Fortaleza Quimeratech com Cyber + Regressado');
// turno 4: Fortaleza Quim 2000, Ryko 200, Feiticeiro 2300 vs 1 virado, LP 4200
S.state={players:[{...opEmpty,lp:4200,monsters:[{seq:0,faceup:false,atkPos:false,known:false,code:0},null],spells:[null]},{lp:7200,monsters:[{...mon(79229522,0),atk:2000},mon(21502796,1),mon(9596126,2)],spells:[null],grave:[],removed:[],hand:H([]),extra:[]}]};
S.prompt={type:10,player:1,chains:[],attacks:[0,1,2].map(i=>({code:S.state.players[1].monsters[i].code,controller:1,location:4,sequence:i})),to_m2:true};
show('turno 4: virado + 3 atacantes');

S.myAct=null;
S.state={players:[{...opEmpty,lp:6000,monsters:[null],spells:[null]},{lp:8000,monsters:[null],spells:[null],grave:[],removed:[],hand:H([5556499,77585513,28985331,70095154]),deck:[9418534,9418534,33420078,42940404],extra:[]}]};
S.prompt={type:11,player:1,summons:[mk(28985331,2)],special_summons:[mk(5556499,0)],pos_changes:[],monster_sets:[],spell_sets:[],activates:[],to_bp:true};
show('combo Regressado');
// tela de descarte da Fortaleza
S.prompt={type:23,player:1,amount:8,selects:[1,2,3].map(i=>({code:S.state.players[1].hand[i].code,controller:1,location:2,sequence:i,amount:S.state.players[1].hand[i].level}))};
show('descarte Fortaleza');
// Cavaleiro: escolher do deck com Jinzo no cemitério
S.state.players[1].grave=[77585513];S.myAct=28985331;
S.prompt={type:15,player:1,min:1,max:1,selects:[9418534,33420078].map((c,i)=>({code:c,controller:1,location:1,sequence:i}))};
show('Cavaleiro escolhe do deck');

S.myAct=null;
// Jinzo com Máscara, Dragão Cibernético + Fortaleza Quimeratech
S.state={players:[{...opEmpty,lp:8000,monsters:[mon(12493482,0),null],spells:[{faceup:true,known:true,code:56948373},{faceup:false}]},{lp:7500,monsters:[mon(77585513,0),mon(70095154,1),null],spells:[null],grave:[9418534,28985331,33420078],removed:[],hand:H([65192027,5318639]),deck:[],extra:[79229522]}]};
S.prompt={type:11,player:1,summons:[],special_summons:[mk(79229522,0,64),mk(65192027,0)],pos_changes:[],monster_sets:[],spell_sets:[mk(5318639,1)],activates:[mk(5318639,1)],to_bp:true};
show('Jinzo com Mascara');
S.equips=[{eq:{controller:0,location:8,sequence:0},tg:{controller:1,location:4,sequence:0}}];
show('Jinzo com Mascara (equip rastreado)');S.equips=[];
// Regressado sem Jinzo no cemitério, campo dele vazio
S.state={players:[{...opEmpty,lp:8000,monsters:[null],spells:[null]},{lp:8000,monsters:[null],spells:[null],grave:[],removed:[],hand:H([9418534]),deck:[],extra:[]}]};
S.prompt={type:11,player:1,summons:[mk(9418534,0)],special_summons:[],pos_changes:[],monster_sets:[mk(9418534,0)],spell_sets:[],activates:[],to_bp:true};
show('Regressado sozinho');
process.exit(0);