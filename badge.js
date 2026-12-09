/* Badge compartilhável: desenha um PNG 1080x1080 no navegador, sem dependências externas. */
(function(){
 const estilo=document.createElement("style");
 estilo.textContent=`.badge-pop{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:18px;background:radial-gradient(circle at 50% 40%,rgba(45,27,107,.86),rgba(8,5,30,.96));backdrop-filter:blur(6px);animation:bp-fade .3s ease both;overflow:hidden}
.badge-pop .bp-card{position:relative;width:min(440px,100%);max-height:94vh;overflow:auto;padding:22px;border-radius:28px;text-align:center;background:linear-gradient(150deg,#2d1b6b,#1b1044 60%,#0f2a5a);border:2px solid rgba(255,210,63,.7);box-shadow:0 0 0 6px rgba(255,210,63,.12),0 24px 70px rgba(0,0,0,.6),0 0 60px rgba(94,200,255,.35);animation:bp-pop .65s cubic-bezier(.2,1.5,.4,1) both}
.badge-pop .bp-titulo{margin:0 0 4px;color:#ffd23f;font-size:1.7rem;text-shadow:0 0 18px rgba(255,210,63,.8);animation:bp-brilho 1.4s ease-in-out infinite alternate}
.badge-pop .bp-sub{margin:0 0 12px;color:#5ec8ff;font-size:.85rem}
.badge-pop .bp-img{width:100%;border-radius:18px;display:block;box-shadow:0 12px 30px rgba(0,0,0,.5);animation:bp-flutuar 3s ease-in-out infinite}
.badge-pop .bp-medalha{width:150px;height:150px;margin:10px auto;border-radius:50%;display:grid;place-items:center;font-size:90px;background:linear-gradient(135deg,#fff3a6,#ffd23f,#f08a24);color:#1b1044;box-shadow:0 0 40px rgba(255,210,63,.7);animation:bp-flutuar 3s ease-in-out infinite}
.badge-pop .bp-acoes{display:grid;gap:8px;margin-top:14px}
.badge-pop .bp-acoes button{margin:0;padding:12px 14px;border-radius:14px;font-size:.95rem}
.badge-pop .bp-fechar{position:absolute;top:8px;right:10px;width:34px;height:34px;padding:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;border:1px solid rgba(255,255,255,.4);font-size:1.1rem;line-height:1}
.bp-confete,.bp-brilho{position:absolute;pointer-events:none}
.bp-confete{top:-12vh;width:9px;height:16px;border-radius:2px;opacity:.95;animation:bp-queda linear forwards}
.bp-brilho{font-size:26px;animation:bp-cintilar 1.6s ease-in-out infinite alternate}
@keyframes bp-fade{from{opacity:0}to{opacity:1}}
@keyframes bp-pop{0%{transform:scale(.5) rotate(-8deg);opacity:0}70%{transform:scale(1.06) rotate(2deg);opacity:1}100%{transform:scale(1) rotate(0);opacity:1}}
@keyframes bp-brilho{from{text-shadow:0 0 8px rgba(255,210,63,.5)}to{text-shadow:0 0 26px rgba(255,210,63,1),0 0 46px rgba(255,107,169,.7)}}
@keyframes bp-flutuar{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-8px) rotate(1deg)}}
@keyframes bp-queda{to{transform:translateY(120vh) rotate(720deg)}}
@keyframes bp-cintilar{from{transform:scale(.6) rotate(0);opacity:.3}to{transform:scale(1.25) rotate(25deg);opacity:1}}
@media(prefers-reduced-motion:reduce){.badge-pop *{animation:none!important}}`;
 document.head.appendChild(estilo);
 const TAM=1080;
 const cortar=(ctx,texto,max)=>{
  let s=String(texto||"");
  if(ctx.measureText(s).width<=max)return s;
  while(s.length>1&&ctx.measureText(s+"…").width>max)s=s.slice(0,-1);
  return s+"…";
 };
 function desenhar(d){
  const c=document.createElement("canvas");c.width=c.height=TAM;
  const x=c.getContext("2d");if(!x)return null;
  const fundo=x.createLinearGradient(0,0,TAM,TAM);
  fundo.addColorStop(0,"#1b1044");fundo.addColorStop(.5,"#2d1b6b");fundo.addColorStop(1,"#0f2a5a");
  x.fillStyle=fundo;x.fillRect(0,0,TAM,TAM);
  // estrelas e órbitas
  let seed=7;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<90;i++){
   const px=rnd()*TAM,py=rnd()*TAM,r=rnd()*2.6+.6;
   x.globalAlpha=.25+rnd()*.6;x.fillStyle=i%5?"#fff":"#ffd23f";
   x.beginPath();x.arc(px,py,r,0,Math.PI*2);x.fill();
  }
  x.globalAlpha=1;x.strokeStyle="rgba(94,200,255,.22)";x.lineWidth=3;
  [250,340].forEach(r=>{x.beginPath();x.ellipse(540,330,r,r*.42,-.35,0,Math.PI*2);x.stroke()});
  // medalha
  const ouro=x.createLinearGradient(390,180,690,480);
  ouro.addColorStop(0,"#fff3a6");ouro.addColorStop(.45,"#ffd23f");ouro.addColorStop(1,"#f08a24");
  x.fillStyle="rgba(0,0,0,.28)";x.beginPath();x.arc(540,340,158,0,Math.PI*2);x.fill();
  x.fillStyle=ouro;x.beginPath();x.arc(540,330,150,0,Math.PI*2);x.fill();
  x.strokeStyle="#fff8d6";x.lineWidth=8;x.beginPath();x.arc(540,330,132,0,Math.PI*2);x.stroke();
  x.fillStyle="#1b1044";x.textAlign="center";x.textBaseline="middle";
  x.font="bold 150px Georgia,serif";x.fillText("★",540,338);
  // textos
  x.textBaseline="alphabetic";
  x.fillStyle="#5ec8ff";x.font="bold 26px Trebuchet MS,Verdana,sans-serif";
  x.fillText("CENTRAL DE MISSÕES · CIÊNCIAS & BIOLOGIA",540,92);
  x.fillStyle="#ffd23f";x.font="bold 62px Trebuchet MS,Verdana,sans-serif";
  x.fillText(d.final?"MISSÃO COMPLETA!":"MÓDULO CONCLUÍDO!",540,560);
  x.fillStyle="#fff";x.font="bold 44px Trebuchet MS,Verdana,sans-serif";
  x.fillText(cortar(x,d.titulo,900),540,635);
  x.fillStyle="#cfc4ff";x.font="30px Trebuchet MS,Verdana,sans-serif";
  x.fillText(d.final?"Desafio final vencido":"Módulo "+(d.modulo||1)+" de "+(d.total||5),540,685);
  x.fillStyle="#5ef2a5";x.font="bold 36px Trebuchet MS,Verdana,sans-serif";
  x.fillText("Explorador: "+cortar(x,d.nome||"explorador",820),540,770);
  x.fillStyle="#ffd23f";x.font="46px Georgia,serif";
  x.fillText("★".repeat(d.estrelas||1)+"☆".repeat(3-(d.estrelas||1)),540,840);
  x.fillStyle="#fff";x.font="bold 32px Trebuchet MS,Verdana,sans-serif";
  x.fillText("⭐ "+(d.xp||0)+" XP acumulados",540,900);
  x.fillStyle="#cfc4ff";x.font="24px Trebuchet MS,Verdana,sans-serif";
  x.fillText("Assista os vídeos · Responda os quizzes · Explore!",540,990);
  return c.toDataURL("image/png");
 }
 const nome=d=>"badge-"+(d.final?"missao-completa":"modulo-"+(d.modulo||1))+".png";
 function baixar(d){
  const url=desenhar(d);if(!url)return;
  const a=document.createElement("a");a.href=url;a.download=nome(d);
  document.body.appendChild(a);a.click();a.remove();
 }
 function compartilhar(d){
  const url=desenhar(d);if(!url)return;
  if(!navigator.share||!navigator.canShare||typeof File==="undefined")return baixar(d);
  try{
   const bin=atob(url.split(",")[1]),bytes=new Uint8Array(bin.length);
   for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
   const arquivo=new File([bytes],nome(d),{type:"image/png"});
   if(!navigator.canShare({files:[arquivo]}))return baixar(d);
   navigator.share({files:[arquivo],title:"Minha conquista na Central de Missões",text:"Conquistei este badge na Central de Missões!"}).catch(()=>{});
  }catch(e){baixar(d)}
 }
 function adicionar(btn,d){
  btn("🏅 Baixar badge PNG",()=>baixar(d),"go");
  btn("📤 Compartilhar badge",()=>compartilhar(d),"");
 }
 function celebrar(btn,d){
  adicionar(btn,d);
  document.querySelectorAll(".badge-pop").forEach(p=>p.remove());
  const url=desenhar(d),pop=document.createElement("div");
  pop.className="badge-pop";pop.setAttribute("role","dialog");pop.setAttribute("aria-modal","true");
  pop.innerHTML=`<div class="bp-card"><button class="bp-fechar" aria-label="Fechar">✕</button><h2 class="bp-titulo">${d.final?"🏆 MISSÃO COMPLETA!":"🎉 MÓDULO CONCLUÍDO!"}</h2><p class="bp-sub"></p>${url?`<img class="bp-img" src="${url}" alt="Badge conquistado">`:`<div class="bp-medalha">★</div>`}<div class="bp-acoes"><button class="bp-baixar">🏅 Baixar badge PNG</button><button class="bp-compartilhar">📤 Compartilhar badge</button><button class="bp-continuar">➡️ Continuar aventura</button></div></div>`;
  pop.querySelector(".bp-sub").textContent="Parabéns, "+(d.nome||"explorador")+"! Você ganhou este badge.";
  const cores=["#ffd23f","#ff6ba9","#5ef2a5","#5ec8ff","#fff","#f08a24"];
  for(let i=0;i<70;i++){
   const c=document.createElement("i");c.className="bp-confete";
   c.style.left=(Math.random()*100)+"%";c.style.background=cores[i%cores.length];
   c.style.animationDuration=(2.2+Math.random()*2.4)+"s";c.style.animationDelay=(Math.random()*1.5)+"s";
   pop.appendChild(c);
  }
  for(let i=0;i<12;i++){
   const s=document.createElement("span");s.className="bp-brilho";s.textContent="✨";
   s.style.left=(5+Math.random()*90)+"%";s.style.top=(8+Math.random()*80)+"%";
   s.style.animationDelay=(Math.random()*1.2)+"s";pop.appendChild(s);
  }
  document.body.appendChild(pop);
  pop.querySelector(".bp-baixar").onclick=()=>baixar(d);
  pop.querySelector(".bp-compartilhar").onclick=()=>compartilhar(d);
  const tecla=e=>{if(e.key==="Escape")fechar()};
  const fechar=()=>{document.removeEventListener("keydown",tecla);pop.remove()};
  pop.querySelector(".bp-fechar").onclick=fechar;
  pop.querySelector(".bp-continuar").onclick=fechar;
  pop.addEventListener("click",e=>{if(e.target===pop)fechar()});
  document.addEventListener("keydown",tecla);
  if(window.SOM)SOM.fanfare();
 }
 window.BADGE={
  adicionar,celebrar
 };
})();
