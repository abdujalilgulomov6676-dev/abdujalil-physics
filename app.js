function readPreference(key) {
  try { return localStorage.getItem(key); }
  catch { return null; }
}

function writePreference(key, value) {
  try { localStorage.setItem(key, value); }
  catch { /* Preferences still work for this page. */ }
}

let lang = readPreference('language') === 'en' ? 'en' : 'uz';
function translate(){document.documentElement.lang=lang;document.querySelectorAll('[data-uz]').forEach(el=>el.innerHTML=el.dataset[lang]);document.querySelector('#language').textContent=lang==='uz'?'EN':'UZ';document.querySelector('#language').setAttribute('aria-label',lang==='uz'?'Switch to English':'O‘zbek tiliga o‘tish');writePreference('language',lang)}
translate();document.querySelector('#language').onclick=()=>{lang=lang==='uz'?'en':'uz';translate()};

const viewerToggle = document.querySelector('.viewer-toggle');
if (viewerToggle) {
  const viewer = viewerToggle.closest('.embedded-viewer');
  const isExpanded = () => document.fullscreenElement === viewer || viewer.classList.contains('viewer-expanded');
  const updateToggle = () => viewerToggle.setAttribute('aria-pressed', String(isExpanded()));
  const closeOverlay = () => {
    viewer.classList.remove('viewer-expanded');
    document.body.classList.remove('viewer-overlay-open');
    updateToggle();
  };

  viewerToggle.addEventListener('click', async () => {
    if (document.fullscreenElement === viewer) {
      await document.exitFullscreen();
    } else if (isExpanded()) {
      closeOverlay();
    } else {
      const desmosStage = viewer.querySelector('#desmos-stage[hidden]');
      if (desmosStage) document.querySelector('#desmos-load').click();
      try {
        await viewer.requestFullscreen();
      } catch {
        viewer.classList.add('viewer-expanded');
        document.body.classList.add('viewer-overlay-open');
      }
      viewerToggle.focus();
    }
    updateToggle();
  });
  document.addEventListener('fullscreenchange', updateToggle);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && viewer.classList.contains('viewer-expanded')) closeOverlay();
  });
}
const themeButton = document.querySelector('#theme');
const preferredDark = matchMedia('(prefers-color-scheme: dark)');
let theme = readPreference('theme');
function applyTheme() {
  const dark = theme ? theme === 'dark' : preferredDark.matches;
  document.body.classList.toggle('dark', dark);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
}
applyTheme();
preferredDark.addEventListener('change', applyTheme);
themeButton.onclick = () => {
  theme = document.body.classList.contains('dark') ? 'light' : 'dark';
  writePreference('theme', theme);
  applyTheme();
};
const menu=document.querySelector('#menu'),nav=document.querySelector('nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'});
if(document.querySelector('#motion'))document.querySelector('#motion').onclick=e=>{const paused=document.querySelector('.lab').classList.toggle('paused');e.currentTarget.textContent=paused?'▷':'Ⅱ';e.currentTarget.setAttribute('aria-label',paused?'Play diagram animation':'Pause diagram animation')};
addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.progress').style.width=(max>0?scrollY/max*100:0)+'%'},{passive:true});
const form = document.querySelector('#contact-form');
if (form) {
  const status = document.querySelector('#form-status');
  const button = form.querySelector('button');
  const fallback = document.querySelector('#email-fallback');
  const emailAddress = document.querySelector('.contact-channels a[href^="mailto:"]').href;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;

    const data = Object.fromEntries(new FormData(form));
    data.lang = lang;
    fallback.hidden = true;
    button.disabled = true;
    status.textContent = lang === 'uz' ? 'Yuborilmoqda…' : 'Sending…';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Contact delivery failed');
      const result = await response.json();
      if (result.ok !== true) throw new Error('Unexpected contact response');

      status.textContent = lang === 'uz' ? 'Xabaringiz yuborildi. Rahmat!' : 'Message sent. Thank you!';
      form.reset();
    } catch {
      const subject = lang === 'uz' ? 'Fizika bo‘yicha murojaat' : 'Physics inquiry';
      const body = [data.message, '', data.name, data.email].join('\r\n');
      fallback.href = emailAddress + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      fallback.hidden = false;
      status.textContent = lang === 'uz'
        ? 'Yuborilganini tasdiqlab bo‘lmadi. Email ilovasini oching yoki Telegram orqali yozing.'
        : 'Delivery could not be confirmed. Open your email app or contact me on Telegram.';
    } finally {
      button.disabled = false;
    }
  });
}

document.querySelectorAll('header nav a').forEach(a=>{if(new URL(a.href).pathname===location.pathname)a.setAttribute('aria-current','page')});
const orbitCanvas=document.querySelector('#orbit-canvas');if(orbitCanvas){const ctx=orbitCanvas.getContext('2d'),mass=document.querySelector('#orbit-mass'),radius=document.querySelector('#orbit-radius'),pause=document.querySelector('#orbit-pause');let angle=0,last=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,raf=0;function labels(){document.querySelector('#mass-value').textContent=Number(mass.value).toFixed(1)+' M';document.querySelector('#radius-value').textContent=Number(radius.value).toFixed(1)+' r';document.querySelector('#orbit-speed').textContent=(lang==='uz'?'Nisbiy tezlik: ':'Relative speed: ')+Math.sqrt(mass.value/radius.value).toFixed(2);pause.textContent=paused?(lang==='uz'?'Davom ettirish':'Play animation'):(lang==='uz'?'To‘xtatish':'Pause animation')}function draw(t){const dt=last?Math.min((t-last)/1000,.05):0;last=t;if(!paused)angle+=dt*Math.sqrt(mass.value/Math.pow(radius.value,3));const w=760,h=520,cx=w/2,cy=h/2,r=65*radius.value;ctx.fillStyle='#11101c';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#9584b91c';ctx.lineWidth=1;for(let x=0;x<w;x+=38){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}for(let y=0;y<h;y+=38){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}ctx.strokeStyle='#bca0e87a';ctx.beginPath();ctx.ellipse(cx,cy,r,r*.75,0,0,Math.PI*2);ctx.stroke();const glow=ctx.createRadialGradient(cx,cy,3,cx,cy,65);glow.addColorStop(0,'#e4b96f');glow.addColorStop(.3,'#bc8b52');glow.addColorStop(1,'#bc8b5200');ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,65,0,Math.PI*2);ctx.fill();ctx.fillStyle='#f5d09a';ctx.beginPath();ctx.arc(cx,cy,10+mass.value*3,0,Math.PI*2);ctx.fill();const x=cx+Math.cos(angle)*r,y=cy+Math.sin(angle)*r*.75;ctx.fillStyle='#bfa0ed';ctx.beginPath();ctx.arc(x,y,8,0,Math.PI*2);ctx.fill();ctx.fillStyle='#c9c0da';ctx.font='15px Segoe UI';ctx.fillText('M',cx-6,cy+7);ctx.fillText('m',x+14,y+5);if(!paused)raf=requestAnimationFrame(draw)}function refresh(){labels();if(paused)draw(performance.now())}mass.oninput=refresh;radius.oninput=refresh;pause.onclick=()=>{paused=!paused;labels();last=0;cancelAnimationFrame(raf);draw(performance.now())};document.querySelector('#language').addEventListener('click',refresh);document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);last=0;if(!document.hidden)draw(performance.now())});labels();draw(performance.now())}
