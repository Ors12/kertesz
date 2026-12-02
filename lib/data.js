// Szolgáltatások és árak – itt egy helyen átírhatók.
// Minden ár bruttó, forintban, tájékoztató jellegű.

const company = {
  name: 'ZöldVonal Kert',
  tagline: 'Fűvágás és sövénynyírás',
  phone: '+36 30 123 4567',
  email: 'info@zoldvonalkert.hu',
  area: 'Budapest és környéke',
  hours: 'H–Szo: 7:00–19:00'
};

const services = [
  {
    id: 'funyiras',
    icon: 'bi-flower1',
    title: 'Fűnyírás',
    short: 'Egyenletes, rendezett gyep – fűgyűjtéssel, szegélyvágással.',
    features: ['Fűgyűjtés és szegélyvágás', 'Kis kertektől nagy telkekig', 'Egyszeri vagy rendszeres'],
    priceFrom: 9000,
    unit: 'alkalom'
  },
  {
    id: 'sovenynyiras',
    icon: 'bi-scissors',
    title: 'Sövénynyírás',
    short: 'Szép, egyenes formára nyírt sövény, bármilyen magasságban.',
    features: ['Oldal- és tetőnyírás', 'Formára vágás', 'Magas sövény is'],
    priceFrom: 700,
    unit: 'folyóméter'
  },
  {
    id: 'elszallitas',
    icon: 'bi-truck',
    title: 'Zöldhulladék elszállítás',
    short: 'A levágott füvet és ágakat elvisszük, tisztán hagyjuk a kertet.',
    features: ['Összegyűjtés', 'Elszállítás', 'Takarítás munka után'],
    priceFrom: 6000,
    unit: 'alkalom'
  }
];

// Az árkalkulátor szorzói
const pricing = {
  lawnPerM2: 45,            // Ft / m²
  lawnMinimum: 9000,        // minimum díj fűnyírásra
  tallGrassMultiplier: 1.5, // elhanyagolt, magas fű
  hedgePerMeter: {          // Ft / folyóméter magasság szerint
    low: 700,               // 1,5 m alatt
    mid: 1100,              // 1,5–2,5 m
    high: 1600              // 2,5 m felett
  },
  hedgeMinimum: 8000,
  wasteRemoval: 6000,
  frequencyDiscount: {      // rendszeres megrendelés kedvezménye
    once: 0,
    biweekly: 0.10,
    weekly: 0.15
  }
};

module.exports = { company, services, pricing };
