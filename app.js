if(window.top!==window.self){document.documentElement.textContent='';throw new Error('framed')}
const PAGE=window.PAGE||{admin:false};
const S={view:'home',eid:null,status:'loading',notice:'',events:[],reviews:[],me:null,apps:[],asking:null,saved:null,leaving:false,
tab:'apps',group:'wait',members:null,dropping:null,promoting:null,chat:null,chatCode:null,chatReady:false,editing:null,deleting:null,removing:null,done:'',face:null,faces:{},stats:null,cards:{}};
const DM='https://www.instagram.com/arzu_raon';
const dmLink=`<a href="${DM}" target="_blank" rel="noopener noreferrer">인스타그램 @arzu_raon</a>`;
// 대상은 한국(세는) 나이 21~45세. 태어난 연도 범위는 해마다 하나씩 올라간다.
const YEAR=+new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',year:'numeric'}).format(new Date());
const BORN={from:YEAR-44,to:YEAR-20};
const BORN_TEXT=`${BORN.from}~${BORN.to}년생`;
const WHO=`${BORN_TEXT} 여성 중, 자신을 위해 열심히 일하고 자기개발에 관심이 많은 분`;
const link=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
// 개인정보 안내(처리방침). 받는 정보나 이용하는 외부 서비스가 바뀌면 함께 고친다.
const PRIVACY=`<p>아르쥬 청담 라온팀은 모임 운영에 필요한 정보만 받아요.</p>
<p><b>받는 정보</b> 로그인 계정 정보(카카오가 알려 주는 계정 식별값, 별명, 프로필 사진, 이메일), 이름, 연락처, 성별, 태어난 연도, 하는 일, 사는 지역, 알게 된 경로, 참여 경험, 신청서 답변, 동의 기록, 신청·참여 기록, 후기(홍보 사용 동의 여부 포함)와 개인 기록. 서비스를 이용하면 접속 기록(IP 주소, 접속 시각 등)이 자동으로 남아요. 신청할 때는 얼굴이 나온 본인 사진도 받아요.</p>
<p><b>이용 목적</b> 회원 확인, 참여 대상 확인, 신청 확인과 승인(본인 사진은 참여 승인을 정할 때 확인), 모임 안내, 참여 기록 관리, 서비스 보안</p>
<p><b>보유 기간</b> 탈퇴하거나 삭제를 요청할 때까지. 마지막 이용 후 1년이 지나면 자동으로 삭제해요. 본인 사진은 신청이나 모임이 취소되면 바로, 그 밖에는 모임 날짜 30일 뒤에 삭제해요.</p>
<p><b>삭제 방법</b> 탈퇴, 삭제 요청, 보유 기간 만료 때 지체 없이 데이터베이스에서 지워요. 이용하는 서비스 업체의 접속 기록과 백업은 업체의 정책에 따라 지워져요.</p>
<p><b>다른 곳에 제공</b> 법에서 정한 경우를 빼고 제공하지 않아요. 후기는 홍보에 써도 된다고 동의한 경우에만, 운영자가 고른 것을 이름 일부를 가려 첫 화면과 SNS(쓰레드, 문토 등) 홍보에 써요. 동의는 DM으로 언제든 거둘 수 있고, 거두면 지체 없이 내려요. 개인 기록은 다른 회원과 운영자 화면에 보이지 않아요.</p>
<p><b>처리 위탁과 국외 이전</b> 서비스 제공에 필요해 아래처럼 맡기거나 국외로 전달돼요.<br>
· Supabase Pte. Ltd.(싱가포르)와 관계사(미국 등): 로그인과 데이터 저장. 위의 정보를 이용할 때마다 암호화된 통신으로 전달해 보유 기간 동안 서울 서버에 저장해요. 운영·기술 지원을 위해 국외에서 접근하거나 처리할 수 있어요. 연락처: ${link('https://supabase.com/privacy','supabase.com/privacy')}<br>
· GitHub, Inc.(미국): 홈페이지 제공. 접속할 때 IP 주소가 전달되고, 업체가 보안을 위해 정한 기간 동안 보관해요. 연락처: ${link('https://docs.github.com/site-policy/privacy-policies/github-privacy-statement','GitHub 개인정보 안내')}<br>
· Google LLC(미국): 글꼴 제공. 접속할 때 IP 주소와 브라우저 정보가 전달되고, 업체의 정책에 따라 처리해요. 연락처: ${link('https://policies.google.com/privacy','Google 개인정보처리방침')}<br>
국외 이전을 원하지 않으면 이 홈페이지를 이용하지 않거나 탈퇴할 수 있어요. 그 경우 온라인 신청은 할 수 없어요.</p>
<p><b>브라우저 저장</b> 로그인 상태를 유지하려고 브라우저 저장 공간을 써요. 광고·분석용 도구는 쓰지 않아요. 로그아웃하면 저장한 로그인 정보를 지워요. 브라우저 설정에서 저장을 막으면 로그인할 수 없어요.</p>
<p><b>안전 조치</b> 암호화 통신(HTTPS)을 쓰고, 신청 정보는 본인과 운영자 계정만, 본인 사진은 운영자 계정만 볼 수 있게 접근 권한을 제한해요.</p>
<p><b>내 권리</b> 언제든 내 정보의 확인, 수정, 삭제, 처리 정지, 동의 철회를 요청할 수 있어요. 아래 DM으로 요청해 주세요. 탈퇴는 '내 프로필'에서 직접 할 수 있어요.</p>
<p><b>동의 거부</b> 동의하지 않을 수 있어요. 다만 그 경우 신청할 수 없어요.</p>
<p><b>개인정보 보호 담당·문의</b> 아르쥬 청담 라온팀, ${dmLink} DM</p>
<p><b>피해 상담</b> 개인정보침해 신고센터 118, 개인정보분쟁조정위원회 1833-6972</p>
<p class="meta">시행일: 2026년 12월 6일</p>`;
// 아르쥬 청담이 여는 모임의 비용 안내. 회원이 여는 모임에는 따로 붙이지 않는다.
const COST=`참가비는 없고 샴페인 1병과 칵테일을 무료로 드려요. 음식·음료·술은 <b>참석자 전체를 합쳐 최소 7만원</b>을 주문해야 해요. (1인당 1~2만원 정도)`;
const ERRORS={no_consent:'후기를 홍보에 써도 된다고 동의한 후기만 공개할 수 있어요.',bad_photo:'사진을 저장할 수 없어요. 다른 사진을 골라 주세요.',bad_min:'최소 인원은 1명 이상, 최대 인원 이하로 적어 주세요.',bad_chat_code:'참여코드는 20자까지 적을 수 있어요.',network:'인터넷 연결을 확인하고 다시 시도해 주세요.',storage:'브라우저에 저장할 수 없어요. 개인정보 보호 모드를 끄고 다시 시도해 주세요.',
login_required:'로그인이 만료됐어요. 다시 로그인해 주세요.',consent_required:'필수 항목에 동의해 주세요.',event_closed:'모집이 끝난 일정이에요.',own_event:'내가 여는 모임에는 신청할 수 없어요.',
event_full:'자리가 모두 찼어요.',already_applied:'이미 신청한 모임이에요.',cancel_closed:'취소 기한(모임 2일 전)이 지났어요. 참여가 어려우면 DM 주세요.',age_out:'신청할 수 있는 태어난 연도가 아니에요.',too_many:'신청이 너무 많아요. 시간을 두고 다시 시도해 주세요.',not_allowed:'지금은 할 수 없어요. 화면을 새로 불러왔어요.',
not_eligible:'모임 3회 참여와 후기 1개가 필요해요.',past_date:'지난 날짜는 올릴 수 없어요.',bad_transition:'이미 상태가 바뀐 신청이에요. 화면을 새로 불러왔어요.',
not_yet:'참석 확인은 모임 날짜부터 할 수 있어요.',cap_below_taken:'모집 인원은 확정된 인원보다 적을 수 없어요.',not_found:'이미 없어진 항목이에요. 화면을 새로 불러왔어요.',
still_active:'대기·확정 중인 신청은 거절한 뒤에 지울 수 있어요.',owner_only:'대표만 할 수 있어요.',bad_chat_url:'카카오 오픈채팅 주소(https://open.kakao.com/...)만 저장할 수 있어요.',bad_action:'지금은 할 수 없어요. 화면을 새로 불러왔어요.',unauthorized:'운영자 계정만 할 수 있어요.',admin_account:'운영자 계정은 여기서 삭제할 수 없어요.'};
const explain=e=>ERRORS[e&&e.code]||'처리하지 못했어요. 잠시 뒤 다시 시도해 주세요.';
// 만료됐거나 삭제된 계정
const lostLogin=e=>!!e&&(e.code==='login_required'||String(e.code).includes('club_profiles_user_id_fkey'));
const $=s=>document.querySelector(s);
const h=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day=d=>'일월화수목금토'[new Date(d+'T00:00').getDay()];
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const ev=id=>S.events.find(e=>e.id===id);
const left=e=>Math.max(0,e.cap-e.taken);
const CHAT=/^https:\/\/open\.kakao\.com\/[A-Za-z0-9/_-]{1,150}$/;
const confirmed=()=>myApps().some(a=>a.status==='attended'||(a.status==='ok'&&!a.event.deleted));
// 주소를 읽는 기능이 서버에 아직 없으면 ready=false
const missing=value=>e=>{if(e.status===404)return value;throw e};
const fetchChat=()=>Promise.all([rpc('club_chat').then(url=>({ready:true,url:url&&CHAT.test(url)?url:null}),missing({ready:false,url:null})),
rpc('club_chat_code').catch(missing(null))]).then(([chat,code])=>({...chat,code:chat.url?code:null}));
const addDays=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
// 참여 확정은 모임 2일 전까지만 직접 취소한다. 서버도 같은 규칙을 확인한다.
const cancelClosed=a=>a.status==='ok'&&a.event.date<addDays(today(),2);
const NEED=3;
const mask=n=>String(n||'회원').slice(0,1)+'○○';
const myApps=()=>S.me?S.me.apps:[];
const mine=eid=>myApps().find(a=>a.eid===eid&&a.status!=='cancel');
const canHost=()=>!!S.me&&S.me.visits>=NEED&&S.me.reviews>=1;
const LABEL={wait:['wait','승인 대기'],ok:['ok','참여 확정'],no:['no','승인 안 됨'],cancel:['no','취소함'],gone:['no','모임 취소'],attended:['ok','참여 완료']};
const pill=s=>`<span class="pill ${LABEL[s][0]}">${LABEL[s][1]}</span>`;
const notice=()=>S.notice?`<p class="err banner" role="alert">${h(S.notice)}</p>`:'';

const eventFields=(v={})=>`<label class="f">모임 이름<input id="title" maxlength="60" value="${h(v.title)}" required></label><label class="f">날짜<input id="date" type="date" value="${h(v.date)}" required></label><label class="f">시간<input id="time" type="time" value="${h(v.time)}" required></label><label class="f">장소<input id="place" maxlength="80" value="${h(v.place)}" required></label><label class="f">최소 인원<input id="min" type="number" inputmode="numeric" min="1" max="100" value="${h(v.min)}" placeholder="예: 5" required></label><label class="f">최대 인원<input id="cap" type="number" inputmode="numeric" min="1" max="100" value="${h(v.cap)}" placeholder="예: 10" required></label><label class="f">소개<textarea id="desc" rows="3" maxlength="500" required>${h(v.desc)}</textarea></label>`;

const kakaoButton=text=>`<button class="kakao wide" data-login="1"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path fill="currentColor" d="M12 3.5c-5.25 0-9.5 3.3-9.5 7.37 0 2.62 1.76 4.92 4.4 6.22l-.9 3.3c-.08.3.25.53.5.36l3.96-2.62c.5.07 1.02.1 1.54.1 5.25 0 9.5-3.3 9.5-7.36S17.25 3.5 12 3.5Z"/></svg>${text}</button>`;

function eventList(){
if(S.status==='loading')return '<p class="empty">일정을 불러오는 중이에요.</p>';
if(S.status==='error')return '<div class="empty stack"><p>일정을 불러오지 못했어요.</p><div><button data-retry="1">다시 불러오기</button></div></div>';
if(!S.events.length)return `<p class="empty">새 일정을 준비하고 있어요.<br>소식은 ${dmLink}에서 확인해 주세요.</p>`;
return S.events.map(e=>{const a=mine(e.id),n=left(e),closed=!e.open||n===0;
return `<article class="event"><div class="date"><span>${+e.date.slice(5,7)}월</span><strong>${+e.date.slice(8)}</strong><span>${day(e.date)}요일</span></div>
<div style="min-width:0"><h3>${h(e.title)}</h3>${e.member?`<p class="meta" style="color:var(--gold)">회원이 여는 모임 · ${h(e.hostName)}</p>`:''}<p class="meta">${h(e.time)} · ${h(e.place)}</p><p style="margin:6px 0">${h(e.desc)}</p>
<p class="meta">최소 ${e.min}명</p>
<div class="row"><span class="meta" style="margin-right:auto">${e.taken?`참여 확정 ${e.taken}명 · `:''}${closed?'모집 마감':`남은 자리 ${n}`}</span>
${e.mine?'<span class="pill ok">내가 여는 모임</span>':a?pill(a.status):`<button class="main" data-apply="${e.id}" ${closed?'disabled':''}>${closed?'마감':'신청하기'}</button>`}</div></div></article>`}).join('')}

// 승인 뒤 카톡방에 들어와야 신청이 마무리된다는 것을 첫 화면에서도 알려 준다.
const coming=status=>myApps().some(a=>a.status===status&&!a.event.deleted&&a.event.date>=today());
// 후기: 모임이 끝난 뒤 쓰기, 첫 화면 보여 주기
// 음료를 주고 받은 후기이므로 공개할 때는 늘 제공 사실을 함께 적는다.
const DRINK='🥂 후기를 남기면 <b>칵테일이나 탄산음료 1잔</b>을 더 드려요. 저장한 화면을 운영진에게 보여 주세요. 돌아간 뒤에 썼다면 다음 모임에서 드려요.';
const needReview=()=>myApps().some(a=>a.status==='attended'&&!a.review);
const reviewGuide=()=>needReview()?'<section class="card stack must"><h3>후기를 남겨 주세요</h3><p>함께해 주셔서 고마워요. <b>“내 프로필”</b>에서 후기를 남길 수 있어요. 한두 줄이면 충분해요.</p><p>${DRINK}</p><button class="main" data-go="my">후기 쓰러 가기</button></section>':'';
const statsLine=()=>S.stats&&S.stats.meetings>0?`<p class="stats">지난 모임 <b>${S.stats.meetings}회</b> · 함께한 분 <b>${S.stats.people}명</b></p>`:'';
const quoteLine=()=>{const r=S.reviews[0];return r?`<p class="eq">“${h(r.headline||(r.review.length>46?r.review.slice(0,46)+'…':r.review))}”<span class="meta"> ${h(r.name)} · 음료 제공 후기</span></p>`:''};
const reviewCard=r=>`<article class="card rcard">${r.headline?`<p class="rh">“${h(r.headline)}”</p><p class="rb">${h(r.review)}</p>`:`<p class="rh">“${h(r.review)}”</p>`}<p class="meta" style="margin-top:10px">${h(r.name)} · ${h(r.title)} · 음료를 제공받고 작성</p></article>`;
const MUST='참여가 승인되면 <b>“내 프로필”에 들어와 카톡방에 꼭 입장</b>해 주세요.';
function roomGuide(){
if(coming('ok'))return '<section class="card stack must"><h3>참여가 확정됐어요</h3><p><b>카톡방에 꼭 들어와 주세요.</b> 안 들어오면 안 돼요. 이미 들어오셨다면 괜찮아요.</p><button class="main" data-go="my">카톡방 입장하러 가기</button></section>';
if(coming('wait'))return `<section class="card stack must"><h3>승인 대기 중이에요</h3><p>${MUST}</p><p class="meta">자동 알림은 가지 않아요. 다시 들어와서 확인해 주세요.</p><button class="main" data-go="my">승인 확인하기</button></section>`;
return ''}

const V={
home(){return `${reviewGuide()}${roomGuide()}<img class="photo" src="images/table.jpg" width="1179" height="1474" alt="접시와 유리잔이 차려진 모임 테이블"><header class="hero"><h1>Se:Ra</h1><p class="meta">세라 · 아르쥬 청담</p><p>자신을 위해 열심히 일하고<br>자기개발에 관심이 많은 여성들의 프라이빗 모임</p><p style="font-size:.82rem">모임 중 사진을 촬영해 SNS에 게시합니다.<br>사진은 얼굴이 나오지 않게 올립니다.</p></header>
${notice()}${statsLine()}<h2 style="margin-bottom:12px">다가오는 일정</h2>${quoteLine()}<div class="list">${eventList()}</div>
${S.reviews.length?`<h2 style="margin:40px 0 12px">참여 후기</h2><div class="stack">${S.reviews.map(reviewCard).join('')}</div>`:''}
<section class="guide"><h2>모임 안내</h2>
<details><summary>참여 대상</summary><p>${WHO}</p></details>
<details><summary>진행 방식</summary><p>일정에서 신청하면 운영자가 신청서와 본인 사진을 확인한 뒤 승인해요. ${MUST} 신청 결과는 '내 프로필'에서 볼 수 있고, 참여가 확정되면 그곳에서 카톡방을 안내해요.</p></details>
<details><summary>비용과 혜택</summary><p>아르쥬 청담이 여는 모임은 ${COST}</p></details>
<details><summary>준비물</summary><p>편한 마음으로 오시면 돼요. 따로 준비할 것이 있는 모임은 미리 알려 드려요.</p></details>
<details><summary>후기</summary><p>모임에 참여한 뒤 '내 프로필'에서 후기를 남길 수 있어요. 후기를 홍보에 써도 되는지는 후기를 쓸 때 직접 고를 수 있어요. 동의한 후기만, 운영자가 고른 것을 이름 일부를 가려 올려요. ${DRINK} 홍보 동의와 상관없이 드려요.</p></details>
<details><summary>사진 촬영</summary><p>모임 중 사진을 촬영해 SNS에 게시해요. 사진은 얼굴이 나오지 않게 올려요. 내가 나온 사진은 DM으로 삭제를 요청할 수 있어요.</p></details>
<details><summary>취소 방법</summary><p>'내 프로필'에서 신청을 취소할 수 있어요. 참여가 확정된 모임은 2일 전까지 취소할 수 있고, 그 뒤에는 DM 주세요. 연락 없이 불참하면 이후 신청 승인이 제한될 수 있어요.</p></details>
<details><summary>개인정보 처리방침</summary><div class="privacy">${PRIVACY}</div></details>
</section>
<p class="ask">문의는 DM 주세요.<br>${dmLink}</p>`},

login(){const e=ev(S.eid);return `${notice()}<section class="signin">
<img class="signin-photo" src="images/table.jpg" width="1179" height="1474" alt="">
<h2>Se:Ra</h2><p class="meta">세라 · 아르쥬 청담</p>
<p class="signin-lead">${e?'로그인하면 바로 신청서를 쓸 수 있어요.':'모임 신청과 참여 기록은<br>로그인 후에 이용할 수 있어요.'}</p>
${e?`<div class="signin-event"><p class="meta">신청할 모임</p><h3>${h(e.title)}</h3><p class="meta">${+e.date.slice(5,7)}월 ${+e.date.slice(8)}일 (${day(e.date)}) ${h(e.time)} · ${h(e.place)}</p></div>`:''}
${kakaoButton('카카오로 시작하기')}
<p class="meta">처음이라면 이 버튼으로 바로 가입돼요.<br>카카오 계정의 별명, 프로필 사진, 이메일을 받아요.</p>
<details><summary>개인정보 처리방침</summary><div class="privacy">${PRIVACY}</div></details></section>`},

form(){S.face=null;const e=ev(S.eid),p=(S.me&&S.me.profile)||{};
const f=(k,t,extra='')=>`<label class="f">${t}<input id="${k}" name="${k}" value="${h(p[k])}" required ${extra}></label>`;
const sel=(k,t,o)=>`<fieldset><legend>${t}</legend><div class="chips">${o.map(x=>`<label><input type="radio" id="${k}-${o.indexOf(x)}" name="${k}" value="${x}" required><span>${x}</span></label>`).join('')}</div></fieldset>`;
return `<h2>${h(e.title)} 신청</h2><p class="meta" style="margin-bottom:16px">${+e.date.slice(5,7)}월 ${+e.date.slice(8)}일 (${day(e.date)}) ${h(e.time)} · ${h(e.place)}<br>신청 후 운영자가 승인하면 참여가 확정돼요.<br>${MUST}<br>모집 인원: 최소 ${e.min}명 · 최대 ${e.cap}명<br>참여 대상: ${WHO}</p>${e.member?'':`<p class="card" style="margin-bottom:16px">${COST}</p>`}
<form id="applyForm" class="stack" novalidate>
<h3 class="step">기본 정보</h3>
${f('name','이름','maxlength="20" autocomplete="name"')}${f('phone','연락처','type="tel" inputmode="tel" maxlength="13" pattern="01[0-9]-?[0-9]{3,4}-?[0-9]{4}" placeholder="010-1234-5678" autocomplete="tel"')}
<label class="f">성별<input id="gender" value="여성" readonly></label>
${f('birthYear',`태어난 연도 <span class="meta">${BORN_TEXT}이 신청할 수 있어요.</span>`,`type="number" inputmode="numeric" min="${BORN.from}" max="${BORN.to}" step="1" placeholder="예: 2002"`)}
${f('job','하는 일','maxlength="60"')}${f('region','사는 지역','maxlength="60" placeholder="예: 서울 마포구"')}
<label class="f">얼굴이 잘 나온 본인 사진<span class="meta">참여 승인을 정할 때 확인해요. 운영자만 볼 수 있고 SNS에 올리지 않아요.</span><input id="face" type="file" accept="image/*" required></label>
<img id="facePreview" class="face" alt="고른 사진 미리보기" hidden>
<h3 class="step">모임 질문</h3>
<label class="f">이 모임에서 얻어가고 싶은 점<textarea id="goal" name="goal" rows="4" maxlength="500" required></textarea></label>
${sel('source','알게 된 경로',['인스타그램','지인 추천','검색','블로그·카페','기타'])}
${sel('exp','참여 경험',['처음','재참여'])}
<h3 class="step">약관 동의</h3>
<div class="card stack">
<label class="check all"><input type="checkbox" id="all"><span>전체 동의</span></label>
<div><label class="check"><input type="checkbox" id="c1" required><span><b>[필수]</b> 개인정보 수집·이용에 동의합니다.</span></label>
<details><summary>내용 보기</summary><div class="privacy">${PRIVACY}</div></details></div>
<div><label class="check"><input type="checkbox" id="c3" required><span><b>[필수]</b> 본인 사진 수집·이용에 동의합니다.</span></label>
<details><summary>내용 보기</summary>받는 정보: 얼굴이 나온 본인 사진. 이용 목적: 참여 승인 심사. 보유 기간: 신청이나 모임이 취소되면 바로, 그 밖에는 모임 날짜 30일 뒤 삭제. 운영자만 볼 수 있습니다. 동의하지 않을 수 있지만, 그 경우 신청할 수 없습니다.</details></div>
<div><label class="check"><input type="checkbox" id="c2" required><span><b>[필수]</b> 취소·노쇼 규정에 동의합니다.</span></label>
<details><summary>내용 보기</summary>참여가 어려우면 모임 2일 전까지 취소해 주세요. 연락 없이 불참하면 이후 신청 승인이 제한될 수 있습니다.</details></div>
<div><label class="check"><input type="checkbox" id="photo" required><span><b>[필수]</b> 모임 사진 촬영 및 SNS 게시에 동의합니다.<br><span class="meta">사진은 <b>얼굴이 나오지 않게</b> 올립니다. 올린 뒤에도 DM으로 삭제를 요청할 수 있습니다. 사진 촬영이 있는 모임이라 동의해야 신청할 수 있습니다.</span></span></label></div></div>
<p class="err" id="formErr" role="alert"></p>
<button class="main" type="submit">신청서 보내기</button></form>`},

done(){return `<section class="card stack must"><h2>신청서를 보냈어요</h2><p>${pill('wait')}</p><p><b>아직 끝이 아니에요. 아래 순서를 꼭 지켜 주세요.</b></p>
<ol class="steps"><li>운영자가 확인하고 <b>승인</b>할 때까지 기다려 주세요.</li><li>홈페이지에 다시 들어와 <b>'내 프로필'</b>에서 승인됐는지 확인해 주세요.</li><li>'내 프로필'의 <b>카톡방 입장 안내</b>를 보고 <b>카톡방에 꼭 들어와 주세요.</b> 안 들어오면 안 돼요.</li></ol>
<p class="meta">승인 알림은 자동으로 가지 않아요.</p><button class="main" data-go="my">내 프로필 보기</button></section>`},

my(){const l=myApps(),n=S.me.visits,r=S.me.reviews,hosted=S.me.hosted,name=(S.me.profile&&S.me.profile.name)||'회원';
return `${notice()}<h2 style="margin-bottom:12px">내 프로필</h2><div class="stack">
${confirmed()?`<section class="card stack chatroom"><h3>참여 확정자 카톡방</h3>${S.chat?`<p><b>카톡방에 꼭 들어와 주세요.</b> 안 들어오면 안 돼요.</p><a class="wide kakao" href="${h(S.chat)}" target="_blank" rel="noopener noreferrer">카톡방 들어가기</a>${S.chatCode?`<p>참여코드 <b class="code">${h(S.chatCode)}</b></p>`:''}<p class="meta">주소와 참여코드는 다른 사람에게 공유하지 말아 주세요.</p>`:'<p class="meta">카톡방 주소는 준비되면 여기에서 안내해 드려요.</p>'}</section>`:''}
${!coming('ok')&&coming('wait')?`<section class="card stack must"><h3>승인 대기 중이에요</h3><p>승인되면 <b>이 화면에 카톡방 안내가 생겨요. 꼭 들어와 주세요.</b></p><p class="meta">자동 알림은 가지 않아요. 다시 들어와서 확인해 주세요.</p></section>`:''}
<section class="card stack"><p class="meta">${h(name)}님의 모임 참여</p><p class="count"><strong>${n}</strong>회</p>
<div class="bar" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>
<ul class="todo"><li class="${n>=NEED?'done':''}">모임 ${NEED}회 참여 <b>${Math.min(n,NEED)} / ${NEED}</b></li><li class="${r?'done':''}">후기 1개 작성 <b>${Math.min(r,1)} / 1</b></li></ul>
${canHost()?'<p>이제 직접 모임을 열 수 있어요.</p><button class="main" data-go="host">내 모임 열기</button>':'<p class="meta">두 가지를 모두 채우면 직접 모임을 열 수 있어요.</p>'}</section>
${hosted.length?`<h3 class="step">내가 신청한 모임 열기</h3>${hosted.map(e=>`<article class="card row"><div style="margin-right:auto;min-width:0"><h3>${h(e.title)}</h3><p class="meta">${h(e.date)} ${h(e.time)}</p></div><span class="pill ${e.pending?'wait':e.rejected?'no':'ok'}">${e.pending?'승인 대기':e.rejected?'승인 안 됨':e.date<today()?'지난 모임':'일정에 올라감'}</span></article>`).join('')}`:''}
<h3 class="step">참여 기록과 신청 내역</h3>
${l.length?[...l].reverse().map(a=>{const e=a.event;return `<article class="card stack"><h3>${h(e.title)}</h3><p class="meta">${h(e.date)} ${h(e.time)} · ${h(e.place)}</p><div class="row">${pill(a.status)}<span style="margin-right:auto"></span>
${(a.status==='ok'||a.status==='wait')&&!cancelClosed(a)?(S.asking===a.id?`<button data-cancel="${a.id}">네, 취소할게요</button><button class="text" data-ask="0">그대로 두기</button>`:`<button data-ask="${a.id}">신청 취소</button>`):''}</div>
${cancelClosed(a)?(e.date<today()?'<p class="meta">운영자가 참석을 확인하면 참여 기록에 반영돼요.</p>':`<p class="meta">취소 기한(모임 2일 전)이 지났어요. 참여가 어려우면 ${dmLink}으로 DM 주세요.</p>`):''}
${a.status==='attended'?`<h3 class="step">후기 남기기</h3><p class="meta">이런 얘기를 적어 주세요. ① 오기 전에 걱정한 점 ② 가장 좋았던 순간 ③ 이런 분께 추천해요</p><p>${DRINK}</p><p class="meta">솔직한 후기면 돼요. 홍보에 동의하지 않아도 드려요.</p>
<label class="f">한 줄 추천 <span class="meta">선택. 40자까지, 크게 보여요.</span><input id="headline-${a.id}" maxlength="40" value="${h(a.headline)}" placeholder="예: 혼자 달리던 마음이 든든해졌어요"></label>
<label class="f">후기<textarea id="review-${a.id}" rows="4" maxlength="500">${h(a.review)}</textarea></label>
<label class="check"><input type="checkbox" id="pub-${a.id}" ${a.publishOk?'checked':''}><span>이 후기를 홍보에 써도 좋아요. <span class="meta">운영자가 고른 후기만 이름을 ${h(mask(a.name))}로 가려 홈페이지와 SNS(쓰레드, 문토 등)에 올려요. 체크하지 않으면 공개하지 않아요. DM으로 언제든 거둘 수 있어요.</span></span></label>
<label class="f">이 모임에서 내가 얻어간 것 <span class="meta">다른 회원과 운영자 화면에는 보이지 않아요.</span><textarea id="gain-${a.id}" rows="3" maxlength="1000">${h(a.gain)}</textarea></label>
<button class="main" data-save="${a.id}">후기·기록 저장</button>${S.saved===a.id?`<p class="ok" role="status">저장했어요.${a.review?' 음료를 받으려면 이 화면을 운영진에게 보여 주세요.':''}</p>`:''}
${a.shown?'<p class="meta">지금 홈페이지에 공개 중이에요. 후기를 고치면 운영자가 다시 확인해요.</p>':a.review&&a.publishOk?'<p class="meta">운영자가 확인한 뒤 공개돼요.</p>':''}`:''}</article>`}).join(''):'<p class="card">아직 신청한 모임이 없어요. 일정에서 모임을 골라 보세요.</p>'}
${S.me.isAdmin?'':S.leaving?`<section class="card stack"><p class="err">탈퇴하면 내 정보, 신청 내역, 후기, 개인 기록과 로그인 계정이 모두 지워지고 되돌릴 수 없어요. 내가 여는 앞으로의 모임은 취소돼요.</p><button data-leaveyes="1">네, 탈퇴할게요</button><button class="text" data-leaveno="1">그대로 두기</button></section>`:'<div style="text-align:center;margin-top:24px"><button class="text" data-leave="1">탈퇴하기</button></div>'}</div>`},

host(){return `<h2>내 모임 열기</h2><p class="meta" style="margin-bottom:16px">운영자가 확인하고 승인하면 일정에 올라가요. 참가 신청 승인은 운영자가 맡아요.</p>
<form id="hostForm" class="stack" novalidate>${eventFields()}<p class="err" id="formErr" role="alert"></p><button class="main">모임 열기 신청</button></form>`}
};

// 화면 그리기. 적다가 저장하지 않은 후기·기록은 다시 그려도 남긴다.
function render(){
if(!PAGE.admin){
$('#nav').innerHTML=`<b>Se:Ra</b><button class="text" data-go="home">일정</button>${S.me?`<button class="text" data-go="my">내 프로필</button><button class="text" data-logout="1">로그아웃</button>${S.me.isAdmin?'<span class="who"><a href="admin.html">운영자 화면</a></span>':''}`:`<button class="text" data-go="login">로그인</button>`}`;
if((S.view==='my'||S.view==='host')&&!S.me)S.view='login';
if(S.view==='form'&&(!S.me||!ev(S.eid)))S.view='home'}
const drafts=[...document.querySelectorAll('#app textarea[id^="review-"],#app textarea[id^="gain-"],#app input[id^="headline-"]')].filter(t=>t.value!==t.defaultValue).map(t=>[t.id,t.value]);
const picks=[...document.querySelectorAll('#app input[id^="pub-"]')].filter(t=>t.checked!==t.defaultChecked).map(t=>[t.id,t.checked]);
$('#app').innerHTML=V[S.view]();
drafts.forEach(([id,v])=>{const t=$('#'+id);if(t)t.value=v});
picks.forEach(([id,c])=>{const t=$('#'+id);if(t)t.checked=c})}

// 서버에서 읽어 오기. admin.js 는 이 함수를 운영자용으로 바꾼다.
let loadData=async()=>{
const[pub,me]=await Promise.all([rpc('club_public'),signedIn()?rpc('club_me'):null]);
const chat=me&&me.apps.some(a=>a.status==='ok'||a.status==='attended')?await fetchChat():{ready:false,url:null,code:null};
return()=>{S.events=pub.events;S.reviews=pub.reviews;S.stats=pub.stats||null;S.me=me;S.chat=chat.url;S.chatCode=chat.code}};
// 입력 중인 화면은 다시 그리지 않는다.
let typing=()=>S.view==='form'||S.view==='host';
let turn=0;
async function refresh(){
const n=++turn;
try{const apply=await loadData();if(n!==turn)return;apply();S.status='ready';if(S.stale){S.stale=false;S.notice=''}}
catch(e){if(n!==turn)return;
if(lostLogin(e)){box.del(SESSION);S.me=null;S.notice=ERRORS.login_required;return refresh()}
if(S.status!=='ready')S.status='error';S.stale=true;S.notice=explain(e)}
if(!typing())render()}

function go(v,eid){S.view=v;if(eid!==undefined)S.eid=eid;S.notice='';S.asking=null;S.saved=null;S.leaving=false;$('#app').innerHTML='';render();scrollTo(0,0);if(v==='home'||v==='my')refresh()}
function apply(id){S.eid=id;go(S.me?'form':'login')}

// 서버에 보내는 동작은 한 번에 하나만. 실패하면 이유를 보여 준다.
let busy=false;
async function act(button,work,inForm){
if(busy)return;busy=true;if(button)button.disabled=true;
try{await work()}
catch(e){
if(lostLogin(e)){box.del(SESSION);S.me=null;S.view=PAGE.admin?'admin':'login';S.notice=ERRORS.login_required;await refresh();render();scrollTo(0,0)}
else if(inForm&&button&&button.form&&button.form.querySelector('.formErr,#formErr'))button.form.querySelector('.formErr,#formErr').textContent=explain(e);
else{await refresh();S.notice=explain(e);S.done='';render();scrollTo(0,0)}}
finally{busy=false;if(button&&button.isConnected)button.disabled=false}}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
if(d.retry){S.status='loading';S.notice='';render();refresh()}
else if(d.login)act(b,()=>startLogin({page:PAGE.admin?'admin':'home',eid:S.eid}))
else if(PAGE.admin)return;
else if(d.go){if(d.go==='login')S.eid=null;go(d.go)}
else if(d.apply)apply(+d.apply);
else if(d.logout)act(b,async()=>{await signOut();S.me=null;S.eid=null;go('home')});
else if(d.ask!==undefined){S.asking=+d.ask||null;render()}
else if(d.cancel)act(b,async()=>{await rpc('club_cancel',{p_app:+d.cancel});S.asking=null;S.notice='';await refresh()});
else if(d.save)act(b,async()=>{const id=+d.save,review=$('#review-'+id).value.trim(),gain=$('#gain-'+id).value.trim(),headline=$('#headline-'+id).value.trim(),pub=$('#pub-'+id).checked;
await rpc('club_save_review',{p_app:id,p_review:review,p_gain:gain,p_headline:headline,p_publish:pub});
$('#review-'+id).defaultValue=$('#review-'+id).value;$('#gain-'+id).defaultValue=$('#gain-'+id).value;$('#headline-'+id).defaultValue=$('#headline-'+id).value;$('#pub-'+id).defaultChecked=pub;
S.saved=id;S.notice='';const y=scrollY;await refresh();scrollTo(0,y)});
else if(d.leave){S.leaving=true;render()}
else if(d.leaveno){S.leaving=false;render()}
else if(d.leaveyes)act(b,async()=>{await rpc('club_leave');box.del(SESSION);S.me=null;go('home');S.notice='탈퇴했어요. 저장된 정보를 지웠어요.';render()})
});

// 사진은 보내기 전에 휴대폰에서 작게 줄인다. 다시 저장하면서 촬영 위치 같은 정보도 빠진다.
const FACE_MAX=600000;
const readFile=file=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(file)});
const loadImage=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function shrink(file){
const img=await loadImage(await readFile(file));
for(const[side,quality]of[[1000,.82],[800,.75],[600,.7]]){
const k=Math.min(1,side/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');
c.width=Math.max(1,Math.round(img.naturalWidth*k));c.height=Math.max(1,Math.round(img.naturalHeight*k));
const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);
const url=c.toDataURL('image/jpeg',quality);
if(url.startsWith('data:image/jpeg;base64,')&&url.length<=FACE_MAX)return url}
throw new Error('photo')}
let picking=0;
async function pickFace(input){
const n=++picking,preview=$('#facePreview'),err=$('#formErr'),file=input.files[0];
S.face=null;preview.hidden=true;err.textContent='';
if(!file)return;
try{const url=await shrink(file);if(n!==picking||!input.isConnected)return;S.face=url.slice(url.indexOf(',')+1);preview.src=url;preview.hidden=false}
catch(_){if(n!==picking||!input.isConnected)return;input.value='';err.textContent='사진을 읽지 못했어요. 다른 사진을 골라 주세요.'}}

document.addEventListener('change',e=>{const t=e.target;if(t.id==='face')return pickFace(t);if(t.type!=='checkbox')return;const all=$('#all'),boxes=['c1','c3','c2','photo'].map(i=>$('#'+i));
if(t===all)boxes.forEach(x=>x.checked=all.checked);else all.checked=boxes.every(x=>x.checked)});

document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
const bad=[...f.querySelectorAll('[required]')].find(x=>x.type==='radio'?!f.querySelector(`[name="${x.name}"]:checked`):x.type==='checkbox'?!x.checked:!x.value.trim()||!x.checkValidity());
const err=f.querySelector('.formErr')||$('#formErr');
if(bad){err.textContent=bad.id==='birthYear'&&bad.value?`${BORN_TEXT}만 신청할 수 있어요. 태어난 연도 4자리를 적어 주세요.`:bad.type==='checkbox'?'필수 항목에 동의해 주세요.':`'${bad.type==='radio'?bad.closest('fieldset').querySelector('legend').textContent:bad.closest('label').firstChild.textContent.trim()}' 항목을 확인해 주세요.`;bad.focus();return}
err.textContent='';
const data=new FormData(f);const val=k=>(data.has(k)?data.get(k):f.querySelector('#'+k).value).trim();
const button=f.querySelector('button.main');
if(f.id==='chatForm')act(button,async()=>{await rpc('club_admin_set_chat_info',{p_url:val('chatUrl'),p_code:val('chatCode')});S.notice='';S.done='카톡방 정보를 저장했어요.';await refresh();render();scrollTo(0,0)},true);
else if(f.id==='applyForm'){if(!S.face){err.textContent='사진을 준비하고 있어요. 미리보기가 보이면 다시 눌러 주세요.';return}
act(button,async()=>{const p={event_id:S.eid,consent_privacy:true,consent_cancel:true,consent_photo:true,consent_face:true,face:S.face};
['name','phone','birthYear','job','region','goal','source','exp'].forEach(k=>p[k==='birthYear'?'birth_year':k]=val(k));
await rpc('club_apply',{p});S.face=null;go('done');refresh()},true)}
else{const p={title:val('title'),date:val('date'),time:val('time').slice(0,5),place:val('place'),min:val('min'),cap:val('cap'),desc:val('desc')};
if(f.id==='hostForm')act(button,async()=>{await rpc('club_host_event',{p});go('my')},true);
else act(button,async()=>{const editing=f.id==='editForm';if(editing)p.id=String(S.editing);
await rpc('club_admin_save_event',{p});S.editing=null;S.notice='';S.done=editing?'일정을 수정했어요.':'일정을 올렸어요.';f.reset();await refresh();render();scrollTo(0,0)},true)}});

// 다른 앱에 다녀오면 새로 읽어 온다.
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!busy&&!typing())refresh()});

async function start(){
try{localStorage.removeItem('ariju-demo-v2');localStorage.removeItem('ariju-demo-v3');localStorage.removeItem('ariju-demo-v3-since')}catch(_){}
render();
const result=await finishLogin();
if(result&&result.back.page==='admin'&&!PAGE.admin){location.replace('admin.html');return}
if(result&&!result.ok){S.notice='로그인하지 못했어요. 다시 시도해 주세요.';if(!PAGE.admin)S.view='login'}
await refresh();
if(result&&result.ok&&!PAGE.admin&&result.back.eid){const e=ev(result.back.eid);
if(e&&S.me&&!e.mine&&!mine(e.id)&&e.open&&left(e)>0){S.eid=e.id;S.view='form';render();scrollTo(0,0)}}}
if(!PAGE.admin)start();
