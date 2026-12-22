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
S.me=1;S.meConfirmed=true;S.turn=3;S.turnPlayer=1;S.duel={};S.phase=4;S.chainLen=0;S.lastEvent=null;S.myAct=null;
const EXTRA=[];
const DECK=[40225398,83011278,84430950,22609617,2460565,73431236,40619825,61127349,83746708,56747793,14087893,32807846];
const MM=(code,atk,faceup=true,atkPos=true,seq=0)=>({code,known:true,faceup,atkPos,atk,def:+C(code).def,level:+C(code).level,seq});
const base=(myMons,hand,grave=[],oppMons=[],oppST=[],mySt=[])=>({players:[
  {lp:8000,handSize:4,monsters:[...oppMons.map((m,i)=>m&&({...m,seq:i})),...Array(5-oppMons.length).fill(null)],spells:[...oppST,...Array(5-oppST.length).fill(null)],grave:[],removed:[]},
  {lp:8000,monsters:[...myMons.map((m,i)=>({...m,seq:i})),...Array(5-myMons.length).fill(null)],spells:[...mySt,...Array(5-mySt.length).fill(null)],grave,removed:[],hand:H(hand),deck:DECK,extra:EXTRA}]});
const idle=(o)=>({type:11,player:1,summons:[],special_summons:[],monster_sets:[],activates:[],spell_sets:[],pos_changes:[],to_bp:true,to_ep:true,...o});

const FD=(n)=>Array.from({length:n},(_,i)=>({seq:i,faceup:false,known:false,code:0}));
const [BEN,MAT,TWIN,CAP,TOM,KOT,AXE,BIG,MAGE,UNI,ARM,STORM,TRU,DEC,ROTA]=[84430950,22609617,40225398,2460565,83011278,73431236,40619825,61127349,83746708,56747793,52105192,19613556,42703248,51452091,32807846];
const isM=(c)=>(+C(c).type&1)!==0;
// monta o que o jogo ofereceria: equipamento só aparece se já existe monstro virado pra cima
const main=(o={})=>{const h=S.state.players[1].hand,face=S.state.players.some(P=>P.monsters.some(m=>m&&m.faceup));
  const L=(f)=>h.map((x,i)=>({code:x.code,sequence:i,location:2})).filter(x=>f(x.code));
  const lv=(c)=>+C(c).level<=4;
  return idle({summons:o.noNS?[]:L(c=>isM(c)&&lv(c)),monster_sets:o.noNS?[]:L(c=>isM(c)&&lv(c)),activates:[...L(c=>(+C(c).type&2)&&(!(+C(c).type&0x40000)||face)),...(o.act||[])],spell_sets:L(c=>!isM(c)),pos_changes:S.state.players[1].monsters.filter(m=>m&&!m.isNew).map(m=>({code:m.code,sequence:m.seq,location:4})),...o});};
const run=(t,st,o)=>{S.state=st;S.prompt=main(o);show(t);};

run('Captain + Ben Kei + Axe + United, campo dele vazio', base([], [CAP,BEN,AXE,UNI]));
run('mesma mão, ele com 1 baixada e eu com Tempestade', base([], [CAP,BEN,AXE,UNI,STORM],[],[],FD(1)));
run('Mataza e Twin-Sword na mão, campo vazio', base([], [MAT,TWIN]));
run('Mataza + Axe contra 2400', base([], [MAT,AXE,TOM],[],[MM(43385557,2400)]));
run('Ben Kei sozinho na mão, sem equipamento', base([], [BEN]));
run('Twin-Sword em campo contra defesa 1000', base([MM(TWIN,1600)], [],[],[MM(CAP,1200,true,false)]),{noNS:true});
run('Twin-Sword contra virado', base([MM(TWIN,1600)], [],[],[{...MM(CAP,null,false,false),known:false,code:0}]),{noNS:true});
run('Mage Power com armadilhas na mão', base([MM(MAT,1300)], [MAGE,14087893,5318639]),{noNS:true});
run('Hidden Armory com Ben Kei em campo', base([MM(BEN,500)], [ARM,AXE,TWIN]));
run('Hidden Armory sem monstro em campo', base([], [ARM,TWIN]));
run('1º turno sem batalha: Kotetsu ou Mataza', base([], [KOT,MAT,AXE]),{to_bp:false});
run('Royal Decree baixado, ele com 2 baixadas', base([MM(MAT,1300)], [AXE],[],[],FD(2),[{seq:0,faceup:false,known:true,code:DEC}]),{noNS:true,act:[{code:DEC,location:8,sequence:0}]});
run('Ben Kei em ataque contra 2000, com 2 equipamentos', base([MM(BEN,500)], [AXE,UNI],[],[MM(43385557,2000)]),{noNS:true});
run('Mataza em defesa, campo dele vazio, Axe na mão', base([MM(MAT,1300,true,false)], [AXE]),{noNS:true});
run('2 Axe na mão com Ben Kei em campo', base([MM(BEN,500)], [AXE,AXE],[],[MM(43385557,2400)]),{noNS:true});
// Big Bang Shot no campo: Ciclone baniria o monstro
S.equips=[{eq:{controller:1,sequence:0},tg:{controller:1,sequence:0}}];
run('Mataza com Big Bang Shot e Ciclone na mão', base([MM(MAT,1700)], [TRU],[],[],FD(1),[{seq:0,faceup:true,known:true,code:BIG}]),{noNS:true});
S.equips=[];
// Ben Kei já equipado com Axe e United e Ciclone na mão
S.equips=[{eq:{controller:1,sequence:0},tg:{controller:1,sequence:0}},{eq:{controller:1,sequence:1},tg:{controller:1,sequence:0}}];
run('Ben Kei equipado 2x + Ciclone na mão', base([MM(BEN,2300)], [TRU],[],[],FD(2),[{seq:0,faceup:true,known:true,code:AXE},{seq:1,faceup:true,known:true,code:UNI}]),{noNS:true});
S.phase=8;S.prompt={type:10,player:1,attacks:[{code:BEN,location:4,sequence:0,controller:1}]};show('Batalha: Ben Kei com 2 equipamentos');
S.attackCount.set('1:0',2);show('Batalha: Ben Kei já atacou 2 vezes');S.attackCount.clear();S.equips=[];S.phase=4;

// telas de escolha
const pick=(t,act,cards,loc,st,o={})=>{S.state=st;S.myAct=act;S.prompt={type:15,player:1,min:1,max:1,cards:cards.map((c,i)=>({code:c,controller:1,location:loc,sequence:i})),...o};show(t);S.myAct=null;};
pick('Captain: quem trazer da mão',CAP,[TOM,BEN],2,base([MM(CAP,1200)],[TOM,BEN,AXE,UNI]));
pick('Axe: em quem equipar',AXE,[CAP,BEN],4,base([MM(CAP,1200),MM(BEN,500)],[UNI]));
pick('Kotetsu: qual equipamento buscar (2 monstros)',KOT,[AXE,BIG,MAGE,UNI],1,base([MM(KOT,500),MM(MAT,1300)],[]));
pick('Reforço: 2 equipamentos na mão',ROTA,[BEN,MAT,TWIN,CAP],1,base([],[AXE,UNI]));
pick('Reforço: sem equipamento',ROTA,[BEN,MAT,TWIN],1,base([],[TOM]));
S.turnPlayer=0;S.phase=16;S.attackedSeqs=new Set(['0:0']);
pick('Tomate no turno dele, ainda tem atacante',TOM,[BEN,MAT,TOM],1,base([],[AXE],[],[MM(43385557,2400),MM(CAP,1200)]));
S.attackedSeqs=new Set(['0:0','0:1']);
pick('Tomate no turno dele, já atacou com tudo',TOM,[BEN,MAT,TOM],1,base([],[AXE,UNI],[],[MM(43385557,2400),MM(CAP,1200)]));
// gatilhos
S.lastEvent={kind:'attack',player:0,attacker:{controller:0,sequence:0},target:null,turn:3};
for(const [c,t] of [[44330098,'Gorz: tomei dano'],[98777036,'Tragoedia: tomei dano'],[TOM,'Tomate destruído em batalha']]){S.state=base([],c===TOM?[]:[c,AXE,UNI],c===TOM?[TOM]:[],[MM(43385557,2400)]);S.prompt={type:16,player:1,selects:[{code:c,location:c===TOM?16:2,controller:1,sequence:0}]};show(t);}
S.turnPlayer=1;S.phase=4;S.lastEvent=null;S.state=base([MM(CAP,1200)],[BEN,AXE,UNI]);S.prompt={type:19,player:1,code:BEN};show('Posição do Ben Kei que vai ser equipado');
process.exit(0);
