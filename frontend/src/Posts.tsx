import React, { useState } from 'react';
import { LayoutGrid, Tag, Flag, SearchCheck, AppWindow, Fingerprint, Bug, Shield, Lock, Search, Calendar, Clock, ArrowRight, ArrowLeft, FileCode2 } from 'lucide-react';
import { usePosts, day } from './posts-data.ts';

const PER_PAGE = 6;
// Teqə uyğun ikon; siyahıda olmayan yeni teqlər üçün Tag işlənir
const ICONS: Record<string, typeof Tag> = { tryhackme: Flag, dfir: SearchCheck, windows: AppWindow, forensics: Fingerprint, bugbounting: Bug, cybersecurity: Shield, infosec: Lock };
const TagIcon = ({ name, size }: { name: string; size: number }) => { const Icon = ICONS[name.toLowerCase()] || Tag; return <Icon size={size} aria-hidden="true" />; };
export function Posts() {
  const posts = usePosts();
  const [tag, setTag] = useState('');
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState(() => decodeURIComponent(window.location.hash.split('-q=')[1] ?? ''));
  // Kateqoriyalar postların öz teqlərindən yığılır
  const tags = Array.from(new Map(posts.flatMap(p => p.tags.map(t => [t.toLowerCase(), t] as [string, string]))).entries());
  const visible = posts.filter(p => (!tag || p.tags.some(t => t.toLowerCase() === tag)) && (p.title + ' ' + p.description).toLowerCase().includes(query.trim().toLowerCase()));
  const pages = Math.max(1, Math.ceil(visible.length / PER_PAGE));
  const current = Math.min(page, pages);
  const start = (current - 1) * PER_PAGE;
  const shown = visible.slice(start, start + PER_PAGE);
  const pick = (t: string) => { setTag(t); setPage(1); };

  return <div data-name="Posts" className="blog min-w-0">
    <header className="blog-hero">
      <div>
        <p className="font-mono text-sm text-emerald-400">&gt; / blog</p>
        <h1>Posts</h1>
        <p className="text-sm text-slate-300">Cybersecurity insights, write-ups and technical notes.</p>
      </div>
      <svg viewBox="0 0 360 160" aria-hidden="true" className="blog-art">
        <g fill="none" stroke="#2dd4bf" strokeWidth="1"><ellipse cx="180" cy="90" rx="170" ry="38" opacity=".5" /><ellipse cx="180" cy="90" rx="125" ry="25" opacity=".3" /></g>
        <path d="M140 22h62l30 30v88h-92z" fill="#06231f" stroke="#34d399" strokeWidth="3" />
        <path d="M202 22v30h30M156 56h34M156 70h52" fill="none" stroke="#34d399" strokeWidth="3" />
        <path d="M168 98l-14 13 14 13M204 98l14 13-14 13M192 94l-12 34" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        <g fill="#fbbf24"><circle cx="12" cy="92" r="4" /><circle cx="318" cy="117" r="3" /><circle cx="70" cy="64" r="2" /></g>
      </svg>
    </header>

    <section className="blog-body">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="blog-chip" aria-pressed={!tag} onClick={() => pick('')}><LayoutGrid size={15} />All Posts</button>
        {tags.map(([key, label]) => <button type="button" key={key} className="blog-chip" aria-pressed={tag === key} onClick={() => pick(key)}><TagIcon name={key} size={15} />{label}</button>)}
        <label className="blog-search"><Search size={15} aria-hidden="true" /><input value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} placeholder="Search posts..." aria-label="Search posts" /></label>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{shown.map(p => <a key={p.link} href={p.link} target="_blank" rel="noopener noreferrer" data-name="Post card" className="blog-card">
        <div className="blog-cover">
          {p.image ? <img src={p.image} alt="" loading="lazy" /> : <FileCode2 size={48} aria-hidden="true" />}
          {p.tags[0] && <span className="blog-badge"><TagIcon name={p.tags[0]} size={12} />{p.tags[0]}</span>}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <h2 className="text-base font-bold leading-6">{p.title}</h2>
          <p className="blog-excerpt">{p.description}</p>
          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-[11px] text-slate-400">
            {p.date && <span className="flex items-center gap-1.5"><Calendar size={13} />{day(p.date)}</span>}
            {p.minutes > 0 && <span className="flex items-center gap-1.5"><Clock size={13} />{p.minutes} min read</span>}
            <span className="ml-auto flex items-center gap-1 font-semibold text-emerald-400">Read More <ArrowRight size={13} /></span>
          </div>
        </div>
      </a>)}</div>
      {!shown.length && <p className="py-12 text-center text-sm text-slate-400">No posts found.</p>}
    </section>

    <div className="posts-pager flex flex-wrap items-center justify-center gap-3">
      <nav aria-label="Post pages" className="flex gap-2">
        <button type="button" className="blog-page" aria-label="Previous page" disabled={current === 1} onClick={() => setPage(current - 1)}><ArrowLeft size={15} /></button>
        {Array.from({ length: pages }, (_, i) => i + 1).map(n => <button type="button" key={n} className="blog-page" aria-current={n === current ? 'page' : undefined} onClick={() => setPage(n)}>{n}</button>)}
        <button type="button" className="blog-page" aria-label="Next page" disabled={current === pages} onClick={() => setPage(current + 1)}><ArrowRight size={15} /></button>
      </nav>
      <p className="text-[11px] text-slate-400 sm:absolute sm:right-6">Showing {visible.length ? start + 1 : 0}–{start + shown.length} of {visible.length} posts</p>
    </div>
  </div>;
}
