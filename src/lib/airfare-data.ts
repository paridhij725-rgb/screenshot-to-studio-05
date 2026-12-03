export const metrics = { averageFare: 4850, priceIndex: 108.5, routes: 120, alerts: 8 };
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
export const popularRoutes = [flights[0], flights[2], flights[3], flights[4]].filter((flight) => flight !== undefined);
export const trend = [
  { day: 'Mon', fare: 4400, previous: 4200 }, { day: 'Tue', fare: 4650, previous: 4380 },
  { day: 'Wed', fare: 4520, previous: 4300 }, { day: 'Thu', fare: 4900, previous: 4550 },
  { day: 'Fri', fare: 4780, previous: 4460 }, { day: 'Sat', fare: 5150, previous: 4700 },
  { day: 'Sun', fare: 4850, previous: 4580 },
];
export function searchFlights(from: string, to: string) {
  return flights.filter((flight) => flight.from === from && flight.to === to);
}
export const formatFare = (value: number) => `₹${value.toLocaleString('en-IN')}`;