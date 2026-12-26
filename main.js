// DS Dance Studio. WhatsApp: número com o ícone do WhatsApp na placa da fachada (foto do estúdio no Wellhub), igual ao telefone do Wellhub.
const ZAP="5516997414648",IG="https://www.instagram.com/dancestudio.ds/";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const link=(a,t)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`:IG;a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>link(a,a.dataset.zap));

/* horário (Wellhub, dezembro de 2026), em minutos; ?t=2026-12-29T19:00 simula a hora, para teste */
const DIA=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"],HORAS=[[],[],[[480,600],[1080,1260]],[[1080,1260]],[[1020,1320]],[[840,1020]],[[420,780]]];
const FERIADO=["01-01","04-21","05-01","07-09","09-07","10-12","11-02","11-15","11-20","12-25"];
const hm=m=>(m/60|0)+"h"+(m%60?String(m%60).padStart(2,"0"):"");
const agora=()=>{const q=new URLSearchParams(location.search).get("t");if(q){const d=new Date(q+"Z");return{d:d.getUTCDay(),m:d.getUTCHours()*60+d.getUTCMinutes(),f:q.slice(5,10)}}
const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",weekday:"short",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),m:+p.hour*60+ +p.minute,f:p.month+"-"+p.day}};
const situacao=({d,m,f})=>{if(FERIADO.includes(f))return["Hoje é feriado","Confirme pelo WhatsApp se vai abrir"];
const t=HORAS[d].find(([a,z])=>m>=a&&m<z);if(t)return["Aberto agora","Até as "+hm(t[1])];
const p=HORAS[d].find(([a])=>a>m);if(p)return["Fechado agora","Abre hoje às "+hm(p[0])];
for(let i=1;i<8;i++){const n=(d+i)%7;if(HORAS[n][0])return["Fechado agora",`Abre ${i==1?"amanhã":(n==6?"no ":"na ")+DIA[n].toLowerCase()} às ${hm(HORAS[n][0][0])}`]}};
const mostra=()=>{const[a,b]=situacao(agora());$("#agora b").textContent=a;$("#agora span").textContent=b};mostra();setInterval(mostra,30000);
const hoje=agora().d;
$("#semana").innerHTML=[1,2,3,4,5,6,0].map((d,n)=>`<li class="${d==hoje?"hoje ":""}${HORAS[d][0]?"":"fechado"}" style="--n:${n}"><b>${DIA[d]}</b><span class="raia" aria-hidden="true">${HORAS[d].map(([a,z])=>`<i style="left:${(a-420)/9}%;width:${(z-a)/9}%"></i>`).join("")}</span><span class="h">${HORAS[d].map(([a,z])=>`${hm(a)} às ${hm(z)}`).join(" e ")||"fechado"}</span></li>`).join("");

/* cada parte entra uma vez */
$$("h2,.cab p,.tem,.onde .txt>p,.saida").forEach(e=>e.classList.add("sobe"));
const entra=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");entra.unobserve(e.target)}}),{threshold:.15});
$$(".sobe,figure,#semana").forEach(e=>calmo?e.classList.add("v"):entra.observe(e));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
