/* 콩콩 파티게임: 같이 놀기(방) — 홈 카드, 게임 고르기, 보드게임 도장깨기, 점수 대결, 파티게임 */
Object.assign(T.ko,{tgT:'친구랑 같이 놀기',tgS:'각자 폰으로 최대 6명까지',tgMake:'방 만들기',tgOpen:'열린 방',tgNone:'열린 방이 없어요. 방을 만들어 친구를 불러 보세요!',tgOn:n=>`접속 중 ${n}명`,tgOff:'친구를 추가하면 같이 놀 수 있어요',tgStart:'같이 놀기 시작',tgStartS:'친구와 방을 만들어 여러 게임을 함께 해요',tgAdd:'친구 추가',tgConn:'연결하는 중…',tgRetry:'다시 연결',tgCall:'부르기',tgWith:'친구랑 같이 하기',msMini:n=>`미션 ${n}/3`,spinM:'행운 룰렛',
 pkAll:'전체',pkParty:'파티',pkBoard:'보드',pkScore:'점수 대결',pkPuzzle:'퍼즐 대결',pkQuiz:'퀴즈',pkRand:'아무거나!',pkN:n=>`${n}가지 게임`,
 mpRule_duel:'두 명이 두고 나머지는 구경해요. 이긴 사람이 계속 두는 도장깨기!',mpRule_score:'같은 시간 동안 누가 점수를 가장 많이 낼까요?',mpRule_nunchi:'차례 없이 눈치껏 숫자를 외쳐요. 동시에 외치거나 마지막까지 남으면 걸려요!',mpRule_zero:'엄지를 몇 개 들지 고르고, 차례인 사람이 전체 엄지 수를 맞혀요. 두 손을 먼저 빼면 승리!',mpRule_bomb:'문제를 맞혀야 폭탄을 넘길 수 있어요. 내 손에서 터지면 걸려요!',mpRule_chair:'음악이 멈추면 재빨리 의자에 앉아요. 가장 늦은 사람이 나가요',mpRule_coin:'앞면일까 뒷면일까? 끝까지 맞히는 사람이 승리!',mpRule_balloon:'한 번에 1~3번 바람을 넣어요. 터뜨린 사람이 걸려요!',mpRule_ladder:'모두 같은 사다리를 타요. 누가 뽑힐까요?',mpRule_show:'한 사람이 설명하고 나머지가 맞혀요. 같은 곳에 있거나 영상 통화할 때 좋아요',
 duVs:(a,b)=>`${a} 대 ${b}`,duWatch:'구경 중',duMine:'내 차례예요!',duTurn:n=>`${n} 차례`,duGive:'기권',duGiveQ:'정말 기권할까요?',duWin:n=>`${n}이(가) 이겼어요!`,duDraw:'비겼어요!',duNext:(a,b)=>`다음 판: ${a} 대 ${b}`,duTime:'한 수 제한 시간',duSec:n=>`${n}초`,duOut:n=>`${n}의 시간이 끝났어요`,duLeft:n=>`${n}이(가) 나갔어요`,duGave:n=>`${n}이(가) 기권했어요`,duWinN:n=>`${n}승`,duAgain:'다음 판',duRule:'틱택토 규칙',
 scTime:'시간',scSec:n=>`${n}초`,scWait:'다른 친구들을 기다리는 중…',scMine:n=>`내 점수 ${n}`,scLeft:'남은 시간',
 pgRound:n=>`${n}판`,pgRounds:'몇 판',pgReady:'준비!',pgLost:n=>`${n}이(가) 걸렸어요!`,pgOut:n=>`${n} 탈락!`,pgWin:n=>`${n}이(가) 이겼어요!`,pgMe:'나',pgNobody:'모두 통과!',pgSec:n=>`${n}초`,
 nuGo:'눈치 게임 시작!',nuSaid:n=>`${n}번 외쳤어요`,nuSame:'동시에 외쳤어요!',nuLast:'마지막까지 남았어요!',nuTime:'아무도 안 외쳤어요!',nuTip:'다음 숫자를 외치려면 눌러요',
 zeCall:n=>`${n}의 차례`,zeMy:'내 차례! 전체 엄지가 몇 개일까요?',zeThumb:'들 엄지 수',zeNum:'외칠 숫자',zeGo:'외치기!',zeHit:'맞혔어요! 한 손을 빼요',zeMiss:n=>`${n}! 아쉽게 틀렸어요`,zeSum:n=>`엄지 ${n}개`,zeDone:'골랐어요. 기다리는 중…',zeHands:'손',
 boHold:n=>`${n}이(가) 폭탄을 들고 있어요!`,boMe:'폭탄이 나한테! 빨리 맞혀요',boBoom:'펑!!',boTip:'정답을 누르면 폭탄이 넘어가요',
 chMus:'음악이 나오는 동안 기다려요…',chSit:'지금! 의자에 앉아요!',chEarly:'앗, 아직이에요! (벌칙 0.5초)',chSat:n=>`${n}초!`,chLeft:n=>`의자 ${n}개`,
 coQ:'앞면일까요, 뒷면일까요?',coH:'앞',coT:'뒤',coRes:x=>`${x}면이 나왔어요!`,coAll:'모두 틀려서 한 번 더!',coOutMe:'이번엔 구경해요',
 baMy:'내 차례! 몇 번 불까요?',baTurn:n=>`${n}이(가) 바람을 넣어요`,baP:n=>`${n}번`,baBoom:'펑! 풍선이 터졌어요',
 laGo:'사다리 출발!',laMode:'무엇을 정할까요?',laM_order:'순서',laM_win:'당첨 1명',laM_pen:'벌칙 1명',laRes:'사다리 결과',laPrize:'당첨!',laBlank:'꽝',laPen:'벌칙!',laPass:'통과',laAgain:'다시 타기',laRank:n=>`${n}등`,
 shYou:'내가 설명할 차례예요',shYouS:'친구들에게 화면이 안 보이게 들어요',shTurn:n=>`${n}이(가) 설명해요`,shAct:'말없이 몸짓으로만!',shShout:'소리 내지 말고 입 모양으로만!',shPass:'패스',shWho:'맞힌 친구를 눌러요',shGot:n=>`${n} 정답!`,shCnt:n=>`맞힌 개수 ${n}`,shTime:'한 사람 시간',shRes:(n,k)=>`${n}: ${k}개 성공`});
Object.assign(T.en,{tgT:'Play together',tgS:'Up to 6 friends, each on their own phone',tgMake:'Create room',tgOpen:'Rooms',tgNone:'No open rooms yet. Create one and call your friends!',tgOn:n=>`${n} online`,tgOff:'Add friends to play together',tgStart:'Play together',tgStartS:'Create a room and play lots of games with friends',tgAdd:'Add friends',tgConn:'Connecting…',tgRetry:'Reconnect',tgCall:'Call',tgWith:'Play with friends',msMini:n=>`Goals ${n}/3`,spinM:'Spin',
 pkAll:'All',pkParty:'Party',pkBoard:'Board',pkScore:'Score battle',pkPuzzle:'Puzzle race',pkQuiz:'Quiz',pkRand:'Random!',pkN:n=>`${n} games`,
 mpRule_duel:'Two play, the rest watch. The winner stays on!',mpRule_score:'Who can score the most in the same time?',mpRule_nunchi:'No turns: call the next number when you dare. Same time or last one standing loses!',mpRule_zero:'Pick how many thumbs to raise. The caller guesses the total. Drop both hands first to win!',mpRule_bomb:'Answer the question to pass the bomb. Do not be holding it when it blows!',mpRule_chair:'Grab a chair as soon as the music stops. The slowest is out',mpRule_coin:'Heads or tails? The last one guessing right wins!',mpRule_balloon:'Pump 1 to 3 times each turn. Whoever pops it loses!',mpRule_ladder:'Everyone rides the same ladder. Who gets picked?',mpRule_show:'One explains, the others guess. Best in the same room or on a video call',
 duVs:(a,b)=>`${a} vs ${b}`,duWatch:'Watching',duMine:'Your turn!',duTurn:n=>`${n}'s turn`,duGive:'Resign',duGiveQ:'Resign this game?',duWin:n=>`${n} wins!`,duDraw:"It's a draw!",duNext:(a,b)=>`Next: ${a} vs ${b}`,duTime:'Time per move',duSec:n=>`${n}s`,duOut:n=>`${n} ran out of time`,duLeft:n=>`${n} left`,duGave:n=>`${n} resigned`,duWinN:n=>`${n} win${n===1?'':'s'}`,duAgain:'Next game',duRule:'Tic-tac-toe rules',
 scTime:'Time',scSec:n=>`${n}s`,scWait:'Waiting for the others…',scMine:n=>`My score ${n}`,scLeft:'Time left',
 pgRound:n=>`Round ${n}`,pgRounds:'Rounds',pgReady:'Ready!',pgLost:n=>`${n} got caught!`,pgOut:n=>`${n} is out!`,pgWin:n=>`${n} wins!`,pgMe:'Me',pgNobody:'Everyone is safe!',pgSec:n=>`${n}s`,
 nuGo:'Here we go!',nuSaid:n=>`You called ${n}`,nuSame:'Called at the same time!',nuLast:'Last one left!',nuTime:'Nobody called!',nuTip:'Tap to call the next number',
 zeCall:n=>`${n}'s call`,zeMy:'Your call! How many thumbs in total?',zeThumb:'Thumbs up',zeNum:'Your number',zeGo:'Call it!',zeHit:'Correct! One hand down',zeMiss:n=>`${n}! Not this time`,zeSum:n=>`${n} thumbs`,zeDone:'Locked in. Waiting…',zeHands:'hands',
 boHold:n=>`${n} is holding the bomb!`,boMe:'You have the bomb! Quick, answer!',boBoom:'BOOM!!',boTip:'The right answer passes the bomb',
 chMus:'Wait while the music plays…',chSit:'Now! Grab a chair!',chEarly:'Too early! (0.5s penalty)',chSat:n=>`${n}s!`,chLeft:n=>`${n} chairs`,
 coQ:'Heads or tails?',coH:'Heads',coT:'Tails',coRes:x=>`It's ${x}!`,coAll:'Everyone missed. Try again!',coOutMe:'You are watching now',
 baMy:'Your turn! How many pumps?',baTurn:n=>`${n} is pumping`,baP:n=>`${n}`,baBoom:'Pop! The balloon burst',
 laGo:'Off we go!',laMode:'What are we picking?',laM_order:'Order',laM_win:'One winner',laM_pen:'One penalty',laRes:'Ladder results',laPrize:'Winner!',laBlank:'Nope',laPen:'Penalty!',laPass:'Safe',laAgain:'Ride again',laRank:n=>`#${n}`,
 shYou:'Your turn to explain',shYouS:'Hold the phone so nobody else can see',shTurn:n=>`${n} is explaining`,shAct:'Gestures only, no talking!',shShout:'Lips only, no sound!',shPass:'Pass',shWho:'Tap the friend who got it',shGot:n=>`${n} got it!`,shCnt:n=>`${n} correct`,shTime:'Time per person',shRes:(n,k)=>`${n}: ${k} correct`});

/* ================= 방에서 할 수 있는 게임 더하기 ================= */
const MPG_NEW=[
 {id:'p_nunchi',e:'nunchi',ic:'👀',min:3,base:'nunchi'},{id:'p_bomb',e:'bomb',ic:'💣',min:2,base:'bomb'},{id:'p_chair',e:'chair',ic:'🪑',min:2,base:'chair'},{id:'p_zero',e:'zero',ic:'👍',min:2,base:'zero'},
 {id:'p_balloon',e:'balloon',ic:'🎈',min:2,base:'balloon'},{id:'p_coin',e:'coin',ic:'🪙',min:2,base:'coin'},{id:'p_ladder',e:'ladder',ic:'🪜',min:2,base:'ladder'},
 {id:'s_act',e:'show',rg:'act',ic:'🕺',min:2,base:'act'},{id:'s_shout',e:'show',rg:'shout',ic:'🎧',min:2,base:'shout'},
 {id:'d_chess',e:'duel',rg:'chess',ic:'♟️',min:2,base:'chess'},{id:'d_janggi',e:'duel',rg:'janggi',ic:'🀄',min:2,base:'janggi'},{id:'d_omok',e:'duel',rg:'omok',ic:'⚫',min:2,base:'omok'},{id:'d_othello',e:'duel',rg:'othello',ic:'⚪',min:2,base:'othello'},{id:'d_c4',e:'duel',rg:'c4',ic:'🔴',min:2,base:'c4'},{id:'d_ttt',e:'duel',rg:'ttt',ic:'⭕',min:2,base:'ttt'},
 {id:'c_match3',e:'score',rg:'match3',ic:'🐻',min:2,base:'match3'},{id:'c_mole',e:'score',rg:'mole',ic:'🔨',min:2,base:'mole'},{id:'c_g2048',e:'score',rg:'g2048',ic:'🔢',min:2,base:'g2048'},{id:'c_hexa',e:'score',rg:'hexa',ic:'🔶',min:2,base:'hexa'}];
MPG_NEW.forEach(g=>{MPG.push(g);MPGB[g.id]=g});
Object.assign(S.mp,{du:S.mp.du||60,st:S.mp.st||120,pr:S.mp.pr||5,ld:S.mp.ld||'pen',sh:S.mp.sh||60});
const mpOpt=(box,lab,arr,k,f)=>box.appendChild(optBox(t(lab),pills(arr,S.mp[k],f,v=>{S.mp[k]=v;saveS();MP.key='';mpRender()})));
const mpCat=g=>g.e==='quiz'?'quiz':g.e==='race'?'puzzle':g.e==='duel'?'board':g.e==='score'?'score':'party';
const zeroSc=()=>Object.fromEntries(mpPl().map(u=>[u,0]));
/* 방을 나간 친구도 이름과 얼굴이 남도록 기억해 둬요 */
const uP=u=>(MP&&((MP.hub&&MP.hub.pl||{})[u]||(MP.plc||{})[u]))||{};
const uName=u=>u===NET.uid?t('pgMe'):netName(uP(u));
/* 받침이 있는 이름 뒤에는 '이', 없으면 '가' */
const uNames=L=>L.map(uName).join(', ');

/* ---------- 게임 고르기 (종류별로 모아 보기) ---------- */
let PKC='all';
mpPickDlg=function(fid,change){if(NET.st!=='on')return toast(t('netOff'));const all=mpVis(),n=change?mpPl().length:0;
  const C=[['all','✨','pkAll'],['party','🎉','pkParty'],['board','♟️','pkBoard'],['score','🏆','pkScore'],['puzzle','🧩','pkPuzzle'],['quiz','❓','pkQuiz']];
  const card=g=>{const b=GBY[g.base];return `<button class="pkg" data-m="${g.id}" ${change&&g.max&&n>g.max?'disabled':''}>${b?gArt(b)+'</span>':`<span class="gta">${g.ic}</span>`}<b>${esc(mpName(g))}</b><small>👫 ${esc(mpRange(g))}</small></button>`};
  const list=()=>C.slice(1).filter(c=>PKC==='all'||c[0]===PKC).map(c=>{const L=all.filter(g=>mpCat(g)===c[0]);return `<h4 class="mpsh">${c[1]} ${esc(t(c[2]))} <i>${L.length}</i></h4><div class="pkgr">${L.map(card).join('')}</div>`}).join('');
  openDlg(`<div class="mppick pkk"><h3>🎮 ${esc(change?t('mpChange'):fid?t('frPickGame',netName(NET.prof[fid])):t('mpPickT'))}</h3><div class="pktabs">${C.map(c=>`<button data-c="${c[0]}" class="${c[0]===PKC?'on':''}">${c[1]} ${esc(t(c[2]))}</button>`).join('')}</div><div class="pkl" id="pkL"></div><div class="pkb"><button class="btn" id="pgNo">${esc(t('close'))}</button><button class="btn pri" id="pkR">🎲 ${esc(t('pkRand'))}</button></div></div>`);
  const go=id=>{closeDlg();if(change)return mpSetGame(id);mpCreate(id,fid?[fid]:null)};
  const draw=()=>{const L=$('#pkL');L.innerHTML=list();L.scrollTop=0;L.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{pop();go(b.dataset.m)})};draw();
  document.querySelectorAll('.pktabs button').forEach(b=>b.onclick=()=>{pop();PKC=b.dataset.c;document.querySelectorAll('.pktabs button').forEach(x=>x.classList.toggle('on',x===b));draw()});
  $('#pkR').onclick=()=>{const L=all.filter(g=>(PKC==='all'||mpCat(g)===PKC)&&!(change&&g.max&&n>g.max)&&(!change||g.min<=n));if(!L.length)return;ding();go(rnd(L).id)};$('#pgNo').onclick=closeDlg};

/* ---------- 홈: 친구랑 같이 놀기 (얇은 줄) ---------- */
function tgCard(){const c=el('div','card tgc');c.id='tgCard';tgcPaint(c);return c}
function tgcPaint(c){c=c||$('#tgCard');if(!c)return;const on=PR.netOn&&NET.st==='on',ids=on?Object.keys(NET.fr||{}).filter(f=>NET.mut[f]!==false):[],live=ids.filter(f=>(NET.stat[f]||{}).on).length;
  const k=[PR.netOn?1:0,NET.st,ids.length,live,LANG].join('|');if(c._k===k&&c.firstChild){if(on)tgCount(c);return}c._k=k;
  const head=(sub)=>`<div class="tgh"><b>🎉 ${esc(t('tgT'))}</b>${sub?`<small>${sub}</small>`:''}</div>`;
  if(!PR.netOn){c.className='card tgc one';c.innerHTML=head('')+`<button class="btn pri tgb" type="button">${esc(t('tgStart'))}</button>`;c.querySelector('.tgb').onclick=()=>{pop();nav('friends')};return}
  if(!on){const ld=NET.st==='loading'||NET.st==null;c.className='card tgc one';c.innerHTML=head(ld?esc(t('tgConn')):'')+(ld?'':`<button class="btn tgb" type="button">🔄 ${esc(t('tgRetry'))}</button>`);const b=c.querySelector('.tgb');if(b)b.onclick=()=>{pop();netStart();setTimeout(()=>tgcPaint(),400)};return}
  c.className='card tgc';c.innerHTML=head(live?`<em class="tgon">● ${esc(t('tgOn',live))}</em>`:ids.length?'':esc(t('tgOff')))+`<div class="tgg"><button class="btn pri tgb" type="button">🎮 ${esc(t('tgMake'))}</button><button class="btn tgo" type="button">🚪 ${esc(t('tgOpen'))} <i>${TGN.n}</i></button></div>`;
  c.querySelector('.tgb').onclick=()=>{pop();mpPickDlg()};c.querySelector('.tgo').onclick=()=>{pop();tgOpenDlg()};tgCount(c)}
/* 지금 열린 방: 친구가 들어가 있는 방 + 나를 부른 방 */
const TGN={n:0,inv:0};
function tgLoad(){const now=Date.now(),R=new Map(),add=r=>{if(!R.has(r))R.set(r,{inv:null});return R.get(r)};
  for(const [f,s] of Object.entries(NET.stat||{}))if(s&&s.on&&s.r&&NET.fr[f]&&NET.mut[f]!==false)add(s.r);
  for(const [f,v] of Object.entries(NET.inv||{}))if(v&&v.r&&v.at&&now-v.at<15*60000&&GBY[v.g])add(v.r).inv=[f,v];
  return Promise.all([...R.entries()].map(([r,o])=>mpRoomGet(r).then(rd=>[r,o,rd]))).then(rows=>{
    const L=rows.filter(([r,o,rd])=>rd&&!rd.lf&&(rd.mp?MPGB[rd.g]:GBY[rd.g])&&!(MP&&MP.pid===r)).map(([r,o,rd])=>{const mg=rd.mp?MPGB[rd.g]:null,pl=rd.pl||{},cnt=rd.mp?Object.keys(pl).length:(rd.gu?2:1),max=rd.mp?mpMaxOf(rd.g):2,ok=(rd.h===NET.uid||!!NET.fr[rd.h]),full=cnt>=max&&!pl[NET.uid];
      return {r,o,g:GBY[mg?mg.base:rd.g],nm:mg?mpName(mg):msGN(rd.g),host:netName(NET.prof[rd.h]||{n:rd.hn}),wait:rd.st==='wait'||(!rd.mp&&!rd.gu),cnt,max,full,ok,pl:Object.values(pl).slice(0,4)}}).sort((a,b)=>(b.o.inv?1:0)-(a.o.inv?1:0)||(b.wait?1:0)-(a.wait?1:0));
    TGN.n=L.length;TGN.inv=L.filter(x=>x.o.inv).length;return L})}
const tgBadge=c=>{const b=(c||document).querySelector('.tgo');if(!b)return;b.querySelector('i').textContent=TGN.n;b.classList.toggle('has',TGN.n>0);b.classList.toggle('inv',TGN.inv>0)};
function tgCount(c){tgBadge(c);tgLoad().then(()=>tgBadge()).catch(()=>{})}
/* 누르면 열리는 방 목록 창 */
function tgOpenDlg(){openDlg(`<div class="tgdl"><h3>🚪 ${esc(t('tgOpen'))}</h3><div class="tgr" id="tgR"><div class="tgld"><i></i></div></div><div class="pkb"><button class="btn" id="tgNo">${esc(t('close'))}</button><button class="btn pri" id="tgMk">🎮 ${esc(t('tgMake'))}</button></div></div>`);
  $('#tgNo').onclick=closeDlg;$('#tgMk').onclick=()=>{pop();closeDlg();mpPickDlg()};const box=$('#tgR');tgRooms(box);const id=setInterval(()=>{if(!box.isConnected||!$('#ov').classList.contains('on'))return clearInterval(id);tgRooms(box)},4000)}
function tgRooms(box){const put=(k,h)=>{if(box._k===k)return;box._k=k;box.innerHTML=h};
  return tgLoad().then(L=>{tgBadge();if(!box.isConnected)return;if(!L.length)return put('none',`<p class="tgno">${esc(t('tgNone'))}</p>`);
    put(JSON.stringify(L.map(x=>[x.r,x.nm,x.cnt,x.wait,!!x.o.inv,x.ok,LANG])),L.map(x=>`<div class="tgrow${x.o.inv?' inv':''}">${gArt(x.g)}</span><div class="tgrt"><b>${esc(x.nm)}</b><small>👑 ${esc(x.host)} · ${esc(x.o.inv?'📨 '+t('mpInvitedMe'):x.wait?t('mpWaiting'):t('mpPlaying'))}</small><span class="tgrp">${x.pl.map(p=>mpAv(p)).join('')}<em>${x.cnt}/${x.max}</em></span></div><button class="btn sm ${x.full||!x.ok?'':'pri'}" type="button" data-r="${esc(x.r)}" ${x.full||!x.ok?'disabled':''}>${esc(x.full?t('mpFull'):!x.ok?t('mpOnlyHostF'):t('mpEnter'))}</button></div>`).join(''));
    box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{pop();closeDlg();netJoin(b.dataset.r)})}).catch(()=>{if(box.isConnected&&!box._k)put('none',`<p class="tgno">${esc(t('tgNone'))}</p>`)})}
const onHomeV=()=>$('#home').classList.contains('on');
{const f=netBadge;netBadge=function(){f();if(onHomeV()){clearTimeout(tgcPaint._t);tgcPaint._t=setTimeout(()=>tgcPaint(),350)}}}
setInterval(()=>{if(!document.hidden&&onHomeV()&&PR.netOn)tgcPaint()},8000);
/* 랜덤 · 룰렛 · 미션: 캐릭터 카드 아래쪽의 작은 줄 */
quickRow=function(r){const M=msToday(),n=M.l.filter(m=>m.ok).length;r.innerHTML='';const mk=(ic,lab,fn,dot)=>{const x=el('button','kgo',`<span aria-hidden="true">${ic}</span><b>${esc(lab)}</b>${dot?'<i class="khdot"></i>':''}`);x.type='button';x.onclick=e=>{e.stopPropagation();pop();fn()};r.appendChild(x)};
  mk('🎲',t('rlSolo'),()=>roulette(true));mk('🎡',t('spinM'),()=>spinDialog(),spinReady());mk('⭐',t('msMini',n),()=>msDialog(),M.l.every(m=>m.ok)&&!M.bon);return r};
/* 게임 준비 화면: 이 게임으로 바로 방 만들기 */
{const f=lobby;lobby=function(g){f(g);const L=MPG.filter(m=>m.base===g.id&&!(isEN()&&m.ko));if(!L.length)return;const m=L.find(x=>x.id[0]!=='q'||x.qs===g.id)||L[0],b=el('button','btn tgwf',`<span>👫</span><b>${esc(t('tgWith'))}</b><small>${esc(mpRange(m))}</small>`);b.type='button';b.onclick=()=>{pop();if(!PR.netOn||NET.st!=='on')return nav('friends');mpCreate(m.id)};
  const go=[...document.querySelectorAll('#lobby .row.center')].find(x=>x.querySelector('.btn.pri.big'));if(go)go.after(b);else{const w=$('#lobby .lobby');if(w)w.appendChild(b)}}}

/* ================= 말 대신 표정 보내기 (방 안 모두에게) ================= */
const EMO_L=['👏','😂','😮','😭','❤️','🔥'];
function emoBar(){let b=$('#mpEmo');const st=history.state||{},H=MP&&MP.hub,want=!!(H&&!MP.gone&&st.v==='mp'&&mpPl().length>1&&!(H.st==='play'&&['worm','hockey','score'].includes(mpG(H.g).e))&&!(SES&&SES.race&&SES.race.on));
  if(!want){if(b)b.remove();return}if(b)return;b=el('div','',`<button type="button" class="emt" aria-label="emoji">😀</button><div class="eml">${EMO_L.map(e=>`<button type="button">${e}</button>`).join('')}</div>`);b.id='mpEmo';document.body.appendChild(b);
  b.querySelector('.emt').onclick=()=>{pop();b.classList.toggle('open')};b.querySelectorAll('.eml button').forEach(x=>x.onclick=()=>{const now=Date.now();if(now-(emoBar._t||0)<900)return;emoBar._t=now;pop();mpMine({em:{e:x.textContent,t:now}});emoFly(NET.uid,x.textContent)})}
function emoFly(u,e){if(!EMO_L.includes(e)||!MP)return;const f=el('div','emf',`<span>${e}</span><small>${esc(uName(u))}</small>`);f.style.left=(12+Math.random()*60)+'%';document.body.appendChild(f);setTimeout(()=>f.remove(),2300)}
{const f=mpNode;mpNode=function(uid,v){if(MP&&v&&v.em&&uid!==NET.uid){MP.emT=MP.emT||{};if(MP.emT[uid]!==v.em.t){const first=MP.emT[uid]===undefined&&Date.now()-(+v.em.t||0)>8000;MP.emT[uid]=v.em.t;if(!first)emoFly(uid,v.em.e)}}f(uid,v)}
 const r=mpRender;mpRender=function(){if(MP&&MP.hub&&MP.hub.pl)MP.plc=Object.assign(MP.plc||{},MP.hub.pl);r();emoBar()};const l=mpLeave;mpLeave=function(){const was=!!MP;duStop();l();if(was)setTimeout(emoBar,0)};const rt=uiAfter;uiAfter=function(){rt();emoBar()}}

/* ================= 보드게임 도장깨기 =================
   방장 칸: x {p1,p2,q:[기다리는 사람],fm,tr,T,win,why}  ·  내 칸: du {r:판, m:[내가 둔 수들], gv:1이면 기권}
   두 사람이 자기 칸에 둔 수를 차례대로 적으면, 모두의 폰이 똑같이 따라 둬요. */
let DU=null;
const duEnc=(m,v)=>m==='chess'?[v.f,v.t,v.pr||0].join('.'):m==='janggi'?[v.f,v.t].join('.'):+v;
const DUE={chess:{turn:()=>CE.turn>0?1:2,over:()=>CH.res?{w:CH.res.type==='mate'?(CH.res.winner>0?1:2):0}:null,play(v){const [f,to,pr]=String(v).split('.').map(Number),x=CE.legal().find(q=>q.f===f&&q.t===to&&((q.pr||0)===(pr||0)));if(!x)return 0;CH.remote=true;chessDo(x);CH.remote=false;return 1},show:()=>chessShow(),init:()=>chessNew()},
 janggi:{turn:()=>JE.turn>0?1:2,over:()=>JG.res?{w:JG.res.winner?(JG.res.winner>0?1:2):0}:null,play(v){const [f,to]=String(v).split('.').map(Number),x=JE.legal().find(q=>q.f===f&&q.t===to);if(!x)return 0;JG.remote=true;jgDo(x);JG.remote=false;return 1},show:()=>jgShow(),init:()=>MODES.janggi.init()},
 omok:{turn:()=>O.turn,over:()=>O.over?{w:O.win?O.turn:0}:null,play(v){if(O.b[v]||O.over||!(v>=0&&v<N*N))return 0;O.remote=true;place(v);O.remote=false;return 1},show:()=>omokShow(),init:()=>omokNew()},
 othello:{turn:()=>OT.turn,over:()=>{if(!OT.over)return null;const a=otCount(OT.b,1),b=otCount(OT.b,2);return {w:a===b?0:a>b?1:2}},play(v){if(OT.over||!otFlips(OT.b,v,OT.turn).length)return 0;OT.remote=true;otPlay(v);OT.remote=false;return 1},show:()=>otShow(),init:()=>MODES.othello.init()},
 c4:{turn:()=>C4.turn,over:()=>C4.over?{w:C4.win?C4.turn:0}:null,play(v){if(C4.over||c4Row(C4.b,v)<0)return 0;C4.remote=true;c4Play(v);C4.remote=false;return 1},show:()=>c4Show(),init:()=>MODES.c4.init()},
 ttt:{turn:()=>TT.turn,over:()=>TT.over?{w:TT.win?TT.turn:0}:null,play(v){if(TT.over||TT.b[v]||!(v>=0&&v<9))return 0;TT.remote=true;ttPlay(v);TT.remote=false;return 1},show:()=>ttShow(),init:()=>MODES.ttt.init()}};
const duName=s=>DU?uName(DU.p[s]):'';
const duReady=()=>!!(DU&&MP&&MP.hub&&MP.hub.st==='play'&&MP.hub.rd===DU.rd&&!DU.end);
const duOn=()=>!!(DU&&SES&&SES.net&&SES.net.du&&MP&&history.state&&history.state.v==='mp');
function duStop(){if(!DU)return;DU=null;if(SES&&SES.net&&SES.net.du){SES=null;NET.rd=null}}
function duStart(H,mg){const x=H.x||{},g=GBY[mg.rg],me=NET.uid,seat=me===x.p1?1:me===x.p2?2:0;
  if(!DU||DU.rd!==H.rd||DU.g!==mg.rg){DU={rd:H.rd,g:mg.rg,p:{1:x.p1,2:x.p2},n:{1:0,2:0},mine:[],seat,last:performance.now(),end:null,T:x.T||60};
    SES={g,type:g.mode,solo:false,mp:1,rec:[0,0],lv:5,net:{rid:'mp',host:true,seat,du:1}};NET.rd={hs:1,gu:1,st:'play',fmH:x.fm,fmG:x.fm,tr:x.tr,round:0};DUE[g.mode].init();if(g.mode==='chess'&&!seat)CH.flip=false;
    if(seat){mpMine({du:{r:H.rd,m:['-']}});if(seat===1)setTimeout(()=>{if(duOn()&&DU.rd===H.rd)toast(t('duMine'))},300)}ding()}
  DUE[DU.g].show();duSync()}
function duList(s){const u=DU.p[s];if(s===DU.seat)return DU.mine;const d=MP.nodes[u]&&MP.nodes[u].du;return d&&d.r===DU.rd&&d.m?Object.values(d.m).filter(v=>v!=='-'):[]}
function duSend(mv){if(!DU||!DU.seat)return;const e=duEnc(DU.g,mv);DU.mine.push(e);DU.n[DU.seat]++;DU.last=performance.now();mpMine({du:{r:DU.rd,m:['-',...DU.mine]}});}
function duSync(){if(!DU||!SES||!SES.net||!SES.net.du)return;const E=DUE[DU.g];let ch=0,g=0;while(g++<600&&!E.over()){const s=E.turn(),L=duList(s);if(L.length<=DU.n[s])break;const v=L[DU.n[s]++];if(E.play(v)){ch++;DU.last=performance.now()}}
  if(ch&&duOn()&&MP.hub.st==='play'){E.show();if(E.turn()===DU.seat&&!E.over())hap(20)}}
function duLeft(){return Math.max(0,DU.T-(performance.now()-DU.last)/1000)}
function duDecorate(P){if(!P||!DU)return;P.querySelectorAll('.dubar,.netbar,.netov').forEach(x=>x.remove());const E=DUE[DU.g],ov=E.over(),s=ov?0:E.turn(),pl=(MP&&MP.hub&&MP.hub.pl)||{},side=k=>`<div class="dus${s===k?' on':''}${DU.p[k]===NET.uid?' me':''}">${mpAv(uP(DU.p[k]))}<b>${esc(duName(k))}</b></div>`;
  const bar=el('div','dubar',`${side(1)}<div class="dum"><b>VS</b><small id="duT">${DU.seat?'':'👀 '+esc(t('duWatch'))}</small></div>${side(2)}`);P.insertBefore(bar,P.children[1]||null);
  const nb=P.querySelector('#cNew,#jNew')||[...P.querySelectorAll('.side .btn.pri')].pop();if(nb){if(DU.seat&&!ov){nb.textContent='🏳️ '+t('duGive');nb.classList.remove('pri');nb.onclick=async()=>{if(!(await askDlg(t('duGiveQ'),{yes:t('duGive')})))return;if(duReady())mpMine({du:{r:DU.rd,m:['-',...DU.mine],gv:1}})}}else nb.remove()}
  P.querySelectorAll('.side p.muted').forEach(p=>{if(p.textContent.startsWith(t('record')))p.remove()})}
MPE.duel={ownEnd:1,
  opts(box){mpOpt(box,'duTime',[30,60,120],'du',v=>t('duSec',v));if(MP.hub.g==='d_ttt')ttRuleBox(box,()=>{MP.key='';mpRender()})},
  start(H,mg){const ids=mpPl(),pv=H.st==='end'&&H.x&&H.x.p1?H.x:null;let p1,p2,q;
    if(pv){const inn=u=>u&&ids.includes(u);q=(pv.q||[]).filter(inn);ids.forEach(u=>{if(u!==pv.p1&&u!==pv.p2&&!q.includes(u))q.push(u)});const w=pv.win,l=w===pv.p1?pv.p2:pv.p1;
      if(!q.length){p1=pv.p2;p2=pv.p1}else if(w){p1=q.shift();p2=w;if(inn(l))q.push(l)}else{p1=q.shift();p2=pv.p2;if(inn(pv.p1))q.push(pv.p1)}
      if(!inn(p1)||!inn(p2)||p1===p2)p1=null}
    if(!p1){const o=shuffle(ids);p1=o[0];p2=o[1];q=o.slice(2)}
    return {x:{p1,p2,q,fm:S.jg.fm||JG_FM[0],tr:S.ttt.rule==='vanish'?'vanish':'classic',T:S.mp.du},sc:H.sc&&pv?H.sc:zeroSc()}},
  key:H=>'duel|'+H.st+'|'+H.rd,
  host(H,el_){if(H.st!=='play'||!DU||DU.rd!==H.rd)return;const x=H.x||{},pl=H.pl||{},E=DUE[DU.g],fin=(w,why)=>{const sc=Object.assign({},H.sc||{});if(w)sc[w]=(sc[w]||0)+1;mpHW({st:'end',x:Object.assign({},x,{win:w||'',why:why||''}),sc})};
    for(const s of [1,2]){const u=DU.p[s],o=DU.p[3-s];if(!pl[u])return fin(pl[o]?o:'','l'+s);const d=MP.nodes[u]&&MP.nodes[u].du;if(d&&d.r===H.rd&&d.gv)return fin(o,'g'+s)}
    const ov=E.over();if(ov){if(!DU.end){DU.end=performance.now();return}if(performance.now()-DU.end>2600)fin(ov.w?DU.p[ov.w]:'','');return}
    if(performance.now()-DU.last>(DU.T+3)*1000){const s=E.turn();fin(DU.p[3-s],'t'+s)}},
  tick(){if(!DU)return;const e=$('#duT');if(!e)return;const E=DUE[DU.g];if(E.over()){e.textContent='🏁';return}const l=Math.ceil(duLeft());e.textContent=`${DU.seat?'':'👀 '}⏱ ${l}`;e.classList.toggle('low',l<=10);if(l<=5&&E.turn()===DU.seat&&DU._b!==l){DU._b=l;beep(700,.05,'square',.08)}},
  node(){duSync()},
  render(sc,H,mg){if(H.st==='play')return duStart(H,mg);duStop();const x=H.x||{},pl=H.pl||{},w=x.win;sc.innerHTML='';sc.appendChild(topBar(mpName(mg),mg.ic));const c=el('div','card mpcard mpend');const s=+String(x.why||'').slice(1),who=s?uName(x['p'+s]):'',why=x.why?({l:'duLeft',g:'duGave',t:'duOut'})[x.why[0]]:null;
    c.innerHTML=`<div class="duend">${[x.p1,x.p2].map(u=>`<div class="${w===u?'win':''}">${w===u?'<i>👑</i>':''}${mpAv(uP(u),'frav')}<b>${esc(uName(u))}</b></div>`).join('<em>VS</em>')}</div><h2>${esc(w?t('duWin',uName(w)):t('duDraw'))}</h2>${why?`<p class="muted center">${esc(t(why,who))}</p>`:''}${mpBoard(H,{fmt:n=>t('duWinN',n)})}`;
    const rw=mpRw('duel',10,4,w===NET.uid?[14,6]:null);if(rw&&(x.p1===NET.uid||x.p2===NET.uid))c.appendChild(rw);sc.appendChild(c);
    if(mpPl().length>2){const nx=MPE.duel.start(H,mg).x;if((x.q||[]).length)c.appendChild(el('p','dunx',esc(t('duNext',uName(nx.p1),uName(nx.p2)))))}
    sc.appendChild(mpBtns(t('duAgain')));if(w===NET.uid){fanfare();confetti(150)}else ding()}};

/* ================= 점수 대결 =================
   모두 같은 시간 동안 자기 폰에서 해요. 내 칸: rs {r:판, s:점수, dn:1이면 끝} */
const SCG={match3:()=>M3?M3.score:0,mole:()=>MO?MO.score:0,g2048:()=>G2?G2.score:0,hexa:()=>HX?HX.score:0};
const scOn=()=>!!(SES&&SES.score&&MP&&MP.hub&&MP.hub.rd===SES.score.r&&!SES.score.dn);
const scTimed=id=>id==='g2048'||id==='hexa';
function scAll(H){const o={};for(const u of Object.keys(H.pl||{})){const n=MP.nodes[u],a=n&&n.rs;if(a&&a.r===H.rd)o[u]=a}return o}
function scRows(H){const A=scAll(H),me=NET.uid,v=u=>u===me&&SES&&SES.score&&SES.score.r===H.rd?SES.score.s:A[u]?+A[u].s||0:0;return Object.keys(H.pl||{}).map(u=>[u,v(u),A[u]&&A[u].dn]).sort((a,b)=>b[1]-a[1])}
function scBar(H){const P=$('#play');if(!P||!H)return;let b=P.querySelector('#scbar');if(!b){b=el('div','scbar');b.id='scbar';const bar=P.querySelector('.bar');if(bar)bar.after(b);else P.prepend(b)}
  const T=SES&&SES.score&&scTimed(SES.type)?Math.max(0,Math.ceil(SES.score.T-(performance.now()-SES.score.t0)/1000)):null;
  const Rw=scRows(H),k=JSON.stringify(Rw.map(r=>r.slice(0,2)));if(b._k===k){const e=b.querySelector('em');if(e&&T!=null){e.textContent=`⏱ ${T}`;e.classList.toggle('low',T<=10)}return}b._k=k;
  b.innerHTML=`${Rw.map(([u,s],i)=>`<span class="${u===NET.uid?'me':''}"><i>${i+1}</i>${mpAv(H.pl[u])}<b>${gn(s)}</b></span>`).join('')}${T==null?'':`<em class="${T<=10?'low':''}">⏱ ${T}</em>`}`}
/* 미니게임이 끝나면(infEnd) 여기로 와요 */
function scEnd(score){const R=SES&&SES.score;if(!R||R.dn)return;R.dn=1;R.s=Math.round(score);SES.ended=true;if(MP&&MP.hub&&MP.hub.rd===R.r)mpMine({rs:{r:R.r,s:R.s,dn:1}});buzz();setTimeout(()=>{if(MP&&SES&&SES.score===R){MP.key='';mpRender()}},900)}
{const f=infEnd;infEnd=function(sc){if(SES&&SES.score)return scEnd(sc);return f(sc)}}
MPE.score={ownEnd:1,
  opts(box){if(scTimed(mpG(MP.hub.g).rg))mpOpt(box,'scTime',[60,120,180],'st',v=>t('scSec',v))},
  start(){return {x:{T:S.mp.st},sc:zeroSc()}},key:H=>'score|'+H.st+'|'+H.rd,
  host(H,el_){if(H.st!=='play')return;const A=scAll(H),ids=Object.keys(H.pl||{}),lim=((scTimed(mpG(H.g).rg)?(H.x||{}).T||120:60)+14)*1000;if(!ids.every(u=>A[u]&&A[u].dn)&&el_<lim)return;mpHW({st:'end',sc:Object.fromEntries(ids.map(u=>[u,A[u]?+A[u].s||0:0]))})},
  tick(H){if(!SES||!SES.score||SES.score.r!==H.rd||H.st!=='play')return;const R=SES.score,now=performance.now();if(!R.dn){R.s=SCG[SES.type]();if(now-(R.w||0)>1500&&R.s!==R.ls){R.w=now;R.ls=R.s;mpMine({rs:{r:R.r,s:R.s}})}
      if(scTimed(SES.type)&&(now-R.t0)/1000>=R.T){if(SES.type==='g2048')G2.done=true;else{HX.done=true;HX.drag=null}toast(t('mqTimeUp'));return scEnd(R.s)}scBar(H)}},
  part(H){const l=$('#scL');if(l)l.innerHTML=MPE.score.list(H)},
  list(H){return `<div class="mprank">${scRows(H).map(([u,s,dn],i)=>`<div class="mpr${u===NET.uid?' me':''}"><span class="mprn">${dn?['🥇','🥈','🥉'][i]||i+1:'⏳'}</span>${mpAv(H.pl[u])}<b>${esc(netName(H.pl[u]))}</b><span class="mprs">${gn(s)}</span></div>`).join('')}</div>`},
  render(sc,H,mg){const g=GBY[mg.rg];
    if(H.st==='end'){if(SES&&SES.score)SES=null;stopAll();return mpEnd(sc,H,mg)}
    if(!SES||!SES.score||SES.score.r!==H.rd){stopAll();SES={g,type:g.mode,solo:false,inf:true,mp:1,lv:8,rec:[0,0],score:{r:H.rd,s:0,t0:performance.now(),T:(H.x||{}).T||120}};MODES[g.mode].init();mpMine({rs:{r:H.rd,s:0}})}
    if(!SES.score.dn){MODES[g.mode].show();const nb=[...document.querySelectorAll('#play .g2w .btn')].find(b=>b.textContent===t('g2New'));if(nb)nb.remove();return scBar(H)}
    sc.innerHTML='';sc.appendChild(topBar(mpName(mg),mg.ic));sc.appendChild(el('div','card mpcard center',`<div class="mpbig">${mg.ic}</div><h2>${esc(t('scMine',gn(SES.score.s)))}</h2><p class="muted">${esc(t('scWait'))}</p><div id="scL">${MPE.score.list(H)}</div>`))}};

/* ================= 파티게임 공통 =================
   방장 칸 x {ph:단계, k:차례 번호, ro:몇 번째 판 …}  ·  내 칸 pa {r,o,k,p, …고른 것} */
const pX=H=>H.x||{};
const pKey=H=>{const x=pX(H);return [H.g,H.st,H.rd,x.ro||0,x.ph||'',x.k||0].join('|')};
function pAct(H,u){const n=MP.nodes[u],a=n&&n.pa,x=pX(H);return a&&a.r===H.rd&&(a.o||0)===(x.ro||0)&&(a.k||0)===(x.k||0)&&a.p===x.ph?a:null}
function pSend(v){const H=MP.hub,x=pX(H),a=Object.assign({r:H.rd,o:x.ro||0,k:x.k||0,p:x.ph},v);MP.pmy=a;return mpMine({pa:a})}
const pMine=H=>{const a=MP.pmy,x=pX(H);return a&&a.r===H.rd&&a.o===(x.ro||0)&&a.k===(x.k||0)&&a.p===x.ph?a:null};
const pW=(H,v,o)=>mpHW(Object.assign({x:Object.assign({},pX(H),v)},o||{}));
const pIn=H=>Object.keys(H.pl||{});
function pAdd(H,L){const sc=Object.assign({},H.sc||{});L.forEach(u=>sc[u]=(sc[u]||0)+1);return sc}
/* 화면 틀: 위에는 친구들(점수·상태), 아래는 게임 */
function pShell(sc,H,mg,st,right){sc.innerHTML='';const x=pX(H);sc.appendChild(topBar(mpName(mg),mg.ic,right===undefined&&x.n?`${x.ro||1} / ${x.n}`:right));const s=el('div','pgpl');s.id='pgPl';sc.appendChild(s);const b=el('div','pgbd');sc.appendChild(b);MP.pst=st;pStrip(H);return b}
function pStrip(H){const s=$('#pgPl');if(!s||!MP)return;const st=MP.pst||(()=>({}));s.innerHTML=Object.keys(H.pl||{}).map(u=>{const o=st(u)||{};return `<div class="pgp${u===NET.uid?' me':''}${o.cur?' cur':''}${o.out?' out':''}${o.ok?' ok':''}">${mpAv(H.pl[u])}<b>${esc(uName(u))}</b><small>${o.tx!=null?o.tx:`⭐ ${(H.sc||{})[u]||0}`}</small></div>`}).join('')}
const pBar=(s)=>`<div class="mqtimer"><i style="animation:pgbar ${s}s linear forwards"></i></div>`;
function pRes(b,ic,title,sub,good){b.appendChild(el('div','pgres'+(good?' good':''),`<div class="pgbig">${ic}</div><h2>${esc(title)}</h2>${sub?`<p>${esc(sub)}</p>`:''}`));if(good){fanfare();confetti(70)}else buzz()}
const pRounds=box=>mpOpt(box,'pgRounds',[3,5,7],'pr',v=>t('pgRound',v));
const pNextRound=(H,v)=>{const x=pX(H);if((x.ro||1)>=(x.n||1))return mpHW({st:'end'});pW(H,Object.assign({ro:(x.ro||1)+1,ph:'rdy',k:0,lost:null,why:null},v||{}))};
const pCount=(b,txt)=>{const c=el('div','pgcd',`<p>${esc(txt)}</p><b>3</b>`);b.appendChild(c);let n=3;beep(520,.1,'triangle',.2);const id=setInterval(()=>{n--;if(!c.isConnected||n<1){clearInterval(id);return}c.querySelector('b').textContent=n;c.querySelector('b').classList.remove('z');void c.offsetWidth;c.querySelector('b').classList.add('z');beep(520,.1,'triangle',.2)},1000)};
const pBase=o=>Object.assign({key:pKey,part(H){pStrip(H)}},o);

/* ---------- 눈치 게임 ---------- */
MPE.nunchi=pBase({opts:pRounds,start(){return {x:{ro:1,n:S.mp.pr,ph:'rdy',k:0,no:0,said:null},sc:zeroSc()}},
  host(H,el_){const x=pX(H),ids=pIn(H),said=x.said||{},un=ids.filter(u=>!said[u]);
    const lose=(L,why)=>pW(H,{ph:'r',lost:L,why},{sc:pAdd(H,ids.filter(u=>!L.includes(u)))});
    if(x.ph==='rdy'){if(el_>3100)pW(H,{ph:'go',k:0,no:0,said:null});return}
    if(x.ph==='go'){if(un.length<=1)return lose(un,'last');const A=un.filter(u=>pAct(H,u));
      if(A.length){if(!MP.nt||MP.nt.k!==MP.key)MP.nt={k:MP.key,t:performance.now()};if(performance.now()-MP.nt.t<600&&A.length<un.length)return;
        A.sort((a,b)=>pAct(H,a).ms-pAct(H,b).ms);const f=pAct(H,A[0]).ms,same=A.filter(u=>pAct(H,u).ms-f<380);if(same.length>1)return lose(same,'same');
        const s2=Object.assign({},said,{[A[0]]:(x.no||0)+1});return pW(H,{k:(x.k||0)+1,no:(x.no||0)+1,said:s2})}
      if(el_>10000)lose(un,'time');return}
    if(x.ph==='r'&&el_>4300)pNextRound(H,{no:0,said:null})},
  render(sc,H,mg){const x=pX(H),said=x.said||{},me=NET.uid,b=pShell(sc,H,mg,u=>{const s=(pX(MP.hub).said||{})[u];return {tx:s?`📣 ${s}`:undefined,ok:!!s,out:x.ph==='r'&&(x.lost||[]).includes(u)}});
    if(x.ph==='rdy')return pCount(b,t('nuGo'));
    if(x.ph==='go'){const n=(x.no||0)+1,m=said[me];if(x.k)beep(500+n*60,.12,'triangle',.22);b.innerHTML=`<div class="nul">${x.no?`<b>${x.no}!</b>`:'👀'}</div><button class="nub" type="button" ${m?'disabled':''}><b>${m?'✓':n}</b><small>${esc(m?t('nuSaid',m):t('nuTip'))}</small></button>`;
      const bt=b.querySelector('.nub');bt.onpointerdown=()=>{if(bt.disabled||pMine(H))return;bt.disabled=true;bt.classList.add('on');pop();pSend({ms:Math.round(performance.now()-MP.phT)})};return}
    const L=x.lost||[],bad=L.includes(me);pRes(b,bad?'😱':'😆',t('pgLost',uNames(L)),t(x.why==='same'?'nuSame':x.why==='last'?'nuLast':'nuTime'),!bad)}});

/* ---------- 제로 게임 ---------- */
MPE.zero=pBase({start(){return {x:{ro:1,ph:'pick',k:1,ord:shuffle(mpPl()),ti:0,hd:null},sc:zeroSc()}},
  cur(H){const x=pX(H),o=(x.ord||[]).filter(u=>(H.pl||{})[u]);return o.length?o[(x.ti||0)%o.length]:null},
  hands(H,u){const h=(pX(H).hd||{})[u];return h==null?2:h},
  host(H,el_){const x=pX(H),ids=pIn(H),c=MPE.zero.cur(H);if(!c)return mpHW({st:'end'});
    if(x.ph==='pick'){if(!ids.every(u=>pAct(H,u))&&el_<20000)return;const th={};let tot=0;ids.forEach(u=>{const a=pAct(H,u),mx=MPE.zero.hands(H,u);th[u]=Math.max(0,Math.min(mx,a?+a.h||0:Math.random()*(mx+1)|0));tot+=th[u]});
      const mx=ids.reduce((s,u)=>s+MPE.zero.hands(H,u),0),ca=pAct(H,c),n=ca&&ca.n!=null?+ca.n:Math.random()*(mx+1)|0,hit=n===tot,hd=Object.assign({},x.hd||{});if(hit)hd[c]=MPE.zero.hands(H,c)-1;const win=hit&&hd[c]<=0;
      return pW(H,{ph:'r',th,tot,num:n,hit:hit?1:0,hd,win:win?c:null},{sc:Object.fromEntries(ids.map(u=>[u,2-(hd[u]==null?2:hd[u])+(win&&u===c?1:0)]))})}
    if(x.ph==='r'&&el_>4600){if(x.win)return mpHW({st:'end'});pW(H,{ph:'pick',k:(x.k||0)+1,ti:(x.ti||0)+1,th:null})}},
  render(sc,H,mg){const x=pX(H),me=NET.uid,c=MPE.zero.cur(H),h=u=>MPE.zero.hands(MP.hub,u);
    const b=pShell(sc,H,mg,u=>({cur:u===c,ok:x.ph==='pick'&&!!pAct(MP.hub,u),tx:x.ph==='r'?`👍×${(x.th||{})[u]||0}`:'✊'.repeat(h(u))||'🎉'}));const mx=pIn(H).reduce((s,u)=>s+h(u),0),mh=h(me);
    if(x.ph==='r'){const L=pIn(H);b.innerHTML=`<div class="zeh">${L.map(u=>`<div><span>${'👍'.repeat((x.th||{})[u]||0)}${'✊'.repeat(Math.max(0,h(u)+(x.hit&&u===c?1:0)-((x.th||{})[u]||0)))}</span><b>${esc(uName(u))}</b></div>`).join('')}</div>`;
      pRes(b,x.win?'👑':x.hit?'🎯':'🙈',x.win?t('pgWin',uName(x.win)):x.hit?t('zeHit'):t('zeMiss',x.num),t('zeSum',x.tot),!!x.hit&&c===me);return}
    const mine=pMine(H);if(mine){b.innerHTML=`${pBar(20)}<div class="pgwait"><div class="pgbig">${'👍'.repeat(mine.h)||'✊'}</div><p>${esc(t('zeDone'))}</p></div>`;return}
    let ph=null,pn=null;b.innerHTML=`${pBar(20)}<h2 class="pgq">${esc(c===me?t('zeMy'):t('zeCall',uName(c)))}</h2><p class="pgl">${esc(t('zeThumb'))}</p><div class="zet">${[...Array(mh+1).keys()].map(n=>`<button type="button" data-h="${n}">${n?'👍'.repeat(n):'✊'}<small>${n}</small></button>`).join('')}</div>${c===me?`<p class="pgl">${esc(t('zeNum'))}</p><div class="zen">${[...Array(mx+1).keys()].map(n=>`<button type="button" data-n="${n}">${n}</button>`).join('')}</div><button class="btn pri big zeg" type="button" disabled>📣 ${esc(t('zeGo'))}</button>`:''}`;
    const done=()=>{pop();pSend(c===me?{h:ph,n:pn}:{h:ph});MP.key='';mpRender()};
    b.querySelectorAll('[data-h]').forEach(e=>e.onclick=()=>{ph=+e.dataset.h;b.querySelectorAll('[data-h]').forEach(y=>y.classList.toggle('on',y===e));if(c!==me)return done();pop();const g=b.querySelector('.zeg');g.disabled=pn==null});
    b.querySelectorAll('[data-n]').forEach(e=>e.onclick=()=>{pn=+e.dataset.n;pop();b.querySelectorAll('[data-n]').forEach(y=>y.classList.toggle('on',y===e));b.querySelector('.zeg').disabled=ph==null});const g=b.querySelector('.zeg');if(g)g.onclick=done;if(c===me)hap(20)}});

/* ---------- 폭탄 돌리기 ---------- */
const BOMB_SVG='<svg viewBox="0 0 200 210" class="bosv"><path d="M128 58q10-34 38-30" fill="none" stroke="#8a6a43" stroke-width="8" stroke-linecap="round"/><g class="bofi"><circle cx="168" cy="28" r="15" fill="#ffb02e"/><circle cx="168" cy="28" r="8" fill="#fff3b0"/></g><rect x="106" y="50" width="36" height="24" rx="7" transform="rotate(28 124 62)" fill="#4a4468"/><circle cx="96" cy="128" r="72" fill="#2c2748"/><circle cx="96" cy="128" r="72" fill="url(#bogr)"/><ellipse cx="70" cy="98" rx="20" ry="12" transform="rotate(-35 70 98)" fill="#fff" opacity=".5"/><circle cx="76" cy="134" r="7" fill="#fff"/><circle cx="116" cy="134" r="7" fill="#fff"/><path d="M84 154q12 9 24 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><defs><radialGradient id="bogr" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6d64a0"/><stop offset="1" stop-color="#1b1733"/></radialGradient></defs></svg>';
MPE.bomb=pBase({opts:pRounds,start(){return {x:{ro:1,n:S.mp.pr,ph:'rdy',k:0,hold:rnd(mpPl()),ord:shuffle(mpPl())},sc:zeroSc()}},
  next(H,u){const o=(pX(H).ord||[]).filter(v=>(H.pl||{})[v]);pIn(H).forEach(v=>{if(!o.includes(v))o.push(v)});return o[(o.indexOf(u)+1)%o.length]},
  host(H,el_){const x=pX(H);const now=performance.now();
    if(x.ph==='rdy'){if(el_>3100){MP.boT=now+(13+Math.random()*20)*1000;pW(H,{ph:'go',k:1})}return}
    if(x.ph==='go'){if(!MP.boT)MP.boT=now+15000;const h=x.hold;if(!(H.pl||{})[h])return pW(H,{hold:MPE.bomb.next(H,h),k:x.k+1});if(now>MP.boT){MP.boT=0;return pW(H,{ph:'r',lost:[h]},{sc:pAdd(H,pIn(H).filter(u=>u!==h))})}
      const a=pAct(H,h);if(a&&a.ok)pW(H,{hold:MPE.bomb.next(H,h),k:x.k+1});return}
    if(x.ph==='r'&&el_>4300)pNextRound(H,{hold:(x.lost||[])[0]&&(H.pl||{})[x.lost[0]]?x.lost[0]:rnd(pIn(H))})},
  tick(H){const x=pX(H);if(x.ph!=='go')return;const id=H.rd+'|'+x.ro,now=performance.now();if(!MP.bo||MP.bo.id!==id)MP.bo={id,t:now,b:0};const p=Math.min(1,(now-MP.bo.t)/30000),iv=950-720*p;if(now-MP.bo.b>iv){MP.bo.b=now;beep(x.hold===NET.uid?880:560,.05,'square',x.hold===NET.uid?.12:.06);const e=document.querySelector('.bosv');if(e)e.style.setProperty('--bs',(1+.12*p)+'')}},
  render(sc,H,mg){const x=pX(H),me=NET.uid,b=pShell(sc,H,mg,u=>({cur:x.ph!=='r'&&u===x.hold,out:x.ph==='r'&&(x.lost||[]).includes(u)}));
    if(x.ph==='rdy')return pCount(b,t('boHold',uName(x.hold)));
    if(x.ph==='r'){const L=x.lost||[];return pRes(b,'💥',t('boBoom'),t('pgLost',uNames(L)),!L.includes(me))}
    const mine=x.hold===me;b.innerHTML=`<div class="bow${mine?' me':''}">${BOMB_SVG}</div><h2 class="pgq">${esc(mine?t('boMe'):t('boHold',uName(x.hold)))}</h2>${mine?`<div class="boq"></div><p class="muted center">${esc(t('boTip'))}</p>`:''}`;if(!mine)return;hap(60);
    const q=b.querySelector('.boq'),ask=()=>{const A=2+(Math.random()*8|0),B=2+(Math.random()*8|0),m=Math.random()<.35&&A<8&&B<6,sub=!m&&Math.random()<.35,a=sub?A+B:A,r=m?A*B:sub?A:A+B,s=new Set([r]);while(s.size<3){const v=r+(1+(Math.random()*4|0))*(Math.random()<.5?-1:1);if(v>=0)s.add(v)}
      q.innerHTML=`<b>${a} ${m?'×':sub?'−':'+'} ${B} = ?</b><div>${shuffle([...s]).map(v=>`<button type="button" data-v="${v}">${v}</button>`).join('')}</div>`;q.querySelectorAll('button').forEach(e=>e.onclick=()=>{if(pMine(H))return;if(+e.dataset.v===r){e.classList.add('ok');ding();pSend({ok:1});q.querySelectorAll('button').forEach(y=>y.disabled=true)}else{e.classList.add('no');buzz();q.querySelectorAll('button').forEach(y=>y.disabled=true);setTimeout(()=>{if(q.isConnected&&!pMine(H))ask()},750)}})};ask()}});

/* ---------- 의자 뺏기 ---------- */
const CHAIR_SVG=c=>`<svg viewBox="0 0 90 110"><path d="M20 8h50a8 8 0 0 1 8 8v40H12V16a8 8 0 0 1 8-8z" fill="${c}"/><path d="M24 18h42v28H24z" fill="#fff" opacity=".28"/><rect x="6" y="54" width="78" height="18" rx="8" fill="${c}"/><rect x="6" y="54" width="78" height="8" rx="4" fill="#fff" opacity=".3"/><path d="M14 72v32M76 72v32" stroke="#7a5230" stroke-width="9" stroke-linecap="round"/></svg>`;
const CH_COL=['#ff6b81','#4bb8ff','#ffc93d','#62d98c','#b98bff'];
MPE.chair=pBase({start(){return {x:{ro:1,ph:'mus',k:1,al:mpPl()},sc:zeroSc()}},
  host(H,el_){const x=pX(H),al=(x.al||[]).filter(u=>(H.pl||{})[u]);
    if(al.length<=1&&x.ph!=='r')return mpHW({st:'end'});
    if(x.ph==='mus'){if(!MP.chT||MP.chT.k!==MP.key)MP.chT={k:MP.key,t:3800+Math.random()*6500};if(el_>MP.chT.t)pW(H,{ph:'sit'});return}
    if(x.ph==='sit'){if(!al.every(u=>pAct(H,u))&&el_<5000)return;const tm={};al.forEach(u=>{const a=pAct(H,u);tm[u]=a?Math.max(1,+a.ms||1):99999});const w=Math.max(...al.map(u=>tm[u])),bad=al.filter(u=>tm[u]===w),out=al.length-bad.length<1?[rnd(bad)]:w===99999&&bad.length>1&&bad.length<al.length?bad:[rnd(bad)],a2=al.filter(u=>!out.includes(u));
      return pW(H,{ph:'r',out,tm,al2:a2},{sc:pAdd(H,a2)})}
    if(x.ph==='r'&&el_>3900){const a2=(x.al2||[]).filter(u=>(H.pl||{})[u]);if(a2.length<=1)return mpHW({st:'end'});pW(H,{ph:'mus',k:x.k+1,al:a2,out:null,tm:null})}},
  render(sc,H,mg){const x=pX(H),me=NET.uid,al=x.al||[],inn=al.includes(me);bgmSync();const b=pShell(sc,H,mg,u=>({out:!al.includes(u)||(x.ph==='r'&&(x.out||[]).includes(u)),tx:x.ph==='r'&&x.tm&&x.tm[u]?(x.tm[u]>=99999?'—':(x.tm[u]/1000).toFixed(2)+'s'):undefined,ok:x.ph==='sit'&&!!pAct(MP.hub,u)}),`🪑 ${Math.max(0,al.length-1)}`);
    if(x.ph==='r'){const L=x.out||[];return pRes(b,L.includes(me)?'😵':'🪑',t('pgOut',uNames(L)),'',!L.includes(me)&&inn)}
    const n=Math.max(1,al.length-1),go=x.ph==='sit';b.innerHTML=`<h2 class="pgq${go?' go':''}">${esc(go?t('chSit'):t('chMus'))}</h2><div class="chr${go?' go':''}">${go?'':`<div class="chw">${al.map((u,i)=>`<span style="--i:${i};--n:${al.length}"><i>${mpAv(uP(u))}</i></span>`).join('')}</div>`}<div class="chrs">${[...Array(n)].map((_,i)=>`<button type="button" ${inn?'':'disabled'}>${CHAIR_SVG(CH_COL[i%5])}</button>`).join('')}</div>${go?'':'<div class="chn">♪ ♫ ♪</div>'}</div><p class="muted center" id="chM">${inn?'':esc(t('coOutMe'))}</p>`;
    if(go){beep(1200,.18,'square',.14);hap(40)}else MP.chE=0;
    b.querySelectorAll('.chrs button').forEach(e=>e.onpointerdown=()=>{if(!inn)return;const m=$('#chM');if(!go){if(!MP.chE){MP.chE=1;m.textContent=t('chEarly');buzz()}return}if(pMine(H))return;const ms=Math.round(performance.now()-MP.phT)+(MP.chE?500:0);pSend({ms});e.classList.add('sit');e.insertAdjacentHTML('beforeend',mpAv(H.pl[me]||{}));b.querySelectorAll('.chrs button').forEach(y=>y.disabled=true);m.innerHTML=`<b class="mqyes">${esc(t('chSat',(ms/1000).toFixed(2)))}</b>`;ding()})}});
{const f=bgmWant;bgmWant=function(){const H=MP&&MP.hub,st=history.state||{};if(st.v==='mp'&&H&&SET.bgm&&SET.bv&&!document.hidden){const e=mpG(H.g).e;if(H.st==='play'){if(e==='chair')return pX(H).ph==='mus'?'arcade':null;if(e==='worm'||e==='hockey'||e==='score'||e==='bomb')return 'arcade';if(e==='duel'||e==='race')return 'calm'}}return f()}}

/* ---------- 동전 던지기 ---------- */
MPE.coin=pBase({start(){return {x:{ro:1,ph:'pick',k:1,al:mpPl()},sc:zeroSc()}},
  host(H,el_){const x=pX(H),al=(x.al||[]).filter(u=>(H.pl||{})[u]);if(!al.length)return mpHW({st:'end'});
    if(x.ph==='pick'){if(!al.every(u=>pAct(H,u))&&el_<10500)return;const c={};al.forEach(u=>{const a=pAct(H,u);c[u]=a?+a.c:-1});const v=Math.random()<.5?0:1;let sv=al.filter(u=>c[u]===v),all=0;if(!sv.length){sv=al.filter(u=>c[u]>=0);if(!sv.length)sv=al;all=1}return pW(H,{ph:'r',v,c,sv,all},{sc:all?H.sc||{}:pAdd(H,sv)})}
    if(x.ph==='r'&&el_>4800){const sv=(x.sv||[]).filter(u=>(H.pl||{})[u]);if(sv.length<=1||x.k>=15)return mpHW({st:'end'});pW(H,{ph:'pick',k:x.k+1,al:sv,c:null,sv:null,all:0})}},
  render(sc,H,mg){const x=pX(H),me=NET.uid,al=x.al||[],inn=al.includes(me),F=[t('coH'),t('coT')];const b=pShell(sc,H,mg,u=>({out:!al.includes(u)||(x.ph==='r'&&MP.coD===MP.key&&!(x.sv||[]).includes(u)),ok:x.ph==='pick'&&!!pAct(MP.hub,u),tx:x.ph==='r'&&x.c&&x.c[u]>=0?F[x.c[u]]:undefined}),`${x.k}`);
    if(x.ph==='r'){b.innerHTML=`<div class="coi fl${x.v}"><span class="h">🫘</span><span class="t">100</span></div><h2 class="pgq coq"></h2>`;beep(900,.08,'triangle',.2);setTimeout(()=>{const q=b.querySelector('.coq');if(!q||!q.isConnected)return;q.textContent=t('coRes',F[x.v]);MP.coD=MP.key;pStrip(MP.hub);const ok=(x.sv||[]).includes(me)&&!x.all;b.appendChild(el('p','pgs '+(ok?'mqyes':'mqno'),esc(x.all?t('coAll'):inn?(ok?'🎉 '+t('mqRight'):'😢 '+t('pgOut',t('pgMe'))):'')));if(ok)ding();else if(inn)buzz()},1700);return}
    const m=pMine(H);b.innerHTML=`${pBar(10)}<div class="coi"><span class="h">🫘</span></div><h2 class="pgq">${esc(inn?t('coQ'):t('coOutMe'))}</h2>${inn?`<div class="cob"><button type="button" data-c="0" class="${m&&m.c===0?'on':''}">🫘<b>${esc(F[0])}</b></button><button type="button" data-c="1" class="${m&&m.c===1?'on':''}"><i>100</i><b>${esc(F[1])}</b></button></div>`:''}`;
    b.querySelectorAll('[data-c]').forEach(e=>{e.disabled=!!m;e.onclick=()=>{if(pMine(H))return;pop();pSend({c:+e.dataset.c});b.querySelectorAll('[data-c]').forEach(y=>{y.disabled=true;y.classList.toggle('on',y===e)})}})}});

/* ---------- 풍선 불기 ---------- */
const BA_COL=['#ff5d7a','#4bb8ff','#ffc93d','#62d98c','#b98bff','#ff9f4a','#4fe0d8'];
MPE.balloon=pBase({opts:pRounds,start(){return {x:{ro:1,n:S.mp.pr,ph:'go',k:0,ord:shuffle(mpPl()),ti:0,sz:0},sc:zeroSc()}},
  cur(H){const x=pX(H),o=(x.ord||[]).filter(u=>(H.pl||{})[u]);return o.length?o[(x.ti||0)%o.length]:null},
  host(H,el_){const x=pX(H),c=MPE.balloon.cur(H);if(!c)return mpHW({st:'end'});const id=H.rd+'|'+x.ro;if(!MP.ba||MP.ba.id!==id){const n=pIn(H).length;MP.ba={id,th:n*2+2+(Math.random()*n*4|0)}}
    if(x.ph==='go'){const a=pAct(H,c);if(!a&&el_<13000)return;if(el_<700)return;const sz=(x.sz||0)+Math.max(1,Math.min(3,a?+a.n||1:1));if(sz>=MP.ba.th)return pW(H,{ph:'r',lost:[c],sz},{sc:pAdd(H,pIn(H).filter(u=>u!==c))});return pW(H,{sz,ti:(x.ti||0)+1,k:(x.k||0)+1})}
    if(x.ph==='r'&&el_>4000){if(x.ro>=x.n)return mpHW({st:'end'});pW(H,{ro:x.ro+1,ph:'go',k:0,sz:0,lost:null})}},
  render(sc,H,mg){const x=pX(H),me=NET.uid,c=MPE.balloon.cur(H),b=pShell(sc,H,mg,u=>({cur:x.ph==='go'&&u===c,out:x.ph==='r'&&(x.lost||[]).includes(u)})),col=BA_COL[(x.ro-1)%7],s=Math.min(1.25,.42+(x.sz||0)*.034);
    if(x.ph==='r')return pRes(b,'💥',t('baBoom'),t('pgLost',uNames(x.lost||[])),!(x.lost||[]).includes(me));if(x.k)beep(240+x.sz*18,.16,'sine',.2);
    const mine=c===me;b.innerHTML=`<div class="baw"><svg viewBox="0 0 200 240" style="transform:scale(${s})"><path d="M100 196l-10 16h20z" fill="${col}"/><ellipse cx="100" cy="105" rx="78" ry="92" fill="${col}"/><ellipse cx="72" cy="70" rx="20" ry="30" transform="rotate(20 72 70)" fill="#fff" opacity=".45"/><path d="M100 212q-14 14 0 28" fill="none" stroke="#b9b2d8" stroke-width="3"/></svg></div>${pBar(13)}<h2 class="pgq">${esc(mine?t('baMy'):t('baTurn',uName(c)))}</h2>${mine?`<div class="bab">${[1,2,3].map(n=>`<button type="button" data-n="${n}">${'💨'.repeat(n)}<b>${esc(t('baP',n))}</b></button>`).join('')}</div>`:''}`;
    if(mine){hap(20);b.querySelectorAll('[data-n]').forEach(e=>e.onclick=()=>{if(pMine(H))return;pop();pSend({n:+e.dataset.n});b.querySelectorAll('[data-n]').forEach(y=>{y.disabled=true;y.classList.toggle('on',y===e)})})}}});

/* ---------- 사다리타기 ---------- */
MPE.ladder=pBase({ownEnd:1,opts(box){mpOpt(box,'laMode',['pen','win','order'],'ld',v=>t('laM_'+v))},
  start(){const ids=shuffle(mpPl()),n=ids.length,lv=Math.max(8,n+5),R=[];for(let r=0;r<lv;r++){let pv=-9;for(let c=0;c<n-1;c++){if(c===pv+1)continue;if(Math.random()<.5){R.push(c*100+r);pv=c}}}for(let c=0;c<n-1;c++)if(!R.some(v=>(v/100|0)===c)){for(const r of shuffle([...Array(lv).keys()]))if(!R.some(v=>v%100===r&&Math.abs((v/100|0)-c)<=1)){R.push(c*100+r);break}}
    const m=S.mp.ld,res=shuffle(m==='order'?ids.map((_,i)=>i+1):m==='win'?['W',...ids.slice(1).map(()=>'x')]:['P',...ids.slice(1).map(()=>'o')]);return {x:{ro:1,ph:'go',k:0,ord:ids,R,lv,res,m},sc:null}},
  host(H,el_){if(H.st==='play'&&el_>9500)mpHW({st:'end'})},
  run(x){const R=x.R||[],at={};(x.ord||[]).forEach((u,s)=>{let c=s;const P=[[c,-.6]];for(let r=0;r<x.lv;r++){if(R.includes(c*100+r)){P.push([c,r],[c+1,r]);c++}else if(R.includes((c-1)*100+r)){P.push([c,r],[c-1,r]);c--}}P.push([c,x.lv-.2]);at[u]={P,end:c}});return at},
  lab(v){return v==='W'?['🎁',t('laPrize')]:v==='x'?['😅',t('laBlank')]:v==='P'?['💥',t('laPen')]:v==='o'?['😊',t('laPass')]:[['🥇','🥈','🥉'][v-1]||'🎖️',t('laRank',v)]},
  render(sc,H,mg){const x=pX(H),pl=H.pl||{},L=x.ord||[],n=L.length,at=MPE.ladder.run(x),end=H.st==='end';const b=pShell(sc,H,mg,u=>({tx:end&&at[u]?MPE.ladder.lab(x.res[at[u].end]).join(' '):'',cur:end&&at[u]&&['W','P',1].includes(x.res[at[u].end])}),'');
    if(end){const hit=L.filter(u=>['W','P',1].includes(x.res[at[u].end]));b.appendChild(el('div','card mpcard mpend',`<div class="mpbig">${x.m==='win'?'🎁':x.m==='pen'?'💥':'🪜'}</div><h2>${esc(uNames(hit))} · ${esc(MPE.ladder.lab(x.res[at[hit[0]]?at[hit[0]].end:0])[1])}</h2><div class="mprank">${L.slice().sort((p,q)=>x.m==='order'?x.res[at[p].end]-x.res[at[q].end]:(hit.includes(q)?1:0)-(hit.includes(p)?1:0)).map(u=>{const l=MPE.ladder.lab(x.res[at[u].end]);return `<div class="mpr${u===NET.uid?' me':''}"><span class="mprn">${l[0]}</span>${mpAv(uP(u))}<b>${esc(uName(u))}</b><span class="mprs">${esc(l[1])}</span></div>`}).join('')}</div>`));b.appendChild(mpBtns(t('laAgain')));if(hit.includes(NET.uid)&&x.m!=='pen'){fanfare();confetti(120)}else ding();return}
    const cw=360/n,X=c=>cw*(c+.5),Y=r=>40+(r+.8)*(300/x.lv);let s='';for(let c=0;c<n;c++)s+=`<line x1="${X(c)}" y1="30" x2="${X(c)}" y2="350" stroke="#d2a679" stroke-width="7" stroke-linecap="round"/>`;(x.R||[]).forEach(v=>{const c=v/100|0,r=v%100;s+=`<line x1="${X(c)}" y1="${Y(r)}" x2="${X(c+1)}" y2="${Y(r)}" stroke="#d2a679" stroke-width="6"/>`});
    L.forEach((u,i)=>{const d='M'+at[u].P.map(([c,r],k)=>`${X(c)+(i-(n-1)/2)*1.6} ${r<0?30:k===at[u].P.length-1?350:Y(r)}`).join('L');s+=`<path class="lap" pathLength="100" d="${d}" stroke="${LD_COL[i%8]}" style="animation-delay:${1.2+i*.25}s"/><g class="lab"><circle r="11" fill="${LD_COL[i%8]}" stroke="#fff" stroke-width="3"/><animateMotion dur="5.5s" begin="indefinite" fill="freeze" path="${d}" data-b="${1.2+i*.25}"/></g>`});
    b.innerHTML=`<h2 class="pgq">${esc(t('laGo'))}</h2><div class="card law"><div class="lat">${L.map((u,i)=>`<div style="--c:${LD_COL[i%8]}">${mpAv(uP(u))}<b>${esc(uName(u))}</b></div>`).join('')}</div><svg viewBox="0 0 360 380">${s}</svg><div class="lae">${x.res.map(()=>'<span>?</span>').join('')}</div></div>`;
    b.querySelectorAll('animateMotion').forEach(a=>setTimeout(()=>{try{a.beginElement()}catch(e){}},a.dataset.b*1000));setTimeout(()=>{if(b.isConnected)b.querySelectorAll('.lae span').forEach((e,i)=>{const l=MPE.ladder.lab(x.res[i]);e.innerHTML=`${l[0]}<small>${esc(l[1])}</small>`;e.classList.add('on')})},7900);for(let k=0;k<14;k++)mpT(()=>beep(420+k*30,.05,'triangle',.12),1200+k*430)}});

/* ---------- 몸으로 말해요 · 고요 속의 외침 ---------- */
MPE.show=pBase({opts(box){mpOpt(box,'shTime',[40,60,90],'sh',v=>t('pgSec',v))},
  start(H,mg){const o=shuffle(mpPl()),pool=mg.rg==='act'?Object.values(SETS.act()).flat():P(D.SHOUT,E.SHOUT);return {x:{ro:1,n:o.length,ord:o,ph:'rdy',k:0,T:S.mp.sh,w:mpFresh('sh_'+mg.rg+LANG,pool,Math.min(pool.length,o.length*15),v=>v)},sc:zeroSc()}},
  cur:H=>{const x=pX(H);return (x.ord||[])[(x.ro||1)-1]},
  host(H,el_){const x=pX(H),c=MPE.show.cur(H);if(!(H.pl||{})[c]&&x.ph!=='r')return pNextRound(H);
    if(x.ph==='rdy'){if(el_>4600)pW(H,{ph:'go'});return}
    if(x.ph==='go'){if(el_<(x.T||60)*1000+900)return;const a=pAct(H,c),lg=a&&a.lg?Object.values(a.lg):[],sc=Object.assign({},H.sc||{});lg.forEach(u=>{if((H.pl||{})[u]&&u!==c){sc[u]=(sc[u]||0)+1;sc[c]=(sc[c]||0)+1}});return pW(H,{ph:'r',got:lg.length},{sc})}
    if(x.ph==='r'&&el_>4000)pNextRound(H)},
  part(H){pStrip(H);const e=$('#shC');if(!e)return;const a=pAct(H,MPE.show.cur(H)),L=a&&a.lg?Object.values(a.lg):[];e.textContent=t('shCnt',L.length);if(L.length&&MP.shN!==H.rd+'|'+pX(H).ro+'|'+L.length){MP.shN=H.rd+'|'+pX(H).ro+'|'+L.length;const m=$('#shM');if(m)m.innerHTML=`<b class="mqyes">🎉 ${esc(t('shGot',uName(L[L.length-1])))}</b>`;ding()}},
  tick(H,el_){const e=$('#shT');if(e&&pX(H).ph==='go'){const l=Math.max(0,Math.ceil((pX(H).T||60)-el_/1000));e.textContent=l;if(!l)document.querySelectorAll('.shb button').forEach(b=>b.disabled=true)}},
  render(sc,H,mg){const x=pX(H),me=NET.uid,c=MPE.show.cur(H),mine=c===me,tip=t(mg.rg==='act'?'shAct':'shShout'),b=pShell(sc,H,mg,u=>({cur:u===c}));
    if(x.ph==='rdy'){pCount(b,mine?t('shYou'):t('shTurn',uName(c)));b.appendChild(el('p','pgs',esc(mine?t('shYouS'):tip)));if(mine)hap(60);return}
    if(x.ph==='r')return pRes(b,mg.ic,t('shRes',uName(c),x.got||0),'',true);
    if(!mine){b.innerHTML=`<div class="shx"><div class="pgbig">${mg.ic}</div><h2>${esc(t('shTurn',uName(c)))}</h2><p>${esc(tip)}</p><div class="sht" id="shT"></div><b id="shC">${esc(t('shCnt',0))}</b><p id="shM"></p></div>`;return MPE.show.part(H)}
    const W=(x.w||[]).slice((x.ro-1)*15,x.ro*15),lg=[];let i=0;b.innerHTML=`<div class="shx me"><div class="sht" id="shT"></div><p>${esc(tip)}</p><div class="shw" id="shW"></div><p class="pgl">${esc(t('shWho'))}</p><div class="shb">${pIn(H).filter(u=>u!==me).map(u=>`<button type="button" data-u="${esc(u)}">${mpAv(H.pl[u])}<b>${esc(uName(u))}</b></button>`).join('')}</div><button class="btn big" id="shP" type="button">⏭ ${esc(t('shPass'))}</button><b id="shC2">${esc(t('shCnt',0))}</b></div>`;
    const w=()=>{$('#shW').textContent=W[i%W.length]||''};w();b.querySelectorAll('.shb button').forEach(e=>e.onclick=()=>{lg.push(e.dataset.u);i++;ding();pSend({lg:lg.slice()});w();$('#shC2').textContent=t('shCnt',lg.length)});$('#shP').onclick=()=>{pop();i++;w()}}});
/* 그림 카드 끝에 같은 점수면 함께 1등: mpEnd 그대로 써요 */
