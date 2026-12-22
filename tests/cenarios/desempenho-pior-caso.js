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
process.exit(0);
