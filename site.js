(function(){
const S=window.SITE||{};
// ---- contact settings: fill and show/hide
document.querySelectorAll("[data-fill]").forEach(el=>{const v=S[el.dataset.fill];if(!v)return;el.textContent=v;
  const k=el.dataset.link;if(k==="tel")el.href="tel:"+v.split(",")[0].replace(/[^\d+]/g,"");if(k==="mailto")el.href="mailto:"+v;if(k==="wa")el.href="https://wa.me/"+v.replace(/\D/g,"");});
document.querySelectorAll("[data-fill-href]").forEach(el=>{const v=S[el.dataset.fillHref];if(v){el.href=v;el.rel="noopener";el.target="_blank";}});
document.querySelectorAll("[data-need]").forEach(el=>{if(!el.dataset.need.split(" ").some(k=>S[k]))el.hidden=true;});
// ---- menu
const nav=document.getElementById("nav"),mb=document.getElementById("menuBtn");
function sync(){const o=nav.classList.contains("open");mb.classList.toggle("x",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu");mb.querySelector("b").textContent=o?"CLOSE":"MENU";}
mb.onclick=()=>{nav.classList.toggle("open");sync();};
document.querySelectorAll(".tog").forEach(b=>b.onclick=()=>{const li=b.parentElement;b.setAttribute("aria-expanded",li.classList.toggle("exp"));});
document.querySelectorAll(".dd a").forEach(a=>a.addEventListener("click",()=>{const li=a.closest("li.top");li.classList.add("shut");nav.classList.remove("open");sync();li.addEventListener("mouseleave",()=>li.classList.remove("shut"),{once:true});}));
// ---- open the story or report that a link points to
function openTarget(){const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const t=document.getElementById(id);if(!t)return;const d=t.matches("details")?t:t.querySelector("details.full");if(d&&id.startsWith("story-"))d.open=true;}
openTarget();addEventListener("hashchange",openTarget);
// ---- lightbox: gallery and organisation chart
const lb=document.getElementById("lb");
function show(src,cap){lb.querySelector("img").src=src;document.getElementById("lbcap").textContent=cap;lb.classList.add("on");}
document.querySelectorAll(".gallery figure").forEach(f=>f.onclick=()=>show(f.querySelector("img").src,f.querySelector("figcaption").textContent));
const cb=document.getElementById("chartBtn");if(cb)cb.onclick=()=>show(cb.dataset.chart,"Organisation chart, Federal Medical Centre, Onitsha");
lb.onclick=()=>lb.classList.remove("on");
document.addEventListener("keydown",ev=>{if(ev.key==="Escape")lb.classList.remove("on");});
// ---- forms: compose an email to the hospital
document.querySelectorAll("form[data-kind]").forEach(f=>f.addEventListener("submit",ev=>{ev.preventDefault();const msg=f.querySelector(".formmsg");
  const lines=[...new FormData(f).entries()].map(([k,v])=>k+": "+v);msg.style.display="block";
  if(!S.email){msg.textContent="Thank you. Online submission will be activated shortly. Meanwhile, please visit the hospital or speak to a SERVICOM marshal.";return;}
  location.href="mailto:"+S.email+"?subject="+encodeURIComponent(f.dataset.kind)+"&body="+encodeURIComponent(lines.join("\n"));
  msg.textContent="Your email app has opened with your message. Please press Send to complete.";}));
// ---- find a doctor
const dq=document.getElementById("docq");
if(dq)dq.addEventListener("input",()=>{const q=dq.value.trim().toLowerCase();let total=0;
  document.querySelectorAll("section.docsec").forEach(sec=>{let any=false;const dept=sec.querySelector("h2").textContent.toLowerCase();
    sec.querySelectorAll("tr.doc").forEach(tr=>{const m=!q||tr.textContent.toLowerCase().includes(q)||dept.includes(q);tr.hidden=!m;if(m){any=true;total++;}});sec.hidden=!any;});
  document.getElementById("docnone").hidden=total>0;});
// ---- site search
const res=document.getElementById("sresults");
if(res&&window.SEARCH_INDEX){const inp=document.getElementById("sq");const p=new URLSearchParams(location.search).get("q")||"";inp.value=p;
  const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function run(q){q=q.trim();const words=q.toLowerCase().split(/\s+/).filter(w=>w.length>1);const cnt=document.getElementById("scount");
    if(!words.length){res.innerHTML="";cnt.textContent="";return;}
    const hits=[];for(const it of window.SEARCH_INDEX){const t=it.t.toLowerCase(),x=it.x.toLowerCase();let s=0,ok=true;
      for(const w of words){const a=t.includes(w),b=x.includes(w);if(!a&&!b){ok=false;break;}s+=(a?10:0)+(b?Math.min(5,x.split(w).length-1):0);}if(ok)hits.push([s,it]);}
    hits.sort((a,b)=>b[0]-a[0]);cnt.textContent=hits.length?hits.length+" result"+(hits.length>1?"s":"")+" for “"+q+"”":"No results for “"+q+"”. Try a shorter word, such as a department or a doctor’s surname.";
    const re=new RegExp("("+words.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")","gi");
    res.innerHTML=hits.slice(0,40).map(([s,it])=>{const x=it.x,i=Math.max(0,x.toLowerCase().indexOf(words[0])-80);const snip=(i>0?"… ":"")+x.slice(i,i+220)+(x.length>i+220?" …":"");
      return '<a class="sres" href="'+it.u+'"><small>'+esc(it.p)+'</small><b>'+esc(it.t).replace(re,"<mark>$1</mark>")+'</b><span>'+esc(snip).replace(re,"<mark>$1</mark>")+'</span></a>';}).join("");}
  run(p);document.getElementById("sform").addEventListener("submit",ev=>{ev.preventDefault();history.replaceState(null,"","?q="+encodeURIComponent(inp.value));run(inp.value);});}
})();
