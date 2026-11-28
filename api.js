// 서버 연결: 카카오 로그인(PKCE)과 함수 호출.
// 아래 키는 공개용 키입니다. 무엇을 보고 바꿀 수 있는지는 서버 함수가 로그인 계정을 확인해 정합니다.
const SB_URL='https://txdoqsktqlgrngqxavqu.supabase.co';
const SB_KEY='sb_publishable_sJ9J0T0eXg4pCTrwofx4ww_39PSa58P';
const SESSION='arjyu-session',PKCE='arjyu-pkce',BACK='arjyu-return';
const box={
get(k){try{return JSON.parse(localStorage.getItem(k))}catch(_){return null}},
set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(_){return false}},
del(k){try{localStorage.removeItem(k)}catch(_){}}};
class ApiError extends Error{constructor(code,status){super(code);this.code=code;this.status=status}}

async function request(path,body,token){
let r,text;
try{r=await fetch(SB_URL+path,{method:'POST',cache:'no-store',headers:{apikey:SB_KEY,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body||{})});text=await r.text()}
catch(_){throw new ApiError('network',0)}
let data=null;try{data=text?JSON.parse(text):null}catch(_){}
if(!r.ok)throw new ApiError(String((data&&(data.message||data.error_code||data.error))||'server'),r.status);
return data}

const signedIn=()=>!!box.get(SESSION);
const keep=d=>box.set(SESSION,{access:d.access_token,refresh:d.refresh_token,expires:Date.now()+d.expires_in*1000});

let renewing=null;
function renew(){
if(!renewing)renewing=(async()=>{
const s=box.get(SESSION);if(!s)throw new ApiError('login_required',401);
try{keep(await request('/auth/v1/token?grant_type=refresh_token',{refresh_token:s.refresh}))}
catch(e){
if(e.status<400||e.status>=500||e.status===429)throw e;
const now=box.get(SESSION);
if(now&&now.refresh!==s.refresh)return; // 다른 창에서 이미 갱신함
box.del(SESSION);throw new ApiError('login_required',401)}
})().finally(()=>{renewing=null});
return renewing}

async function token(){
let s=box.get(SESSION);if(!s)return null;
if(s.expires-Date.now()<60000){await renew();s=box.get(SESSION)}
return s&&s.access}

async function rpc(name,args){
const t=await token();
try{return await request('/rest/v1/rpc/'+name,args,t)}
catch(e){if(e.status!==401||!t)throw e;await renew();return request('/rest/v1/rpc/'+name,args,await token())}}

const b64=a=>btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function startLogin(back){
const verifier=b64(crypto.getRandomValues(new Uint8Array(48)));
const challenge=b64(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
if(!box.set(PKCE,verifier))throw new ApiError('storage',0);
box.set(BACK,{...back,at:Date.now()});
location.assign(SB_URL+'/auth/v1/authorize?'+new URLSearchParams({provider:'kakao',redirect_to:location.origin+location.pathname,code_challenge:challenge,code_challenge_method:'s256'}))}

// 카카오에서 돌아왔으면 로그인을 마무리한다. 돌아온 것이 아니면 null.
async function finishLogin(){
const q=new URLSearchParams(location.search),f=new URLSearchParams(location.hash.slice(1));
const code=q.get('code'),failed=q.get('error')||f.get('error');
if(!code&&!failed)return null;
history.replaceState(null,'',location.pathname);
const verifier=box.get(PKCE),saved=box.get(BACK);box.del(PKCE);box.del(BACK);
const back=saved&&Date.now()-saved.at<15*60*1000?saved:{};
if(failed||!verifier)return{back,ok:false};
try{keep(await request('/auth/v1/token?grant_type=pkce',{auth_code:code,code_verifier:verifier}));return{back,ok:true}}
catch(_){return{back,ok:false}}}

async function signOut(){
let t=null;try{t=await token()}catch(_){}
if(t){try{await request('/auth/v1/logout?scope=local',{},t)}catch(_){}}
box.del(SESSION)}
