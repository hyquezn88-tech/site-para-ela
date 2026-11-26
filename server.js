const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

const startDate = '2026-11-23T00:00:00-03:00';

const playlist = 'https://open.spotify.com/playlist/4vjjzSmdD07Y1sfWsK6w8C?si=73845ae79b6e4abd&pt=37b2a38070469042fe8bdd1d0ac4f3de';

app.get('/api/site-data', (_req, res) => {
  res.json({
    title: 'Um cantinho pra vc',
    startDate,
    playlist,
    photos: ['/foto1.jpg', '/foto2.jpg', '/foto3.jpg']
  });
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    message: 'Backend funcionando!'
  });
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/memorias', (_req, res) => {
  res.sendFile(path.join(__dirname, 'memorias.html'));
});

app.get('/playlist', (_req, res) => {
  res.sendFile(path.join(__dirname, 'playlist.html'));
});

app.get('/carta', (_req, res) => {
  res.sendFile(path.join(__dirname, 'carta.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Site no ar na porta ${PORT}`);
});
