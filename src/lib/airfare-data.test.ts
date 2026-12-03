import { describe, expect, it } from 'vitest';
import { metrics, popularRoutes, searchFlights } from './airfare-data';

describe('AIRLYTICS sample data', () => {
  it('reports the requested average airfare', () => expect(metrics.averageFare).toBe(4850));
  it('reports the requested price index', () => expect(metrics.priceIndex).toBe(108.5));
  it('reports the requested monitored route count', () => expect(metrics.routes).toBe(120));
  it('reports the requested alert count', () => expect(metrics.alerts).toBe(8));
  it('includes the four requested popular routes', () => {
    expect(popularRoutes.map(flight => `${flight.from} – ${flight.to}`)).toEqual(['Delhi – Mumbai', 'Bhopal – Delhi', 'Mumbai – Bengaluru', 'Delhi – Goa']);
  });
  it('returns only flights matching both selected cities', () => {
    expect(searchFlights('Delhi', 'Mumbai').map(flight => flight.id)).toEqual(['6E 204', 'AI 865']);
    expect(searchFlights('Bhopal', 'Delhi').map(flight => flight.fare)).toEqual([3600]);
  });
  it('returns no results for an unavailable sample route', () => {
    expect(searchFlights('Goa', 'Bhopal')).toEqual([]);
  });
});