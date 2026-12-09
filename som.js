/* Sons do quiz: acerto e erro gerados com Web Audio, sem arquivos externos. */
(function(){
 const CHAVE="central-som";
 let ligado=true;
 try{const v=localStorage.getItem(CHAVE);if(v!==null)ligado=v==="1"}catch(e){}
 const css=document.createElement("style");
 css.textContent=".quiz-topo .som-btn{width:auto;margin:0;padding:6px 10px;border-radius:999px;font-size:.75rem;box-shadow:none;background:rgba(255,255,255,.15);color:#fff;border:1px solid rgba(255,255,255,.35)}.quiz-topo .som-btn:active{transform:none;box-shadow:none}";
 document.head.appendChild(css);
 let ctx=null;
 function contexto(){
  if(!ctx){
   const A=window.AudioContext||window.webkitAudioContext;
   if(!A)return null;
   try{ctx=new A()}catch(e){return null}
  }
  if(ctx.state==="suspended")ctx.resume().catch(()=>{});
  return ctx;
 }
 function nota(c,freq,inicio,dur,tipo,vol){
  const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+inicio;
  o.type=tipo;o.frequency.setValueAtTime(freq,t);
  g.gain.setValueAtTime(0.0001,t);
  g.gain.exponentialRampToValueAtTime(vol,t+0.015);
  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g);g.connect(c.destination);
  o.start(t);o.stop(t+dur+0.02);
 }
 function tocar(ok){
  if(!ligado)return;
  const c=contexto();if(!c)return;
  if(ok){
   nota(c,523.25,0,.16,"triangle",.16);
   nota(c,659.25,.10,.18,"triangle",.16);
   nota(c,783.99,.20,.30,"triangle",.18);
  }else{
   nota(c,311.13,0,.18,"sine",.15);
   nota(c,233.08,.14,.30,"sine",.15);
  }
 }
 function fanfare(){
  if(!ligado)return;
  const c=contexto();if(!c)return;
  [[523.25,0],[659.25,.09],[783.99,.18],[1046.5,.28]].forEach(n=>nota(c,n[0],n[1],.35,"triangle",.16));
  [523.25,783.99,1046.5].forEach(f=>nota(c,f,.40,.55,"sine",.11));
  nota(c,1567.98,.52,.35,"sine",.07);
 }
 function alternar(btn){
  ligado=!ligado;
  try{localStorage.setItem(CHAVE,ligado?"1":"0")}catch(e){}
  if(btn)btn.textContent=ligado?"🔊 Som ligado":"🔇 Som desligado";
 }
 window.SOM={
  tocar,fanfare,alternar,
  botao(){return `<button type="button" class="som-btn" onclick="SOM.alternar(this)" title="Ligar ou desligar os sons do quiz">${ligado?"🔊 Som ligado":"🔇 Som desligado"}</button>`}
 };
})();
