import { useState, type ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { Activity, Bell, ChartNoAxesCombined, GitCompareArrows, LayoutDashboard, LogOut, Menu, Plane, Search, TriangleAlert, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { Button } from '@/components/ui/button';

const navigation = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/flight-search', label: 'Flight Search', icon: Search },
  { to: '/price-index', label: 'Airfare Price Index', icon: Activity },
  { to: '/price-trends', label: 'Price Trends', icon: ChartNoAxesCombined },
  { to: '/airline-comparison', label: 'Airline Comparison', icon: GitCompareArrows },
  { to: '/anomaly-detection', label: 'Anomaly Detection', icon: TriangleAlert },
] as const;

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/flight-search': 'Flight Search',
  '/price-index': 'Airfare Price Index',
  '/price-trends': 'Price Trends',
  '/airline-comparison': 'Airline Comparison',
  '/anomaly-detection': 'Anomaly Detection',
};

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <div className="workspace-shell">
      {menuOpen && <button className="nav-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`app-sidebar ${menuOpen ? 'open' : ''}`}>
        <BrandLogo light />
        <div className="nav-label">Workspace</div>
        <nav className="sidebar-nav" aria-label="Workspace navigation">
          {navigation.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className="nav-button" activeOptions={{ exact: true }} activeProps={{ className: 'nav-button active', 'aria-current': 'page' }} onClick={() => setMenuOpen(false)}>
              <Icon size={17} strokeWidth={1.7} /><span>{label}</span>{to === '/anomaly-detection' && <span className="nav-count">8</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-feature">
          <span className="sidebar-feature-icon"><Plane size={17} /></span>
          <strong>Explore smarter</strong>
          <p>Compare sample fares across India's most watched routes.</p>
          <Link to="/flight-search">Search flights <span aria-hidden="true">→</span></Link>
        </div>
        <div className="sidebar-bottom">
          <div className="sidebar-status"><span className="status-dot" /> Demo data environment</div>
          <div>College minor project · v2.0</div>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="topbar-context">
            <Button variant="ghost" size="icon" className="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
            <div><div className="topbar-title">{pageTitles[pathname] ?? 'AIRLYTICS'}</div><div className="topbar-subtitle">India's airfare intelligence workspace</div></div>
          </div>
          <div className="topbar-actions">
            <div className="sample-badge"><span className="status-dot" /> Sample data</div>
            <Button variant="ghost" size="icon" asChild><Link to="/anomaly-detection" aria-label="View anomaly alerts"><Bell size={18} /></Link></Button>
            <div className="topbar-divider" />
            <div className="avatar" title="Demo workspace">AJ</div>
            <Button variant="ghost" size="icon" asChild><Link to="/" aria-label="Return to welcome screen"><LogOut size={17} /></Link></Button>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
