const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.staticpath.path.join(__dirname, "index.html")

const startDate = '2026-11-23T00:00:00-03:00';
const playlist = 'https://open.spotify.com/playlist/4vjjzSmdD07Y1sfWsK6w8C?si=73845ae79b6e4abd&pt=37b2a38070469042fe8bdd1d0ac4f3de';

app.get('/api/site-data', (_req, res) => {
  res.json({
    title: 'Um cantinho pra vc',
    startDate,
    playlist,
    photos: ['/assets/foto1.jpg', '/assets/foto2.jpg', '/assets/foto3.jpg']
  });
});
app.get('/api/health', (_req, res) => res.json({ ok: true, message: 'Backend funcionando!' }));
app.get('/', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/memorias', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'memorias.html')));
app.get('/playlist', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'playlist.html')));
app.get('/carta', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'carta.html')));
app.listen(PORT, () => console.log(`Site no ar: http://localhost:${PORT}`));
