import { Plane, TrendingUp } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { cn } from '@/lib/utils';

export function BrandLogo({ light = false, to = '/dashboard', className }: { light?: boolean; to?: '/' | '/dashboard'; className?: string }) {
  return (
    <Link to={to} className={cn('brand', light && 'brand-light', className)} aria-label="AIRLYTICS home">
      <span className="brand-mark" aria-hidden="true">
        <Plane className="brand-plane" size={21} strokeWidth={1.8} />
        <TrendingUp className="brand-trend" size={12} strokeWidth={2.4} />
      </span>
      <span>
        <span className="brand-name">AIRLYTICS<span className="brand-dot">.</span></span>
        <span className="brand-tagline">INDIA'S AIRFARE PULSE</span>
      </span>
    </Link>
  );
}
