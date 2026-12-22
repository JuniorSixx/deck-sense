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
S.me=1;S.meConfirmed=true;S.turn=5;S.turnPlayer=1;S.duel={};S.phase=4;

// Yubel no campo dele; tenho Blizzard (1300) + Brionac (2300) e Icarus Attack baixado.
// Brionac devolve Yubel e os dois atacam (3600); Icarus Attack tributaria Blizzard (2300) e fica fora do plano.
S.state={players:[
  {lp:8000,monsters:[mon(78371393,0),null,null,null,null],spells:[null,null,null],grave:[],removed:[]},
  {lp:8000,monsters:[mon(22835145,0),mon(50321796,1),null,null,null],spells:[{faceup:false,known:true,code:53567095},null,null],grave:[],removed:[],hand:H([44330098]),deck:[],extra:[]}
]};
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[],activates:[mk(53567095,0,8),mk(50321796,1,4)],to_bp:true};
show('Yubel com Brionac e Icaro: usa Brionac e nao gasta o Icaro');
process.exit(0);
