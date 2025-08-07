const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const quotesFile = path.join(__dirname, 'quotes.txt');

app.get('/quote', (req, res) => {
  fs.readFile(quotesFile, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error reading quotes');

    const quotes = data.split('\n').filter(Boolean);
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    res.send(randomQuote);
  });
});

app.get('/', (req, res) => {
  res.send('Quote API is live!');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
