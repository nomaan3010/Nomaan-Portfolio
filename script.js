const progress=document.getElementById("progress");
window.addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;progress.style.width=(scrollY/h*100)+"%"},{passive:true});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add("visible"); observer.unobserve(e.target);}
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.querySelectorAll("[data-count]").forEach(el=>{
  let done=false;
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting&&!done){
      done=true; const target=+el.dataset.count; let n=0; const step=Math.max(1,target/25);
      const t=setInterval(()=>{n+=step;if(n>=target){n=target;clearInterval(t)}el.textContent=Math.round(n)},35);
    }
  }),{threshold:.7}); io.observe(el);
});

const menu=document.getElementById("menu"), nav=document.querySelector(".nav-links");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const projects={
 anti:{tag:"SAFETY / ROBOTICS · 1ST PRIZE",title:"Anti-Sleep Alarm",text:"Designed and programmed a driver-safety device that detects drowsiness, halts the vehicle and alerts family members.",meta:"District-Level Science Exhibition · Currently being enhanced with industry input."},
 train:{tag:"SAFETY / ENGINEERING · 2ND PRIZE",title:"Train Track Safety Alarm",text:"Built a safety alert system for pedestrians crossing rail tracks.",meta:"State-Level Science Exhibition."},
 helmet:{tag:"PRODUCT / SAFETY · CONCEPT",title:"Smart Helmet",text:"Developed a safety-focused smart helmet concept and pitched it to companies for potential funding and development.",meta:"Product innovation concept."},
 mobility:{tag:"ACCESSIBILITY · RESEARCH",title:"Assistive Mobility Stick",text:"Designed a navigation aid for visually impaired users, with ongoing research to improve functionality.",meta:"Assistive technology research."}
};
const modal=document.getElementById("projectModal");
document.querySelectorAll(".project-card").forEach(card=>card.addEventListener("click",()=>{
 const p=projects[card.dataset.project]; if(!p)return;
 document.getElementById("modalTag").textContent=p.tag;
 document.getElementById("modalTitle").textContent=p.title;
 document.getElementById("modalText").textContent=p.text;
 document.getElementById("modalMeta").textContent=p.meta;
 modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
}));
document.querySelectorAll("[data-close]").forEach(x=>x.addEventListener("click",()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")modal.classList.remove("open")});

document.querySelectorAll(".portrait-card,.project-card,.build-card").forEach(card=>{
 card.addEventListener("pointermove",e=>{
   if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
   card.style.transform=`perspective(800px) rotateX(${-y*4}deg) rotateY(${x*4}deg) translateY(-3px)`;
 });
 card.addEventListener("pointerleave",()=>card.style.transform="");
});

// Web Audio ambient tone: generated locally, no copyrighted music and no autoplay.
let audioCtx=null, master=null, timer=null, audioOn=false;
const sound=document.getElementById("soundToggle");
function startAmbient(){
  if(audioCtx){audioCtx.resume(); return}
  audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  master=audioCtx.createGain(); master.gain.value=.018; master.connect(audioCtx.destination);
  const notes=[55,82.41,110,146.83];
  notes.forEach((f,i)=>{
    const o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type="sine"; o.frequency.value=f; g.gain.value=.04/(i+1);
    o.connect(g); g.connect(master); o.start();
    setInterval(()=>{o.detune.value=(Math.random()-.5)*8},2200+i*400);
  });
}
sound.addEventListener("click",()=>{
  if(!audioCtx)startAmbient();
  audioOn=!audioOn;
  if(master)master.gain.setTargetAtTime(audioOn?.018:0,audioCtx.currentTime,.25);
  sound.setAttribute("aria-pressed",String(audioOn));
  sound.innerHTML=audioOn?"<span>◉</span> SOUND ON":"<span>◌</span> SOUND OFF";
});

if(matchMedia("(prefers-reduced-motion: reduce)").matches){
  document.querySelectorAll(".reveal").forEach(x=>x.classList.add("visible"));
}
