const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;
const quotesFile = path.join(__dirname, 'quotes.txt');

app.get('/quote', async (req, res) => {
  try {
    const data = await fs.readFile(quotesFile, 'utf8');
    const quotes = data.split('\n').map(q => q.trim()).filter(Boolean);
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(randomQuote);
  } catch (error) {
    res.status(500).send('Error reading quotes');
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
