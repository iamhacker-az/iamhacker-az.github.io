import { BrandIcon } from './BrandIcon.tsx';
import React, { useState } from 'react';
const STREAK = 289;
export function ScoreCard() {
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState('');
  const runCommand = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    const value = command.trim().toLowerCase();
    setOutput(value === 'help' ? 'Available commands: whoami, help, clear' : value === 'whoami' ? 'zerbaliy3v — Cyber Security Analyst' : value === 'clear' ? '' : 'Command not found. Type help.');
    setCommand('');
  };
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = e.currentTarget, r = c.getBoundingClientRect();
    c.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 8 + 'deg');
    c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 8 + 'deg');
  };
  const reset = (e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry'); };
  return <section data-name="Hacking profiles" className="score-card" style={{ '--c': '#34d399' } as React.CSSProperties} onPointerMove={tilt} onPointerLeave={reset}>
    <BrandIcon name="tryhackme" className="score-logo" />
    <div className="relative">
      <h2>zerbaliy3v</h2>
      <p className="text-[12px]">SOC path · TryHackMe</p>
      <p className="mt-3 font-mono text-[40px] font-bold leading-none" style={{ color: 'var(--c)' }}>{STREAK}</p>
      <p className="mt-1 text-[12px]">days in a row on TryHackMe</p>
      <div role="img" aria-label={`${STREAK}-day streak, one dot per day`} className="mt-2 flex flex-wrap gap-[2px]">{Array.from({ length: 300 }, (_, i) => <i key={i} className="h-[5px] w-[5px] rounded-full" style={{ background: i < STREAK ? 'var(--c)' : '#273042' }} />)}</div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center">{[['Top 1%', 'global rank'], ['61', 'badges']].map(([v, k]) => <p key={k} className="score-tile text-[11px] text-slate-400"><b className="block font-mono text-[17px] text-slate-100">{v}</b>{k}</p>)}</div>
      <div className="mt-2 flex gap-2">
        <a href="https://tryhackme.com/p/zerbaliy3v" target="_blank" rel="noopener noreferrer" className="score-btn score-ic"><BrandIcon name="tryhackme" className="score-ico" />TryHackMe ↗</a>
        <a href="https://app.hackthebox.com/profile/zerbaliy3v" target="_blank" rel="noopener noreferrer" className="score-btn score-ic"><BrandIcon name="hackthebox" className="score-ico" />Hack The Box ↗</a>
      </div>
      {output && <p aria-live="polite" className="mt-3 font-mono text-[12px]">{output}</p>}
      <a href="https://cyberdefenders.org/p/zerbaliy3v/" target="_blank" rel="noopener noreferrer" className="score-btn score-cd"><img src={((window as any).__base || '.') + '/assets/icons/cyberdefenders.svg'} alt="" width="18" height="18" />CyberDefenders ↗</a>
    </div>
  </section>;
}
