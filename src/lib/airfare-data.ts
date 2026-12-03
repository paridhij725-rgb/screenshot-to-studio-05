export const metrics = {
  averageFare: 4850,
  priceIndex: 108.5,
  percentageChange: 3.2,
  routes: 120,
  alerts: 8,
  highestAverageFare: 6750,
  lowestAverageFare: 3600,
};

export const cities = ['Delhi', 'Mumbai', 'Bhopal', 'Bengaluru', 'Goa', 'Chennai', 'Hyderabad', 'Kolkata'];

export const flights = [
  { id: '6E 204', airline: 'IndiGo', from: 'Delhi', to: 'Mumbai', fare: 4850, change: 3.2, departure: '06:15', arrival: '08:25', duration: '2h 10m' },
  { id: 'AI 865', airline: 'Air India', from: 'Delhi', to: 'Mumbai', fare: 5320, change: 2.4, departure: '09:00', arrival: '11:15', duration: '2h 15m' },
  { id: '6E 2186', airline: 'IndiGo', from: 'Bhopal', to: 'Delhi', fare: 3600, change: -4.8, departure: '08:40', arrival: '10:05', duration: '1h 25m' },
  { id: 'QP 1340', airline: 'Akasa Air', from: 'Mumbai', to: 'Bengaluru', fare: 4200, change: -2.1, departure: '12:20', arrival: '14:05', duration: '1h 45m' },
  { id: 'SG 8151', airline: 'SpiceJet', from: 'Delhi', to: 'Goa', fare: 6750, change: 8.5, departure: '15:30', arrival: '18:10', duration: '2h 40m' },
  { id: 'AI 570', airline: 'Air India', from: 'Chennai', to: 'Mumbai', fare: 5100, change: 1.2, departure: '07:15', arrival: '09:20', duration: '2h 05m' },
  { id: '6E 617', airline: 'IndiGo', from: 'Hyderabad', to: 'Delhi', fare: 4600, change: -1.3, departure: '10:10', arrival: '12:25', duration: '2h 15m' },
  { id: 'AI 763', airline: 'Air India', from: 'Kolkata', to: 'Delhi', fare: 5800, change: 2.8, departure: '16:10', arrival: '18:35', duration: '2h 25m' },
];

export type Flight = (typeof flights)[number];
export const popularRoutes = [flights[0], flights[2], flights[3], flights[4]].filter((flight) => flight !== undefined);

export const trend = [
  { day: 'Mon', fare: 4400, previous: 4200 },
  { day: 'Tue', fare: 4650, previous: 4380 },
  { day: 'Wed', fare: 4520, previous: 4300 },
  { day: 'Thu', fare: 4900, previous: 4550 },
  { day: 'Fri', fare: 4780, previous: 4460 },
  { day: 'Sat', fare: 5150, previous: 4700 },
  { day: 'Sun', fare: 4850, previous: 4580 },
];

export const weeklyTrend = [
  { week: 'Week 1', fare: 4380, previous: 4210 },
  { week: 'Week 2', fare: 4520, previous: 4340 },
  { week: 'Week 3', fare: 4460, previous: 4290 },
  { week: 'Week 4', fare: 4710, previous: 4480 },
  { week: 'Week 5', fare: 4650, previous: 4420 },
  { week: 'Week 6', fare: 4790, previous: 4510 },
  { week: 'Week 7', fare: 4920, previous: 4630 },
  { week: 'Week 8', fare: 4850, previous: 4580 },
];

export const monthlyAirfare = [
  { month: 'Jan', fare: 4470, previous: 4200 },
  { month: 'Feb', fare: 4520, previous: 4310 },
  { month: 'Mar', fare: 4680, previous: 4380 },
  { month: 'Apr', fare: 4590, previous: 4420 },
  { month: 'May', fare: 4760, previous: 4490 },
  { month: 'Jun', fare: 4620, previous: 4370 },
  { month: 'Jul', fare: 4550, previous: 4410 },
  { month: 'Aug', fare: 4710, previous: 4460 },
  { month: 'Sep', fare: 4640, previous: 4520 },
  { month: 'Oct', fare: 4920, previous: 4650 },
  { month: 'Nov', fare: 4780, previous: 4510 },
  { month: 'Dec', fare: 4850, previous: 4580 },
];

export const indexBaseFare = 4470;
export const monthlyIndex = monthlyAirfare.map((item) => ({
  month: item.month,
  index: Number(((item.fare / indexBaseFare) * 100).toFixed(1)),
  previous: Number(((item.previous / indexBaseFare) * 100).toFixed(1)),
}));

export const routeComparison = Array.from(
  flights.reduce((routes, flight) => {
    const key = `${flight.from} → ${flight.to}`;
    const current = routes.get(key) ?? { route: key, total: 0, count: 0, change: 0 };
    routes.set(key, { route: key, total: current.total + flight.fare, count: current.count + 1, change: current.change + flight.change });
    return routes;
  }, new Map<string, { route: string; total: number; count: number; change: number }>()).values(),
).map((item) => ({
  route: item.route,
  fare: Math.round(item.total / item.count),
  change: Number((item.change / item.count).toFixed(1)),
}));

export const airlineComparison = ['IndiGo', 'Air India', 'Akasa Air', 'SpiceJet'].map((airline) => {
  const airlineFlights = flights.filter((flight) => flight.airline === airline);
  const fare = Math.round(airlineFlights.reduce((sum, flight) => sum + flight.fare, 0) / airlineFlights.length);
  const change = Number((airlineFlights.reduce((sum, flight) => sum + flight.change, 0) / airlineFlights.length).toFixed(1));
  return {
    airline,
    code: airline === 'IndiGo' ? '6E' : airline === 'Air India' ? 'AI' : airline === 'Akasa Air' ? 'QP' : 'SG',
    fare,
    change,
    flights: airlineFlights.length,
    lowestFare: Math.min(...airlineFlights.map((flight) => flight.fare)),
  };
});

export const priceDistribution = [
  { band: 'Under ₹4k', value: flights.filter((flight) => flight.fare < 4000).length },
  { band: '₹4k – ₹5k', value: flights.filter((flight) => flight.fare >= 4000 && flight.fare < 5000).length },
  { band: '₹5k – ₹6k', value: flights.filter((flight) => flight.fare >= 5000 && flight.fare < 6000).length },
  { band: '₹6k and above', value: flights.filter((flight) => flight.fare >= 6000).length },
];

export const anomalies = flights
  .filter((flight) => Math.abs(flight.change) >= 2)
  .map((flight) => ({
    id: flight.id,
    route: `${flight.from} → ${flight.to}`,
    airline: flight.airline,
    previousFare: Math.round(flight.fare / (1 + flight.change / 100)),
    currentFare: flight.fare,
    change: flight.change,
    severity: Math.abs(flight.change) >= 5 ? 'Significant' : 'Moderate',
  }));

export const routeOptions = ['All routes', ...routeComparison.map((item) => item.route)];
const routeMultipliers: Record<string, number> = {
  'Delhi → Mumbai': 1.05,
  'Delhi → Goa': 1.39,
  'Mumbai → Bengaluru': 0.87,
  'Bhopal → Delhi': 0.74,
};

export function searchFlights(from: string, to: string) {
  return flights.filter((flight) => flight.from === from && flight.to === to);
}

export function getTrendData(period: 'daily' | 'weekly' | 'monthly', route = 'All routes') {
  const source: Array<{ fare: number; previous: number; label: string }> = period === 'daily'
    ? trend.map((item) => ({ ...item, label: item.day }))
    : period === 'weekly'
      ? weeklyTrend.map((item) => ({ ...item, label: item.week }))
      : monthlyAirfare.map((item) => ({ ...item, label: item.month }));
  const multiplier = routeMultipliers[route] ?? 1;
  return source.map((item) => ({
    label: item.label,
    fare: Math.round(item.fare * multiplier),
    previous: Math.round(item.previous * multiplier),
  }));
}

export const formatFare = (value: number) => `₹${value.toLocaleString('en-IN')}`;
export const airlineInitials = (airline: string) => airlineComparison.find((airlineItem) => airlineItem.airline === airline)?.code ?? 'AI';
