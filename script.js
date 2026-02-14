// Smooth scroll
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Reveal sections
function reveal() {
  document.querySelectorAll('.reveal').forEach(el => {
    if(el.getBoundingClientRect().top < window.innerHeight - 150){
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }
  });
}
window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// Dark/Light toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Animate skill bars
const skillFills = document.querySelectorAll('.skill-fill');
function animateSkills() { skillFills.forEach(fill => fill.style.width = fill.getAttribute('data-width')); }
function checkSkillsReveal() {
  const skillsSection = document.getElementById('skills');
  if(skillsSection.getBoundingClientRect().top < window.innerHeight - 100){
    animateSkills();
    window.removeEventListener('scroll', checkSkillsReveal);
  }
}
window.addEventListener('scroll', checkSkillsReveal);
window.addEventListener('load', checkSkillsReveal);

// Typed text animation
const roles = ["Web Developer","Database Developer","SQL Server Expert","React Developer"];
let typeIndex=0,charIndex=0;
const typedText=document.getElementById("typed-text");
function typeRole(){
  if(charIndex<roles[typeIndex].length){
    typedText.textContent += roles[typeIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeRole,100);
  } else setTimeout(eraseRole,2000);
}
function eraseRole(){
  if(charIndex>0){
    typedText.textContent=roles[typeIndex].substring(0,charIndex-1);
    charIndex--;
    setTimeout(eraseRole,50);
  } else {
    typeIndex=(typeIndex+1)%roles.length;
    setTimeout(typeRole,100);
  }
}
window.addEventListener("load", typeRole);

// Dynamic profile photo upload
const uploadInput = document.getElementById('upload-photo');
const profileImg = document.getElementById('profile-img');
uploadInput.addEventListener('change', function() {
    const file = this.files[0];
    if(file){
        const reader = new FileReader();
        reader.onload = function(e){ profileImg.src = e.target.result; }
        reader.readAsDataURL(file);
    }
});
