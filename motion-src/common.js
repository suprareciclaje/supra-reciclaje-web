// Deterministic timeline helpers: render(t) must depend only on t (seconds).
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const easeOut=x=>1-Math.pow(1-x,3);
const easeInOut=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
// progress of t within [a,b], eased
const p=(t,a,b,e=easeOut)=>e(clamp((t-a)/(b-a)));
// scene visibility: fade in over [a,a+f], out over [b-f,b]
const vis=(t,a,b,f=.45)=>Math.min(p(t,a,a+f,x=>x),1-p(t,b-f,b,x=>x));
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
function set(el,o){if(typeof el==="string")el=$(el);if(!el)return;for(const k in o){if(k==="text")el.textContent=o[k];else el.style[k]=o[k];}}
function lerp(a,b,x){return a+(b-a)*x}
window.__ready=document.fonts.ready;
