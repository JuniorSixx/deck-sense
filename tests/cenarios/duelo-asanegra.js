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
// A) Sarcófago parado na mão
S.state={players:[{...opEmpty,monsters:[mon(72714392,0),null,null,null,null],spells:[null]},{lp:8000,monsters:[null,null,null,null,null],spells:[null],grave:[42940404],removed:[],hand:H([65192027,75500286,5556499]),deck:[33420078,5556499,28985331],extra:[50321796]}]};
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[mk(75500286,1)],activates:[mk(75500286,1)],to_bp:true};
show('A Sarcofago na mao, ele com Vayu 800');
// B) Cavaleiro do Armagedom -> Espalha-praga -> Brionac
S.state={players:[{...opEmpty,monsters:[mon(72714392,0),mon(58820853,1),null,null,null],spells:[null]},{lp:8000,monsters:[null,null,null,null,null],spells:[null],grave:[],removed:[],hand:H([28985331,75500286,5556499]),deck:[33420078,33420078,5556499,65192027],extra:[50321796,27315304]}]};
S.prompt={type:11,player:1,summons:[mk(28985331,0)],special_summons:[],pos_changes:[],monster_sets:[mk(28985331,0)],spell_sets:[mk(75500286,1)],activates:[mk(75500286,1)],to_bp:true};
show('B Cavaleiro com Espalha-praga no deck, ele com Shura+Vayu');
// C) Necro Gardna no cemitério
S.turnPlayer=0;S.phase=8;
S.state={players:[{...opEmpty,monsters:[mon(72714392,0),mon(58820853,1),null,null,null],spells:[null]},{lp:6000,monsters:[null,null,null,null,null],spells:[null],grave:[4906301],removed:[],hand:H([65192027])}]};
S.prompt={type:16,player:1,selects:[{code:4906301,location:16}]};
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null,turn:S.turn};
show('C1 Vayu 800 ataca direto (Shura ainda vem)');
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:1},target:null,turn:S.turn};
show('C2 Shura 1800 ataca direto');
S.lastEvent=null;S.phase=4;show('C3 fora de ataque');
// D) Torrencial vai ser destruida pelo Icaro
S.turnPlayer=1;S.phase=4;
S.state={players:[{...opEmpty,monsters:[mon(49003716,0),null,null,null,null],spells:[null]},{lp:6000,monsters:[mon(42940404,0),mon(4906301,1),null,null,null],spells:[{faceup:false,known:true,code:53582587},null],grave:[],removed:[],hand:H([65192027])}]};
S.prompt={type:16,player:1,selects:[{code:53582587,location:8}]};
S.lastEvent=ev(53567095,0);
show('D Icaro do oponente, Torrencial baixada');
S.state.players[1].monsters=[mon(42940404,0),mon(4906301,1),mon(28985331,2),null,null];
show('D2 tres monstros meus contra 1 dele');
// E) Fortaleza na mao: nao inventar efeito de destruir
S.lastEvent=null;
S.state={players:[{...opEmpty,monsters:[mon(50321796,0),null,null,null,null],spells:[null]},{lp:6000,monsters:[null,null,null,null,null],spells:[null],grave:[],removed:[],hand:H([5556499,42940404,65192027])}]};
S.prompt={type:11,player:1,summons:[mk(42940404,1)],special_summons:[mk(5556499,0)],pos_changes:[],monster_sets:[mk(42940404,1)],spell_sets:[],activates:[],to_bp:true};
show('E Fortaleza contra Brionac');
// F) lado: oponente clica carta (fraco), CPU responde sem clique (forte)
S.me=null;S.meConfirmed=false;S.meZ=0;S.manualMe=false;
window.__DA_VOTE(0,1); console.log('\n### F apos 1 voto fraco errado: trusted=',window.__DA_TRUST(),'me=',S.me);
window.__DA_VOTE(0,-2); console.log('F apos oponente responder sem clique: trusted=',window.__DA_TRUST(),'me=',S.me,'z=',S.meZ);
window.__DA_VOTE(0,-2); console.log('F apos mais uma: trusted=',window.__DA_TRUST(),'me=',S.me,'z=',S.meZ);
window.__DA_VOTE(1,2); console.log('F apos sua resposta: me=',S.me,'z=',S.meZ);
S.prompt={type:11,player:1,summons:[],special_summons:[],pos_changes:[],monster_sets:[],spell_sets:[],activates:[],to_bp:false};
S.me=1;S.meConfirmed=false;show('F sem lado confirmado');

process.exit(0);
