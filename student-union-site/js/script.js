// Minimal, modern site script implementing required features
// - Language switch (ar/en) with translations object
// - Theme toggle (light/dark)
// - Reveal animations, counters, gallery loading
// - Chatbot stub connecting to Groq (API key placeholder)

const GROQ_API_KEY = "YOUR_GROQ_API_KEY_HERE"; // replace locally only
const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "openai/gpt-oss-120b";

const translations = {
  ar: {
    siteName: "اتحاد طلاب جامعة الإسكندرية الأهلية",
    nav: { home: "الرئيسية", about: "عن الاتحاد", clubs: "الأندية", events: "الفعاليات", gallery: "المعرض", contact: "تواصل" },
    hero: { ctaPrimary: "انضم الآن", ctaSecondary: "اكتشف المزيد" },
    events: { register: "تسجيل" },
    validation: { required: "هذا الحقل مطلوب.", email: "رجاء إدخال بريد إلكتروني صحيح." },
    chatbot: { missingKey: "لم يتم إعداد مفتاح Groq API بعد. برجاء إضافة المفتاح في ملف script.js." }
  },
  en: {
    siteName: "Alexandria National University Student Union",
    nav: { home: "Home", about: "About", clubs: "Clubs", events: "Events", gallery: "Gallery", contact: "Contact" },
    hero: { ctaPrimary: "Join Now", ctaSecondary: "Learn More" },
    events: { register: "Register" },
    validation: { required: "This field is required.", email: "Please enter a valid email." },
    chatbot: { missingKey: "The Groq API key is not configured yet. Please add your key in script.js." }
  }
};

const STORAGE_KEYS = { LANG: 'anu_lang', THEME: 'anu_theme' };

function getLang(){ return localStorage.getItem(STORAGE_KEYS.LANG) || 'ar'; }
function setLang(l){ localStorage.setItem(STORAGE_KEYS.LANG, l); }
function getTheme(){ return localStorage.getItem(STORAGE_KEYS.THEME) || 'light'; }
function setTheme(t){ localStorage.setItem(STORAGE_KEYS.THEME, t); }

// Simple $ helpers
const $ = s=> document.querySelector(s);
const $all = s=> Array.from(document.querySelectorAll(s));

// Apply language texts
function applyLanguage(lang){
  const t = translations[lang] || translations.en;
  document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const siteNameEls = $all('[data-i18n-siteName]');
  siteNameEls.forEach(el=> el.textContent = t.siteName);

  // nav labels
  Object.entries(t.nav).forEach(([key, val])=>{
    const el = document.querySelector(`[data-i18n-nav="${key}"]`);
    if(el) el.textContent = val;
  });

  // hero CTAs
  if($('#hero-cta-primary')) $('#hero-cta-primary').textContent = t.hero.ctaPrimary;
  if($('#hero-cta-secondary')) $('#hero-cta-secondary').textContent = t.hero.ctaSecondary;
}

// Theme toggle
function applyTheme(theme){
  if(theme === 'dark') document.body.classList.add('dark');
  else document.body.classList.remove('dark');
}

// IntersectionObserver reveal
function setupReveal(){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $all('.reveal').forEach(el=> obs.observe(el));
}

// Counters
function animateCounter(el, target){
  let start = 0; const duration = 1200; const startTime = performance.now();
  function step(now){
    const t = Math.min((now-startTime)/duration, 1);
    el.textContent = Math.floor(t*target).toLocaleString();
    if(t<1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
function setupCounters(){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting){ const el = ent.target; const target = parseInt(el.dataset.counter||'0',10); animateCounter(el, target); obs.unobserve(el); }
    });
  }, { threshold: 0.5 });
  $all('[data-counter]').forEach(el=> obs.observe(el));
}

// Gallery load
async function loadGallery(){
  try{
    const res = await fetch('assets/data/facebook_gallery.json', {cache:'no-cache'});
    if(!res.ok) return;
    const data = await res.json();
    const grid = $('#gallery-grid'); if(!grid) return;
    grid.innerHTML = '';
    data.slice(0,12).forEach(item=>{
      const a = document.createElement('a'); a.className='gallery-item'; a.href = item.src; a.setAttribute('data-glightbox','');
      const img = document.createElement('div'); img.className='gallery-thumb'; img.style.backgroundImage = `url('${item.src}')`;
      a.appendChild(img); grid.appendChild(a);
    });
    if(window.GLightbox) GLightbox({selector:'[data-glightbox]'});
  }catch(err){ console.warn('gallery load failed', err); }
}

// Chatbot UI (frontend only, uses GROQ if key set)
function setupChatbot(){
  const toggle = $('#chatbot-toggle'); const panel = $('#chatbot'); const input = $('#chatbot-input'); const send = $('#chatbot-send'); const messages = $('#chatbot-messages');
  if(!toggle||!panel) return;
  toggle.addEventListener('click', ()=> panel.classList.toggle('open'));
  if(send && input){ send.addEventListener('click', ()=> submitChat()); input.addEventListener('keydown', (e)=>{ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); submitChat(); } }); }

  async function submitChat(){
    const text = input.value.trim(); if(!text) return; input.value=''; addMsg('user', text);
    if(!GROQ_API_KEY || GROQ_API_KEY==='YOUR_GROQ_API_KEY_HERE'){ addMsg('assistant', translations[getLang()].chatbot.missingKey); return; }
    addMsg('assistant', '...');
    try{
      const body = { model: GROQ_MODEL, messages: [{role:'system', content:'You are a student union assistant.'},{role:'user', content:text}], temperature:0.3 };
      const res = await fetch(GROQ_ENDPOINT, { method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${GROQ_API_KEY}`}, body:JSON.stringify(body)});
      const json = await res.json(); const reply = json.choices?.[0]?.message?.content || 'Sorry, no response.'; replaceLastAssistant(reply);
    }catch(err){ replaceLastAssistant('Error contacting assistant.'); }
  }
  function addMsg(role, text){ if(!messages) return; const el = document.createElement('div'); el.className = 'chat-msg '+role; el.textContent = text; messages.appendChild(el); messages.scrollTop = messages.scrollHeight; }
  function replaceLastAssistant(text){ if(!messages) return; const nodes = messages.querySelectorAll('.chat-msg.assistant'); if(nodes.length){ nodes[nodes.length-1].textContent = text; messages.scrollTop = messages.scrollHeight; } }
}

// Init on DOMContentLoaded
document.addEventListener('DOMContentLoaded', ()=>{
  // apply saved prefs
  applyLanguage(getLang()); applyTheme(getTheme());

  // wire UI controls
  const langSelect = $('#language-select'); if(langSelect){ langSelect.value = getLang(); langSelect.addEventListener('change', ()=>{ setLang(langSelect.value); applyLanguage(langSelect.value); }); }
  const themeToggle = $('#theme-toggle'); if(themeToggle){ themeToggle.addEventListener('click', ()=>{ const now = document.body.classList.toggle('dark') ? 'dark' : 'light'; setTheme(now); }); }

  setupReveal(); setupCounters(); loadGallery(); setupChatbot();
});

// Small utility for smooth scroll for anchor links
document.addEventListener('click', (e)=>{ const a = e.target.closest('a[href^="#"]'); if(a){ e.preventDefault(); const id = a.getAttribute('href'); const el = document.querySelector(id); if(el) el.scrollIntoView({behavior:'smooth', block:'start'}); } });
