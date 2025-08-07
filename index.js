import fs from 'fs/promises';
import path from 'path';

export default async function handler(req, res) {
  try {
    const quotesPath = path.join(process.cwd(), 'quotes.txt');
    const data = await fs.readFile(quotesPath, 'utf8');
    const quotes = data.split('\n').map(q => q.trim()).filter(Boolean);
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.status(200).send(randomQuote);
  } catch (error) {
    console.error('Error reading quotes:', error);
    res.status(500).send('Error reading quotes');
  }
}
