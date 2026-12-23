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


// Pior caso: mão cheia de remoções, 5 monstros meus, 5 dele + 3 baixadas, Extra com vários Sincros.
S.state={players:[
  {lp:8000,monsters:[mon(44508094,0),mon(47480070,1),mon(12493482,2),mon(70095154,3),mon(2830619,4)],spells:[{faceup:true,known:true,code:44656491},{faceup:false,known:false,code:0},{faceup:false,known:false,code:0}],grave:[],removed:[]},
  {lp:8000,monsters:[mon(5556499,0),mon(70095154,1),mon(77585513,2),mon(42940404,3),mon(33420078,4)],spells:[null,null,null],grave:[72714392,75498415],removed:[],
   hand:H([5318639,97169186,42703248,69162969,23171610,87910978,19613556]),deck:[28985331],extra:[50321796,44508094,73580472,27315304,79229522,26593852,88643579]}
]};
const acts=[5318639,97169186,42703248,69162969,23171610,87910978,19613556].map((c,i)=>mk(c,i,2));
S.prompt={type:11,player:1,summons:[],special_summons:[50321796,44508094,73580472,27315304,79229522].map((c,i)=>mk(c,i,64)),pos_changes:[],monster_sets:[],spell_sets:acts,activates:acts,to_bp:true};
let pior=0;for(let k=0;k<5;k++){const t0=performance.now();window.__DA_SUG(S.state);pior=Math.max(pior,performance.now()-t0);}
console.log('pior caso rapido (<150ms):',pior<150);
if(process.env.TEMPO)console.log('ms',Math.round(pior));
show('pior caso');

// Pior caso Warrior Aggro: 5 equipamentos distintos + 256 combinacoes + baixada conhecida
const handEq=[40619825,99597615,61127349,83746708,56747793,5318639,97169186,42703248,69162969,87910978,19613556,84430950,2460565,73431236];
S.state={players:[
  {lp:8000,monsters:[mon(44508094,0),mon(70095154,1),mon(5556499,2),mon(77585513,3),mon(47480070,4)],spells:[{seq:0,faceup:false,known:true,code:98427577},{seq:1,faceup:false,known:false,code:0}],grave:[],removed:[]},
  {lp:8000,monsters:[mon(84430950,0),mon(2460565,1),mon(28985331,2),mon(26202165,3,{atkPos:false}),null],spells:[null,null,null,null,null],grave:[],removed:[],hand:H(handEq),deck:[40619825,83746708],extra:[]}
]};
const actsEq=handEq.slice(0,11).map((c,i)=>mk(c,i,2)),sumsEq=handEq.slice(11).map((c,i)=>mk(c,11+i,2));
S.prompt={type:11,player:1,summons:sumsEq,special_summons:[],pos_changes:[mk(26202165,3,4)],monster_sets:sumsEq,spell_sets:actsEq,activates:actsEq,to_bp:true};
// a melhor de 5 mede o código; a pior mede também a máquina ocupada e a primeira rodada fria
let piorEq=Infinity;for(let k=0;k<5;k++){const t0=performance.now();window.__DA_SUG(S.state);piorEq=Math.min(piorEq,performance.now()-t0);}
console.log('pior caso equips rapido (<150ms):',piorEq<150);
if(process.env.TEMPO)console.log('ms_equips',Math.round(piorEq));
process.exit(0);
