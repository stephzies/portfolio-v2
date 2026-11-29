const address="thatsteph80@gmail.com";
const copy=document.getElementById("copy-email");
const copyStatus=document.getElementById("copy-status");
copy?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(address);copyStatus.textContent="Email address copied.";}catch{copyStatus.textContent="Select the email address above to copy it.";const range=document.createRange();range.selectNodeContents(document.getElementById("email-address"));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);}});
const form=document.getElementById("contact-form");
const send=document.getElementById("send-message");
const status=document.getElementById("form-status");
const key=form.elements.namedItem("access_key")?.value||"";
const configured=key.length>12&&!key.includes("REQUIRED");
if(configured){send.disabled=false;status.textContent="";form.noValidate=false;}
form.addEventListener("submit",async e=>{e.preventDefault();if(!configured)return;if(!form.reportValidity())return;send.disabled=true;status.textContent="Sending your message…";status.dataset.state="pending";try{const response=await fetch(form.action,{method:"POST",body:new FormData(form),headers:{"Accept":"application/json"}});const data=await response.json();if(!response.ok||data.success!==true)throw new Error("Submission was not confirmed");form.reset();status.textContent="Message sent. Thank you for reaching out!";status.dataset.state="success";}catch{status.textContent="Your message couldn't be sent. Please use the email address on this page.";status.dataset.state="error";}finally{send.disabled=false;}});
