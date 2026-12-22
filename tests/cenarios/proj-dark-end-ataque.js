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
const mk=(c,seq,loc=4)=>({code:c,controller:1,location:loc,sequence:seq});
const show=(t)=>{console.log('\n### '+t);console.log(window.__DA_SUG(S.state).join('\n'));};
S.me=1;S.meConfirmed=true;S.turn=3;S.turnPlayer=1;S.duel={};S.phase=4;

// Dark End Dragon (2600) usa efeito (-500 -> 2100) mandando Cyber Dragon pro cemiterio e ataca direto por letal (2000 LP)
S.state={players:[
  {lp:2000,monsters:[mon(70095154,0),null,null,null,null],spells:[null,null,null],grave:[],removed:[]},
  {lp:8000,monsters:[mon(88643579,0),null,null,null,null],spells:[null,null,null],grave:[],removed:[],hand:[],deck:[]}
]};
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[],activates:[mk(88643579,0,4)],to_bp:true};
show('Dark End Dragon usa efeito (-500 -> 2100) e fecha letal');
process.exit(0);
