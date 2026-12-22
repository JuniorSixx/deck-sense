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

// 1) Ja fecha letal sem gastar Smashing Ground: Fortress (2500) + Cyber Dragon (2100) contra Dunames (1800) e 2500 LP
S.state={players:[
  {lp:2500,monsters:[mon(12493482,0),null,null,null,null],spells:[null,null,null],grave:[],removed:[]},
  {lp:8000,monsters:[mon(5556499,0),mon(70095154,1),null,null,null],spells:[null,null,null],grave:[],removed:[],hand:H([97169186]),deck:[]}
]};
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[mk(97169186,0,2)],activates:[mk(97169186,0,2)],to_bp:true};
show('Guardar Smashing Ground: ja fecha letal sem gastar ela');

// 2) Ja fecha letal sem usar Dark End Dragon (-500 ATK): Fortress (2500) + Dark End (2600) contra Paladin (1700) e 3000 LP
S.state={players:[
  {lp:3000,monsters:[mon(47480070,0),null,null,null,null],spells:[null,null,null],grave:[],removed:[]},
  {lp:8000,monsters:[mon(5556499,0),mon(88643579,1),null,null,null],spells:[null,null,null],grave:[],removed:[],hand:[],deck:[]}
]};
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[],activates:[mk(88643579,1,4)],to_bp:true};
show('Guardar efeito do Dark End Dragon: ja fecha letal sem perder ATK');
process.exit(0);
