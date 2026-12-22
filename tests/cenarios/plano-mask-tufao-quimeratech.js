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

// Mask of the Accursed travando Jinzo + MST na mao + Chimeratech Fortress Dragon no Extra:
// deve usar MST pra destravar Jinzo e NAO fundir Chimeratech (4500 de dano vs 2000 fundindo).
S.state={players:[
  {lp:8000,monsters:[null,null,null,null,null],spells:[{faceup:true,known:true,code:56948373},null,null],grave:[],removed:[]},
  {lp:8000,monsters:[mon(77585513,0),mon(70095154,1),null,null,null],spells:[null,null,null],grave:[],removed:[],hand:H([5318639]),deck:[],extra:[79229522]}
]};
S.equips=[{eq:{controller:0,location:8,sequence:0},tg:{controller:1,location:4,sequence:0}}];
S.prompt={type:11,player:1,summons:[],special_summons:[mk(79229522,0,64)],pos_changes:[],monster_sets:[],spell_sets:[mk(5318639,0,2)],activates:[mk(5318639,0,2)],to_bp:true};
show('Mask + Tufao + Chimeratech: prefere nao fundir (4500 vs 2000)');
S.equips=[];
process.exit(0);
