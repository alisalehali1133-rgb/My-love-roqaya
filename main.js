// main.js - minimal interactivity
document.addEventListener('DOMContentLoaded', function(){
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('navLinks');
  if(menuBtn){
    menuBtn.addEventListener('click', ()=> {
      nav.classList.toggle('show');
    });
  }
  // simple contact form demo (no server) - shows alert
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      alert('شكراً! تم استلام رسالتك (نموذج تجريبي).');
      form.reset();
    });
  }
});
