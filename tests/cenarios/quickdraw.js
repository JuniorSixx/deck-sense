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
S.me=1;S.meConfirmed=true;S.turn=3;S.turnPlayer=1;S.duel={};S.phase=4;S.chainLen=0;S.lastEvent=null;S.myAct=null;
const EXTRA=[3429238,46195773,42810973,18013090,73580472,44508094,19974580,50321796,25862681];
const DECK=[11819616,15341821,48686504,21502796,21502796,26202165,67169062];
const MM=(code,atk,faceup=true,atkPos=true,seq=0)=>({code,known:true,faceup,atkPos,atk,def:+C(code).def,level:+C(code).level,seq});
const base=(myMons,hand,grave=[],oppMons=[MM(70902743,3000)])=>({players:[
  {lp:8000,handSize:4,monsters:[...oppMons.map((m,i)=>m&&({...m,seq:i})),...Array(5-oppMons.length).fill(null)],spells:[null,null,null,null,null],grave:[],removed:[]},
  {lp:8000,monsters:[...myMons.map((m,i)=>({...m,seq:i})),...Array(5-myMons.length).fill(null)],spells:[null,null,null,null,null],grave,removed:[],hand:H(hand),deck:DECK,extra:EXTRA}]});
const idle=(o)=>({type:11,player:1,summons:[],special_summons:[],monster_sets:[],activates:[],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true,...o});

// 1) Quickdraw na mão com Dandylion: manda o Dandylion pro cemitério (vira fichas)
S.state=base([], [20932152,15341821,14943837]);
S.prompt=idle({summons:[{code:14943837,sequence:2},{code:15341821,sequence:1}],special_summons:[{code:20932152,location:2,sequence:0}],monster_sets:[{code:15341821,sequence:1}]});
show('Quickdraw: custo Dandylion');

// 2) Quickdraw (5) + 2 fichas (1): Sincro só dos que pedem "Synchron"
S.state=base([MM(20932152,700),MM(15341822,0,true,false),MM(15341822,0,true,false)], []);
S.prompt=idle({special_summons:[3429238,46195773,42810973,18013090].map(c=>({code:c,location:64}))});
show('Quickdraw + fichas: qual Sincro');

// 3) Debris Dragon com Dandylion no cemitério: revive e fecha Sincro 7 de Dragão
S.state=base([], [14943837], [15341821]);
S.prompt=idle({summons:[{code:14943837,sequence:0}]});
show('Debris Dragon revive Dandylion');

// 4) Lonefire + Dandylion em campo: tributa o Dandylion e traz Tytannial
S.state=base([MM(48686504,500),MM(15341821,300)], []);
S.prompt=idle({activates:[{code:48686504,location:4}]});
show('Lonefire Blossom');

// 5) Pot of Avarice: o que devolver
S.myAct=67169062;
S.state=base([], [], [3429238,15341821,20932152,11819616,21502796,26202165]);
S.prompt={type:15,player:1,min:5,max:5,cards:[3429238,15341821,20932152,11819616,21502796,26202165].map((c,i)=>({code:c,controller:1,location:16,sequence:i}))};
show('Pot of Avarice: devolver 5');

// 6) Foolish Burial: Dandylion
S.myAct=81439173;
S.state=base([], []);
S.prompt={type:15,player:1,min:1,max:1,cards:[11819616,15341821,48686504].map((c,i)=>({code:c,controller:1,location:1,sequence:i}))};
show('Foolish Burial');
S.myAct=null;

// 7) Light and Darkness Dragon meu em campo: aviso
S.state=base([MM(47297616,2800)], [81439173]);
S.prompt=idle({activates:[{code:81439173,location:2}]});
show('Light and Darkness Dragon');
// 8) monstro roubado (Brain Control) é tributo de graça: Caius tributando o monstro dele
S.borrowed=new Set([0]);
S.state=base([MM(80102359,1500)], [9748752]);
S.prompt=idle({summons:[{code:9748752,sequence:0}]});
show('Tributo de monstro roubado');
S.borrowed=new Set();

// 9) Chamado dos Assombrados não é remoção
S.turnPlayer=0;S.phase=4;S.lastEvent={kind:'activate',player:0,card:{code:89547299,name:'Power Injector',nameEn:'Power Injector',textEn:C(89547299).desc,type:33}};
S.state=base([], [], [20932152], [MM(89547299,1300)]);S.state.players[1].spells[0]={code:97077563,known:true,faceup:false};
S.prompt={type:16,player:1,selects:[{code:97077563,location:8}]};
show('Chamado dos Assombrados');
process.exit(0);
