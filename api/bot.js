const bot = require('../bot');

module.exports = async (req, res) => {
  try {
    const { secret } = req.query;
    
    // Webhook setup via GET
    if (req.method === 'GET') {
      if (secret !== 'panzz_secret_123') {
        return res.status(403).send('Forbidden');
      }
      const host = req.headers.host;
      const url = `https://${host}/api/bot?secret=${secret}`;
      await bot.telegram.setWebhook(url);
      return res.status(200).send(`Webhook set to: ${url}`);
    }

    // Handle updates via POST
    if (req.method === 'POST') {
      if (secret !== 'panzz_secret_123') {
        return res.status(403).send('Forbidden');
      }
      await bot.handleUpdate(req.body);
      return res.status(200).send('OK');
    }

    res.status(405).send('Method Not Allowed');
  } catch (err) {
    console.error('Vercel Bot Error:', err);
    res.status(200).send('OK'); // Always return 200 to Telegram
  }
};
