// 운영자 화면 전용
// 화면을 가리는 것은 편의일 뿐이고, 실제 보호는 서버 함수가 운영자 계정인지 확인해서 합니다.
S.view='admin';

loadData=async()=>{
if(!signedIn())return()=>{S.me=null;S.events=[];S.apps=[]};
const me=await rpc('club_me');
// 회원 목록 기능이 서버에 아직 없으면(404) null 로 두고 나머지 화면은 그대로 쓴다.
const[data,members]=me.isAdmin?await Promise.all([rpc('club_admin_data'),rpc('club_admin_members').catch(e=>{if(e.status===404)return null;throw e})]):[{events:[],apps:[]},null];
const chat=me.isAdmin?await fetchChat():{ready:false,url:null,code:null};
return()=>{S.me=me;S.events=data.events;S.apps=data.apps;S.members=members;S.chat=chat.url;S.chatCode=chat.code;S.chatReady=chat.ready}};
// 일정 탭은 입력 중인 내용이 지워지지 않게 저절로 다시 그리지 않는다. 직접 누른 동작 뒤에는 그린다.
typing=()=>!!(S.me&&S.me.isAdmin&&S.tab==='events'&&document.querySelector('#app form'));

// 본인 사진은 누를 때 한 장씩 불러온다.
function faceView(a){
if(!a.face)return '사진 없음';
const url=S.faces[a.id];
return url?`<img class="face" src="${h(url)}" alt="${h(a.name)}님 사진"><button class="text" data-facehide="${a.id}">사진 닫기</button>`:`<button data-face="${a.id}">사진 보기</button>`}

function appCard(a){const e=ev(a.eid)||{title:'(없는 일정)',date:'',cap:0,taken:0,deleted:true};
const full=e.deleted||left(e)===0;
const approve=`<button class="main" data-set="${a.id}:ok" ${full?'disabled':''}>${e.deleted?'삭제된 일정':full?'자리 없음':'승인'}</button>`;
const reject=`<button data-set="${a.id}:no">거절</button>`;
let actions='';
if(a.status==='wait')actions=`<div class="row">${approve}${reject}</div>`;
else if(a.status==='ok')actions=`${e.date<=today()?`<button class="main" data-set="${a.id}:attended">참석 확인 (참여 1회 인정)</button>`:'<p class="meta">참석 확인은 모임 날짜부터 할 수 있어요.</p>'}<div class="row" style="margin-top:8px">${reject}</div>`;
else if(a.status==='no')actions=`<div class="row">${approve}</div>`;
return `<article class="card"><div class="row"><h3 style="margin-right:auto">${h(a.name)}</h3>${pill(a.status)}</div><p class="meta">${h(e.title)} · ${h(e.date)}</p>
<dl><dt>연락처</dt><dd>${h(a.phone)}</dd><dt>성별</dt><dd>여성</dd><dt>태어난 연도</dt><dd>${h(a.birthYear)}년생 (한국 나이 ${h(a.age)})</dd><dt>하는 일</dt><dd>${h(a.job)}</dd><dt>사는 지역</dt><dd>${h(a.region)}</dd><dt>얻어가고 싶은 점</dt><dd>${h(a.goal)}</dd><dt>알게 된 경로</dt><dd>${h(a.source)}</dd><dt>참여 경험</dt><dd>${h(a.exp)}</dd><dt>본인 사진</dt><dd>${faceView(a)}</dd><dt>SNS 사진 동의</dt><dd>${a.photo?'동의 (얼굴이 나오지 않게 게시)':'동의 기록 없음'}</dd>${a.review?`<dt>후기</dt><dd>${h(a.review)}</dd>`:''}</dl>${actions}${S.members&&!['wait','ok'].includes(a.status)?(S.dropping===a.id?`<p class="err">이 신청 기록을 지울까요? 이 신청의 후기와 개인 기록도 함께 지워지고${a.status==='attended'?' 참여 횟수도 줄어요.':''} 되돌릴 수 없어요.</p><div class="row"><button data-dropyes="${a.id}">네, 기록을 지울게요</button><button class="text" data-dropno="1">그대로 두기</button></div>`:`<div style="margin-top:8px;text-align:right"><button class="text" data-drop="${a.id}">기록 삭제</button></div>`):''}</article>`}

function appsTab(){
const groups=[['wait','승인 대기',['wait']],['ok','참여 확정',['ok']],['attended','참여 완료',['attended']],['out','거절·취소',['no','cancel','gone']]];
const g=groups.find(x=>x[0]===S.group)||groups[0],list=S.apps.filter(a=>g[2].includes(a.status));
return `<div class="groups">${groups.map(([k,t,st])=>`<button data-group="${k}" aria-pressed="${g[0]===k}">${t}<b>${S.apps.filter(a=>st.includes(a.status)).length}</b></button>`).join('')}</div>`+(list.length?[...list].reverse().map(appCard).join(''):`<p class="card">'${g[1]}'에 해당하는 신청이 없어요.</p>`)}

// 후기 관리: 홍보에 써도 된다고 동의한 후기만 첫 화면에 공개할 수 있다.
function reviewsTab(){
const list=S.apps.filter(a=>a.review),shown=list.filter(a=>a.shown).length;
return `<p class="meta">후기 ${list.length}개 · 홈페이지 공개 ${shown}개. 후기를 쓴 분이 '홍보에 써도 좋아요'에 체크해야 공개할 수 있어요. 고친 후기는 다시 확인 대기가 돼요.</p>`+
(list.length?[...list].reverse().map(a=>{const e=ev(a.eid)||{title:'(없는 일정)'},url=S.cards[a.id];
return `<article class="card stack"><div class="row"><h3 style="margin-right:auto">${h(a.name)}</h3><span class="pill ${a.shown?'ok':a.publishOk?'wait':'no'}">${a.shown?'홈페이지 공개 중':a.publishOk?'공개 대기':'홍보 동의 없음'}</span></div><p class="meta">${h(e.title)}</p>
${a.headline?`<p><b>“${h(a.headline)}”</b></p>`:''}<p>${h(a.review)}</p>
${a.publishOk?`<div class="row">${a.shown?`<button data-rshow="${a.id}:0">홈페이지에서 내리기</button>`:`<button class="main" data-rshow="${a.id}:1">홈페이지에 공개</button>`}<button data-card="${a.id}">${url?'카드 다시 만들기':'홍보 카드 이미지 만들기'}</button></div>`:'<p class="meta">쓴 분이 홍보 동의를 하지 않았어요. 홍보에 쓰려면 DM으로 먼저 허락을 받아 주세요.</p>'}
${url?`<img class="cardimg" src="${h(url)}" alt="${h(a.name)}님 후기 카드"><p class="meta">이미지를 길게 눌러 저장하세요. 쓰레드·문토에 올릴 수 있어요.</p>`:''}</article>`}).join(''):'<p class="card">아직 후기가 없어요. 모임이 끝나면 신청 관리에서 "참석 확인"을 눌러 주세요. 그래야 참석자가 후기를 쓸 수 있어요.</p>')}

// 후기 한 장짜리 이미지. 글자를 칸에 맞춰 줄바꿈한다.
function wrapText(g,text,width){const lines=[];let line='';for(const ch of String(text)){if(ch==='\n'){lines.push(line);line='';continue}
if(g.measureText(line+ch).width>width&&line){const cut=line.lastIndexOf(' ');
if(ch!==' '&&cut>line.length/2){lines.push(line.slice(0,cut));line=line.slice(cut+1)+ch}else{lines.push(line.trimEnd());line=ch.trim()?ch:''}}else line+=ch}
if(line)lines.push(line);return lines}
async function makeCard(a){
const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
try{await Promise.all([document.fonts.load('500 64px "Noto Serif KR"'),document.fonts.load('400 36px "IBM Plex Sans KR"')])}catch(_){}
g.fillStyle='#f8f5ef';g.fillRect(0,0,W,H);g.strokeStyle='#8c7040';g.lineWidth=2;g.strokeRect(48,48,W-96,H-96);
g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#8c7040';g.font='500 36px "Noto Serif KR",serif';g.fillText('Se:Ra',W/2,135);g.font='400 28px "IBM Plex Sans KR",sans-serif';g.fillText('아르쥬 청담',W/2,172);
g.fillStyle='#8c7040';g.fillRect(W/2-30,200,60,2);
const maxW=820,blocks=[];
if(a.headline){g.font='500 66px "Noto Serif KR",serif';blocks.push({font:g.font,color:'#33302b',size:66,gap:1.55,lines:wrapText(g,'“'+a.headline+'”',maxW).slice(0,4)});
g.font='400 36px "IBM Plex Sans KR",sans-serif';let l=wrapText(g,a.review,maxW);if(l.length>7)l=l.slice(0,7),l[6]=l[6].replace(/.{0,1}$/,'…');blocks.push({font:g.font,color:'#75706a',size:36,gap:1.7,lines:l,top:46})}
else{g.font='500 52px "Noto Serif KR",serif';let l=wrapText(g,'“'+a.review+'”',maxW);if(l.length>9)l=l.slice(0,9),l[8]=l[8].replace(/.{0,2}$/,'…”');blocks.push({font:g.font,color:'#33302b',size:52,gap:1.6,lines:l})}
const total=blocks.reduce((s,b)=>s+(b.top||0)+b.lines.length*b.size*b.gap,0);let y=Math.max(300,(300+1120)/2-total/2);
for(const b of blocks){y+=b.top||0;g.font=b.font;g.fillStyle=b.color;for(const line of b.lines){y+=b.size*b.gap;g.fillText(line,W/2,y-b.size*.3)}}
const e=ev(a.eid)||{title:''};g.fillStyle='#8c7040';g.font='400 34px "IBM Plex Sans KR",sans-serif';g.fillText(`${mask(a.name)} · ${e.title}`,W/2,1190);
g.fillStyle='#75706a';g.font='400 28px "IBM Plex Sans KR",sans-serif';g.fillText('음료를 제공받고 작성한 후기예요',W/2,1245);
return c.toDataURL('image/png')}

function eventCard(e){
if(e.pending)return `<article class="card stack"><div><span class="pill wait">회원 모임 승인 대기</span><h3>${h(e.title)}</h3><p class="meta">${h(e.hostRealName)} · 참여 ${e.hostVisits}회<br>${h(e.date)} ${h(e.time)} · ${h(e.place)} · 최소 ${e.min}명 · 최대 ${e.cap}명</p><p>${h(e.desc)}</p></div><div class="row"><button class="main" data-host="${e.id}:host_yes">모임 승인</button><button data-host="${e.id}:host_no">거절</button></div></article>`;
const past=e.date<today(),waiting=S.apps.filter(a=>a.eid===e.id&&(a.status==='wait'||a.status==='ok')).length;
return `<article class="card row"><div style="margin-right:auto;min-width:0"><h3>${h(e.title)}</h3><p class="meta">${h(e.date)} ${h(e.time)} · 확정 ${e.taken}명 · 최소 ${e.min}명 · 최대 ${e.cap}명${past?' · 지난 일정':e.open?'':' · 모집 마감'}</p>${past?'':`<p class="meta" style="color:var(--gold)">${e.taken<e.min?`최소 인원까지 ${e.min-e.taken}명 더 필요해요.`:'최소 인원이 모였어요.'}</p>`}</div><div class="row" style="flex-basis:100%">${S.deleting===e.id?`<p class="err" style="flex-basis:100%">이 일정을 삭제할까요? 대기·확정 신청 ${waiting}건은 '모임 취소'가 되고 되돌릴 수 없어요.${waiting?' 신청자에게 직접 알려 주세요.':''}${past?' 참석 확인을 아직 안 했다면 먼저 해 주세요.':''}</p><button data-delyes="${e.id}">네, 삭제할게요</button><button class="text" data-delno="1">그대로 두기</button>`:`${past?'':`<button data-toggle="${e.id}">${e.open?'모집 마감하기':'다시 모집하기'}</button>`}<button data-edit="${e.id}">수정</button><button data-del="${e.id}">삭제</button>`}</div></article>`}

function chatCard(){
if(!S.chatReady)return '';
return `<form id="chatForm" class="card stack" novalidate><h3>확정자 카톡방</h3><p class="meta">참여가 확정된 회원의 '내 프로필'에만 보여요. 오픈채팅에 참여코드가 있으면 함께 적어 주세요.</p>
<label class="f">카톡방 주소<input id="chatUrl" type="url" inputmode="url" autocapitalize="off" autocomplete="off" maxlength="180" pattern="https://open\\.kakao\\.com/.+" placeholder="https://open.kakao.com/o/..." value="${h(S.chat)}" required></label>
<label class="f">참여코드 <span class="meta">없으면 비워 두세요.</span><input id="chatCode" autocapitalize="off" autocomplete="off" maxlength="20" value="${h(S.chatCode)}"></label>
<p class="err formErr" role="alert"></p><button class="main">카톡방 정보 저장</button>${S.chat?'<button type="button" class="text" data-chatclear="1">주소 지우기</button>':''}</form>`}

function eventsTab(){
const editing=S.editing&&ev(S.editing),now=today();
const shown=S.events.filter(e=>!e.rejected&&!e.deleted);
const upcoming=shown.filter(e=>e.date>=now).sort((a,b)=>!!b.pending-!!a.pending),past=shown.filter(e=>e.date<now).reverse();
return (editing?`<form id="editForm" class="card stack" novalidate><h3>일정 수정</h3><p class="meta">날짜, 시간, 장소를 바꾸면 신청자에게 직접 알려 주세요.</p>
${eventFields(editing)}<p class="err" id="formErr" role="alert"></p><button class="main">수정 저장</button><button type="button" data-editoff="1">수정 그만두기</button></form>`:`<form id="eventForm" class="card stack" novalidate><h3>새 일정 올리기</h3>
${eventFields()}<p class="err" id="formErr" role="alert"></p><button class="main">일정 올리기</button></form>`)+
chatCard()+upcoming.map(eventCard).join('')+(past.length?`<h3 class="step">지난 일정</h3>${past.map(eventCard).join('')}`:'')}

function operatorControls(m,title,owner){
if(!owner||m.isOwner||m.isMe)return '';
if(S.promoting===m.uid)return `<p class="err">${m.isAdmin?`${h(title)}님의 운영자 권한을 해제할까요?`:`${h(title)}님을 운영자로 추가할까요? 운영자는 모든 신청자의 이름과 연락처를 보고, 일정과 신청, 회원 정보를 바꾸거나 지울 수 있어요.`}</p><div class="row"><button data-opyes="${h(m.uid)}:${m.isAdmin?'off':'on'}">${m.isAdmin?'네, 해제할게요':'네, 추가할게요'}</button><button class="text" data-opno="1">그대로 두기</button></div>`;
return `<div><button data-op="${h(m.uid)}">${m.isAdmin?'운영자 해제':'운영자로 추가'}</button></div>`}

function memberCard(m,owner){const title=(m.isAdmin?m.nickname:m.name||m.nickname)||'이름 없음';
return `<article class="card stack"><div><div class="row"><h3 style="margin-right:auto">${h(title)}</h3>${m.isAdmin?`<span class="pill ok">${m.isOwner?'대표':'운영자'}</span>`:''}</div>
<p class="meta">${!m.isAdmin&&m.name&&m.nickname&&m.name!==m.nickname?`카카오 별명 ${h(m.nickname)}<br>`:''}가입 ${h(m.joined)} · 마지막 이용 ${h(m.lastUsed)}${m.isAdmin?'':`<br>${m.phone?`${h(m.phone)} · ${h(m.region)} · ${h(m.birthYear)}년생`:'아직 신청서를 쓴 적이 없어요'}<br>참여 ${m.visits}회 · 후기 ${m.reviews}개 · 신청 ${m.applied}건${m.visits>=NEED&&m.reviews>=1?' · 모임 열기 가능':''}`}</p></div>
${operatorControls(m,title,owner)}${m.isAdmin?'':S.removing===m.uid?`<p class="err">${h(title)}님의 정보, 신청 내역, 후기, 기록과 로그인 계정을 모두 지울까요? 되돌릴 수 없어요.</p><div class="row"><button data-removeyes="${h(m.uid)}">네, 지울게요</button><button class="text" data-removeno="1">그대로 두기</button></div>`:`<div><button class="text" data-remove="${h(m.uid)}">회원 삭제</button></div>`}</article>`}

function membersTab(){
if(!S.members)return '<p class="card">회원 목록을 보려면 서버 업데이트가 필요해요.</p>';
const users=S.members.filter(m=>!m.isAdmin),admins=S.members.filter(m=>m.isAdmin).sort((a,b)=>!!b.isOwner-!!a.isOwner);
const owner=S.members.some(m=>m.isMe&&m.isOwner);
return `<h3 class="step">운영자 ${admins.length}명</h3><p class="meta">${owner?'새 운영자는 먼저 이 홈페이지에 카카오로 한 번 로그인해야 해요. 그다음 아래 가입 회원에서 [운영자로 추가]를 눌러 주세요.':'운영자 추가와 해제는 대표만 할 수 있어요.'} 운영자 계정은 삭제할 수 없어요.</p>${admins.map(m=>memberCard(m,owner)).join('')}
<h3 class="step">가입 회원 ${users.length}명</h3>${users.length?users.map(m=>memberCard(m,owner)).join(''):'<p class="card">아직 가입한 회원이 없어요.</p>'}`}

V.admin=()=>{
if(S.status==='loading')return '<p class="empty">불러오는 중이에요.</p>';
if(S.status==='error')return `${notice()}<div class="empty stack"><p>불러오지 못했어요.</p><div><button data-retry="1">다시 불러오기</button></div></div>`;
if(!S.me)return `${notice()}<section class="signin"><h2>Se:Ra 운영</h2><p class="signin-lead">운영자로 등록된 카카오 계정만<br>들어올 수 있어요.</p>${kakaoButton('카카오로 로그인')}</section>`;
if(!S.me.isAdmin)return `<section class="gate stack"><h2>운영자 계정이 아니에요</h2><p class="meta">운영자로 등록된 카카오 계정으로 다시 로그인해 주세요.</p><button data-out="1">로그아웃</button><p><a href="index.html">고객 화면으로 가기</a></p></section>`;
const tabs=[['apps','신청 관리'],['reviews','후기 관리'],['events','일정 관리'],['members','회원·운영자']];
return `<h2>운영자 화면</h2><div class="row" style="margin:12px 0">${tabs.map(([k,t])=>`<button data-tab="${k}" aria-pressed="${S.tab===k}">${t}</button>`).join('')}<button class="text" data-reload="1">새로고침</button></div>${notice()}${S.done?`<p class="ok banner" role="status">${h(S.done)}</p>`:''}<div class="stack">${S.tab==='events'?eventsTab():S.tab==='members'?membersTab():S.tab==='reviews'?reviewsTab():appsTab()}</div>`};

const draw=render;
render=()=>{$('#nav').innerHTML=`<b>Se:Ra · 운영</b>${S.me?'<a href="index.html">고객 화면</a><button class="text" data-out="1">로그아웃</button>':''}`;draw()};

// 서버에 바꾼 뒤 다시 읽어 온다. 실패하면 act 가 이유를 보여 준다.
const change=(b,name,args,message)=>act(b,async()=>{await rpc(name,args);S.deleting=null;S.removing=null;S.dropping=null;S.promoting=null;S.editing=null;S.notice='';S.done=message||'';const y=scrollY;await refresh();render();scrollTo(0,y)});
const redraw=()=>{S.notice='';S.done='';render()};

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
if(d.out)act(b,async()=>{await signOut();S.me=null;S.events=[];S.apps=[];S.faces={};S.cards={};redraw()});
else if(d.reload)act(b,async()=>{S.notice='';S.done='';await refresh();render()});
else if(!S.me||!S.me.isAdmin)return;
else if(d.tab){S.tab=d.tab;S.editing=null;S.deleting=null;S.removing=null;S.dropping=null;S.promoting=null;redraw();refresh()}
else if(d.face)act(b,async()=>{const id=+d.face,jpeg=await rpc('club_admin_photo',{p_app:id});if(jpeg)S.faces[id]='data:image/jpeg;base64,'+jpeg;S.notice=jpeg?'':'이미 지워진 사진이에요.';S.done='';if(!jpeg)await refresh();const y=scrollY;render();scrollTo(0,y)});
else if(d.facehide){delete S.faces[+d.facehide];const y=scrollY;redraw();scrollTo(0,y)}
else if(d.rshow){const[i,k]=d.rshow.split(':');change(b,'club_admin_set_review_shown',{p_app:+i,p_on:k==='1'},k==='1'?'홈페이지에 공개했어요.':'홈페이지에서 내렸어요.')}
else if(d.card)act(b,async()=>{const a=S.apps.find(x=>x.id===+d.card);if(!a)return;S.cards[a.id]=await makeCard(a);const y=scrollY;render();scrollTo(0,y)});
else if(d.group){S.group=d.group;S.dropping=null;redraw()}
else if(d.drop){S.dropping=+d.drop;redraw()}
else if(d.dropno){S.dropping=null;redraw()}
else if(d.dropyes)change(b,'club_admin_delete_application',{p_app:+d.dropyes},'신청 기록을 지웠어요.');
else if(d.edit){S.editing=+d.edit;S.deleting=null;redraw();scrollTo(0,0)}
else if(d.editoff){S.editing=null;redraw()}
else if(d.del){S.deleting=+d.del;S.editing=null;redraw()}
else if(d.delno){S.deleting=null;redraw()}
else if(d.delyes)change(b,'club_admin_event_action',{p_event:+d.delyes,p_action:'delete'},'일정을 삭제했어요.');
else if(d.toggle)change(b,'club_admin_event_action',{p_event:+d.toggle,p_action:'toggle'});
else if(d.host){const[i,action]=d.host.split(':');change(b,'club_admin_event_action',{p_event:+i,p_action:action})}
else if(d.set){const[i,s]=d.set.split(':');change(b,'club_admin_set_status',{p_app:+i,p_status:s})}
else if(d.chatclear)change(b,'club_admin_set_chat_info',{p_url:'',p_code:''},'카톡방 주소를 지웠어요.');
else if(d.op){S.promoting=d.op;S.removing=null;redraw()}
else if(d.opno){S.promoting=null;redraw()}
else if(d.opyes){const[u,k]=d.opyes.split(':');change(b,'club_admin_set_operator',{p_user:u,p_on:k==='on'},k==='on'?'운영자로 추가했어요.':'운영자 권한을 해제했어요.')}
else if(d.remove){S.removing=d.remove;S.promoting=null;redraw()}
else if(d.removeno){S.removing=null;redraw()}
else if(d.removeyes)change(b,'club_admin_delete_member',{p_user:d.removeyes},'회원 정보를 삭제했어요.')});

start();
