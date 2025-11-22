// THEME TOGGLE
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

(function initTheme(){
  const saved = localStorage.getItem('usedev_theme')||'light';
  root.setAttribute('data-theme', saved);
  updateThemeIcon();
})();

function updateThemeIcon(){
  themeToggle.textContent = root.getAttribute('data-theme')==='light'?'🌙':'☀️';
}

themeToggle.addEventListener('click', ()=>{
  const newTheme = root.getAttribute('data-theme')==='light'?'dark':'light';
  root.setAttribute('data-theme', newTheme);
  localStorage.setItem('usedev_theme', newTheme);
  updateThemeIcon();
});

// FAQ toggle
document.querySelectorAll('.faq-item').forEach(item=>{
  item.addEventListener('click', ()=>{
    const p = item.querySelector('p');
    p.style.display = p.style.display==='block'?'none':'block';
  });
});

// SCROLL REVEAL
const revealEls = document.querySelectorAll('[data-anim]');
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.style.opacity=1;
      e.target.style.transform='translateY(0)';
      io.unobserve(e.target);
    }
  });
},{threshold:0.1});
revealEls.forEach(el=>{
  el.style.opacity=0;
  el.style.transform='translateY(12px)';
  el.style.transition='all .6s ease';
  io.observe(el);
});

// MODAL CHECKOUT
const modal = document.getElementById('checkoutModal');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalCourse = document.getElementById('modalCourse');
const modalPrice = document.getElementById('modalPrice');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutSuccess = document.getElementById('checkoutSuccess');

const prices = {
  'front-end':'R$49,90',
  'back-end':'R$49,90',
  'full-stack':'R$89,90',
  'ia':'R$99,90',
  'mobile':'R$79,90',
  'python':'R$59,90'
};

function openModal(courseId){
  const friendly = {
    'front-end':'Front-end Moderno',
    'back-end':'Back-end e APIs',
    'full-stack':'Full-Stack Profissional',
    'ia':'Inteligência Artificial',
    'mobile':'Mobile (React Native / Flutter)',
    'python':'Python do Zero ao Avançado'
  }[courseId]||'Curso';
  modalTitle.textContent=`Comprar • ${friendly}`;
  modalSubtitle.textContent=`Resumo do pedido: ${friendly}`;
  modalCourse.textContent=friendly;
  modalPrice.textContent=prices[courseId]||'R$0,00';
  checkoutSuccess.style.display='none';
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
}

document.addEventListener('click', e=>{
  const buy = e.target.closest('[data-buy]');
  if(buy) openModal(buy.getAttribute('data-buy'));
  if(e.target.closest('.modal-close')) closeModal();
});

function closeModal(){
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden','true');
}

// Simulate checkout
checkoutForm.addEventListener('submit', e=>{
  e.preventDefault();
  const name = document.getElementById('buyerName').value.trim();
  const email = document.getElementById('buyerEmail').value.trim();
  if(!name || !email){ alert('Preencha nome e e-mail'); return; }
  checkoutSuccess.style.display='block';
  setTimeout(()=>{ closeModal(); alert('Pagamento simulado concluído'); },1600);
});

document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });
