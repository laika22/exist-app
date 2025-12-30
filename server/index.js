const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 4000;

const cors = require('cors');
app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('Serveur OK ✔️');
});

app.post('/api/submit', (req, res) => {
  const data = req.body;
  console.log("Données reçues :", data);

  // Ici tu peux sauvegarder dans une DB ou juste renvoyer un message
  res.json({ success: true, id: Date.now(), data });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});


