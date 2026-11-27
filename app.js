if(window.top!==window.self){document.documentElement.textContent='';throw new Error('framed')}
const PAGE=window.PAGE||{admin:false};
const S={user:null,profile:{},profiles:{},resetAsk:false,view:'home',eid:null,msg:'',tab:'apps',group:'wait',asking:null,
events:[
{id:1,title:'연말 회고 티타임',date:'2026-12-05',time:'14:00',place:'성수동 카페 (예시)',cap:8,desc:'올해를 돌아보고 내년 계획을 나눠요.',open:true},
{id:2,title:'취향을 나누는 북토크',date:'2026-12-12',time:'15:00',place:'연남동 서점 (예시)',cap:10,desc:'요즘 마음에 남은 책이나 문장을 하나씩 가져와요.',open:true},
{id:3,title:'원데이 플라워 클래스',date:'2026-12-19',time:'11:00',place:'망원동 공방 (예시)',cap:6,desc:'꽃을 만지며 편하게 이야기해요.',open:true}],
apps:[{id:100,eid:1,uid:'sample',status:'wait',name:'예시 신청자',phone:'010-0000-0000',age:'31',job:'디자이너',region:'서울 마포구',goal:'새로운 사람들과 이야기하고 싶어요.',source:'인스타그램',exp:'처음',photo:true}]};
const $=s=>document.querySelector(s);
const h=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day=d=>'일월화수목금토'[new Date(d+'T00:00').getDay()];
const ev=id=>S.events.find(e=>e.id===id);
const taken=e=>S.apps.filter(a=>a.eid===e.id&&(a.status==='ok'||a.status==='attended')).length;
const left=e=>Math.max(0,e.cap-taken(e));
const NEED=3;
const visits=uid=>S.apps.filter(a=>a.uid===uid&&a.status==='attended').length;
const reviews=uid=>S.apps.filter(a=>a.uid===uid&&a.status==='attended'&&a.review).length;
const canHost=uid=>visits(uid)>=NEED&&reviews(uid)>=1;
const mask=n=>String(n||'회원').slice(0,1)+'○○';
S.events.push({id:91,title:'가을 산책 모임 (지난 예시)',date:'2026-10-10',time:'14:00',place:'서울숲 (예시)',cap:8,desc:'',open:false,done:true},
{id:92,title:'와인 클래스 (지난 예시)',date:'2026-10-24',time:'18:00',place:'청담동 (예시)',cap:8,desc:'',open:false,done:true},
{id:93,title:'브런치 대화 모임 (지난 예시)',date:'2026-11-07',time:'11:00',place:'청담동 (예시)',cap:8,desc:'',open:false,done:true});
S.apps.push({id:99,eid:93,uid:'sample',status:'attended',name:'예시 신청자',phone:'010-0000-0000',age:'31',job:'디자이너',region:'서울 마포구',goal:'편하게 대화하고 싶어요.',source:'인스타그램',exp:'처음',photo:true,review:'처음이었는데 편하게 이야기할 수 있었어요. (예시 후기)'});
const mine=eid=>S.apps.find(a=>S.user&&a.uid===S.user.uid&&a.eid===eid&&a.status!=='cancel');
const LABEL={wait:['wait','승인 대기'],ok:['ok','참여 확정'],no:['no','승인 안 됨'],cancel:['no','취소함'],gone:['no','모임 취소'],attended:['ok','참여 완료']};
const pill=s=>`<span class="pill ${LABEL[s][0]}">${LABEL[s][1]}</span>`;
function go(v,eid){S.view=v;if(eid!==undefined)S.eid=eid;S.msg='';S.asking=null;S.saved=null;render();scrollTo(0,0)}
function apply(id){S.eid=id;go(S.user?'form':'login')}

const eventFields=(v={})=>`<label class="f">모임 이름<input id="title" value="${h(v.title)}" required></label><label class="f">날짜<input id="date" type="date" value="${h(v.date)}" required></label><label class="f">시간<input id="time" type="time" value="${h(v.time)}" required></label><label class="f">장소<input id="place" value="${h(v.place)}" required></label><label class="f">모집 인원<input id="cap" type="number" min="1" value="${h(v.cap)}" required></label><label class="f">소개<textarea id="desc" rows="3" required>${h(v.desc)}</textarea></label>`;
const V={
home(){return `<img class="photo" src="images/table.jpg" width="1179" height="1474" alt="접시와 유리잔이 차려진 모임 테이블"><header class="hero"><h1>아르쥬 청담</h1><p>여성들을 위한 프라이빗 모임<br>(소개 문구 예시)</p><p style="font-size:.82rem">모임 중 사진을 촬영해 SNS에 게시합니다.<br>게시할 때 얼굴은 모자이크 처리합니다.</p></header>
<h2 style="margin-bottom:12px">다가오는 일정</h2><div class="list">${S.events.filter(e=>!e.done&&!e.pending&&!e.rejected&&!e.deleted).sort((a,b)=>a.date.localeCompare(b.date)).map(e=>{
const a=mine(e.id),n=left(e),closed=!e.open||n===0;
return `<article class="event"><div class="date"><span>${+e.date.slice(5,7)}월</span><strong>${+e.date.slice(8)}</strong><span>${day(e.date)}요일</span></div>
<div style="min-width:0"><h3>${h(e.title)}</h3>${e.host?`<p class="meta" style="color:var(--gold)">회원이 여는 모임 · ${h(mask(e.hostName))}</p>`:''}<p class="meta">${h(e.time)} · ${h(e.place)}</p><p style="margin:6px 0">${h(e.desc)}</p>
<div class="row"><span class="meta" style="margin-right:auto">${closed?'모집 마감':`남은 자리 ${n} / ${e.cap}`}</span>
${S.user&&e.host===S.user.uid?'<span class="pill ok">내가 여는 모임</span>':a?pill(a.status):`<button class="main" data-apply="${e.id}" ${closed?'disabled':''}>${closed?'마감':'신청하기'}</button>`}</div></div></article>`}).join('')}</div>
${(()=>{const r=S.apps.filter(a=>a.review);return r.length?`<h2 style="margin:40px 0 12px">참여 후기</h2><div class="stack">${r.slice(-5).reverse().map(a=>`<article class="card"><p>${h(a.review)}</p><p class="meta" style="margin-top:8px">${h(mask(a.name))} · ${h(ev(a.eid).title)}</p></article>`).join('')}</div>`:''})()}
<section class="guide"><h2>모임 안내</h2>
<details><summary>진행 방식</summary><p>일정에서 신청하면 운영자가 확인한 뒤 승인해요. 참가비는 없어요. 신청 결과는 '내 프로필'에서 볼 수 있어요.</p></details>
<details><summary>준비물</summary><p>편한 마음으로 오시면 돼요. 따로 준비할 것이 있는 모임은 미리 알려 드려요. (예시)</p></details>
<details><summary>사진 촬영</summary><p>모임 중 사진을 촬영해 SNS에 게시해요. 게시할 때 얼굴은 모자이크 처리해요.</p></details>
<details><summary>취소 방법</summary><p>'내 프로필'에서 신청을 취소할 수 있어요. 모임 2일 전까지 취소해 주세요. 연락 없이 불참하면 이후 신청 승인이 제한될 수 있어요. (예시)</p></details>
</section>
<p class="ask">문의는 DM 주세요.</p>`},

login(){const e=ev(S.eid);return `<section class="card stack"><h2>${e?'로그인하고 신청하기':'로그인 / 회원가입'}</h2>
${e?`<p class="meta">신청할 모임: ${h(e.title)}</p>`:''}<p>처음이라면 아래 버튼으로 바로 가입돼요.</p>
<button class="kakao" data-login="카카오">카카오로 시작하기</button><button class="google" data-login="Google">Google로 시작하기</button>
<p class="meta">시안에서는 카카오와 Google이 서로 다른 체험 회원으로 로그인돼요.</p></section>`},

form(){const e=ev(S.eid),p=S.profile;
const f=(k,t,extra='')=>`<label class="f">${t}<input id="${k}" name="${k}" value="${h(p[k])}" required ${extra}></label>`;
const sel=(k,t,o)=>`<fieldset><legend>${t}</legend><div class="chips">${o.map(x=>`<label><input type="radio" id="${k}-${o.indexOf(x)}" name="${k}" value="${x}" required><span>${x}</span></label>`).join('')}</div></fieldset>`;
return `<h2>${h(e.title)} 신청</h2><p class="meta" style="margin-bottom:16px">${+e.date.slice(5,7)}월 ${+e.date.slice(8)}일 (${day(e.date)}) ${h(e.time)} · ${h(e.place)}<br>신청 후 운영자가 승인하면 참여가 확정돼요.</p>
<form id="applyForm" class="stack" novalidate>
<h3 class="step">기본 정보</h3>
${f('name','이름 (체험용이라 가명을 적어 주세요)')}<label class="f">연락처 (체험용 예시 번호)<input id="phone" value="010-0000-0000" readonly required></label>
<label class="f">성별<input id="gender" value="여성" readonly></label>
${f('age','나이','type="number" inputmode="numeric" min="1" max="120"')}${f('job','하는 일')}${f('region','사는 지역','placeholder="예: 서울 마포구"')}
<h3 class="step">모임 질문</h3>
<label class="f">이 모임에서 얻어가고 싶은 점<textarea id="goal" name="goal" rows="4" required></textarea></label>
${sel('source','알게 된 경로',['인스타그램','지인 추천','검색','블로그·카페','기타'])}
${sel('exp','참여 경험',['처음','재참여'])}
<h3 class="step">약관 동의</h3>
<div class="card stack">
<label class="check all"><input type="checkbox" id="all"><span>전체 동의</span></label>
<div><label class="check"><input type="checkbox" id="c1" required><span><b>[필수]</b> 개인정보 수집·이용에 동의합니다.</span></label>
<details><summary>내용 보기 (예시)</summary>항목: 이름, 연락처, 성별, 나이, 하는 일, 사는 지역, 신청서 답변<br>목적: 회원 관리, 신청 확인과 승인, 모임 안내<br>보유 기간: 회원 탈퇴 시까지<br>동의를 거부할 수 있으며, 거부하면 신청할 수 없습니다.</details></div>
<div><label class="check"><input type="checkbox" id="c2" required><span><b>[필수]</b> 취소·노쇼 규정에 동의합니다.</span></label>
<details><summary>내용 보기 (예시)</summary>참여가 어려우면 모임 2일 전까지 취소해 주세요. 연락 없이 불참하면 이후 신청 승인이 제한될 수 있습니다.</details></div>
<div><label class="check"><input type="checkbox" id="photo" required><span><b>[필수]</b> 모임 사진 촬영 및 SNS 게시에 동의합니다.<br><span class="meta">게시하는 사진은 <b>얼굴을 모자이크 처리</b>합니다. 사진 촬영이 있는 모임이라 동의해야 신청할 수 있습니다.</span></span></label></div></div>
<p class="err" role="alert">${h(S.msg)}</p><p class="err" id="formErr" role="alert"></p>
<button class="main" type="submit">신청서 보내기</button></form>`},

done(){return `<section class="card stack"><h2>신청서를 보냈어요</h2><p>${pill('wait')}</p><p>운영자가 확인하고 승인하면 참여가 확정돼요. 결과는 '내 프로필'에서 볼 수 있어요.</p><button class="main" data-go="my">내 프로필 보기</button></section>`},

my(){const l=S.apps.filter(a=>S.user&&a.uid===S.user.uid),n=visits(S.user.uid),hosted=S.events.filter(e=>e.host===S.user.uid&&!e.deleted);
return `<h2 style="margin-bottom:12px">내 프로필</h2><div class="stack">
<section class="card stack"><p class="meta">${h(S.profile.name||'회원')}님의 모임 참여</p><p class="count"><strong>${n}</strong>회</p>
<div class="bar" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>
<ul class="todo"><li class="${n>=NEED?'done':''}">모임 ${NEED}회 참여 <b>${Math.min(n,NEED)} / ${NEED}</b></li><li class="${reviews(S.user.uid)?'done':''}">후기 1개 작성 <b>${Math.min(reviews(S.user.uid),1)} / 1</b></li></ul>
${canHost(S.user.uid)?'<p>이제 직접 모임을 열 수 있어요.</p><button class="main" data-go="host">내 모임 열기</button>':'<p class="meta">두 가지를 모두 채우면 직접 모임을 열 수 있어요.</p>'}
${n<NEED?'<button class="text" id="demo">시안 체험: 참여 3회 채우기</button>':''}</section>
${hosted.length?`<h3 class="step">내가 신청한 모임 열기</h3>${hosted.map(e=>`<article class="card row"><div style="margin-right:auto;min-width:0"><h3>${h(e.title)}</h3><p class="meta">${h(e.date)} ${h(e.time)}</p></div><span class="pill ${e.pending?'wait':e.rejected?'no':'ok'}">${e.pending?'승인 대기':e.rejected?'승인 안 됨':'일정에 올라감'}</span></article>`).join('')}`:''}
<h3 class="step">참여 기록과 신청 내역</h3>
${l.length?[...l].reverse().map(a=>{const e=ev(a.eid);return `<article class="card stack"><h3>${h(e.title)}</h3><p class="meta">${h(e.date)} ${h(e.time)}</p><div class="row">${pill(a.status)}<span style="margin-right:auto"></span>
${a.status==='ok'||a.status==='wait'?(S.asking===a.id?`<button data-cancel="${a.id}">네, 취소할게요</button><button class="text" data-ask="0">그대로 두기</button>`:`<button data-ask="${a.id}">신청 취소</button>`):''}</div>
${a.status==='attended'?`<label class="f">후기 <span class="meta">첫 화면에 공개돼요. 이름은 ${h(mask(a.name))}로 보여요.</span><textarea id="review-${a.id}" rows="3">${h(a.review)}</textarea></label>
<label class="f">이 모임에서 내가 얻어간 것 <span class="meta">내 프로필에서 나만 볼 수 있어요.</span><textarea id="gain-${a.id}" rows="3">${h(a.gain)}</textarea></label>
<button class="main" data-save="${a.id}">기록 저장</button>${S.saved===a.id?'<p class="ok" role="status">저장했어요. (시안이라 새로고침하면 사라져요)</p>':''}`:''}</article>`}).join(''):'<p class="card">아직 신청한 모임이 없어요. 일정에서 모임을 골라 보세요.</p>'}</div>`},

host(){return `<h2>내 모임 열기</h2><p class="meta" style="margin-bottom:16px">운영자가 확인하고 승인하면 일정에 올라가요. 참가 신청 승인은 운영자가 맡아요.</p>
<form id="hostForm" class="stack" novalidate>${eventFields()}<p class="err" id="formErr" role="alert"></p><button class="main">모임 열기 신청</button></form>`}
};
const KEY='ariju-demo-v2';
const snapshot=()=>JSON.stringify({user:S.user,profile:S.profile,profiles:S.profiles,events:S.events,apps:S.apps});
const restore=j=>Object.assign(S,JSON.parse(j));
const FRESH=snapshot();
const SINCE=KEY+'-since',DAY=24*60*60*1000;
function expire(){try{const t=+localStorage.getItem(SINCE);if(t&&Date.now()-t>DAY){localStorage.removeItem(KEY);localStorage.removeItem(SINCE);return true}if(!t)localStorage.setItem(SINCE,String(Date.now()))}catch(_){}return false}
function load(){expire();try{const j=localStorage.getItem(KEY);if(j)restore(j)}catch(_){}}
load();
addEventListener('storage',e=>{if(e.key===KEY){load();if(PAGE.admin&&S.view==='admin'){if(!S.editing)render()}else if(!PAGE.admin&&S.view!=='form'&&S.view!=='host')render()}});
function render(){
if(!PAGE.admin)$('#nav').innerHTML=`<b>아르쥬 청담</b><button class="text" data-go="home">일정</button>${S.user?`<button class="text" data-go="my">내 프로필</button><button class="text" id="logout">로그아웃</button><span class="who">${h(S.user.via)} 체험 회원</span>`:`<button class="text" data-go="login">로그인</button>`}`;
$('#reset').innerHTML=S.resetAsk?'<p class="meta">써 본 내용을 모두 지울까요?</p><button id="resetYes">네, 지울게요</button> <button class="text" id="resetNo">그대로 두기</button>':'<button class="text" id="resetAsk">처음부터 다시 써보기</button>';
if(PAGE.admin)S.view='admin';
$('#app').innerHTML=V[S.view]();
if(expire()){restore(FRESH);location.reload();return}
try{localStorage.setItem(KEY,snapshot())}catch(_){}}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
if(d.go){if(d.go==='login')S.eid=null;go(d.go)}
else if(d.apply)apply(+d.apply);
else if(d.login){S.user={uid:d.login,via:d.login};S.profile=S.profiles[d.login]||{};const id=S.eid;if(id&&!mine(id))go('form');else go('home')}
else if(b.id==='logout'){S.profile={};S.user=null;S.eid=null;go('home')}
else if(b.id==='resetAsk'){S.resetAsk=true;render()}
else if(b.id==='resetNo'){S.resetAsk=false;render()}
else if(b.id==='resetYes'){try{localStorage.removeItem(SINCE)}catch(_){}restore(FRESH);S.resetAsk=false;go(PAGE.admin?'admin':'home')}
else if(d.ask!==undefined){S.asking=+d.ask||null;render()}
else if(d.cancel){S.apps.find(a=>a.id===+d.cancel).status='cancel';S.asking=null;render()}
else if(b.id==='demo'){[91,92,93].forEach(eid=>{if(visits(S.user.uid)<NEED&&!S.apps.some(a=>a.uid===S.user.uid&&a.eid===eid))S.apps.push({id:Date.now()+eid,eid,uid:S.user.uid,status:'attended',name:S.profile.name||'체험 회원',phone:'010-0000-0000',age:'30',job:'예시',region:'예시',goal:'예시',source:'기타',exp:'재참여',photo:true})});render()}
else if(d.save){const x=S.apps.find(a=>a.id===+d.save);x.review=$('#review-'+x.id).value.trim();x.gain=$('#gain-'+x.id).value.trim();S.saved=x.id;
const y=scrollY;render();scrollTo(0,y)}
});

document.addEventListener('change',e=>{const t=e.target;if(t.type!=='checkbox')return;const all=$('#all'),boxes=['c1','c2','photo'].map(i=>$('#'+i));
if(t===all)boxes.forEach(x=>x.checked=all.checked);else all.checked=boxes.every(x=>x.checked)});

document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(f.id==='gateForm')return;
const bad=[...f.querySelectorAll('[required]')].find(x=>x.type==='radio'?!f.querySelector(`[name="${x.name}"]:checked`):x.type==='checkbox'?!x.checked:!x.value.trim()||!x.checkValidity());
if(bad){$('#formErr').textContent=bad.type==='checkbox'?'필수 항목에 동의해 주세요.':`'${bad.type==='radio'?bad.closest('fieldset').querySelector('legend').textContent:bad.closest('label').firstChild.textContent.trim()}' 항목을 확인해 주세요.`;bad.focus();return}
const data=new FormData(f);const val=k=>(data.has(k)?data.get(k):f.querySelector('#'+k).value).trim();
if(f.id==='applyForm'){const t=ev(S.eid);if(t.deleted||!t.open||left(t)===0){go('home');return}const o={};['name','phone','age','job','region','goal','source','exp'].forEach(k=>o[k]=val(k));
S.profile=S.profiles[S.user.uid]={name:o.name,phone:o.phone,age:o.age,job:o.job,region:o.region};
S.apps.push({...o,id:Date.now(),eid:S.eid,uid:S.user.uid,status:'wait',photo:f.querySelector('#photo').checked});go('done')}
else{const o={id:Date.now(),title:val('title'),date:val('date'),time:val('time'),place:val('place'),cap:+val('cap'),desc:val('desc'),open:true};
if(f.id==='editForm'){const x=ev(S.editing);if(!x){return}
if(o.cap<taken(x)){$('#formErr').textContent=`이미 ${taken(x)}명이 확정됐어요. 모집 인원은 그보다 적을 수 없어요.`;return}
const{id,open,...change}=o;Object.assign(x,change);S.editing=null;S.notice='일정을 수정했어요.';render();scrollTo(0,0)}
else if(f.id==='hostForm'){if(!canHost(S.user.uid))return;S.events.push({...o,open:false,pending:true,host:S.user.uid,hostName:S.profile.name||'체험 회원'});go('my')}
else{S.events.push(o);render()}}});
if(!PAGE.admin)render();
