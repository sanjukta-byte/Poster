// Simple Node.js Express server to serve the event poster
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'club-event-poster.html'));
});

app.listen(PORT, () => {
  console.log(`Club Event Poster running at http://localhost:${PORT}`);
});
