# 🚀 Central de Missões

Site educativo com 6 missões de Biologia e Ciências (1º, 2º, 6º, 7º, 8º e 9º ano), com vídeos incorporados e quizzes interativos.

**Professor:** Elizeu Barbosa Abreu · Escola Est. de Ensino Fundamental e Médio Prof. Paulo Freire · Governo do Estado de Rondônia

## Como usar

- **Online (Vercel/GitHub Pages):** abra o site e clique nas missões. Os vídeos tocam dentro da página.
- **No computador:** execute `./abrir.sh`. Ele inicia um servidor local e abre `http://localhost:8000/index.html`. Isso é necessário porque o YouTube bloqueia o player quando a página é aberta direto do disco (`file://`, erro 153). Abrindo direto do disco, cada vídeo mostra a capa clicável.

## Estrutura

- `index.html` — página inicial com as 6 missões
- `missao_*.html` — páginas das missões (progresso salvo no `localStorage`)
- `aventura.js` — história, capítulos explicativos e links de cada missão
- `images/` — foto do professor e logos da escola e do estado
- `abrir.sh` — iniciador do servidor local

## Publicação

Site estático: basta publicar a raiz do repositório (sem build).
