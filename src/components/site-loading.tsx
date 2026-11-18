import { Skeleton } from '@/components/ui/skeleton';

export function SiteLoading({ view = 'portfolio' }: { view?: 'portfolio' | 'blog' | 'post' | 'admin' | 'project' }) {
  return <main className={`site-loading loading-${view} shell`} aria-busy="true" aria-label="Loading page">
    <span className="sr-only" role="status">Loading…</span>
    <div className="loading-top"><Skeleton className="loading-brand" /><Skeleton className="loading-nav" /></div>
    <div className="loading-heading"><Skeleton className="loading-kicker" /><Skeleton className="loading-title" /><Skeleton className="loading-title loading-title-short" /><Skeleton className="loading-line" /><Skeleton className="loading-line loading-line-short" /></div>
    {view === 'portfolio' ? <div className="loading-actions"><Skeleton /><Skeleton /></div> : <div className="loading-content-grid">{Array.from({ length: view === 'post' ? 1 : 3 }, (_, i) => <div key={i}><Skeleton className="loading-cover" /><Skeleton className="loading-line" /><Skeleton className="loading-line loading-line-short" /></div>)}</div>}
  </main>;
}

export function ListLoading({ count = 3 }: { count?: number }) {
  return <div className="list-loading" aria-busy="true" aria-label="Loading content"><span className="sr-only" role="status">Loading…</span>{Array.from({ length: count }, (_, i) => <Skeleton className="loading-row" key={i} />)}</div>;
}