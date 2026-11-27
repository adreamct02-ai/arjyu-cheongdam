// 운영자 화면 전용
// 주의: 이 잠금은 화면 가림용이며 보안 수단이 아닙니다. 공개 파일이라 우회하거나 알아낼 수 있습니다.
// 실제 개인정보를 받기 전에 서버 로그인과 데이터 접근 권한으로 교체해야 합니다.
const LOCK='f35f924a513d0947de3ceb47416d99dc6b07445f366469e9d175fd4aeafb9cd0';
const hash=async v=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('ariju-demo:'+v)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const UNLOCK='ariju-admin-open';
Object.assign(V,{admin(){const tabs=[['apps','신청 관리'],['events','일정 관리'],['members','회원']];
let b='';
const groups=[['wait','승인 대기',['wait']],['ok','참여 확정',['ok']],['attended','참여 완료',['attended']],['out','거절·취소',['no','cancel','gone']]];
const g=groups.find(x=>x[0]===S.group)||groups[0],list=S.apps.filter(a=>g[2].includes(a.status));
if(S.tab==='apps')b=`<div class="groups">${groups.map(([k,t,st])=>`<button data-group="${k}" aria-pressed="${g[0]===k}">${t}<b>${S.apps.filter(a=>st.includes(a.status)).length}</b></button>`).join('')}</div>`+(list.length?[...list].reverse().map(a=>`<article class="card"><div class="row"><h3 style="margin-right:auto">${h(a.name)}</h3>${pill(a.status)}</div><p class="meta">${h(ev(a.eid).title)}</p>
<dl><dt>연락처</dt><dd>${h(a.phone)}</dd><dt>성별 / 나이</dt><dd>여성 / ${h(a.age)}</dd><dt>하는 일</dt><dd>${h(a.job)}</dd><dt>사는 지역</dt><dd>${h(a.region)}</dd><dt>얻어가고 싶은 점</dt><dd>${h(a.goal)}</dd><dt>알게 된 경로</dt><dd>${h(a.source)}</dd><dt>참여 경험</dt><dd>${h(a.exp)}</dd><dt>사진 동의</dt><dd>${a.photo?'동의 (모자이크 후 게시)':'동의 기록 없음'}</dd></dl>
${a.status==='ok'?`<button data-set="${a.id}:attended" style="margin-bottom:8px">참석 확인 (참여 1회 인정)</button>`:''}
${['cancel','gone','attended'].includes(a.status)?'':`<div class="row"><button class="main" data-set="${a.id}:ok" ${a.status==='ok'||left(ev(a.eid))===0?'disabled':''}>승인</button><button data-set="${a.id}:no" ${a.status==='no'?'disabled':''}>거절</button></div>`}</article>`).join(''):`<p class="card">'${g[1]}'에 해당하는 신청이 없어요.</p>`);
const editing=S.editing&&ev(S.editing);
if(S.tab==='events')b=(S.notice?`<p class="ok" role="status">${h(S.notice)}</p>`:'')+(editing?`<form id="editForm" class="card stack" novalidate><h3>일정 수정</h3><p class="meta">날짜, 시간, 장소를 바꾸면 신청자에게 직접 알려 주세요.</p>
${eventFields(editing)}<p class="err" id="formErr" role="alert"></p><button class="main">수정 저장</button><button type="button" data-editoff="1">수정 그만두기</button></form>`:`<form id="eventForm" class="card stack" novalidate><h3>새 일정 올리기</h3>
${eventFields()}<p class="err" id="formErr" role="alert"></p><button class="main">일정 올리기</button></form>`)+
S.events.filter(e=>!e.done&&!e.rejected&&!e.deleted).sort((a,b)=>!!b.pending-!!a.pending).map(e=>e.pending?`<article class="card stack"><div><span class="pill wait">회원 모임 승인 대기</span><h3>${h(e.title)}</h3><p class="meta">${h(e.hostName)} · 참여 ${visits(e.host)}회<br>${h(e.date)} ${h(e.time)} · ${h(e.place)} · 모집 인원 ${e.cap}명</p><p>${h(e.desc)}</p></div><div class="row"><button class="main" data-host="${e.id}:yes">모임 승인</button><button data-host="${e.id}:no">거절</button></div></article>`:`<article class="card row"><div style="margin-right:auto;min-width:0"><h3>${h(e.title)}</h3><p class="meta">${h(e.date)} · 확정 ${taken(e)} / ${e.cap}명</p></div><div class="row" style="flex-basis:100%">${S.deleting===e.id?`<p class="err" style="flex-basis:100%">이 일정을 삭제할까요? 대기·확정 신청 ${S.apps.filter(a=>a.eid===e.id&&(a.status==='wait'||a.status==='ok')).length}건은 '모임 취소'가 되고 되돌릴 수 없어요. 신청자에게 직접 알려 주세요.</p><button data-delyes="${e.id}">네, 삭제할게요</button><button class="text" data-delno="1">그대로 두기</button>`:`<button data-toggle="${e.id}">${e.open?'모집 마감하기':'다시 모집하기'}</button><button data-edit="${e.id}">수정</button><button data-del="${e.id}">삭제</button>`}</div></article>`).join('');
if(S.tab==='members'){const m=new Map(S.apps.map(a=>[a.uid,a]));b=[...m.values()].map(a=>`<article class="card"><h3>${h(a.name)}</h3><p class="meta">${h(a.phone)} · ${h(a.region)}<br>참여 ${visits(a.uid)}회 · 후기 ${reviews(a.uid)}개 · 신청 ${S.apps.filter(x=>x.uid===a.uid).length}회${canHost(a.uid)?' · 모임 열기 가능':''}</p></article>`).join('')}
return `<h2>운영자 화면</h2><p class="meta">실제 사이트에서는 운영자 계정만 들어올 수 있게 합니다.</p><div class="row" style="margin:12px 0">${tabs.map(([k,t])=>`<button data-tab="${k}" aria-pressed="${S.tab===k}">${t}</button>`).join('')}</div><div class="stack">${b}</div>`}});
function adminClick(b,d){S.notice=null;
if(d.edit){S.editing=+d.edit;S.deleting=null;render();scrollTo(0,0)}
else if(d.editoff){S.editing=null;render()}
else if(d.del){S.deleting=+d.del;S.editing=null;render()}
else if(d.delno){S.deleting=null;render()}
else if(d.delyes){const x=ev(+d.delyes);x.deleted=true;x.open=false;S.apps.forEach(a=>{if(a.eid===x.id&&(a.status==='wait'||a.status==='ok'))a.status='gone'});S.deleting=null;S.notice='일정을 삭제했어요.';render()}
else if(d.tab){S.tab=d.tab;S.editing=null;S.deleting=null;render()}
else if(d.set){const[i,s]=d.set.split(':');S.apps.find(a=>a.id===+i).status=s;render()}
else if(d.toggle){const x=ev(+d.toggle);x.open=!x.open;render()}
else if(d.host){const[i,r]=d.host.split(':'),x=ev(+i);x.pending=false;if(r==='yes')x.open=true;else x.rejected=true;render()}
else if(d.group){S.group=d.group;render()}
}
let open=false;try{open=sessionStorage.getItem(UNLOCK)==='1'}catch(_){}
let fails=0;
function gate(){$('#reset').innerHTML='';$('#nav').innerHTML='<b>아르쥬 청담 · 운영</b>';
$('#app').innerHTML=`<form id="gateForm" class="gate stack" novalidate><h2>운영자 확인</h2><label class="f">비밀번호<input id="pass" type="password" inputmode="numeric" autocomplete="off"></label><p class="err" id="gateErr" role="alert"></p><button class="main">들어가기</button></form>`}
function enter(){$('#nav').innerHTML='<b>아르쥬 청담 · 운영</b><button class="text" id="lock">잠그기</button>';S.view='admin';render()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!open)return;
if(b.id==='lock'){open=false;try{sessionStorage.removeItem(UNLOCK)}catch(_){}gate();return}
adminClick(b,b.dataset)});
document.addEventListener('submit',async e=>{if(e.target.id!=='gateForm')return;e.preventDefault();
if(fails>=5){$('#gateErr').textContent='여러 번 틀렸어요. 페이지를 새로 연 뒤 다시 시도해 주세요.';return}
if(await hash($('#pass').value)===LOCK){open=true;try{sessionStorage.setItem(UNLOCK,'1')}catch(_){}enter()}
else{fails++;$('#pass').value='';$('#gateErr').textContent='비밀번호가 맞지 않아요.'}});
const draw=render;render=()=>{if(open)draw()};
if(open)enter();else gate();
