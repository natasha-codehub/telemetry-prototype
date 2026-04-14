// Generate a 30-day fill history with slight random variance
function makeHistory(startFill, dailyUsage, maxCapacity) {
  const history = [];
  let fill = Math.min(startFill + dailyUsage * 30 / maxCapacity * 100, 95);
  for (let i = 0; i < 30; i++) {
    fill = Math.max(0, fill - (dailyUsage / maxCapacity) * 100 + (Math.random() - 0.5) * 2);
    history.push(Math.round(fill * 10) / 10);
  }
  return history;
}

// Forecast formula
export function computeDaysToEmpty(tank) {
  const { fillPercent, maxCapacity, dailyUsage, leadDays, dataRich } = tank;
  const rawDays = (fillPercent / 100 * maxCapacity) / dailyUsage;
  const buffer = dataRich ? 1.0 : 1.3;
  return Math.max(0, Math.round(((rawDays - leadDays) / buffer) * 10) / 10);
}

export function getStatusColor(days, leadDays) {
  if (days <= leadDays) return 'critical';
  if (days <= leadDays * 2.5) return 'warning';
  return 'ok';
}

const tanks = [
  {
    id: 'BC-1001',
    name: 'Amarillo North Station',
    station: 'Amarillo, TX',
    lat: 35.22,
    lng: -101.83,
    fillPercent: 72,
    maxCapacity: 5000,
    dailyUsage: 120,
    leadDays: 3,
    dataRich: true,
    weather: { condition: 'Clear', tempF: 78, windMph: 12 },
  },
  {
    id: 'BC-1002',
    name: 'Cleburne Yard',
    station: 'Cleburne, TX',
    lat: 32.35,
    lng: -97.39,
    fillPercent: 28,
    maxCapacity: 8000,
    dailyUsage: 310,
    leadDays: 4,
    dataRich: false,
    weather: { condition: 'Partly Cloudy', tempF: 82, windMph: 8 },
  },
  {
    id: 'BC-1003',
    name: 'Galveston Intermodal',
    station: 'Galveston, TX',
    lat: 29.3,
    lng: -94.8,
    fillPercent: 55,
    maxCapacity: 6000,
    dailyUsage: 180,
    leadDays: 2,
    dataRich: true,
    weather: { condition: 'Humid / Overcast', tempF: 88, windMph: 15 },
  },
  {
    id: 'BC-1004',
    name: 'Havre Sub North',
    station: 'Havre, MT',
    lat: 48.55,
    lng: -109.68,
    fillPercent: 18,
    maxCapacity: 10000,
    dailyUsage: 450,
    leadDays: 5,
    dataRich: false,
    weather: { condition: 'Windy / Cold', tempF: 34, windMph: 28 },
  },
  {
    id: 'BC-1005',
    name: 'Kansas City Hub',
    station: 'Kansas City, MO',
    lat: 39.1,
    lng: -94.58,
    fillPercent: 88,
    maxCapacity: 12000,
    dailyUsage: 390,
    leadDays: 3,
    dataRich: true,
    weather: { condition: 'Clear', tempF: 71, windMph: 10 },
  },
  {
    id: 'BC-1006',
    name: 'Barstow Desert Depot',
    station: 'Barstow, CA',
    lat: 34.9,
    lng: -117.02,
    fillPercent: 41,
    maxCapacity: 7500,
    dailyUsage: 260,
    leadDays: 4,
    dataRich: true,
    weather: { condition: 'Hot / Sunny', tempF: 102, windMph: 6 },
  },
  {
    id: 'BC-1007',
    name: 'Spokane Gateway',
    station: 'Spokane, WA',
    lat: 47.66,
    lng: -117.43,
    fillPercent: 63,
    maxCapacity: 9000,
    dailyUsage: 300,
    leadDays: 3,
    dataRich: true,
    weather: { condition: 'Rainy', tempF: 52, windMph: 14 },
  },
  {
    id: 'BC-1008',
    name: 'Alliance Yard',
    station: 'Alliance, NE',
    lat: 42.1,
    lng: -102.87,
    fillPercent: 9,
    maxCapacity: 6500,
    dailyUsage: 220,
    leadDays: 3,
    dataRich: false,
    weather: { condition: 'Cloudy', tempF: 59, windMph: 18 },
  },
];

// Attach history and computed status
tanks.forEach(t => {
  t.history = makeHistory(t.fillPercent, t.dailyUsage, t.maxCapacity);
  const days = computeDaysToEmpty(t);
  t.status = getStatusColor(days, t.leadDays);
});

export default tanks;
