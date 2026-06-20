import { STATUS_LABEL } from '../lib/data'

const BADGE_STYLES = {
  urgent: 'bg-red-50 text-[#DC2626]',
  due_soon: 'bg-amber-50 text-[#D97706]',
  ok: 'bg-green-50 text-[#16A34A]',
  no_expiry: 'bg-slate-100 text-slate-500',
}

export function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide whitespace-nowrap ${BADGE_STYLES[status]}`}>
      <span className="w-[7px] h-[7px] rounded-full bg-current" />
      {STATUS_LABEL[status]}
    </span>
  )
}

export function CountdownBadge({ status, days }) {
  if (days === null) {
    return <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full mt-3 ${BADGE_STYLES.no_expiry}`}>No expiry</span>
  }
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full mt-3 ${BADGE_STYLES[status]}`}>
      {days} days left
    </span>
  )
}

export function ProgressBar({ pct, className = '' }) {
  return (
    <div className={`flex-1 h-[7px] bg-slate-100 rounded-full overflow-hidden ${className}`}>
      <div className="h-full bg-teal rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
    </div>
  )
}

export const Icon = {
  Grid: (p) => <svg {...p} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  Star: (p) => <svg {...p} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z"/></svg>,
  Doc: (p) => <svg {...p} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>,
  Check: (p) => <svg {...p} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>,
  Clock: (p) => <svg {...p} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  Alert: (p) => <svg {...p} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>,
  CheckCircle: (p) => <svg {...p} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>,
}
