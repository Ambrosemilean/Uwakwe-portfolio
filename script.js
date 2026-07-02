/* CURSOR */
const cur=document.getElementById("cursor"),ring=document.getElementById("cursor-ring");
let rx=0,ry=0,cx=0,cy=0;
document.addEventListener("mousemove",e=>{cx=e.clientX;cy=e.clientY;cur.style.left=cx+"px";cur.style.top=cy+"px";});
(function animRing(){rx+=(cx-rx)*.12;ry+=(cy-ry)*.12;ring.style.left=rx+"px";ring.style.top=ry+"px";requestAnimationFrame(animRing);})();

/* CANVAS PARTICLES */
const canvas=document.getElementById("bg-canvas"),ctx=canvas.getContext("2d");
let W,H,pts=[];
function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight;}
resize();window.addEventListener("resize",resize);
function Pt(){this.x=Math.random()*W;this.y=Math.random()*H;this.r=Math.random()*1.4+.3;this.vx=(Math.random()-.5)*.22;this.vy=(Math.random()-.5)*.22;this.a=Math.random()*.8+.2;this.col=Math.random()>.6?"124,109,250":"109,250,200";}
for(let i=0;i<80;i++)pts.push(new Pt());
function drawBg(){
  ctx.clearRect(0,0,W,H);
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<140){ctx.beginPath();ctx.strokeStyle=`rgba(124,109,250,${(1-d/140)*.1})`;ctx.lineWidth=.5;ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.stroke();}
  }
  pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(${p.col},${p.a*.5})`;ctx.fill();});
  requestAnimationFrame(drawBg);
}
drawBg();

/* THEME SWITCHER */
const themeBtns=document.querySelectorAll(".theme-btn");
themeBtns.forEach(btn=>{btn.addEventListener("click",()=>{document.body.dataset.theme=btn.dataset.t;themeBtns.forEach(b=>b.classList.remove("active"));btn.classList.add("active");});});

/* SCROLL REVEAL */
const revEls=document.querySelectorAll(".reveal,.tl-item");
const revObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revObs.unobserve(e.target);}});},{threshold:.1});
revEls.forEach(el=>revObs.observe(el));

/* COUNT UP */
function countUp(el,target){let n=0;const step=Math.ceil(target/40),t=setInterval(()=>{n=Math.min(n+step,target);el.textContent=n+"+";if(n>=target)clearInterval(t);},35);}
const countEls=document.querySelectorAll("[data-count]");
const cntObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){countUp(e.target,+e.target.dataset.count);cntObs.unobserve(e.target);}});},{threshold:.5});
countEls.forEach(el=>cntObs.observe(el));

/* RADAR */
const svgEl=document.getElementById("radar-svg");
const cx2=210,cy2=210,maxR=150;
const skills=[{l:"Customer Support",v:.95},{l:"IT Support",v:.88},{l:"Administration",v:.92},{l:"WordPress",v:.80},{l:"Social Media",v:.85},{l:"Design",v:.78},{l:"Documentation",v:.93},{l:"MS Office",v:.88}];
const N=skills.length;
function polar(i,r){const a=(i/N)*Math.PI*2-Math.PI/2;return{x:cx2+r*Math.cos(a),y:cy2+r*Math.sin(a)};}
[.25,.5,.75,1].forEach(f=>{const pts2=skills.map((_,i)=>polar(i,maxR*f));const d="M"+pts2.map(p=>p.x+","+p.y).join("L")+"Z";const path=document.createElementNS("http://www.w3.org/2000/svg","path");path.setAttribute("d",d);path.setAttribute("fill" ,"none");path.setAttribute("stroke",f===1?"rgba(124,109,250,.3)":"rgba(255,255,255,.05)");path.setAttribute("stroke-width","1");svgEl.appendChild(path);});
skills.forEach((_,i)=>{const p=polar(i,maxR);const l=document.createElementNS("http://www.w3.org/2000/svg","line");l.setAttribute("x1",cx2);l.setAttribute("y1",cy2);l.setAttribute("x2",p.x);l.setAttribute("y2",p.y);l.setAttribute("stroke","rgba(255,255,255,.05)");l.setAttribute("stroke-width","1");svgEl.appendChild(l);});
const dPts=skills.map((s,i)=>polar(i,maxR*s.v));
const dp=document.createElementNS("http://www.w3.org/2000/svg","path");
dp.setAttribute("d","M"+dPts.map(p=>p.x+","+p.y).join("L")+"Z");
dp.setAttribute("fill","rgba(124,109,250,.15)");
dp.setAttribute("stroke","rgba(124,109,250,.8)");
dp.setAttribute("stroke-width","1.5");
svgEl.appendChild(dp);
dPts.forEach(p=>{const c=document.createElementNS("http://www.w3.org/2000/svg","circle");c.setAttribute("cx",p.x);c.setAttribute("cy",p.y);c.setAttribute("r","4");c.setAttribute("fill","#7c6dfa");c.setAttribute("stroke","var(--bg)");c.setAttribute("stroke-width","2");svgEl.appendChild(c);});
skills.forEach((s,i)=>{const p=polar(i,maxR+26);const t=document.createElementNS("http://www.w3.org/2000/svg","text");t.setAttribute("x",p.x);t.setAttribute("y",p.y);t.setAttribute("text-anchor","middle");t.setAttribute("dominant-baseline","middle");t.setAttribute("font-size","8.5");t.setAttribute("fill","rgba(255,255,255,.4)");t.setAttribute("font-family","Outfit,sans-serif");t.setAttribute("font-weight","500");t.setAttribute("letter-spacing",".08em");t.textContent=s.l.toUpperCase();svgEl.appendChild(t);});
const cd=document.createElementNS("http://www.w3.org/2000/svg","circle");cd.setAttribute("cx",cx2);cd.setAttribute("cy",cy2);cd.setAttribute("r","5");cd.setAttribute("fill","rgba(124,109,250,.7)");svgEl.appendChild(cd);

/* SKILL BARS */
const barEls=document.querySelectorAll(".skill-fill");
const barObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.style.width=e.target.dataset.w+"%";barObs.unobserve(e.target);}});},{threshold:.3});
barEls.forEach(el=>barObs.observe(el));

const ADMIN_KEY = 'portfolioAdminData';
const ADMIN_SESSION_KEY = 'portfolioAdminLoggedIn';
const ANALYTICS_KEY = 'portfolioAnalyticsData';
const CHATBOT_DB_KEY = 'ambroseChatbotDatabase';
const CHAT_TOKEN_COUNTER_KEY = 'ambroseChatTokenCounter';
const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
const defaultAdminData = {
  hero: {
    eyebrow:'IT Professional · Digital Solutions · Operations',
    name:'UWAKWE AMBROSE.',
    description:'A dedicated professional bridging <strong>IT support</strong>, <strong>operations management</strong>, and <strong>digital solutions</strong> — delivering calm clarity and creative problem-solving across industries.',
    cta:'Hire Me →',
    whatsapp:'💬 WhatsApp Me',
    whatsappLink:'https://wa.me/2349067037543?text=Hi%20Ambrose%2C%20I%20came%20across%20your%20portfolio!',
    photoName:'Uwakwe Ambrose',
    photoRole:'IT Professional · CS Graduate',
  },
  stats:{
    experience:5,
    certifications:5,
    roles:6,
  },
  contact:{
    email:'ikennaambrose60@gmail.com',
    whatsapp:'+234 906 703 7543',
    phone:'+234 813 541 5133',
    linkedin:'uwakwe-ambrose-065335262',
    location:'Akwakuma, Owerri — Imo State, NG',
  },
  theme:'dark',
  skills:[
    {label:'Customer Support & CRM',value:95},
    {label:'IT Support & Troubleshooting',value:88},
    {label:'Office Administration',value:92},
    {label:'WordPress & Web Management',value:80},
    {label:'Social Media Management',value:85},
    {label:'Graphics & Video Editing',value:78},
    {label:'Data Entry & Documentation',value:93},
  ],
};
let currentEditorSection = null;
let currentEditorRecord = null;

function getAdminData(){
  const raw = localStorage.getItem(ADMIN_KEY);
  if(!raw) return JSON.parse(JSON.stringify(defaultAdminData));
  try{return JSON.parse(raw);}catch{localStorage.removeItem(ADMIN_KEY);return JSON.parse(JSON.stringify(defaultAdminData));}
}
function saveAdminData(data){localStorage.setItem(ADMIN_KEY, JSON.stringify(data));}
function setAdminLoggedIn(value){sessionStorage.setItem(ADMIN_SESSION_KEY, value ? '1':'0');}
function isAdminLoggedIn(){return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';}
function loadAnalyticsData(){
  const raw = localStorage.getItem(ANALYTICS_KEY);
  if(!raw) return {siteVisits:0, uniqueVisitors:0, chatSessions:0};
  try{return JSON.parse(raw);}catch{localStorage.removeItem(ANALYTICS_KEY);return {siteVisits:0, uniqueVisitors:0, chatSessions:0};}
}
function saveAnalyticsData(data){localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));}
function renderAnalytics(){
  const data = loadAnalyticsData();
  const visitsEl = document.getElementById('analyticsSiteVisits');
  const usersEl = document.getElementById('analyticsUniqueVisitors');
  const chatsEl = document.getElementById('analyticsChatSessions');
  if(visitsEl) visitsEl.textContent = data.siteVisits;
  if(usersEl) usersEl.textContent = data.uniqueVisitors;
  if(chatsEl) chatsEl.textContent = data.chatSessions;
}
function trackAnalytics(eventName){
  const data = loadAnalyticsData();
  if(eventName === 'page_view'){
    data.siteVisits += 1;
    if(!sessionStorage.getItem('portfolioVisited')){
      data.uniqueVisitors += 1;
      sessionStorage.setItem('portfolioVisited','1');
    }
  }
  if(eventName === 'chat_open') data.chatSessions += 1;
  saveAnalyticsData(data);
  renderAnalytics();
  if(typeof window.gtag === 'function'){
    window.gtag('event', eventName, {event_category:'portfolio', event_label: document.title});
  }
}
function initAnalytics(){
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
  if(GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'G-XXXXXXXXXX'){
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);
  }
  trackAnalytics('page_view');
}
function getChatbotDatabase(){
  const raw = localStorage.getItem(CHATBOT_DB_KEY);
  if(!raw) return {faqs:[], history:[]};
  try{return JSON.parse(raw);}catch{localStorage.removeItem(CHATBOT_DB_KEY);return {faqs:[], history:[]};}
}
function saveChatbotDatabase(data){localStorage.setItem(CHATBOT_DB_KEY, JSON.stringify(data));}
function getNextChatTokenNumber(){
  const current = parseInt(localStorage.getItem(CHAT_TOKEN_COUNTER_KEY) || '0', 10);
  const next = current + 1;
  localStorage.setItem(CHAT_TOKEN_COUNTER_KEY, String(next));
  return next;
}
function makeToken(){
  return 'CHAT-' + String(getNextChatTokenNumber()).padStart(4, '0');
}
function renderChatbotAdmin(){
  const data = getChatbotDatabase();
  const faqCount = document.getElementById('chatbotFaqCount');
  const historyCount = document.getElementById('chatbotHistoryCount');
  const faqList = document.getElementById('faqList');
  const historyList = document.getElementById('chatHistoryList');
  if(faqCount) faqCount.textContent = data.faqs.length;
  if(historyCount) historyCount.textContent = data.history.length;
  if(faqList){
    faqList.innerHTML = data.faqs.length ? data.faqs.map(item => `
      <div class="faq-item">
        <strong>${escapeHtml(item.question)}</strong>
        ${item.type ? `<div style="font-size:.75rem;color:var(--muted);margin:0.35rem 0;">Type: ${escapeHtml(item.type)}</div>` : ''}
        ${item.token ? `<div style="font-size:.75rem;color:var(--muted);margin:0.35rem 0;">Token: ${escapeHtml(item.token)}</div>` : ''}
        <div>${escapeHtml(item.answer)}</div>
        <div class="faq-actions">
          <button type="button" onclick="openFaqEditor(${item.id}, 'faq')">Edit</button>
          <button type="button" class="remove" onclick="removeFaqEntry(${item.id})">Remove</button>
        </div>
      </div>
    `).join('') : '<div class="faq-item">No FAQ entries yet.</div>';
  }
  if(historyList){
    historyList.innerHTML = data.history.length ? data.history.map(item => `
      <div class="faq-item">
        <strong>${escapeHtml(item.token || 'No token')}</strong>
        ${item.type ? `<div style="font-size:.75rem;color:var(--muted);margin:0.35rem 0;">Type: ${escapeHtml(item.type)}</div>` : ''}
        <div><b>User:</b> ${escapeHtml(item.question)}</div>
        <div><b>Bot:</b> ${escapeHtml(item.answer)}</div>
        <div class="faq-actions">
          <button type="button" onclick="copyHistoryToken('${escapeHtml(item.token || '')}')">Copy token</button>
          <button type="button" onclick="openFaqEditor(${item.id}, 'history')">Edit</button>
          <button type="button" class="remove" onclick="removeHistoryEntry(${item.id})">Remove</button>
        </div>
      </div>
    `).join('') : '<div class="faq-item">No chat history yet.</div>';
  }
}
function copyHistoryToken(token){
  if(!token) return;
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(token).then(() => {
      alert('Chat token copied: ' + token);
    }).catch(() => {
      prompt('Copy the chat token:', token);
    });
  } else {
    prompt('Copy the chat token:', token);
  }
}
function saveFaqEntry(event){
  event.preventDefault();
  const question = document.getElementById('faqQuestion').value.trim();
  const answer = document.getElementById('faqAnswer').value.trim();
  if(!question || !answer) return;
  const data = getChatbotDatabase();
  data.faqs.unshift({id:Date.now(), question, answer, token: makeToken(), createdAt:new Date().toLocaleString()});
  data.faqs = data.faqs.slice(0,20);
  saveChatbotDatabase(data);
  document.getElementById('faqForm').reset();
  renderChatbotAdmin();
}
function editFaqEntry(id){
  openFaqEditor(id, 'faq');
}
function removeFaqEntry(id){
  const data = getChatbotDatabase();
  data.faqs = data.faqs.filter(entry => entry.id !== id);
  saveChatbotDatabase(data);
  renderChatbotAdmin();
}
function editHistoryEntry(id){
  openFaqEditor(id, 'history');
}
function removeHistoryEntry(id){
  const data = getChatbotDatabase();
  data.history = data.history.filter(entry => entry.id !== id);
  saveChatbotDatabase(data);
  renderChatbotAdmin();
}
function storeChatInteraction(question, answer){
  const data = getChatbotDatabase();
  const token = makeToken();
  const entry = {id:Date.now(), question, answer, token, createdAt:new Date().toLocaleString()};
  data.faqs.unshift(entry);
  data.history.unshift({...entry, id:Date.now()+1});
  data.faqs = data.faqs.slice(0,20);
  data.history = data.history.slice(0,50);
  saveChatbotDatabase(data);
  renderChatbotAdmin();
}
function toggleNavMenu(){
  const links = document.getElementById('navLinks');
  if(links) links.classList.toggle('active');
}
function closeNavMenu(){
  const links = document.getElementById('navLinks');
  if(links) links.classList.remove('active');
}
function loadPageData(){
  const data = getAdminData();
  document.getElementById('heroEyebrow').textContent = data.hero.eyebrow;
  setHeroName(data.hero.name);
  document.getElementById('heroDescription').innerHTML = data.hero.description;
  document.getElementById('heroCtaBtn').textContent = data.hero.cta;
  document.getElementById('heroWaBtn').textContent = data.hero.whatsapp;
  document.getElementById('heroWaBtn').href = data.hero.whatsappLink;
  document.getElementById('photoTagName').textContent = data.hero.photoName;
  document.getElementById('photoTagRole').textContent = data.hero.photoRole;
  document.getElementById('statExperience').dataset.count = data.stats.experience;
  document.getElementById('statExperience').textContent = data.stats.experience;
  document.getElementById('statCertifications').dataset.count = data.stats.certifications;
  document.getElementById('statCertifications').textContent = data.stats.certifications;
  document.getElementById('statRoles').dataset.count = data.stats.roles;
  document.getElementById('statRoles').textContent = data.stats.roles;
  document.getElementById('contactEmailCard').href = 'mailto:' + data.contact.email;
  document.getElementById('contactEmailValue').textContent = data.contact.email;
  document.getElementById('contactWhatsAppCard').href = 'https://wa.me/' + data.contact.whatsapp.replace(/\D/g,'');
  document.getElementById('contactWhatsAppValue').textContent = data.contact.whatsapp;
  document.getElementById('contactPhoneCard').href = 'tel:' + data.contact.phone.replace(/\D/g,'');
  document.getElementById('contactPhoneValue').textContent = data.contact.phone;
  document.getElementById('contactLinkedInCard').href = 'https://linkedin.com/in/' + data.contact.linkedin;
  document.getElementById('contactLinkedInValue').textContent = data.contact.linkedin;
  document.getElementById('contactLocationValue').textContent = data.contact.location;
  document.body.dataset.theme = data.theme;
  document.querySelectorAll('.theme-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.t === data.theme));
  data.skills.forEach((skill,i) => {
    const row = document.querySelectorAll('.skill-row')[i];
    if(!row) return;
    row.querySelector('.skill-label').textContent = skill.label;
    row.querySelector('.skill-pct').textContent = skill.value + '%';
    const fill = row.querySelector('.skill-fill');
    fill.dataset.w = skill.value;
    fill.style.width = skill.value + '%';
  });
}
function setHeroName(fullName){
  const nameEl = document.getElementById('heroName');
  const parts = fullName.trim().split(' ');
  if(parts.length > 1){
    const last = parts.pop();
    nameEl.innerHTML = `${parts.join(' ')}<br><span class="stroke">${last}</span><span class="dot">.</span>`;
  } else {
    nameEl.textContent = fullName;
  }
}
function openAdmin(){
  if(isAdminLoggedIn()){
    document.getElementById('adminDashboard').style.display = 'block';
  } else {
    document.getElementById('adminLogin').style.display = 'flex';
  }
}
function closeAdmin(){
  document.getElementById('adminLogin').style.display = 'none';
}
function closeAdminDashboard(){
  document.getElementById('adminDashboard').style.display = 'none';
}
function openEditor(section){
  currentEditorSection = section;
  const data = getAdminData();
  const editorTitle = document.getElementById('editorTitle');
  const fields = document.getElementById('editorFields');
  fields.innerHTML = '';
  if(section === 'hero'){
    editorTitle.textContent = 'Edit Hero';
    fields.innerHTML = `
      <label>Eyebrow text</label>
      <input type="text" name="eyebrow" value="${escapeHtml(data.hero.eyebrow)}">
      <label>Name</label>
      <input type="text" name="name" value="${escapeHtml(data.hero.name)}">
      <label>Description (HTML allowed)</label>
      <textarea name="description" rows="4">${escapeHtml(data.hero.description)}</textarea>
      <label>CTA button text</label>
      <input type="text" name="cta" value="${escapeHtml(data.hero.cta)}">
      <label>WhatsApp text</label>
      <input type="text" name="whatsapp" value="${escapeHtml(data.hero.whatsapp)}">
      <label>WhatsApp URL</label>
      <input type="text" name="whatsappLink" value="${escapeHtml(data.hero.whatsappLink)}">
      <label>Photo name</label>
      <input type="text" name="photoName" value="${escapeHtml(data.hero.photoName)}">
      <label>Photo role</label>
      <input type="text" name="photoRole" value="${escapeHtml(data.hero.photoRole)}">
    `;
  } else if(section === 'stats'){
    editorTitle.textContent = 'Edit Stats';
    fields.innerHTML = `
      <label>Years Experience</label>
      <input type="number" name="experience" min="0" value="${data.stats.experience}">
      <label>Certifications</label>
      <input type="number" name="certifications" min="0" value="${data.stats.certifications}">
      <label>Roles Held</label>
      <input type="number" name="roles" min="0" value="${data.stats.roles}">
    `;
  } else if(section === 'contact'){
    editorTitle.textContent = 'Edit Contact';
    fields.innerHTML = `
      <label>Email</label>
      <input type="email" name="email" value="${escapeHtml(data.contact.email)}">
      <label>WhatsApp number</label>
      <input type="text" name="whatsapp" value="${escapeHtml(data.contact.whatsapp)}">
      <label>Phone</label>
      <input type="text" name="phone" value="${escapeHtml(data.contact.phone)}">
      <label>LinkedIn slug</label>
      <input type="text" name="linkedin" value="${escapeHtml(data.contact.linkedin)}">
      <label>Location</label>
      <input type="text" name="location" value="${escapeHtml(data.contact.location)}">
    `;
  } else if(section === 'skills'){
    editorTitle.textContent = 'Edit Skills';
    fields.innerHTML = data.skills.map((skill, index) => `
      <div style="margin-bottom:1rem;border-bottom:1px solid var(--border);padding-bottom:1rem;">
        <label>Skill ${index + 1} label</label>
        <input type="text" name="skillLabel${index}" value="${escapeHtml(skill.label)}">
        <label>Skill ${index + 1} value</label>
        <input type="number" name="skillValue${index}" min="0" max="100" value="${skill.value}">
      </div>
    `).join('');
  } else if(section === 'theme'){
    editorTitle.textContent = 'Change Theme';
    fields.innerHTML = `
      <label>Select theme</label>
      <select name="theme">
        <option value="dark" ${data.theme === 'dark' ? 'selected' : ''}>Dark</option>
        <option value="light" ${data.theme === 'light' ? 'selected' : ''}>Light</option>
        <option value="midnight" ${data.theme === 'midnight' ? 'selected' : ''}>Midnight</option>
        <option value="forest" ${data.theme === 'forest' ? 'selected' : ''}>Forest</option>
        <option value="ember" ${data.theme === 'ember' ? 'selected' : ''}>Ember</option>
        <option value="gold" ${data.theme === 'gold' ? 'selected' : ''}>Gold</option>
        <option value="rose" ${data.theme === 'rose' ? 'selected' : ''}>Rose</option>
      </select>
    `;
  }
  document.getElementById('adminEditor').style.display = 'flex';
}
function openFaqEditor(id, section){
  const data = getChatbotDatabase();
  const entry = section === 'history' ? data.history.find(item => item.id === id) : data.faqs.find(item => item.id === id);
  if(!entry) return;
  currentEditorSection = 'chatEntry';
  currentEditorRecord = {id, section};
  const editorTitle = document.getElementById('editorTitle');
  const fields = document.getElementById('editorFields');
  editorTitle.textContent = section === 'history' ? 'Edit Chat History Entry' : 'Edit FAQ Entry';
  fields.innerHTML = `
    <label>Question</label>
    <input type="text" name="question" value="${escapeHtml(entry.question)}" required>
    <label>Answer</label>
    <textarea name="answer" rows="4" required>${escapeHtml(entry.answer)}</textarea>
    <label>Type</label>
    <select name="type">
      <option value="general" ${entry.type === 'general' ? 'selected' : ''}>General</option>
      <option value="skills" ${entry.type === 'skills' ? 'selected' : ''}>Skills</option>
      <option value="experience" ${entry.type === 'experience' ? 'selected' : ''}>Experience</option>
      <option value="contact" ${entry.type === 'contact' ? 'selected' : ''}>Contact</option>
      <option value="support" ${entry.type === 'support' ? 'selected' : ''}>Support</option>
    </select>
  `;
  document.getElementById('adminEditor').style.display = 'flex';
}
function closeEditor(){
  document.getElementById('adminEditor').style.display = 'none';
  currentEditorSection = null;
  currentEditorRecord = null;
}
function escapeHtml(value){
  return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function openAdminIfNeeded(){ if(isAdminLoggedIn()) document.getElementById('adminDashboard').style.display = 'block'; }
function adminLogin(){
  const email = document.getElementById('adminEmail').value.trim();
  const password = document.getElementById('adminPassword').value.trim();
  const error = document.getElementById('adminError');
  if(email === 'ikennaambrose2@gmail.com' && password === 'Ambrosemilean'){
    setAdminLoggedIn(true);
    closeAdmin();
    document.getElementById('adminDashboard').style.display = 'block';
    error.textContent = '';
  } else {
    error.textContent = 'Invalid login credentials.';
  }
}
function logoutAdmin(){
  setAdminLoggedIn(false);
  closeAdminDashboard();
}
function saveEditor(event){
  event.preventDefault();
  if(!currentEditorSection) return;
  const data = getAdminData();
  const form = document.getElementById('adminEditorForm');
  const values = new FormData(form);
  if(currentEditorSection === 'hero'){
    data.hero.eyebrow = values.get('eyebrow') || data.hero.eyebrow;
    data.hero.name = values.get('name') || data.hero.name;
    data.hero.description = values.get('description') || data.hero.description;
    data.hero.cta = values.get('cta') || data.hero.cta;
    data.hero.whatsapp = values.get('whatsapp') || data.hero.whatsapp;
    data.hero.whatsappLink = values.get('whatsappLink') || data.hero.whatsappLink;
    data.hero.photoName = values.get('photoName') || data.hero.photoName;
    data.hero.photoRole = values.get('photoRole') || data.hero.photoRole;
  } else if(currentEditorSection === 'stats'){
    data.stats.experience = parseInt(values.get('experience')) || data.stats.experience;
    data.stats.certifications = parseInt(values.get('certifications')) || data.stats.certifications;
    data.stats.roles = parseInt(values.get('roles')) || data.stats.roles;
  } else if(currentEditorSection === 'contact'){
    data.contact.email = values.get('email') || data.contact.email;
    data.contact.whatsapp = values.get('whatsapp') || data.contact.whatsapp;
    data.contact.phone = values.get('phone') || data.contact.phone;
    data.contact.linkedin = values.get('linkedin') || data.contact.linkedin;
    data.contact.location = values.get('location') || data.contact.location;
  } else if(currentEditorSection === 'skills'){
    data.skills = data.skills.map((skill,index) => ({
      label: values.get('skillLabel' + index) || skill.label,
      value: Math.min(100, Math.max(0, parseInt(values.get('skillValue' + index)) || skill.value))
    }));
  } else if(currentEditorSection === 'chatEntry' && currentEditorRecord){
    const id = currentEditorRecord.id;
    const section = currentEditorRecord.section;
    const dataDb = getChatbotDatabase();
    const list = section === 'history' ? dataDb.history : dataDb.faqs;
    const entry = list.find(item => item.id === id);
    if(entry){
      entry.question = values.get('question') || entry.question;
      entry.answer = values.get('answer') || entry.answer;
      entry.type = values.get('type') || entry.type || 'general';
      if(!entry.token) entry.token = makeToken();
      saveChatbotDatabase(dataDb);
      renderChatbotAdmin();
    }
  } else if(currentEditorSection === 'theme'){
    data.theme = values.get('theme') || data.theme;
  }
  saveAdminData(data);
  loadPageData();
  currentEditorRecord = null;
  closeEditor();
}
document.addEventListener('DOMContentLoaded', () => {
  const adminEditorForm = document.getElementById('adminEditorForm');
  if(adminEditorForm) adminEditorForm.addEventListener('submit', saveEditor);
  document.addEventListener('click', (event) => { if (!event.target.closest('nav')) closeNavMenu(); });
  initAnalytics();
  loadPageData();
  renderChatbotAdmin();
  openAdminIfNeeded();
});
