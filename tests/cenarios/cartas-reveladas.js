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
const show=(t)=>{S.lastEvent=null;S.acts=[];console.log('\n### '+t);console.log(window.__DA_SUG(S.state).join('\n'));};
S.me=1;S.meConfirmed=true;S.turn=3;S.turnPlayer=1;S.duel={};S.phase=4;S.chainLen=0;S.lastEvent=null;S.myAct=null;
// Um motor de mentira: as cartas ficam em F e as mensagens passam por onMessage, como no jogo.
const L={DECK:1,HAND:2,MZONE:4,SZONE:8,GRAVE:16,REMOVED:32};
let LP=4500,DECK=30,HAND=1; const F={}; const zone=(c,l)=>(F[c+':'+l]=F[c+':'+l]||Array(l===4||l===8?5:0).fill(null));
const mk=(code,position,controller,o={})=>({code,position,attack:+C(code).atk,defense:+C(code).def,level:+C(code).level,isPublic:(position&5)!==0,...o});
S.lib={duelQueryLocation:(d,{controller,location})=>zone(controller,location),duelQueryField:()=>({players:[{lp:LP,deck_size:DECK,hand_size:HAND,grave_size:0,banish_size:0,extra_size:15},{lp:2900,deck_size:30,grave_size:0,banish_size:0,extra_size:15}],chain:[]})};
const msg=window.__DA_MSG, read=()=>{S.state=window.__DA_READ();return S.state;};
const put=(c,l,i,code,pos)=>{zone(c,l)[i]=mk(code,pos,c);msg({type:50,card:code,from:{controller:c,location:L.HAND,sequence:0,position:10},to:{controller:c,location:l,sequence:i,position:pos}});};
const turnTo=(c,l,i,pos)=>{const x=zone(c,l)[i],prev=x.position;x.position=pos;x.isPublic=(pos&5)!==0;msg({type:53,code:x.code,controller:c,location:l,sequence:i,prev_position:prev,position:pos});};
const take=(c,l,i,l2=L.GRAVE)=>{const x=zone(c,l)[i];zone(c,l)[i]=null;zone(c,l2).push({...x,position:5,isPublic:true});msg({type:50,card:x.code,from:{controller:c,location:l,sequence:i,position:x.position},to:{controller:c,location:l2,sequence:0,position:5}});};
const hand=(...a)=>{F['1:2']=a.map(c=>mk(c,10,1));};
const clear=()=>{for(const k in F)delete F[k];S.oppMem.clear();S.borrowed=new Set();S.equips=[];};
const opp=()=>JSON.stringify([...S.state.players[0].monsters,...S.state.players[0].spells].filter(Boolean).map(x=>[x.code,x.known,x.faceup,x.mem??null]));
const idle=(o={})=>{read();const h=S.state.players[1].hand,fld=S.state.players.some(P=>P.monsters.some(m=>m&&m.faceup));const pick=f=>h.map((x,i)=>({code:x.code,sequence:i,location:2,controller:1})).filter(x=>f(+C(x.code).type,+C(x.code).level,x.code));
  S.prompt={type:11,player:1,summons:pick((t,l)=>(t&1)&&l<=4),special_summons:[],monster_sets:pick((t,l)=>(t&1)&&l<=4),activates:pick((t,l,c)=>(t&2)&&fld),spell_sets:pick(t=>!(t&1)),pos_changes:[],to_bp:true,to_ep:true,...o};};
const battle=()=>{read();S.phase=8;S.prompt={type:10,player:1,attacks:S.state.players[1].monsters.filter(m=>m&&m.faceup&&m.atkPos&&!S.attackCount.get('1:'+m.seq)).map(m=>({code:m.code,location:4,sequence:m.seq,controller:1}))};};
// Cartas dele que o jogo mostra (Nobleman of Crossout, Trap Dustshoot, busca revelada).
const by=n=>{const c=[...S.byCode.values()].find(x=>x.name===n);if(!c)throw new Error('falta '+n);return +c.id;};
const KALUT=by('Blackwing - Kalut the Moon Shadow'),SHURA=by('Blackwing - Shura the Blue Flame'),BORA=by('Blackwing - Bora the Spear'),PRISON=by('Dimensional Prison'),ICARUS=by('Icarus Attack'),SOLEMN=by('Solemn Judgment'),WHIRL=by('Black Whirlwind'),MATA=22609617,HAND6=by('Cyber Dragon');
const loc=(l,o={})=>({controller:0,location:l,sequence:0,position:10,...o});
const draw=(...codes)=>msg({type:90,player:0,drawn:codes.map(code=>({code,position:10}))});
const confirm=(l,codes,player=1)=>msg({type:31,player,cards:codes.map((code,i)=>({code,controller:1-player,location:l,sequence:i}))});
const move=(code,from,to)=>msg({type:50,card:code,from,to});
const setCard=(code,i=0,l=8)=>{zone(0,l)[i]=mk(code,l===4?8:10,0);move(code,loc(2),loc(l,{sequence:i,position:l===4?8:10}));};
const V=()=>S.viu[1], nm=c=>C(c).name;
const info=(t)=>console.log(t+' | mão: '+(V().hand.map(nm).sort().join(', ')||'-')+' | deck: '+(V().deck?[...V().deck].map(([c,n])=>n+'x '+nm(c)).sort().join(', '):'-')+' | desconhecidas na mão: '+V().unk+' | baixadas novas: '+V().late.size);
const reset=()=>{window.__DA_RESET();S.me=1;S.meConfirmed=true;S.duel={};for(const k in F)delete F[k];window.__DA_TEST().S.rec={eventos:[],decisoes:[],vistas:[]};LP=4500;msg({type:40,player:0});msg({type:40,player:1});msg({type:41,phase:4});};
const mine=(o={})=>{S.turnPlayer=1;S.phase=4;idle({summons:[],...o});};

// 1) Nobleman: vejo o deck inteiro dele, com quantidade
reset();draw(SOLEMN,BORA);DECK=7;HAND=2;
confirm(1,[KALUT,KALUT,ICARUS,ICARUS,PRISON,SHURA,WHIRL]);info('vi o deck');
console.log('registro:',S.rec.vistas[0].onde,S.rec.vistas[0].inteiro,JSON.stringify(S.rec.vistas[0].cartas));console.log(S.log[S.log.length-1]);
setCard(SOLEMN,2);info('baixou carta que já estava na mão: não veio desse deck');
draw(PRISON);DECK=6;info('ele comprou (não sei o quê)');
setCard(PRISON);hand();put(1,4,0,MATA,1);info('ele baixou uma');mine();show('baixada que entrou depois: pode ser armadilha do deck visto');
zone(0,8)[0].position=5;zone(0,8)[0].isPublic=true;msg({type:70,code:PRISON,controller:0,location:8,sequence:0});info('ela era a Prisão');
move(KALUT,loc(1),loc(16,{position:5}));info('um Kalut caiu do deck pro cemitério');
move(KALUT,loc(16,{position:5}),loc(1));info('e voltou pro deck');

// 2) Dustshoot: vejo a mão, escolho uma, ele baixa outra
reset();DECK=30;HAND=4;draw(KALUT,SHURA,PRISON,SOLEMN);confirm(2,[KALUT,SHURA,PRISON,SOLEMN]);info('\nvi a mão');
S.phase=4;msg({type:15,player:1,min:1,max:1,selects:[KALUT,SHURA].map((code,i)=>({code,controller:0,location:2,sequence:i,position:10}))});
V().picks=[SHURA];move(SHURA,loc(2),loc(1));HAND=3;info('devolvi Shura pro deck');
setCard(SOLEMN);HAND=2;info('ele baixou uma: Prisão ou Julgamento, não dá pra saber');read();console.log('no campo:',opp());
zone(0,4)[0]=mk(SHURA,1,0);move(SHURA,loc(1),loc(4,{position:1}));hand();put(1,4,0,MATA,1);mine();show('Kalut visto na mão dele');
take(1,4,0);put(1,4,0,HAND6,1);mine();show('meu ataque passa, mas o Kalut dele vira a batalha');
LP=100;mine();show('letal que depende de ele não usar o Kalut');battle();show('na Batalha');S.phase=4;LP=4500;
const again=()=>{setCard(PRISON,1);HAND=1;};again();info('baixou outra');
move(KALUT,loc(2),loc(16,{position:5}));HAND=0;info('usou o Kalut');

// 3) mão toda conhecida com uma armadilha só: a baixada só pode ser ela
reset();HAND=2;draw(KALUT,PRISON);confirm(2,[KALUT,PRISON]);setCard(PRISON);HAND=1;read();console.log('\nsó podia ser a Prisão:',opp());

// 4) busca revelada: soma cópia igual; carta que volta pra mão também conta
reset();HAND=3;draw(KALUT,BORA,SOLEMN);move(KALUT,loc(1),loc(2));confirm(2,[KALUT]);move(KALUT,loc(1),loc(2));confirm(2,[KALUT]);info('\nbuscou 2 Kalut');
zone(0,4)[0]=mk(SHURA,1,0);move(SHURA,loc(1),loc(4,{position:1}));move(SHURA,loc(4,{position:1}),loc(2));info('Shura voltou pra mão');

// 5) carta baixada que me mostraram
reset();setCard(PRISON);confirm(8,[PRISON]);read();console.log('\nbaixada revelada:',opp());

// 6) privacidade: o que ele viu do meu lado, e movimento escondido, não viram informação
reset();draw(PRISON,KALUT);setCard(PRISON);confirm(2,[MATA],0);read();info('\nnada revelado pra mim');console.log(opp(),S.oppSeen.size,S.rec.vistas.length);
process.exit(0);
