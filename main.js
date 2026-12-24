{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t)=>{a.href="https://wa.me/5582999766500?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"},PADRAO="Olá! Vi o site da Aquafiti e quero saber como começar a treinar.";
$$("[data-wa],[data-pede]").forEach(a=>liga(a,PADRAO));$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const s=document.createElement("span");s.className="w";s.style.setProperty("--i",i);s.textContent=x;return i?[" ",s]:[s]}))});
// menu
const nav=$(".nav"),bg=$(".nav__b"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__m a").forEach(a=>a.onclick=()=>abre(false));
// tocar na logo: as letras balançam como boias
const marca=$(".marca");marca.onclick=()=>{marca.classList.remove("onda2");void marca.offsetWidth;marca.classList.add("onda2")};
// treino na água sobe o nível, fora d'água baixa
const tq=$(".tq"),bt=$$(".tq button"),tr=$("[data-treino]");
bt.forEach(b=>b.onclick=()=>{bt.forEach(x=>x.setAttribute("aria-pressed",x==b));tq.dataset.n=b.dataset.k;tr.textContent=b.textContent;tr.classList.remove("novo");void tr.offsetWidth;tr.classList.add("novo");liga($("[data-pede]"),`Olá! Vi o site da Aquafiti e quero saber sobre ${b.textContent.toLowerCase()}.`)});
// horário de Arapiraca
const H={1:[5,22],2:[5,22],3:[5,22],4:[5,22],5:[5,22],6:[6,13],0:[7,12]},D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Maceio",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return[["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),+p.hour+p.minute/60]};
const status=()=>{const[d,h]=agora(),[a,f]=H[d],on=h>=a&&h<f,m=(d+1)%7,s=on?(f==12?"até o meio-dia":`até as ${f}h de hoje`):h<a?`abre hoje às ${a}h`:`abre amanhã às ${H[m][0]}h`;
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s;$(".luz").className="luz "+(on?"on":"off");$("[data-frase]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s+".";$$(".cop li").forEach(l=>l.classList.toggle("hj",+l.dataset.d==d))};
status();setInterval(status,6e4);
// logo do menu e botão do WhatsApp aparecem depois do topo
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe(marca);
// cada bloco entra uma vez
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(v){olho.unobserve(e);e.classList.add("v")}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],[data-w]").forEach(e=>calmo?e.classList.add("v"):olho.observe(e))}
