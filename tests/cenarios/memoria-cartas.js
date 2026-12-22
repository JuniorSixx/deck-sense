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
const F={}; const zone=(c,l)=>(F[c+':'+l]=F[c+':'+l]||Array(l===4||l===8?5:0).fill(null));
const mk=(code,position,controller,o={})=>({code,position,attack:+C(code).atk,defense:+C(code).def,level:+C(code).level,isPublic:(position&5)!==0,...o});
S.lib={duelQueryLocation:(d,{controller,location})=>zone(controller,location),duelQueryField:()=>({players:[{lp:4500,deck_size:30,hand_size:1,grave_size:0,banish_size:0,extra_size:15},{lp:2900,deck_size:30,grave_size:0,banish_size:0,extra_size:15}],chain:[]})};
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
const [SCARE,HAND6,BRAIN,MAGE,UNI,MAT,AXE,BEN,STAR,REAPER,ZOMA,DEC,CAP,BOOK,MST]=[98427577,78792195,87910978,83746708,56747793,22609617,40619825,84430950,44508094,85684223,79852326,51452091,2460565,14087893,5318639];

// 1) Espantalho: ativa, nega e se baixa de novo
S.turn=4;S.turnPlayer=1;
put(0,8,0,SCARE,10); read(); console.log('baixada nova, não sei qual é:',opp());
put(1,4,0,MAT,1); hand(BRAIN,MAGE,UNI);
S.attackCount.set('1:0',1); zone(0,8)[0].position=5; zone(0,8)[0].isPublic=true; msg({type:70,code:SCARE,controller:0,location:8,sequence:0,position:5}); read();
turnTo(0,8,0,10); read(); console.log('se baixou de novo:',opp());
S.phase=8;S.prompt={type:10,player:1,attacks:[{code:MAT,location:4,sequence:0,controller:1}]};show('mesmo turno: o Espantalho já foi gasto');
S.attackCount.clear();S.phase=4;S.turn=6;
idle();show('2 turnos depois: Mataza e equipamentos contra o Espantalho conhecido');
hand(MAGE,AXE);idle();show('mesma coisa, com Machado: 2 ataques, 1 é negado');hand(BRAIN,MAGE,UNI);take(1,4,0); put(1,4,0,HAND6,1);
idle();show('um ataque só contra o Espantalho conhecido: não gastar equipamento');
battle();show('Batalha: um ataque só contra o Espantalho conhecido');S.phase=4;
put(1,8,0,DEC,5);idle();show('mesma coisa com Decreto Real ligado: ataque livre');take(1,8,0);
take(1,4,0);put(0,4,0,HAND6,1);hand(BRAIN,MAGE,MAGE,UNI);
idle();show('Controle Cerebral pra atacar no Espantalho conhecido (duelo do print)');
hand(MST);take(0,4,0);put(1,4,0,MAT,1);idle();show('Tufão na mão contra o Espantalho conhecido');take(1,4,0);put(0,8,1,SCARE,10);read();console.log('entrou outra baixada, essa eu não conheço:',opp());
msg({type:36,location:8,cards:[]});read();console.log('embaralhou as baixadas, esqueci:',opp());

// 2) Livro da Lua num monstro dele
clear();S.turn=3;put(0,4,0,STAR,1);read();turnTo(0,4,0,8);S.turn=4;put(0,4,1,REAPER,1);hand(BEN,AXE);put(1,4,0,CAP,1);
idle({summons:[]});console.log('\nvirado com Livro da Lua:',opp());show('Stardust virado e Reaper que não morre em batalha');
take(0,4,0);put(0,4,0,CAP,8);read();console.log('saiu e entrou outro virado: não sei',opp());
clear();put(0,4,0,REAPER,1);put(1,4,0,BEN,1);hand(AXE,MAGE);idle({summons:[]});show('Ben Kei contra Reaper em ataque: dano repetido');
clear();put(0,4,0,ZOMA,4);put(1,4,0,CAP,1);battle();show('Zoma devolve o dano');S.phase=4;
// registro: a baixada desconhecida continua escondida
clear();put(0,8,0,SCARE,10);put(0,4,0,STAR,8);idle();console.log('\nregistro:',JSON.stringify(window.__DA_SNAP(S.state,S.prompt).state.players[0].spells[0]),JSON.stringify(window.__DA_SNAP(S.state,S.prompt).state.players[0].monsters[0]));
process.exit(0); // o painel deixa um relógio ligado
