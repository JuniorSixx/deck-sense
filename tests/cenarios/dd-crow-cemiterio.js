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
S.me=1;S.meConfirmed=true;S.turn=4;S.turnPlayer=0;S.duel={};S.phase=4;

// 1) Oponente ativa Blizzard / Pot of Avarice (usa o cemiterio) com monstros no GY -> ativar D.D. Crow
S.state={players:[
  {lp:8000,monsters:[null,null,null,null,null],spells:[null,null,null],grave:[58820853,49003716,85215458,72714392,75498415],removed:[]},
  {lp:8000,monsters:[null,null,null,null,null],spells:[null,null,null],grave:[],removed:[],hand:H([24508238]),deck:[]}
]};
S.prompt={type:16,player:1,selects:[{code:24508238,location:2}]};
S.lastEvent=ev(67169062,0);
show('D.D. Crow em resposta a Pot of Avarice');

// 2) Oponente ativa efeito do proprio cemiterio (Vayu) -> ativar D.D. Crow
S.lastEvent=ev(72714392,0,true);
show('D.D. Crow em resposta a Vayu no cemiterio');

// 3) Oponente ativa Heavy Storm (nao usa cemiterio) -> guardar D.D. Crow
S.lastEvent=ev(19613556,0,false);
show('D.D. Crow em resposta a Heavy Storm (guardar)');
process.exit(0);
