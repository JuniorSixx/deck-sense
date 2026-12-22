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

// D) Reinforcement of the Army na mao: busca 1 monstro Warrior nivel 4 ou menos do deck.
// Deck so tem Winged Beast (Blackwing, race 512) e DARK. Esperado: nao sugere ativar pra buscar nada (nao tem alvo).
S.state={players:[{...opEmpty,monsters:[mon(70095154,0),null,null,null,null],spells:[null]},{lp:8000,monsters:[null,null,null,null,null],spells:[null,null,null],grave:[],removed:[],hand:H([32807846]),deck:[49003716,85215458,75498415]}]};
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[],activates:[mk(32807846,0,2)],to_bp:false};
show('Reinforcement na mao, deck sem Warrior');
process.exit(0);
