import fs from 'fs/promises';
import path from 'path';

let cachedQuotes = null;

export default async function handler(req, res) {
  try {
    // Load quotes file only once and cache it in memory
    if (!cachedQuotes) {
      const quotesPath = path.join(process.cwd(), 'quotes.txt');
      const data = await fs.readFile(quotesPath, 'utf8');
      cachedQuotes = data.split('\n').map(q => q.trim()).filter(Boolean);
      if (cachedQuotes.length === 0) {
        throw new Error('Quotes file is empty');
      }
    }

    // Pick a random quote from cache
    const randomQuote = cachedQuotes[Math.floor(Math.random() * cachedQuotes.length)];

    // Respond with plain text
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.status(200).send(randomQuote);
  } catch (error) {
    console.error('Error reading quotes:', error);

    // Send fallback message instead of error
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.status(200).send('No quotes available right now, try again soon!');
  }
}
