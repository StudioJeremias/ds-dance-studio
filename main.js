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

/* ---------- o traço que dança ---------- */
const R=Math,sin=R.sin,cos=R.cos,PI=R.PI,lim=(x,a=0,b=1)=>x<a?a:x>b?b:x,io=x=>x<.5?2*x*x:1-(2-2*x)**2/2,sai=x=>1-(1-x)**3;
const acaso=(a,b)=>{const s=sin(a*127.1+b*311.7)*43758.5453;return(s-R.floor(s))*2-1};
const gira=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)];
// cada dança move o ponto (x,y) do traço: u = lugar no traço (0 a 1), b = tempo da música em batidas, A = tamanho do passo
const DANCAS={
 "Jazz funk":{bpm:104,p:"Jazz com atitude de videoclipe.",f(x,y,u,b,A){const L=[-.2,.17,-.24,.3],k=R.floor(b),q=sai(lim((b-k)*3)),g=L[(k+3)%4]+(L[k%4]-L[(k+3)%4])*q;[x,y]=gira(x,y,g*(.5+u*u*1.2));return[x+(k%2?1:-1)*A*.5*q,y-A*.7*sin(q*PI),1+.2*(1-q)]}},
 "Danças urbanas":{bpm:92,p:"Hip-hop e companhia: marca, trava e solta.",f(x,y,u,b,A){const k=R.floor(b),q=sai(lim((b-k)*4)),n=u*4,j=R.min(3,R.floor(n)),r=n-j,po=(k,e)=>acaso(k%8,j+e)*(1-r)+acaso(k%8,j+1+e)*r,m=e=>po(k+7,e)+(po(k,e)-po(k+7,e))*q;return[x+m(0)*A*1.5,y+m(20)*A*1.5,1]}},
 "Brega funk":{bpm:84,p:"Passinho ligeiro, que veio do Recife.",f(x,y,u,b,A){const q=sin(b*PI*2);return[x+q*A*(.35+1.2*sin(u*PI)),y-R.abs(cos(b*PI*2))*A*.9+sin(b*PI*4+u*9)*A*.18,1+.14*q]}},
 "Jazz":{bpm:100,p:"Giro, linha e salto.",f(x,y,u,b,A){const c=b%4,q=io(lim(c/2)),a=q*2*PI,z=.5-.5*cos(lim((c-2.1)/1.7)*2*PI);[x,y]=gira(x*cos(a),y,-.12*z*(1-2*u));return[x,y-sin(lim(c/2)*PI)*A-z*A*1.5*(1-u*.6),1]}},
 "Dança contemporânea":{bpm:60,nome:"Contemporânea",p:"Solta e fluida, do chão ao alto.",f(x,y,u,b,A){[x,y]=gira(x,y,sin(b*.5)*.13);return[x+cos(u*4-b*.8)*A*.9,y+sin(u*6-b*1.1)*A*1.15,1+.3*sin(u*5-b*1.1)]}},
 "Sapateado":{bpm:112,p:"Aqui o pé é o instrumento.",passos:6,f(x,y,u,b,A){const j=R.min(5,R.floor(u*6)),c=(b*2-j*.5+18)%3,h=c<1?sin(c*PI):0;return[x,y-h*A*1.7,1]}},
 "Teatro":{bpm:76,p:"Entrar em cena, ocupar o palco, agradecer.",luz:1,f(x,y,u,b,A){const c=b%12,z=sin(lim((c-5)/3)*PI);[x,y]=gira(x,y,z*.3*(1-u));const a=lim(io(lim(c/3.5))*1.25-u,0,.25)*4,s=lim(io(lim((c-9.5)/2.3))*1.25-u,0,.25)*4;return[x,y+z*A*.6,a*(1-s)]}}
};
const NOMES=Object.keys(DANCAS),chao=$("#chao"),cx=chao.getContext("2d"),N=96;
let W=0,H=0,E=1,tam=1,forma=null,de=null,troca=1,vem="Jazz",danca="Jazz",mudou=-9,risco=null,meu=false,batida=0,ult=0,viva=false,tInicio=0;
// distribui N pontos por igual ao longo do traço
const iguala=(l,n=N)=>{const s=[0];for(let i=1;i<l.length;i++)s.push(s[i-1]+R.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]));const T=s.at(-1),r=[];let j=0;for(let i=0;i<n;i++){const d=T*i/(n-1);while(j<l.length-2&&s[j+1]<d)j++;const k=(d-s[j])/((s[j+1]-s[j])||1);r.push([l[j][0]+(l[j+1][0]-l[j][0])*k,l[j][1]+(l[j+1][1]-l[j][1])*k])}return r};
const alisa=(l,v)=>{for(;v--;)l=l.map((p,i)=>i&&i<l.length-1?[(l[i-1][0]+2*p[0]+l[i+1][0])/4,(l[i-1][1]+2*p[1]+l[i+1][1])/4]:p);return l};
// guarda o traço centrado e em unidades do palco (altura = 1)
const guarda=l=>{const x=l.map(p=>p[0]),y=l.map(p=>p[1]),mx=(R.max(...x)+R.min(...x))/2,my=(R.max(...y)+R.min(...y))/2;return l.map(p=>[(p[0]-mx)/H,(p[1]-my)/H])};
const medida=l=>{const x=l.map(p=>p[0]),y=l.map(p=>p[1]);return[R.max(...x)-R.min(...x),R.max(...y)-R.min(...y)]};
const cabe=l=>{const[w,h]=medida(l);return R.min(.6/R.max(h,.02),W/H*.68/R.max(w,.02),3.2)};
// o S da logo é o primeiro traço
const daLogo=()=>{const c=[[640,285,500,270,390,340,390,465],[390,465,390,640,560,630,690,745],[690,745,780,825,800,900,740,960],[740,960,640,1070,450,1150,288,1155],[288,1155,288,1080,288,1000,288,900]],l=[];for(const[a,b,d,e,f,g,h,i]of c)for(let k=0;k<20;k++){const t=k/20,q=1-t;l.push([q*q*q*a+3*q*q*t*d+3*q*t*t*f+t*t*t*h,q*q*q*b+3*q*q*t*e+3*q*t*t*g+t*t*t*i])}l.push([288,900]);return guarda(iguala(l).map(p=>[p[0]*H/900,p[1]*H/900]))};
const mede=()=>{const r=chao.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;E=R.min(2,devicePixelRatio||1);chao.width=W*E;chao.height=H*E;if(!forma)forma=daLogo();tam=cabe(forma);if(calmo||!viva)quadro(performance.now(),1)};

// pincel chato, inclinado como o da logo: grosso quando desce, fino quando corre na diagonal
const pincel=(l,larg)=>{const nx=cos(-.58)*larg/2,ny=sin(-.58)*larg/2;cx.fillStyle=cx.strokeStyle="#000";cx.lineJoin="round";cx.lineWidth=R.max(3,larg*.11);
for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i];if(b[3]||a[2]<=.01||b[2]<=.01)continue;cx.beginPath();cx.moveTo(a[0]-nx*a[2],a[1]-ny*a[2]);cx.lineTo(b[0]-nx*b[2],b[1]-ny*b[2]);cx.lineTo(b[0]+nx*b[2],b[1]+ny*b[2]);cx.lineTo(a[0]+nx*a[2],a[1]+ny*a[2]);cx.closePath();cx.fill();cx.stroke()}};
const ponta=u=>u>.78?R.max(.04,1-((u-.78)/.22)**1.5):1;
const largura=()=>R.min(H*.19,W*.105);
function quadro(n,forca){
 if(!forca){if(!viva)return;requestAnimationFrame(quadro)}
 const dt=R.min(60,n-ult||16);ult=n;const D=DANCAS[danca],V=DANCAS[vem];batida+=dt/60000*D.bpm;const b=calmo?({Jazz:2.9,Teatro:4.5}[danca]||1.12):batida;
 cx.setTransform(E,0,0,E,0,0);cx.clearRect(0,0,W,H);
 if(risco){const s=risco.l;if(s.length>1){const l=alisa(iguala(s,R.min(N,s.length*3)),2);pincel(l.map((p,i)=>[p[0],p[1],1]),largura())}else{pincel([[s[0][0],s[0][1],1],[s[0][0]+1,s[0][1]+1,1]],largura())}return}
 const A=H*.055,m=calmo?1:io(lim((n-mudou)/450)),g=calmo?1:sai(lim((n-tInicio)/600));
 const ox=W/2*g+(de?de.x*(1-g):W/2*(1-g)),oy=H*.5*g+(de?de.y*(1-g):H*.5*(1-g)),k=H*(tam*g+(de?1-g:tam*(1-g)));
 if(D.luz){const c=b%12,r=H*.47*m;cx.fillStyle="#fff";cx.beginPath();cx.ellipse(W/2+(calmo?0:sin(c/12*2*PI)*W*.03),H*.5,R.min(W*.46,r*1.9),r,0,0,7);cx.fill()}
 const pl=forma.map((p,i)=>{const u=i/(N-1),x=p[0]*k,y=p[1]*k;let q=D.f(x,y,u,b,A*g);if(m<1){const v=V.f(x,y,u,b,A*g);q=q.map((e,j)=>v[j]+(e-v[j])*m)}
 return[ox+q[0],oy+q[1],q[2]*ponta(u),D.passos&&i&&(R.floor(u*D.passos*.9999)!=R.floor((i-1)/(N-1)*D.passos*.9999)||(u*D.passos)%1>.52)]});
 pincel(pl,largura())}

/* lê o jeito do traço: voltas, quinas, ondas, tamanho e pressa */
function le(l,ms){
 const q=alisa(iguala(l,48),1),L=l.reduce((s,p,i)=>i?s+R.hypot(p[0]-l[i-1][0],p[1]-l[i-1][1]):0,0),dif=(a,b)=>{let d=b-a;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;return d};
 const an=[];for(let i=2;i<46;i++)an.push(R.atan2(q[i+1][1]-q[i-1][1],q[i+1][0]-q[i-1][0]));
 let volta=0,ondas=0,ac=0;for(let i=1;i<an.length;i++){const d=dif(an[i-1],an[i]);volta+=d;if(ac&&R.sign(d)!=R.sign(ac)&&R.abs(d)>.03){if(R.abs(ac)>.7)ondas++;ac=0}ac+=d}if(R.abs(ac)>.7)ondas++;
 // quina = a virada acontece quase toda num ponto só; numa curva ela se espalha
 const f=iguala(l,121),rumo=(i,j)=>R.atan2(f[j][1]-f[i][1],f[j][0]-f[i][0]);let quinas=0,ate=0;for(let i=7;i<114;i++){if(i<ate)continue;let m=0,k=i;for(let j=i;j<R.min(i+5,114);j++){const t=R.abs(dif(rumo(j-7,j-2),rumo(j+2,j+7)));if(t>m){m=t;k=j}}
 if(m>1){const fora=R.abs(dif(rumo(k-7,k-4),rumo(k-4,k-2)))+R.abs(dif(rumo(k+2,k+4),rumo(k+4,k+7)));if(fora<m*.2){quinas++;ate=k+7}}}
 const vel=L/R.max(ms,1),d={L:L/W,volta,ondas,quinas,vel};
 const r=L<R.min(W*.3,230)?["Sapateado","Um traço curto e seco. Tem cara de"]:ondas>=5?["Brega funk","Seu traço rebolou. Tem cara de"]:quinas>=2?["Danças urbanas","Seu traço tem quinas. Tem cara de"]:R.abs(volta)>4.7?["Jazz","Seu traço girou. Tem cara de"]:ondas==4?["Brega funk","Seu traço rebolou. Tem cara de"]:vel<(W<600?.22:.38)?["Dança contemporânea","Você riscou sem pressa. Tem cara de"]:ondas>=2?["Teatro","Seu traço mudou de rumo no meio da cena. Tem cara de"]:["Jazz funk","Um traço rápido e decidido. Tem cara de"];
 return{...d,danca:r[0],porque:r[1]}}

const fichas=$("#fichas");fichas.innerHTML=NOMES.map(n=>`<li><button type="button" data-d="${n}">${DANCAS[n].nome||n}</button></li>`).join("");
function escolhe(n,porque){vem=danca;danca=n;mudou=performance.now();if(n=="Jazz"||n=="Teatro")batida=0;$("#porque").textContent=porque;$("#danca").textContent=DANCAS[n].nome||n;$("#sobre").textContent=DANCAS[n].p;
$$("button",fichas).forEach(b=>b.setAttribute("aria-pressed",b.dataset.d==n));const t=n.toLowerCase();$("#ir").textContent=n=="Teatro"?"Quero fazer teatro":"Quero dançar "+(DANCAS[n].nome||n).toLowerCase();
link($("#ir"),(meu?`Olá! Risquei o meu traço no site do DS Dance Studio e ele saiu dançando ${t=="teatro"?"como no teatro":t}.`:"Olá! Vi o site do DS Dance Studio.")+` Quero ${t=="teatro"?"fazer teatro":"dançar "+t}. Quais são os dias e horários?`);if(calmo&&W)quadro(performance.now(),1)}
fichas.onclick=e=>{const b=e.target.closest("button");if(b)escolhe(b.dataset.d,meu?"O seu traço também dança":"O traço da nossa logo dançando")};
escolhe("Jazz","O traço da nossa logo tem cara de");

const pos=e=>{const r=chao.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
chao.onpointerdown=e=>{if(risco||e.button)return;chao.setPointerCapture(e.pointerId);risco={id:e.pointerId,l:[pos(e)],t:performance.now()};$("#convite").classList.add("some");if(calmo)quadro(performance.now(),1)};
chao.onpointermove=e=>{if(!risco||e.pointerId!=risco.id)return;for(const c of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const p=pos(c),u=risco.l.at(-1);if(R.hypot(p[0]-u[0],p[1]-u[1])>2)risco.l.push(p)}if(calmo)quadro(performance.now(),1)};
const larga=e=>{if(!risco||e.pointerId!=risco.id)return;const{l,t}=risco;risco=null;const comp=l.reduce((s,p,i)=>i?s+R.hypot(p[0]-l[i-1][0],p[1]-l[i-1][1]):0,0);
// toque solto ou rolagem da página: volta o traço que estava lá
if(e.type=="pointercancel"||comp<36){if(!meu)$("#convite").classList.remove("some");if(calmo)quadro(performance.now(),1);return}
const n=performance.now(),x=l.map(p=>p[0]),y=l.map(p=>p[1]),j=le(l,n-t);de={x:(R.max(...x)+R.min(...x))/2,y:(R.max(...y)+R.min(...y))/2};forma=guarda(alisa(iguala(l),2));tam=cabe(forma);tInicio=n;meu=true;escolhe(j.danca,j.porque);window.__lido=j};
// no celular: dedo que sobe ou desce reto rola a página; qualquer outro rumo vira traço
let rumoDedo=0,tq=null;chao.addEventListener("touchstart",e=>{rumoDedo=0;tq=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
chao.addEventListener("touchmove",e=>{if(!rumoDedo){const x=R.abs(e.touches[0].clientX-tq[0]),y=R.abs(e.touches[0].clientY-tq[1]);if(x+y<3)return;rumoDedo=x>y*.3?1:2}if(rumoDedo==1&&e.cancelable)e.preventDefault()},{passive:false});
chao.onpointerup=chao.onpointercancel=larga;
new ResizeObserver(mede).observe(chao);mede();
if(!calmo)new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!viva){viva=true;ult=performance.now();requestAnimationFrame(quadro)}else if(!v)viva=false}).observe(chao);

/* cada parte entra uma vez */
$$("h2,.cab p,.tem,.onde .txt>p,.saida").forEach(e=>e.classList.add("sobe"));
const entra=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");entra.unobserve(e.target)}}),{threshold:.15});
$$(".sobe,figure,#semana").forEach(e=>calmo?e.classList.add("v"):entra.observe(e));
