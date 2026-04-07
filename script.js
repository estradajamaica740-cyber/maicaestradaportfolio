function toggleBio(){
var bio=document.getElementById("more-bio");
var btn=document.getElementById("bioBtn");

if(bio.style.display==="none"){
bio.style.display="block";
btn.innerText="Hide Bio";
}else{
bio.style.display="none";
btn.innerText="Show More Bio";
}
}

/* REGISTER */
document.addEventListener("DOMContentLoaded",function(){

var reg=document.getElementById("registerForm");
if(reg){
reg.addEventListener("submit",function(e){
e.preventDefault();

var email=document.getElementById("regEmail").value;
var pass=document.getElementById("regPass").value;

localStorage.setItem("userEmail",email);
localStorage.setItem("userPass",pass);

alert("Registered!");
window.location.href="login.html";
});
}

/* LOGIN */
var log=document.getElementById("loginForm");
if(log){
log.addEventListener("submit",function(e){
e.preventDefault();

var email=document.getElementById("loginEmail").value;
var pass=document.getElementById("loginPass").value;

if(email===localStorage.getItem("userEmail") &&
pass===localStorage.getItem("userPass")){
alert("Login Success!");
}else{
alert("Wrong account!");
}
});
}

});