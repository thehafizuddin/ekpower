// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); revealObs.unobserve(e.target); } });
}, {threshold:0.12});
revealEls.forEach(el=>revealObs.observe(el));

// Mobile menu
const navToggle = document.querySelector('.navtoggle');
const mobileMenu = document.querySelector('.mobile-menu');
const menuOverlay = document.querySelector('.menu-overlay');
const mobileClose = document.querySelector('.mobile-close');

function openMenu(){
  mobileMenu.classList.add('open');
  menuOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMenu(){
  mobileMenu.classList.remove('open');
  menuOverlay.classList.remove('open');
  document.body.style.overflow = '';
}
if(navToggle){ navToggle.addEventListener('click', openMenu); }
if(mobileClose){ mobileClose.addEventListener('click', closeMenu); }
if(menuOverlay){ menuOverlay.addEventListener('click', closeMenu); }
document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click', closeMenu));

// Contact form (demo only — not yet wired to a backend)
const contactForm = document.querySelector('#contact-form');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'This is a design demo — connect a form backend';
    setTimeout(()=>{ btn.textContent = original; }, 3200);
  });
}
