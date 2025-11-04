let timeleft = 1000;
const timerElement = document.getElementById("timer");

const countdown = setInterval(() =>{
timeleft--;
timerElement.textContent = timeleft;

if (timeleft <= 0){
  window.location.href="https://zh.wikipedia.org/wiki/家山羊";
}}, 1000)