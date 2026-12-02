const { pricing } = require('./data');

const roundTo = (value, step = 500) => Math.round(value / step) * step;

const toNumber = (value) => {
  const n = Number(String(value ?? '').replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/**
 * Tájékoztató ár számítása.
 * @param {object} input { lawnArea, tallGrass, hedgeLength, hedgeHeight, waste, frequency }
 */
function calculateQuote(input = {}) {
  const lawnArea = Math.min(toNumber(input.lawnArea), 50000);
  const hedgeLength = Math.min(toNumber(input.hedgeLength), 2000);
  const hedgeHeight = ['low', 'mid', 'high'].includes(input.hedgeHeight) ? input.hedgeHeight : 'low';
  const frequency = ['once', 'biweekly', 'weekly'].includes(input.frequency) ? input.frequency : 'once';
  const tallGrass = input.tallGrass === true || input.tallGrass === 'true';
  const waste = input.waste === true || input.waste === 'true';

  const errors = [];
  if (!lawnArea && !hedgeLength) {
    errors.push('Adj meg legalább a fűfelületet vagy a sövény hosszát.');
  }
  if (errors.length) return { ok: false, errors };

  const items = [];

  if (lawnArea) {
    let lawn = lawnArea * pricing.lawnPerM2;
    if (tallGrass) lawn *= pricing.tallGrassMultiplier;
    lawn = Math.max(lawn, pricing.lawnMinimum);
    items.push({ label: `Fűnyírás (${lawnArea} m²${tallGrass ? ', magas fű' : ''})`, amount: roundTo(lawn) });
  }

  if (hedgeLength) {
    const hedge = Math.max(hedgeLength * pricing.hedgePerMeter[hedgeHeight], pricing.hedgeMinimum);
    const heightLabel = { low: '1,5 m alatt', mid: '1,5–2,5 m', high: '2,5 m felett' }[hedgeHeight];
    items.push({ label: `Sövénynyírás (${hedgeLength} fm, ${heightLabel})`, amount: roundTo(hedge) });
  }

  if (waste) {
    items.push({ label: 'Zöldhulladék elszállítás', amount: pricing.wasteRemoval });
  }

  const subtotal = items.reduce((sum, i) => sum + i.amount, 0);
  const discountRate = pricing.frequencyDiscount[frequency];
  const discount = roundTo(subtotal * discountRate);
  const total = subtotal - discount;

  return {
    ok: true,
    items,
    subtotal,
    discount,
    discountRate,
    frequency,
    total,
    note: 'Tájékoztató ár. A pontos árat helyszíni felmérés vagy fotók alapján adjuk meg.'
  };
}

module.exports = { calculateQuote };
