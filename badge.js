/* Badge compartilhável: desenha um PNG 1080x1080 no navegador, sem dependências externas. */
(function(){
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
 window.BADGE={
  adicionar(btn,d){
   btn("🏅 Baixar badge PNG",()=>baixar(d),"go");
   btn("📤 Compartilhar badge",()=>compartilhar(d),"");
  }
 };
})();
