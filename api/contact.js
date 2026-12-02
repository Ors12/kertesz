const { readBody, sendJson, methodNotAllowed } = require('../lib/http');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s\-/()]{6,19}$/;
const SERVICES = ['funyiras', 'sovenynyiras', 'mindketto', 'egyeb'];

const clean = (v, max = 500) => String(v ?? '').trim().slice(0, max);

function validate(body) {
  const data = {
    name: clean(body.name, 80),
    email: clean(body.email, 120),
    phone: clean(body.phone, 20),
    address: clean(body.address, 150),
    service: clean(body.service, 20),
    message: clean(body.message, 1500)
  };
  const errors = {};
  if (data.name.length < 2) errors.name = 'Add meg a neved.';
  if (!EMAIL_RE.test(data.email)) errors.email = 'Érvényes e-mail címet adj meg.';
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = 'Érvénytelen telefonszám.';
  if (!SERVICES.includes(data.service)) errors.service = 'Válassz szolgáltatást.';
  if (data.message.length < 5) errors.message = 'Írj pár szót a munkáról.';
  return { data, errors };
}

// POST /api/contact – ajánlatkérés / kapcsolatfelvétel
module.exports = async (req, res) => {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  const body = await readBody(req);

  // Spam csapda: az emberek nem töltik ki a rejtett "website" mezőt
  if (body.website) return sendJson(res, 200, { ok: true, message: 'Köszönjük!' });

  const { data, errors } = validate(body);
  if (Object.keys(errors).length) {
    return sendJson(res, 400, { ok: false, errors });
  }

  // Az üzenet a szerver naplójába kerül (Vercel → Logs).
  // E-mail küldéshez ide köthető be pl. Resend vagy Nodemailer.
  console.log('[ÚJ AJÁNLATKÉRÉS]', JSON.stringify({ ...data, receivedAt: new Date().toISOString() }));

  sendJson(res, 200, {
    ok: true,
    message: `Köszönjük, ${data.name.split(' ')[0]}! Hamarosan jelentkezünk az ajánlattal.`
  });
};
