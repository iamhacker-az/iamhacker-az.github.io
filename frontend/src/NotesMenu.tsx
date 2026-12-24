import React, { useEffect, useRef, useState } from 'react';
import { GROUPS, AllIcon, countOf, slugOf } from './nav-data.tsx';

export function NotesMenu({ current }: { current: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const route: string = (window as any).__route || '';
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.ctrlKey && e.key.toLowerCase() === 'a') { e.preventDefault(); setOpen(false); window.location.hash = 'notes'; }
    };
    const outside = (e: Event) => { if (e.type === 'spa' || !box.current?.contains(e.target as Node)) setOpen(false); };
    window.addEventListener('keydown', key);
    window.addEventListener('spa', outside);
    document.addEventListener('pointerdown', outside);
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('spa', outside); document.removeEventListener('pointerdown', outside); };
  }, [open]);
  const close = () => setOpen(false);
  return <div ref={box} className="nm">
    <button type="button" className="nav-dot nm-btn" data-on={open || current} aria-expanded={open} onClick={() => setOpen(!open)}>Notes <span aria-hidden="true" className="nm-caret" /></button>
    {open && <div className="nm-panel">
      <a href="#notes" onClick={close} className="nm-row nm-all" data-on={route === 'notes'}>
        <AllIcon size={18} color="#94a3b8" /><span>All sections<small>Ctrl+A</small></span><em>[ {countOf()} ]</em>
      </a>
      {GROUPS.map(g => <div key={g.title} className="nm-group">
        <p style={{ color: g.color }}>{g.title.toUpperCase()}</p>
        {g.items.map(item => { const { name, Icon, color } = item, slug = slugOf(item); return <a key={slug} href={'#notes-' + slug} onClick={close} className="nm-row" data-on={route === 'notes-' + slug}>
          <Icon size={18} color={color} /><span>{name}</span><em>[ {countOf(slug)} ]</em>
        </a>; })}
      </div>)}
    </div>}
  </div>;
}
