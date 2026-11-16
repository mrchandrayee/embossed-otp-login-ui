const phoneForm=document.querySelector("#phone-form");
const otpForm=document.querySelector("#otp-form");
const mobile=document.querySelector("#mobile");
const otpInputs=[...document.querySelectorAll(".otp")];
const statusEl=document.querySelector("#status");
const errorEl=document.querySelector("#error");
const demoEl=document.querySelector("#demo");
const resendBtn=document.querySelector("#resend");
const timerEl=document.querySelector("#timer");
let seconds=25, interval=null, verified=false;
const DEMO_OTP="123456"; // Front-end demonstration only; no SMS is sent.

function showError(message){errorEl.textContent=message;errorEl.classList.remove("hidden");statusEl.classList.add("hidden")}
function clearMessages(){errorEl.classList.add("hidden");statusEl.classList.remove("hidden")}
function startTimer(){
  clearInterval(interval);seconds=25;timerEl.textContent=seconds;resendBtn.disabled=true;
  interval=setInterval(()=>{seconds--;timerEl.textContent=seconds;if(seconds<=0){clearInterval(interval);resendBtn.disabled=false;resendBtn.textContent="Resend OTP"}},1000);
}
phoneForm.addEventListener("submit",e=>{
  e.preventDefault();const number=mobile.value.replace(/\D/g,"");
  if(!/^\d{10}$/.test(number)){showError("Please enter a valid 10 digit mobile number.");return}
  phoneForm.classList.add("hidden");otpForm.classList.remove("hidden");statusEl.textContent="✓ OTP sent successfully";clearMessages();demoEl.classList.remove("hidden");startTimer();otpInputs[0].focus();
});
otpInputs.forEach((input,index)=>{
  input.addEventListener("input",()=>{input.value=input.value.replace(/\D/g,"").slice(0,1);if(input.value&&index<5)otpInputs[index+1].focus();clearMessages()});
  input.addEventListener("keydown",e=>{if(e.key==="Backspace"&&!input.value&&index>0)otpInputs[index-1].focus();if(e.key==="ArrowLeft"&&index>0)otpInputs[index-1].focus();if(e.key==="ArrowRight"&&index<5)otpInputs[index+1].focus()});
  input.addEventListener("paste",e=>{const pasted=(e.clipboardData||window.clipboardData).getData("text").replace(/\D/g,"").slice(0,6);if(!pasted)return;e.preventDefault();pasted.split("").forEach((digit,i)=>otpInputs[i].value=digit);otpInputs[Math.min(pasted.length,5)].focus()});
});
otpForm.addEventListener("submit",e=>{
  e.preventDefault();const entered=otpInputs.map(input=>input.value).join("");
  if(entered.length!==6){showError("Please enter all 6 digits.");return}
  if(entered!==DEMO_OTP){showError("Incorrect OTP. Please try again.");otpInputs.forEach(input=>input.value="");otpInputs[0].focus();return}
  verified=true;clearInterval(interval);statusEl.textContent="✓ OTP verified successfully";statusEl.classList.remove("hidden");demoEl.textContent="You are now securely logged in.";otpForm.classList.add("hidden");
});
resendBtn.addEventListener("click",()=>{if(seconds>0)return;otpInputs.forEach(input=>input.value="");statusEl.textContent="✓ New demo OTP generated successfully";clearMessages();demoEl.innerHTML='Demo OTP: <strong>123456</strong>';startTimer();otpInputs[0].focus()});
