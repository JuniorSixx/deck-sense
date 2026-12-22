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
const CARD=c=>window.__DA_TEST().S.byCode.get(c);
const ev=(code,p)=>({kind:'activate',player:p,card:{code,nameEn:C(code).name,name:C(code).name,textEn:C(code).desc,type:+C(code).type}});

// 1) dois cliques de leitura no turno dele nao confirmam o lado
S.me=null;S.meConfirmed=false;S.meZ=0;S.meStrong=[false,false];S.manualMe=false;
window.__DA_VOTE(0,1);window.__DA_VOTE(0,1);window.__DA_VOTE(0,1);
console.log('\n### 3 cliques fracos no turno dele: trusted=',window.__DA_TRUST(),'me=',S.me);
S.me=1;S.meConfirmed=true;
// 2) Necro: o maior ja atacou
S.turnPlayer=0;S.phase=8;S.attackedSeqs=new Set(['0:1']);
S.state={players:[{...opEmpty,monsters:[mon(72714392,0),mon(58820853,1),null,null,null],spells:[null]},{lp:6000,monsters:[null,null,null,null,null],spells:[null],grave:[4906301],removed:[],hand:H([65192027])}]};
S.prompt={type:16,player:1,selects:[{code:4906301,location:16}]};
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null,turn:S.turn};
show('Necro: Vayu 800 ataca, Shura JA atacou');
// 3) invocacao virada pra baixo do oponente
S.oppSeen.clear();
window.__DA_TEST().S.lib && 0;
// 4) remocao com "Select 1" (texto antigo) nao quebra
C(5556499).desc='Select 1 card your opponent controls and destroy it. Return 1 monster to the hand.';
S.turnPlayer=1;S.phase=4;S.lastEvent=null;S.attackedSeqs=new Set();
S.state={players:[{...opEmpty,monsters:[mon(50321796,0),null,null,null,null],spells:[null]},{lp:6000,monsters:[null,null,null,null,null],spells:[null],grave:[],removed:[],hand:H([5556499,42940404,65192027,42940404,42940404,42940404,42940404,42940404,42940404,42940404,42940404,42940404,42940404,42940404])}]};
S.prompt={type:11,player:1,summons:[mk(42940404,1)],special_summons:[mk(5556499,0)],pos_changes:[],monster_sets:[mk(42940404,1)],spell_sets:[],activates:[],to_bp:true};
const t0=Date.now();show('texto antigo Select 1 + mao de 14');console.log('rapido (<500ms):',Date.now()-t0<500);
// lado manual errado: o lado escolhido joga sem clique seu -> desfaz
S.manualMe=true;S.me=0;S.meConfirmed=false;S.meZ=0;S.meStrong=[false,false];
window.__DA_VOTE(0,-2);
console.log('\n### lado manual errado: manual=',S.manualMe,'trusted=',window.__DA_TRUST(),'aviso=',!!S.meNote);
process.exit(0);
