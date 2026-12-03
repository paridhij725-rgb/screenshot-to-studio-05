import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, Minus, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatFare } from '@/lib/airfare-data';

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow: string; title: string; description: string; actions?: ReactNode }) {
  return (
    <div className="page-heading">
      <div>
        <span className="page-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}

export function StatCard({ label, value, icon: Icon, change, note, direction = 'up' }: { label: string; value: string; icon: LucideIcon; change: string; note: string; direction?: 'up' | 'down' | 'neutral' }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <span className="stat-icon"><Icon size={18} strokeWidth={1.7} /></span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot">
        <ChangeBadge value={change} direction={direction} />
        <span>{note}</span>
      </div>
    </article>
  );
}

export function ChangeBadge({ value, direction, numeric }: { value: string; direction?: 'up' | 'down' | 'neutral'; numeric?: number }) {
  const resolved = numeric === undefined ? direction ?? 'neutral' : numeric > 0 ? 'up' : numeric < 0 ? 'down' : 'neutral';
  const Icon = resolved === 'up' ? ArrowUpRight : resolved === 'down' ? ArrowDownRight : Minus;
  return <span className={cn('change-pill', `change-${resolved}`)}><Icon size={12} />{value}</span>;
}

export function PanelHeading({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="panel-heading">
      <div><h2>{title}</h2>{description && <p className="panel-description">{description}</p>}</div>
      {action}
    </div>
  );
}

type TooltipEntry = { name?: string; value?: unknown; dataKey?: string | number };
export function ChartTooltip({ active, payload, label, currency = true, suffix = '' }: { active?: boolean; payload?: ReadonlyArray<TooltipEntry>; label?: string | number; currency?: boolean; suffix?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      {label !== undefined && <span className="tooltip-label">{label}</span>}
      {payload.map((item, index) => (
        <div className="tooltip-row" key={`${String(item.dataKey)}-${index}`}>
          <span>{item.name}</span>
          <strong>{currency ? formatFare(Number(item.value)) : `${item.value}${suffix}`}</strong>
        </div>
      ))}
    </div>
  );
}

export function ChartLegend({ items }: { items: Array<{ label: string; tone?: 'primary' | 'secondary' | 'gold' }> }) {
  return <div className="chart-legend">{items.map((item) => <span className="legend-item" key={item.label}><i className={cn('legend-line', `legend-${item.tone ?? 'primary'}`)} />{item.label}</span>)}</div>;
}

export function RouteFilter({ value, onChange, options }: { value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="compact-field">
      <span className="sr-only">Filter by route</span>
      <select aria-label="Route filter" className="period-select" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function SampleFooter() {
  return <footer className="footer"><span>© 2026 AIRLYTICS · College minor project</span><span>Demonstration only · All figures are sample data, not live pricing</span></footer>;
}
