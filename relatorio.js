/* Relatório de erros: gera PDF para download e versão para impressão. Sem dependências externas. */
(function(){
 const CHAVES=[
  ["missao_2ano","Biologia 2º ano"],["missao_6ano","Ciências 6º ano"],
  ["missao_7ano","Ciências 7º ano"],["missao_9ano","Ciências 9º ano"],
  ["missaoVida1","Vida 1º ano"],["missaoCiencias8","Ciências 8º ano"]
 ];
 const esc=s=>String(s).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)");
 const wrap=(text,max)=>{
  const words=String(text).split(/\s+/),out=[];let cur="";
  words.forEach(w=>{
   if(!cur){cur=w;return}
   if((cur+" "+w).length<=max)cur+=" "+w;else{out.push(cur);cur=w}
  });
  if(cur)out.push(cur);
  return out.length?out:[""];
 };
 function dados(){
  const d={nome:"",xp:0,done:0,best:0,linhas:[],totalErros:0};
  CHAVES.forEach(([k,nome])=>{
   let s;try{s=JSON.parse(localStorage.getItem(k))}catch(e){}
   if(!s)return;
   if(!d.nome&&s.nome)d.nome=s.nome;
   d.xp+=s.xp||0;d.done+=(s.done||[]).length;d.best=Math.max(d.best,s.best||0);
   const erros=s.erros||{};
   Object.keys(erros).forEach(q=>{
    const e=erros[q],n=typeof e==="number"?e:(e&&e.n)||0,certa=(e&&e.certa)||"";
    if(n>0){d.linhas.push({missao:nome,q,n,certa});d.totalErros+=n}
   });
  });
  d.linhas.sort((a,b)=>b.n-a.n||a.q.localeCompare(b.q));
  return d;
 }
 function linhasRelatorio(d){
  const r=[];const add=(text,size,bold,gap)=>r.push({text:String(text),size:size||11,bold:!!bold,gap:gap||0});
  add("RELATORIO DE ERROS - CENTRAL DE MISSOES",16,true,6);
  add("Aluno: "+(d.nome||"nao informado"),12,true,2);
  add("Gerado em: "+new Date().toLocaleString("pt-BR"),9,false,8);
  add("RESUMO",13,true,3);
  add("Total de erros registrados: "+d.totalErros,11,false,1);
  add("Questoes que exigiram revisao: "+d.linhas.length,11,false,1);
  add("Missoes concluidas: "+d.done+" de 6",11,false,1);
  add("XP acumulado: "+d.xp+"  |  Recorde no chefao: "+d.best+"/10",11,false,8);
  add("QUESTOES COM DIFICULDADE (mais erros primeiro)",13,true,4);
  if(!d.linhas.length)add("Nenhum erro registrado ate agora. Parabens!",11,false,8);
  else d.linhas.forEach((x,k)=>{
   add((k+1)+". ["+x.missao+"] "+x.q,10,false,1);
   add("   Errou "+x.n+" vez(es). Resposta correta: "+(x.certa||"ver videoaula"),9,false,4);
  });
  add("---",9,false,4);
  add("Dica: revise os capitulos e videoaulas das questoes acima.",9,false,0);
  return r;
 }
 function makePDF(rows){
  const W=595,H=842,ML=50,MR=50,MT=800,MB=50;
  const pages=[];let cmds=[],y=MT;
  const nova=()=>{pages.push(cmds);cmds=[];y=MT};
  rows.forEach(r=>{
   const max=Math.floor((W-ML-MR)/(r.size*0.5));
   wrap(r.text,max).forEach(ln=>{
    if(y<MB)nova();
    cmds.push("BT /"+(r.bold?"F2":"F1")+" "+r.size+" Tf "+ML+" "+y+" Td ("+esc(ln)+") Tj ET");
    y-=r.size*1.45;
   });
   y-=r.gap;
  });
  pages.push(cmds);
  const objs=[];const add=o=>{objs.push(o);return objs.length};
  const cat=add(null),pgs=add(null);
  const f1=add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  const f2=add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  const kids=[];
  pages.forEach(c=>{
   const content=c.join("\n");
   const co=add("<< /Length "+content.length+" >>\nstream\n"+content+"\nendstream");
   const po=add("<< /Type /Page /Parent "+pgs+" 0 R /MediaBox [0 0 "+W+" "+H+"] /Resources << /Font << /F1 "+f1+" 0 R /F2 "+f2+" 0 R >> >> /Contents "+co+" 0 R >>");
   kids.push(po+" 0 R");
  });
  objs[pgs-1]="<< /Type /Pages /Kids ["+kids.join(" ")+"] /Count "+kids.length+" >>";
  objs[cat-1]="<< /Type /Catalog /Pages "+pgs+" 0 R >>";
  let pdf="%PDF-1.4\n";const off=[0];
  objs.forEach((o,i)=>{off.push(pdf.length);pdf+=(i+1)+" 0 obj\n"+o+"\nendobj\n"});
  const x=pdf.length;
  pdf+="xref\n0 "+(objs.length+1)+"\n0000000000 65535 f \n";
  for(let i=1;i<=objs.length;i++)pdf+=String(off[i]).padStart(10,"0")+" 00000 n \n";
  pdf+="trailer\n<< /Size "+(objs.length+1)+" /Root "+cat+" 0 R >>\nstartxref\n"+x+"\n%%EOF";
  const bytes=new Uint8Array(pdf.length);
  for(let i=0;i<pdf.length;i++)bytes[i]=pdf.charCodeAt(i)&255;
  return bytes;
 }
 function htmlRelatorio(d){
  const escH=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const itens=d.linhas.length?d.linhas.map((x,k)=>`<tr><td>${k+1}</td><td>${escH(x.missao)}</td><td>${escH(x.q)}</td><td>${x.n}</td><td>${escH(x.certa||"ver videoaula")}</td></tr>`).join(""):'<tr><td colspan="5">Nenhum erro registrado. Parabéns!</td></tr>';
  return `<!doctype html><html lang="pt-br"><head><meta charset="utf-8"><title>Relatório de erros</title><style>
  body{font:14px Arial,sans-serif;color:#111;margin:32px}h1{font-size:20px}h2{font-size:15px;margin-top:24px}
  table{border-collapse:collapse;width:100%;font-size:12px}th,td{border:1px solid #999;padding:6px;text-align:left;vertical-align:top}
  th{background:#eee}small{color:#555}@media print{body{margin:16mm}}
  </style></head><body><h1>Relatório de erros — Central de Missões</h1>
  <p><b>Aluno:</b> ${escH(d.nome||"não informado")} &nbsp; <small>Gerado em ${escH(new Date().toLocaleString("pt-BR"))}</small></p>
  <h2>Resumo</h2><p>Total de erros: <b>${d.totalErros}</b> · Questões com erro: <b>${d.linhas.length}</b> · Missões concluídas: <b>${d.done}/6</b> · XP: <b>${d.xp}</b> · Recorde no chefão: <b>${d.best}/10</b></p>
  <h2>Questões com dificuldade</h2><table><thead><tr><th>#</th><th>Missão</th><th>Questão</th><th>Erros</th><th>Resposta correta</th></tr></thead><tbody>${itens}</tbody></table>
  <p><small>Dica: revise os capítulos e videoaulas das questões acima.</small></p></body></html>`;
 }
 function download(){
  const bytes=makePDF(linhasRelatorio(dados()));
  const url=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"}));
  const a=document.createElement("a");a.href=url;a.download="relatorio-de-erros.pdf";
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 function imprimir(){
  const f=document.createElement("iframe");
  f.style.cssText="position:fixed;width:0;height:0;border:0;left:-9999px";
  document.body.appendChild(f);
  f.contentDocument.open();f.contentDocument.write(htmlRelatorio(dados()));f.contentDocument.close();
  f.contentWindow.focus();f.contentWindow.print();
  setTimeout(()=>f.remove(),60000);
 }
 window.RELATORIO={
  adicionar(btn){
   btn("📄 Baixar relatório PDF",download,"");
   btn("🖨️ Imprimir relatório",imprimir,"");
  }
 };
})();
