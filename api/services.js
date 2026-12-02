const { company, services, pricing } = require('../lib/data');
const { sendJson, methodNotAllowed } = require('../lib/http');

// GET /api/services – cégadatok, szolgáltatások és árak
module.exports = (req, res) => {
  if (req.method !== 'GET') return methodNotAllowed(res, ['GET']);
  sendJson(res, 200, { ok: true, company, services, pricing });
};
