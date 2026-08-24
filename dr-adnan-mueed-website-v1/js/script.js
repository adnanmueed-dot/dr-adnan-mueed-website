const html = document.documentElement;
const body = document.body;

function setLanguage(lang){
  html.setAttribute('lang', lang === 'bn' ? 'bn' : 'en');
  body.setAttribute('data-lang', lang);
  document.querySelectorAll('[data-en][data-bn]').forEach(el=>{
    el.textContent = lang === 'bn' ? el.dataset.bn : el.dataset.en;
  });
  document.querySelectorAll('.lang-btn').forEach(btn=>{
    btn.classList.toggle('active', btn.dataset.setLang === lang);
  });
  localStorage.setItem('siteLang', lang);
}
document.querySelectorAll('.lang-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>setLanguage(btn.dataset.setLang));
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle?.addEventListener('click', ()=>{
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click', ()=>nav.classList.remove('open')));

const year = document.getElementById('year');
if(year) year.textContent = new Date().getFullYear();

const form = document.getElementById('bookingForm');
form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const phone = data.get('phone');
  const type = data.get('type');
  const date = data.get('date');
  const reason = data.get('reason') || 'Not provided';
  const message =
`Appointment request for Dr. Adnan Mueed

Name: ${name}
Phone: ${phone}
Consultation type: ${type}
Preferred date: ${date}
Reason: ${reason}

Please confirm the available time.`;
  const url = 'https://wa.me/8801711218127?text=' + encodeURIComponent(message);
  window.open(url, '_blank', 'noopener');
});

const saved = localStorage.getItem('siteLang');
setLanguage(saved || 'en');
