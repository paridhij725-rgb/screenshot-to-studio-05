import { createFileRoute } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Activity, ArrowDownLeft, ArrowRight, ArrowUpRight, Bell, CalendarDays, ChevronRight, CircleHelp, IndianRupee, LayoutDashboard, MapPin, Menu, Plane, Search, ShieldCheck, TrendingUp, Waypoints, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cities, formatFare, metrics, popularRoutes, searchFlights, trend, type flights } from '@/lib/airfare-data';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'AIRLYTICS | India Airfare Dashboard' },
    { name: 'description', content: 'Explore Indian airfare trends, popular routes, and price alerts with the AIRLYTICS interactive college project prototype.' },
    { property: 'og:title', content: 'AIRLYTICS | India Airfare Dashboard' },
    { property: 'og:description', content: 'A snapshot of Indian airfare trends, flight prices, and route insights. Interactive prototype with sample data.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Dashboard,
});

const navigation = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'flight-search', label: 'Flight search', icon: Search },
  { id: 'popular-routes', label: 'Popular routes', icon: Waypoints },
  { id: 'price-alerts', label: 'Price alerts', icon: Bell },
];
const statCards = [
  { label: 'Average Airfare', value: formatFare(metrics.averageFare), icon: IndianRupee, change: '+3.2%', note: 'vs. last week', tone: 'text-negative' },
  { label: 'Airfare Price Index', value: metrics.priceIndex.toFixed(1), icon: Activity, change: '+2.1 pts', note: 'vs. last week', tone: 'text-negative' },
  { label: 'Routes Monitored', value: String(metrics.routes), icon: Waypoints, change: '+12 routes', note: 'this month', tone: 'text-positive' },
  { label: 'Price Alerts', value: String(metrics.alerts), icon: Bell, change: '3 new alerts', note: 'today', tone: 'text-primary' },
];
const alerts = [
  { route: 'Delhi → Goa', detail: 'Airfare increased by 8.5% this week.', time: '10 minutes ago', up: true },
  { route: 'Bhopal → Delhi', detail: 'Airfare dropped by 4.8%. A good time to fly.', time: '35 minutes ago', up: false },
  { route: 'Mumbai → Bengaluru', detail: 'Airfare dropped by 2.1% this week.', time: '1 hour ago', up: false },
];

function Dashboard() {
  const [activeSection, setActiveSection] = useState('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [from, setFrom] = useState('Delhi');
  const [to, setTo] = useState('Mumbai');
  const [date, setDate] = useState('2026-12-10');
  const [results, setResults] = useState<typeof flights | null>(null);
  const [searchSummary, setSearchSummary] = useState('');
  const [error, setError] = useState('');
  const [period, setPeriod] = useState('current');
  const [allAlerts, setAllAlerts] = useState(false);

  function navigateSection(id: string) {
    setActiveSection(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (from === to) { setError('Choose two different cities.'); setResults(null); return; }
    setError('');
    setResults(searchFlights(from, to));
    setSearchSummary(`${from} → ${to} · ${new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`);
  }

  return (
    <div>
      {menuOpen && <div className="nav-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
      <aside className={`app-sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand"><div className="brand-mark"><Plane size={21} /></div><div><div className="brand-name">AIRLYTICS<span className="text-primary">.</span></div><div className="brand-tagline">INDIA'S AIRFARE PULSE</div></div></div>
        <div className="nav-label">Workspace</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map(({ id, label, icon: Icon }) => <Button key={id} variant="ghost" className={`nav-button ${activeSection === id ? 'active' : ''}`} onClick={() => navigateSection(id)} aria-current={activeSection === id ? 'location' : undefined}><Icon />{label}{id === 'price-alerts' && <span className="nav-count">8</span>}</Button>)}
        </nav>
        <div className="sidebar-bottom"><div className="sidebar-status"><span className="status-dot" /> Sample data environment</div><div>Made for a smarter view of airfare.</div><div className="mt-2">College minor project · v1.0</div></div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="flex items-center gap-3"><Button variant="ghost" size="icon" className="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button><div><div className="topbar-title">AIRLYTICS</div><div className="topbar-subtitle">A clearer picture of India's skies</div></div></div>
          <div className="topbar-actions"><div className="sample-badge"><span className="status-dot" /> Prototype · Sample data</div><Button variant="ghost" size="icon" aria-label="View price alerts" onClick={() => navigateSection('price-alerts')}><Bell size={18} /></Button><div className="h-7 border-l border-border" /><div className="avatar" title="AIRLYTICS workspace">AJ</div></div>
        </header>
        <main className="dashboard" id="overview">
          <div className="page-heading"><div><h1>Airfare overview</h1><p>Your weekly snapshot of flight prices across India.</p></div><div className="date-tag"><CalendarDays size={14} /> Nov 30 – Dec 6, 2026</div></div>
          <section className="stats-grid" aria-label="Airfare statistics">{statCards.map(({ label, value, icon: Icon, change, note, tone }) => <article key={label} className="stat-card"><div className="stat-top"><span className="stat-label">{label}</span><div className="stat-icon"><Icon size={17} /></div></div><div className="stat-value">{value}</div><div className="stat-foot"><span className={`flex items-center gap-0.5 font-semibold ${tone}`}>{label === 'Price Alerts' ? <span className="status-dot" /> : <ArrowUpRight size={12} />}{change}</span><span>{note}</span></div></article>)}</section>
          <div className="dashboard-grid">
            <section className="panel" aria-labelledby="trend-title">
              <div className="panel-heading"><div><h2 id="trend-title">Airfare trends</h2><p className="panel-description">Average ticket prices across monitored routes</p></div><select aria-label="Chart period" className="period-select" value={period} onChange={e => setPeriod(e.target.value)}><option value="current">This week</option><option value="previous">Last week</option></select></div>
              <div className="chart-summary"><strong>{period === 'current' ? '₹4,850' : '₹4,458'}</strong><span className="change-pill change-up"><ArrowUpRight size={12} />{period === 'current' ? '3.2%' : '1.8%'}</span><span className="text-[10px] text-muted-foreground">vs. previous week</span></div>
              <div className="chart-legend"><span className="legend-item"><i className="legend-line" />{period === 'current' ? 'This week' : 'Last week'}</span>{period === 'current' && <span className="legend-item"><i className="legend-line previous" />Last week</span>}</div>
              <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trend} margin={{ top: 12, right: 16, bottom: 0, left: 0 }}><defs><linearGradient id="fare-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity={0.17} /><stop offset="100%" stopColor="var(--primary)" stopOpacity={0.01} /></linearGradient></defs><CartesianGrid stroke="var(--border)" strokeDasharray="3 5" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }} dy={9} /><YAxis domain={[3000, 6000]} ticks={[3000, 4000, 5000, 6000]} tickFormatter={value => `₹${Number(value).toLocaleString('en-IN')}`} axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: 'var(--muted-foreground)' }} width={57} /><Tooltip content={({ active, payload, label }) => active && payload?.length ? <div className="chart-tooltip">{label}{payload.map(item => <strong key={String(item.dataKey)}>{item.name}: {formatFare(Number(item.value))}</strong>)}</div> : null} />{period === 'current' && <Area isAnimationActive={false} type="monotone" dataKey="previous" name="Last week" stroke="var(--chart-previous)" strokeDasharray="5 5" fill="none" strokeWidth={2} />}<Area isAnimationActive={false} type="monotone" dataKey={period === 'current' ? 'fare' : 'previous'} name={period === 'current' ? 'This week' : 'Last week'} stroke="var(--primary)" fill="url(#fare-fill)" strokeWidth={2.5} activeDot={{ r: 5 }} /></AreaChart></ResponsiveContainer></div>
              <div className="chart-footer"><TrendingUp size={13} /><span>Prices peaked on Saturday, up 6.2% from the weekly average.</span></div>
            </section>
            <section className="panel" id="flight-search" aria-labelledby="search-title"><div className="panel-heading"><div><h2 id="search-title">Find a flight</h2><p className="panel-description">Explore fares for your next journey</p></div><Plane size={19} className="text-primary" /></div>
              <form className="search-form" onSubmit={submitSearch}><label><span className="form-label">From</span><span className="input-wrap"><MapPin size={15} /><select aria-label="From city" value={from} onChange={e => setFrom(e.target.value)}>{cities.map(city => <option key={city}>{city}</option>)}</select></span></label><label><span className="form-label">To</span><span className="input-wrap"><MapPin size={15} /><select aria-label="To city" value={to} onChange={e => setTo(e.target.value)}>{cities.map(city => <option key={city}>{city}</option>)}</select></span></label><label><span className="form-label">Travel date</span><span className="input-wrap"><CalendarDays size={15} /><input aria-label="Travel date" type="date" required value={date} onChange={e => setDate(e.target.value)} /></span></label><Button type="submit" className="search-submit"><Search size={15} />Search flights<ArrowRight size={14} className="ml-auto" /></Button><p className="sample-note">Indicative fares · Sample data only</p></form>
              <div className="search-results" aria-live="polite">{error && <p className="text-negative">{error}</p>}{results !== null && <><p className="font-semibold mb-3">{searchSummary}</p>{results.length === 0 ? <p className="text-muted-foreground">No sample flights on this route. Try Delhi to Mumbai, Bhopal to Delhi, Mumbai to Bengaluru, or Delhi to Goa.</p> : results.map(flight => <article className="result-item" key={flight.id}><div><b>{flight.airline}</b><small>{flight.departure} – {flight.arrival} · Nonstop</small><small>{flight.id} · {flight.duration}</small></div><strong className="text-primary">{formatFare(flight.fare)}</strong></article>)}</>}</div>
            </section>
          </div>
          <div className="dashboard-grid lower-grid">
            <section className="panel" id="popular-routes" aria-labelledby="routes-title"><div className="panel-heading"><div><h2 id="routes-title">Popular routes</h2><p className="panel-description">The routes India is watching</p></div><span className="text-[9px] text-muted-foreground">4 routes</span></div><div className="table-wrap"><table className="route-table"><thead><tr><th>Route</th><th>Airline</th><th>Avg. fare</th><th>7-day change</th></tr></thead><tbody>{popularRoutes.map(flight => <tr key={flight.id}><td><span className="route-name">{flight.from}<ArrowRight size={12} />{flight.to}</span></td><td><span className="airline-label"><span className={`airline-logo ${flight.airline === 'Akasa Air' ? 'akasa' : flight.airline === 'SpiceJet' ? 'spice' : ''}`}>{flight.airline === 'IndiGo' ? '6E' : flight.airline === 'Akasa Air' ? 'QP' : 'SG'}</span>{flight.airline}</span></td><td className="font-bold">{formatFare(flight.fare)}</td><td><span className={`change-pill ${flight.change > 0 ? 'change-up' : 'change-down'}`}>{flight.change > 0 ? <ArrowUpRight size={11} /> : <ArrowDownLeft size={11} />}{flight.change > 0 ? '+' : ''}{flight.change}%</span></td></tr>)}</tbody></table></div><div className="chart-footer"><CircleHelp size={12} />Average one-way fares, economy class</div></section>
            <section className="panel" id="price-alerts" aria-labelledby="alerts-title"><div className="panel-heading"><div><h2 id="alerts-title">Price alerts <span className="ml-1 text-[10px] text-primary">3 new</span></h2><p className="panel-description">Noteworthy moves in airfare</p></div><Button variant="link" className="panel-link" onClick={() => setAllAlerts(!allAlerts)}>{allAlerts ? 'Show less' : 'View all'}<ChevronRight size={12} /></Button></div><div className="alert-list">{alerts.map(alert => <article className="alert-item" key={alert.route}><div className={`alert-icon ${alert.up ? 'change-up' : 'change-down'}`}>{alert.up ? <ArrowUpRight size={17} /> : <ArrowDownLeft size={17} />}</div><div><h3>{alert.route}</h3><p>{alert.detail}</p><time>{alert.time}</time></div></article>)}{allAlerts && <p className="text-[10px] text-muted-foreground pb-4 leading-relaxed">3 sample alerts shown. The remaining 5 alerts are included in the prototype's summary count.</p>}</div></section>
          </div>
          <footer className="footer"><span>© 2026 AIRLYTICS · Real-Time Airfare Price Index for India</span><span className="flex items-center gap-1.5"><ShieldCheck size={12} />College project prototype · Not live pricing</span></footer>
        </main>
      </div>
    </div>
  );
}
