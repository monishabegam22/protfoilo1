const roles=["Java Developer","Spring Boot Developer","Full Stack Developer"];
const el=document.getElementById("typing");
let r=0,c=0,del=false;
function type(){
 if(!el) return;
 const t=roles[r];
 el.textContent=t.substring(0,c);
 if(!del){c++; if(c>t.length){del=true;setTimeout(type,1200);return;}}
 else {c--; if(c===0){del=false;r=(r+1)%roles.length;}}
 setTimeout(type,del?50:100);
}
type();

document.querySelectorAll('a[href^="#"]').forEach(a=>{
 a.onclick=e=>{
  e.preventDefault();
  document.querySelector(a.getAttribute("href")).scrollIntoView({behavior:"smooth"});
 };
});

const obs=new IntersectionObserver(es=>{
 es.forEach(x=>{
  if(x.isIntersecting){
    x.target.style.opacity=1;
    x.target.style.transform="translateY(0)";
  }
 });
});
document.querySelectorAll("section,.card").forEach(s=>{
 s.style.opacity=0;
 s.style.transform="translateY(40px)";
 s.style.transition="0.8s";
 obs.observe(s);
});
