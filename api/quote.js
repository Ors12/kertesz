const { calculateQuote } = require('../lib/quote');
const { readBody, sendJson, methodNotAllowed } = require('../lib/http');

// POST /api/quote – tájékoztató árajánlat számítása
module.exports = async (req, res) => {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const body = await readBody(req);
  const result = calculateQuote(body);
  sendJson(res, result.ok ? 200 : 400, result);
};
