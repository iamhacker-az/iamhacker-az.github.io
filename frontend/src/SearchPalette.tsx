import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, SquareTerminal, CloudCog, Router, Shield, Code, FileText, CheckCircle2, CornerDownLeft } from 'lucide-react';
import { GROUPS, pages, slugOf } from './nav-data.tsx';

type Row = { title: string; tags: string[]; href: string; badge: string; tone: string; Icon: any; group: string };
const G = '#2ee59d', C = '#22d3ee', P = '#c084fc';
const NAV = 'Quick navigation', OPS = 'ATT&CK & OS operations', ALL = 'Notes';
const row = (group: string, title: string, section: string, badge: string, tone: string, Icon: any): Row =>
  ({ group, title, tags: [section], href: '#notes-' + section.toLowerCase(), badge, tone, Icon });
const FEATURED: Row[] = [
  row(NAV, 'Go to: BTL1 Security Blue Team Certification Notes', 'BTL1', 'NOTES', G, SquareTerminal),
  row(NAV, 'Go to: SAL1 TryHackMe · Certified Lab Walkthroughs', 'SAL1', 'LABS', C, CloudCog),
  row(NAV, 'Go to: CCNA Cisco Networking & Subnetting Cheat Sheet', 'CCNA', 'NOTES', C, Router),
  row(OPS, 'Linux Kernel Exploitation & PrivEsc Cheatsheet', 'Linux', 'LINUX', P, SquareTerminal),
  row(OPS, 'Windows Active Directory Defense & PowerShell Scripting', 'PowerShell', 'POWERSHELL', C, Shield),
  row(OPS, 'Python Automation Scripts for Network Enumeration', 'Python', 'PYTHON', G, Code),
  row(OPS, 'Bash Shell Scripting & Incident Response Cheatsheet', 'Bash', 'BASH', P, SquareTerminal),
];
FEATURED[4].tags.push('Windows');
const CHIPS = ['All', 'ATT&CK', ...GROUPS.flatMap(g => g.items.map(i => i.name))];
const CHIP_TONE: Record<string, string> = { All: G, 'ATT&CK': C, BTL1: P, SAL1: G, CCNA: C };

function all(): Row[] {
  const names = new Map(GROUPS.flatMap(g => g.items.map(i => [slugOf(i), i.name] as const)));
  const name = (s: string) => names.get(s) || s;
  const mitre: Row = { group: OPS, title: 'MITRE ATT&CK Coverage Map', tags: ['ATT&CK'], href: ((window as any).__base || '.') + '/mitre.html', badge: 'ATT&CK', tone: C, Icon: Shield };
  return [...FEATURED, mitre, ...pages().map(p => ({ group: ALL, title: p.title, tags: [name(p.section)], href: p.url, badge: name(p.section).toUpperCase(), tone: CHIP_TONE[name(p.section)] || P, Icon: FileText }))];
}

export function SearchPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [chip, setChip] = useState('All');
  const [sel, setSel] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const rows = open ? all().filter(r => (chip === 'All' || r.tags.includes(chip)) &&
    words.every(w => (r.title + ' ' + r.badge + ' ' + r.tags.join(' ')).toLowerCase().includes(w))) : [];
  if (q.trim()) rows.push({ group: 'Posts', title: `Search posts for “${q.trim()}”`, tags: [], href: '#posts-q=' + encodeURIComponent(q.trim()), badge: 'POSTS', tone: C, Icon: Search });

  const go = (i: number) => list.current?.querySelectorAll('a')[i]?.click();

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) { e.preventDefault(); setOpen(true); }
    };
    const close = () => setOpen(false);
    window.addEventListener('keydown', key);
    window.addEventListener('spa', close);
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('spa', close); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    setQ(''); setChip('All'); setSel(0);
    input.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; before?.focus(); };
  }, [open]);
  useEffect(() => { list.current?.querySelector('[data-on="true"]')?.scrollIntoView({ block: 'nearest' }); }, [sel]);

  const keys = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setSel((sel + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % (rows.length || 1)); }
    else if (e.key === 'Enter' && e.target === input.current) { e.preventDefault(); go(sel); }
    else if ((e.metaKey || e.ctrlKey || e.altKey) && /^[1-9]$/.test(e.key)) { e.preventDefault(); go(Number(e.key) - 1); }
    else if (e.key === 'Tab') {
      const f = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('input, button, a'));
      const edge = e.shiftKey ? f[0] : f[f.length - 1];
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
    }
  };

  return <>
    <button type="button" className="sp-trigger" onClick={() => setOpen(true)}><Search size={15} /><span>Search notes, labs, and tools...</span><kbd>⌘ K</kbd></button>
    {open && createPortal(<div className="sp-back" onPointerDown={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div role="dialog" aria-modal="true" aria-label="Search" className="sp" onKeyDown={keys}>
        <div className="sp-head">
          <span aria-hidden="true" className="sp-prompt">&gt;_</span><Search size={22} color="#94a3b8" />
          <input ref={input} value={q} onChange={e => { setQ(e.target.value); setSel(0); }} placeholder="Search notes, labs, and tools..." aria-label="Search notes, labs, and tools" />
          <kbd className="sp-hint">⌘ K</kbd><span className="sp-hint">or</span><button type="button" onClick={() => setOpen(false)} className="sp-esc">ESC to close</button>
        </div>
        <div className="sp-chips">{CHIPS.map(c => <button key={c} type="button" aria-pressed={chip === c} onClick={() => { setChip(c); setSel(0); input.current?.focus(); }} style={{ '--c': CHIP_TONE[c] || '#64748b' } as React.CSSProperties} className={CHIP_TONE[c] ? 'tinted' : ''}>{chip === c && <CheckCircle2 size={15} />}{c}</button>)}</div>
        <div ref={list} className="sp-list">
          {rows.map((r, i) => <React.Fragment key={r.group + r.title + r.href}>
            {r.group !== rows[i - 1]?.group && <p>// {r.group.toUpperCase()}</p>}
            <a href={r.href} data-on={i === sel} onPointerMove={() => setSel(i)} onClick={() => setOpen(false)} style={{ '--c': r.tone } as React.CSSProperties}>
              <r.Icon size={20} className="sp-icon" /><span className="sp-title">{r.title}</span><span className="sp-badge">{r.badge}</span>
              {i === sel ? <kbd><CornerDownLeft size={13} /> Enter</kbd> : i < 9 && <kbd>⌘ {i + 1}</kbd>}
            </a>
          </React.Fragment>)}
          {!rows.length && <p>No matches. Try another word or pick “All”.</p>}
        </div>
        <div className="sp-foot"><span>↑↓ Navigate</span><i>•</i><span>↵ Select</span><i>•</i><span>ESC Close</span><span className="sp-count">Active: <b>{rows.length} entries found</b></span></div>
      </div>
    </div>, document.body)}
  </>;
}
