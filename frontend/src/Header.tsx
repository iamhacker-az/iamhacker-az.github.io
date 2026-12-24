import React, { useEffect, useState } from 'react';
import { SearchPalette } from './SearchPalette.tsx';
import { NotesMenu } from './NotesMenu.tsx';
export function Header({
  page = 'home'
}: {
  page?: string;
}) {
  const [light, setLight] = useState(() => { try { return localStorage.getItem('theme') === 'light'; } catch { return false; } });
  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch {}
  }, [light]);
  return <header data-name="Main menu" className="relative z-20 flex min-h-[64px] flex-wrap items-center gap-4 rounded-2xl border border-[#17233a] bg-[#070b14]/95 px-4 py-3 shadow-xl lg:flex-nowrap">
    <a data-name="Site name" href="#home" className="shrink-0"><img className="brand-logo" src={((window as any).__base || '.') + '/assets/icons/iamhacker-wordmark-transparent.png'} alt="iamhacker.az" width="163" height="24" /></a>
    <SearchPalette />
    <nav onPointerOver={e => {
      const t = (e.target as Element).closest('nav > a, .nm-btn');
      const pill = e.currentTarget.querySelector<HTMLElement>('.pill')!;
      if (!t) return;
      const r = t.getBoundingClientRect(), n = e.currentTarget.getBoundingClientRect();
      Object.assign(pill.style, { opacity: '1', width: r.width + 'px', height: r.height + 'px', transform: `translate(${r.left - n.left}px, ${r.top - n.top}px)` });
    }} onPointerLeave={e => { e.currentTarget.querySelector<HTMLElement>('.pill')!.style.opacity = '0'; }} data-name="Page navigation" aria-label="Main navigation" className="relative order-3 flex w-full flex-wrap items-center justify-center gap-2 text-[15px] text-slate-400 lg:order-none lg:w-auto lg:flex-1"><span aria-hidden="true" className="pill" /><a href="#home" className="rounded-full border border-transparent px-4 py-1.5 hover:text-cyan-300 aria-[current=page]:border-cyan-900/70 aria-[current=page]:bg-cyan-950/50 aria-[current=page]:text-cyan-400" aria-current={page === 'home' ? 'page' : undefined} data-tracking-id="link-7a9db39cb874245c">Home</a><a href="#posts" aria-current={page === 'posts' ? 'page' : undefined} className="rounded-full border border-transparent px-4 py-1.5 hover:text-cyan-300 aria-[current=page]:border-cyan-900/70 aria-[current=page]:bg-cyan-950/50 aria-[current=page]:text-cyan-400" data-tracking-id="link-3d4023433c42f3bf">Posts</a><a href="#projects" aria-current={page === 'projects' ? 'page' : undefined} className="rounded-full border border-transparent px-4 py-1.5 hover:text-cyan-300 aria-[current=page]:border-cyan-900/70 aria-[current=page]:bg-cyan-950/50 aria-[current=page]:text-cyan-400" data-tracking-id="link-db811508bae3c2e7">Projects</a><a href="#contact" aria-current={page === 'contact' ? 'page' : undefined} className="rounded-full border border-transparent px-4 py-1.5 hover:text-cyan-300 aria-[current=page]:border-cyan-900/70 aria-[current=page]:bg-cyan-950/50 aria-[current=page]:text-cyan-400" data-tracking-id="link-c8e5d33b552e7f27">Contact</a><a href="#labs" aria-current={page === 'labs' ? 'page' : undefined} className="rounded-full border border-transparent px-4 py-1.5 hover:text-cyan-300 aria-[current=page]:border-cyan-900/70 aria-[current=page]:bg-cyan-950/50 aria-[current=page]:text-cyan-400">Labs &amp; Tools</a><a href={((window as any).__base || '.') + '/mitre.html'} className="nav-dot rounded-full border border-transparent px-4 py-1.5 hover:text-cyan-300">ATT&amp;CK</a><NotesMenu current={page === 'notes'} /></nav>
    <span data-name="System status" className="hidden whitespace-nowrap rounded-md border border-emerald-900 px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] font-bold text-white xl:block">SYS_STATUS: <span className="text-emerald-500">ONLINE</span></span>
    {/* From Uiverse.io by JustCode14 - https://uiverse.io/JustCode14/red-dingo-61
        MIT License, Copyright (c) JustCode14 */}
    <label className="theme-switch ml-auto shrink-0 xl:ml-4">
      <input type="checkbox" checked={light} onChange={() => setLight(!light)} aria-label="Toggle light theme" />
      <span className="ts-slider">
        <span className="ts-star ts-star1" /><span className="ts-star ts-star2" /><span className="ts-star ts-star3" />
        <svg viewBox="0 0 16 16" className="ts-cloud" aria-hidden="true"><path transform="matrix(.77976 0 0 .78395-299.99-418.63)" fill="#fff" d="m391.84 540.91c-.421-.329-.949-.524-1.523-.524-1.351 0-2.451 1.084-2.485 2.435-1.395.526-2.388 1.88-2.388 3.466 0 1.874 1.385 3.423 3.182 3.667v.034h12.73v-.006c1.775-.104 3.182-1.584 3.182-3.395 0-1.747-1.309-3.186-2.994-3.379.007-.106.011-.214.011-.322 0-2.707-2.271-4.901-5.072-4.901-2.073 0-3.856 1.202-4.643 2.925" /></svg>
      </span>
    </label>
  </header>;
}
