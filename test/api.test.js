// Egyszerű API teszt: npm test
const assert = require('assert');
const server = require('../server');

const port = 3999;
const base = `http://localhost:${port}`;
const post = (url, body) =>
  fetch(base + url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

server.listen(port, async () => {
  try {
    let r = await fetch(base + '/api/services');
    let j = await r.json();
    assert.strictEqual(r.status, 200);
    assert.ok(j.services.length >= 2);

    r = await post('/api/quote', { lawnArea: 400, hedgeLength: 20, hedgeHeight: 'mid', waste: true, frequency: 'biweekly' });
    j = await r.json();
    assert.strictEqual(r.status, 200);
    assert.ok(j.total > 0 && j.discount > 0);

    r = await post('/api/quote', {});
    assert.strictEqual(r.status, 400);

    r = await post('/api/contact', { name: 'Teszt Elek', email: 'teszt@pelda.hu', service: 'funyiras', message: 'Kb. 300 m2 fű' });
    assert.strictEqual(r.status, 200);

    r = await post('/api/contact', { name: '', email: 'rossz', service: 'x', message: '' });
    j = await r.json();
    assert.strictEqual(r.status, 400);
    assert.ok(j.errors.email && j.errors.name);

    r = await fetch(base + '/');
    assert.strictEqual(r.status, 200);

    console.log('✔ Minden API teszt sikeres');
  } catch (e) {
    console.error('✘ Teszt hiba:', e.message);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
