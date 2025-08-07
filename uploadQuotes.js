const axios = require('axios');
const fs = require('fs');
const path = require('path');

const token = '9fca88a91158299a'; // Replace with your actual token
const quotesFile = path.join(__dirname, 'quotes.txt');

async function uploadQuotes() {
  let quotes;

  try {
    const fileContent = fs.readFileSync(quotesFile, 'utf-8');
    quotes = fileContent
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);
  } catch (err) {
    console.error('Failed to read quotes file:', err.message);
    return;
  }

  for (const quote of quotes) {
    const encodedQuote = encodeURIComponent(quote);
    const url = `https://twitch.center/customapi/addquote?token=${token}&data=${encodedQuote}`;

    try {
      const res = await axios.get(url);
      console.log(`Added: ${quote}`);
    } catch (error) {
      console.error(`Failed to add: ${quote}`, error.message);
    }
  }
}

uploadQuotes();
