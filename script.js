const $=id=>document.getElementById(id);
const viewIds=['login','register','forgot','dashboard'];
let balance=0,completed=0,challenge='',history=[];
function navigate(id){viewIds.forEach(v=>$(v).classList.toggle('active',v===id));window.scrollTo({top:0,behavior:'smooth'});}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2600);}
function setMessage(id,msg){$(id).textContent=msg;}
function freshChallenge(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';challenge=Array.from({length:6},()=>chars[Math.floor(Math.random()*chars.length)]).join('');$('challenge').textContent=challenge;$('answer').value='';}
function render(){ $('balanceValue').textContent=balance.toLocaleString('en-PH',{style:'currency',currency:'PHP'});$('taskCount').textContent=completed;$('history').innerHTML=history.length?history.slice().reverse().map(x=>`<div class="history-item"><span>${x.label}</span><b>${x.value}</b></div>`).join(''):'No activity yet.';}
function toggle(inputId,buttonId){const i=$(inputId),b=$(buttonId);i.type=i.type==='password'?'text':'password';b.textContent=i.type==='password'?'Show':'Hide';}
$('year').textContent=new Date().getFullYear();
document.addEventListener('click',e=>{const v=e.target.closest('[data-view]');if(v){e.preventDefault();navigate(v.dataset.view);}const a=e.target.closest('[data-action]');if(a){e.preventDefault();const actions={forgot:()=>navigate('forgot'),terms:()=>toast('Terms of Service will be published before launch.'),privacy:()=>toast('Privacy Policy will be published before launch.'),help:()=>toast('Help: use the practice challenge to test the interface. Real accounts and payouts need backend setup.')};actions[a.dataset.action]?.();}});
$('toggleLoginPass').onclick=()=>toggle('loginPassword','toggleLoginPass');
$('toggleRegPass').onclick=()=>toggle('regPassword','toggleRegPass');
$('googleBtn').onclick=()=>toast('Google sign-in is not connected yet. Configure Google OAuth credentials and a secure callback server.');
$('facebookBtn').onclick=()=>toast('Facebook sign-in is not connected yet. Configure Meta Login and a secure callback server.');
$('loginForm').onsubmit=e=>{e.preventDefault();if(!$('loginEmail').value.trim()||!$('loginPassword').value){setMessage('loginMsg','Please enter your login details.');return;}setMessage('loginMsg','');$('memberName').textContent=$('loginEmail').value.trim().split('@')[0];navigate('dashboard');freshChallenge();render();toast('Demo dashboard opened. No real account authentication occurred.');};
$('registerForm').onsubmit=e=>{e.preventDefault();const p=$('regPassword').value;if(p.length<8){setMessage('regMsg','Password must be at least 8 characters.');return;}if(p!==$('regConfirm').value){setMessage('regMsg','Passwords do not match.');return;}setMessage('regMsg','Form validated. Account creation is disabled until secure server-side registration is connected.');};
$('forgotForm').onsubmit=e=>{e.preventDefault();setMessage('forgotMsg','Reset request captured in this demo only. Email delivery requires a configured backend.');};
$('logoutBtn').onclick=()=>{navigate('login');$('loginPassword').value='';toast('You have logged out of the demo session.');};
function submitChallenge(){const val=$('answer').value.trim().toUpperCase();if(!val){setMessage('taskMsg','Please type the displayed characters.');$('answer').focus();return;}if(val===challenge){completed++;balance+=10;history.push({label:'Correct practice challenge',value:'+₱10.00'});render();setMessage('taskMsg','Correct! Demo balance increased by ₱10. Next challenge loaded.');freshChallenge();$('answer').focus();}else{setMessage('taskMsg','Incorrect. Please try again. No cooldown applies.');$('answer').select();}}
$('checkAnswer').onclick=submitChallenge;
$('answer').addEventListener('keydown',e=>{if(e.key==='Enter')submitChallenge();});
$('withdrawForm').onsubmit=e=>{e.preventDefault();const n=$('gcash').value.trim(),a=Number($('amount').value);if(!/^09\d{9}$/.test(n)){setMessage('withdrawMsg','Enter a valid 11-digit Philippine mobile number starting with 09.');return;}if(!Number.isInteger(a)||a<300||a>100000){setMessage('withdrawMsg','Enter a whole-peso amount from ₱300 to ₱100,000.');return;}if(a>balance){setMessage('withdrawMsg','Insufficient demo balance. This prototype cannot send real funds.');return;}setMessage('withdrawMsg','Request validated for preview only. No funds were reserved or transferred. A verified backend and authorized GCash payout integration are required.');};
$('clearHistory').onclick=()=>{history=[];render();toast('Demo activity history cleared.');};
$('amount').addEventListener('input',()=>{if($('amount').value && Number($('amount').value)>100000)$('amount').value=100000;});
