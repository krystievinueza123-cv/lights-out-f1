const NS="http://www.w3.org/2000/svg";
const ICONS={flag:["0 0 100 100"],trophy:["0 0 100 100"],car:["0 0 400 120"],helmet:["0 0 110 80"],engine:["0 0 240 190"]};
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const press=(sel,b)=>document.querySelectorAll(sel).forEach(x=>x.setAttribute("aria-pressed",x===b));
function icon(name){
 const ic=ICONS[name]||ICONS.flag,svg=document.createElementNS(NS,"svg"),u=document.createElementNS(NS,"use");
 svg.setAttribute("viewBox",ic[0]);svg.setAttribute("aria-hidden","true");
 u.setAttribute("href","sprite.svg#"+(ICONS[name]?name:"flag"));svg.appendChild(u);return svg;
}
function paras(box,text){String(text).split("\n\n").forEach(t=>box.appendChild(mk("p","",t)))}
