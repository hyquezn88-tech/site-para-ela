# Site para ela 🤍

Site romântico com 4 páginas e backend Express.

## Requisitos
- Node.js 18 ou mais recente
- Internet para carregar fontes e o player Spotify

## Como iniciar
1. Extraia o ZIP.
2. Abra a pasta `site_para_ela` no terminal.
3. Rode `npm install`.
4. Rode `npm start`.
5. Acesse `http://localhost:3000`.

## Páginas
- `/` Início + contador desde 23/11/2026
- `/memorias` Galeria de fotos com lightbox
- `/playlist` Player Spotify embutido
- `/carta` Carta com animação de abertura

## API
- `GET /api/site-data` entrega data inicial, playlist e fotos.
- `GET /api/health` verifica o backend.

Para colocar online, publique como app Node/Express em uma plataforma que suporte backend. O frontend e API são servidos pelo mesmo servidor.
