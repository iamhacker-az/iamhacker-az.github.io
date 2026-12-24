import { BrandIcon } from './BrandIcon.tsx';
import { CertCards } from './CertCards.tsx';
import React, { useEffect, useState } from 'react';
const ROLE = 'Cyber Security Analyst';
export function Sidebar() {
  const [typed, setTyped] = useState(ROLE.length);
  const [dir, setDir] = useState(-1);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const end = dir < 0 ? typed === ROLE.length : typed === 0;
    const id = window.setTimeout(() => {
      const next = typed + dir;
      setTyped(next);
      if (next === 0) setDir(1);
      if (next === ROLE.length) setDir(-1);
    }, end ? (dir < 0 ? 2200 : 500) : dir < 0 ? 50 : 100);
    return () => window.clearTimeout(id);
  }, [typed, dir]);
  return <aside data-name="Profile and terminal" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:flex xl:flex-col">
    <section data-name="Profile" className="pcard text-center" onPointerMove={e => {
      if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const c = e.currentTarget, r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--rx', (0.5 - y) * 16 + 'deg'); c.style.setProperty('--ry', (x - 0.5) * 16 + 'deg');
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
    }} onPointerLeave={e => { e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry'); }}>
      <img src={`${(window as any).__base}/assets/avatar.png`} alt="zerbaliy3v avatar" className="mx-auto h-[96px] w-[96px] rounded-xl" />
      <h2 className="mt-4 font-['JetBrains_Mono',monospace] text-[22px]">zerbaliy3v</h2>
      <p aria-label={ROLE} className="mt-3 min-h-[48px] font-['JetBrains_Mono',monospace] text-[17px] leading-6 text-[#22C55E]"><span aria-hidden="true">{ROLE.slice(0, typed)}</span><i aria-hidden="true" className="ml-[3px] inline-block h-[1em] w-2 bg-[#06B6D4] align-text-bottom motion-safe:animate-pulse" /></p>
      <div data-name="Social links" className="mt-3 flex justify-center gap-3"><a href="https://github.com/zerbaliy3v" aria-label="GitHub" target="_blank" rel="noopener noreferrer" className="flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-[#0c1420] bg-[#04070c] text-white transition hover:-translate-y-0.5 hover:border-cyan-500"><BrandIcon name="github" className="h-5 w-5" /></a><a href="https://linkedin.com/in/zerbaliy3v" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-[#0c1420] bg-[#04070c] text-white transition hover:-translate-y-0.5 hover:border-cyan-500"><BrandIcon name="linkedin" className="h-5 w-5" /></a><a href="#" aria-label="Twitter" target="_blank" rel="noopener noreferrer" className="flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-[#0c1420] bg-[#04070c] text-white transition hover:-translate-y-0.5 hover:border-cyan-500"><svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" className="h-5 w-5"><path d="M64 32C28.7 32 0 60.7 0 96v320c0 35.3 28.7 64 64 64h320c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64zm287.3 167.3c0 86.7-66 186.6-186.6 186.6-37.2 0-71.7-10.8-100.7-29.4 5.3.6 10.4.8 15.8.8 30.7 0 58.9-10.4 81.4-28-28.8-.6-53-19.5-61.3-45.5 10.1 1.5 19.2 1.5 29.6-1.2-30-6.1-52.5-32.5-52.5-64.4v-.8c8.7 4.9 18.9 7.9 29.6 8.3-9-6-16.4-14.1-21.5-23.6s-7.8-20.2-7.7-31c0-12.2 3.2-23.4 8.9-33.1 32.3 39.8 80.8 65.8 135.2 68.6-9.3-44.5 24-80.6 64-80.6 18.9 0 35.9 7.9 47.9 20.7 14.8-2.8 29-8.3 41.6-15.8-4.9 15.2-15.2 28-28.8 36.1 13.2-1.4 26-5.1 37.8-10.2-8.9 13.1-20.1 24.7-32.9 34 .2 2.8.2 5.7.2 8.5"/></svg></a></div>
    </section>
    <CertCards />
  </aside>;
}