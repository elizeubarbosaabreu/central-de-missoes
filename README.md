# 🚀 Central de Missões

Site educativo com 6 missões de Biologia e Ciências (1º, 2º, 6º, 7º, 8º e 9º ano), com vídeos incorporados e quizzes interativos.

**Professor:** Elizeu Barbosa Abreu · Escola Est. de Ensino Fundamental e Médio Prof. Paulo Freire · Governo do Estado de Rondônia

## Como usar

- **Online (Vercel/GitHub Pages):** abra o site e clique nas missões. Os vídeos tocam dentro da página.
- **No computador:** execute `./abrir.sh`. Ele inicia um servidor local e abre `http://localhost:8000/index.html`. Isso é necessário porque o YouTube bloqueia o player quando a página é aberta direto do disco (`file://`, erro 153). Abrindo direto do disco, cada vídeo mostra a capa clicável.
- **Sons do quiz:** acerto e erro têm feedback sonoro gerado no navegador. Use **🔊 Som ligado / 🔇 Som desligado** no topo da pergunta para silenciar (preferência salva).
- **Popup de conquista:** ao ganhar o badge, abre uma comemoração animada (confete, brilhos e fanfarra) com botões para baixar/compartilhar; feche com **➡️ Continuar aventura**, **✕**, `Esc` ou clicando fora.
- **Badges:** ao vencer cada módulo, use **🏅 Baixar badge PNG** (imagem quadrada 1080×1080) ou **📤 Compartilhar badge** (quando o navegador oferecer compartilhamento de arquivos). O badge traz o nome do aluno, o módulo, as estrelas e o XP.
- **Relatório:** cada erro é contabilizado por questão e salvo no navegador. O relatório aparece **somente ao fim da missão**, na tela do chefão: **📄 Baixar relatório PDF** ou **🖨️ Imprimir relatório**. O PDF reúne aluno, total de erros, missões, XP e a lista de questões com mais erros e suas respostas corretas.

## Estrutura

- `index.html` — página inicial com as 6 missões
- `missao_*.html` — páginas das missões (progresso salvo no `localStorage`)
- `aventura.js` — história, capítulos explicativos e links de cada missão
- `relatorio.js` — registra os erros por questão e gera o relatório em PDF (download) ou para impressão
- `badge.js` — desenha o badge PNG compartilhável de cada módulo e da missão completa
- `som.js` — sons de acerto/erro do quiz e botão para silenciar
- `images/` — foto do professor e logos da escola e do estado
- `abrir.sh` — iniciador do servidor local

## Publicação

Site estático: basta publicar a raiz do repositório (sem build).
