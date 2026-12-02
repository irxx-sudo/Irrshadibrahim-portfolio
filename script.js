const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

const body = document.body;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
const themeToggle = $("#theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") body.classList.add("light");
themeToggle.textContent = body.classList.contains("light") ? "☾" : "☀";

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");
  const light = body.classList.contains("light");
  localStorage.setItem("portfolio-theme", light ? "light" : "dark");
  themeToggle.textContent = light ? "☾" : "☀";
});

const menuToggle = $("#menu-toggle");
const nav = $("#nav");
menuToggle.addEventListener("click", e => {
  e.stopPropagation();
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.classList.toggle("active", open);
});
function closeNav(){nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false"); menuToggle.setAttribute("aria-label","Open navigation"); menuToggle.classList.remove("active");}
$$(".nav a").forEach(a => a.addEventListener("click", closeNav));
document.addEventListener("click", e => {
  if(window.innerWidth <= 900 && nav.classList.contains("open") && !nav.contains(e.target) && !menuToggle.contains(e.target)) closeNav();
});
document.addEventListener("keydown", e => { if(e.key === "Escape") closeNav(); });


const progress = $("#progress-bar");
function updateProgress(){
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? (scrollY/max)*100 : 0}%`;
}
addEventListener("scroll", updateProgress, {passive:true}); updateProgress();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add("visible"); });
},{threshold:.12});
$$(".reveal").forEach(el => observer.observe(el));

$$("[data-count]").forEach(el => {
  const target = Number(el.dataset.count);
  if (!target || target > 100) return;
  let n=0; const step=Math.max(1,Math.ceil(target/18));
  const timer=setInterval(()=>{ n=Math.min(target,n+step); el.textContent=n+"+"; if(n===target) clearInterval(timer); },50);
});

const tiltCards = document.querySelectorAll(".skill-card, .project-card, .dream-card, .evo-item, .experiment-card");
const isTouch = window.matchMedia("(pointer: coarse)").matches;
function updateScrollTilt(){
  if (isTouch || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  tiltCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateY = ((centerX - window.innerWidth / 2) / window.innerWidth) * 12;
    const rotateX = ((window.innerHeight / 2 - centerY) / window.innerHeight) * 12;
    const drift = Math.max(-10, Math.min(10, ((window.innerHeight - rect.top) / window.innerHeight) * 10 - 5));
    card.style.setProperty("--rx", `${Math.max(-8, Math.min(8, rotateX))}deg`);
    card.style.setProperty("--ry", `${Math.max(-8, Math.min(8, rotateY))}deg`);
    card.style.setProperty("--ty", `${Math.max(-8, Math.min(8, drift))}px`);
  });
}
let tiltFrame = 0;
function scheduleScrollTilt(){
  if (isTouch || tiltFrame) return;
  tiltFrame = requestAnimationFrame(() => {
    tiltFrame = 0;
    updateScrollTilt();
  });
}
if (!isTouch) addEventListener("scroll", scheduleScrollTilt, {passive:true});
window.addEventListener("load", updateScrollTilt);
updateScrollTilt();

const filters = $$(".filter");
const cards = $$(".project-card");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(x=>x.classList.remove("active")); btn.classList.add("active");
  const filter=btn.dataset.filter;
  cards.forEach(card => {
    const show=filter==="all" || card.dataset.category===filter;
    card.style.display=show ? "" : "none";
  });
}));

const projectData = {
  nithin:{type:"GAME · LIVE",title:"Nithin Runner",description:"A custom endless-runner game inspired by the Chrome Dino game, built as a real showcase project with a custom character, environments, obstacles and responsive gameplay.",tags:["JavaScript","Game","Netlify"],link:"https://nithinrunner.netlify.app/"},
  backkdrop:{type:"WEB · LIVE",title:"Backkdrop",description:"Modern Fashion & Lifestyle E-Commerce",tags:["HTML","CSS","JavaScript"],link:"https://irxx-sudo.github.io/Backkdrop/"}
};
const modal=$("#project-modal");
$$(".project-open").forEach(btn=>btn.addEventListener("click", e=>{
  const data=projectData[e.currentTarget.closest(".project-card").dataset.project];
  $("#modal-type").textContent=data.type; $("#modal-title").textContent=data.title; $("#modal-description").textContent=data.description;
  $("#modal-tags").innerHTML=data.tags.map(t=>`<span>${t}</span>`).join("");
  modal.showModal();
}));
$("#modal-close").addEventListener("click",()=>modal.close());
modal.addEventListener("click",e=>{if(e.target===modal)modal.close()});

const toast=$("#toast");
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200)}
$("#copy-email").addEventListener("click", async e=>{
  const email=e.currentTarget.dataset.email;
  try { await navigator.clipboard.writeText(email); showToast("Email copied to clipboard"); }
  catch { showToast(email); }
});
$("#back-top").addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
$("#year").textContent=new Date().getFullYear();

// Portfolio AI assistant — local, private, no API key required.
const chatWindow = document.getElementById("chat-window");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatAnswers = [
  {keys:["study","education","college","university","course","degree"], answer:"Irshad is currently in his 2nd year of B.E. CSE (AI & ML) at NICHE University, Kanyakumari, studying through the Kalvium program."},
  {keys:["nithin","runner","game"], answer:"Nithin Runner is a custom endless-runner game built as a showcase project. You can play it live from the Projects section."},
  {keys:["skill","skills","technology","tech","learn"], answer:"His current toolkit includes HTML, CSS, JavaScript, React, Vite, Python, C++, Git/GitHub and UI/UX fundamentals. He's also progressing deeper into AI/ML."},
  {keys:["dream","dreams","goal","future","aspire"], answer:"His goals include becoming an AI/ML engineer, building real products instead of only demos, creating something of his own, and continuing to travel and explore."},
  {keys:["project","projects","work"], answer:"Featured work includes Nithin Runner and Backkdrop, a modern fashion and lifestyle e-commerce site. More projects are coming soon."},
  {keys:["github","code","repository","repo"], answer:"You can explore his public work on GitHub at github.com/irxx-sudo."},
  {keys:["instagram","editing","video","reels"], answer:"Irshad's video editing profile is @irsshuuu on Instagram. You can find his edits and creative video work there."}
];
function addChat(text,type="bot"){
  const el=document.createElement("div"); el.className=`chat-msg ${type}`; el.textContent=text; chatWindow.appendChild(el); chatWindow.scrollTop=chatWindow.scrollHeight;
}
function answerQuestion(q){
  const lower=q.toLowerCase();
  const hit=chatAnswers.find(item=>item.keys.some(k=>lower.includes(k)));
  return hit ? hit.answer : "I can answer questions about Irshad's education, skills, projects, Nithin Runner, GitHub and dreams. Try one of those topics!";
}
function sendChat(q){
  if(!q.trim()) return;
  addChat(q,"user"); chatInput.value="";
  setTimeout(()=>addChat(answerQuestion(q)),300);
}
chatForm?.addEventListener("submit",e=>{e.preventDefault();sendChat(chatInput.value)});
document.querySelectorAll(".chat-suggestions button").forEach(b=>b.addEventListener("click",()=>sendChat(b.dataset.question)));

// V3 interaction layer: lightweight 3D motion, cursor and command palette.
const heroVisual = document.getElementById("hero-visual");
const profileCard = heroVisual?.querySelector(".profile-card");
if (!isTouch && heroVisual && profileCard) {
  heroVisual.addEventListener("pointermove", e => {
    const r=heroVisual.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    profileCard.style.transform=`rotateY(${x*10}deg) rotateX(${-y*10}deg) translateZ(10px)`;
    heroVisual.querySelectorAll(".floating-tag").forEach((tag,i)=>tag.style.transform=`translate3d(${x*(i+1)*10}px,${y*(i+1)*10}px,${(1-Math.abs(x))*20}px)`);
  });
  heroVisual.addEventListener("pointerleave",()=>{profileCard.style.transform="";heroVisual.querySelectorAll(".floating-tag").forEach(t=>t.style.transform="")});
}
if(!isTouch){
  const dot=document.getElementById("cursor-dot"), ring=document.getElementById("cursor-ring");
  let mx=0,my=0,rx=0,ry=0;
  addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;dot.style.opacity=1;ring.style.opacity=1;dot.style.transform=`translate(${mx-3.5}px,${my-3.5}px)`});
  const loop=()=>{rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ring.style.transform=`translate(${rx-17}px,${ry-17}px)`;requestAnimationFrame(loop)};loop();
  document.querySelectorAll("a,button,.skill-card,.project-card,.dream-card,.experiment-card").forEach(el=>{el.addEventListener("mouseenter",()=>ring.classList.add("hover"));el.addEventListener("mouseleave",()=>ring.classList.remove("hover"))});
}
const palette=document.getElementById("command-palette"), commandInput=document.getElementById("command-input");
function togglePalette(open){palette.classList.toggle("open",open);palette.setAttribute("aria-hidden",String(!open));if(open)setTimeout(()=>commandInput.focus(),30)}
addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();togglePalette(true)}if(e.key==="Escape")togglePalette(false)});
palette?.addEventListener("click",e=>{if(e.target===palette)togglePalette(false)});
document.querySelectorAll("[data-command]").forEach(a=>a.addEventListener("click",()=>togglePalette(false)));
commandInput?.addEventListener("input",()=>{const q=commandInput.value.toLowerCase();document.querySelectorAll("[data-command]").forEach(a=>a.style.display=a.textContent.toLowerCase().includes(q)?"":"none")});
document.querySelectorAll(".experiment-card").forEach(card=>card.addEventListener("click",()=>showToast(`${card.querySelector("strong").textContent} — experiment ready for your next build.`)));

