import React from 'react';
import { Hexagon } from 'lucide-react';
import { BrandIcon } from './BrandIcon.tsx';

const CERTS = [
  { code: 'SAL1', org: 'TryHackMe', id: 'THM-SAL1-0488', color: '#34d399', url: 'https://tryhackme.com/p/zerbaliy3v', logo: <BrandIcon name="tryhackme" className="cert-logo" /> },
  { code: 'HTB CDSA', org: 'Hack The Box', id: 'HTB-CDSA-9812', color: '#22d3ee', url: 'https://app.hackthebox.com/profile/zerbaliy3v', logo: <BrandIcon name="hackthebox" className="cert-logo" /> },
  { code: 'BTL1', org: 'Security Blue Team', id: 'SBT-BTL1-3310', color: '#fb7199', url: '', logo: <Hexagon aria-hidden="true" className="cert-logo" color="#fb7199" /> },
  { code: 'CCNA', org: 'Cisco', id: '', color: '#2dd4bf', url: '', logo: <img src={`${(window as any).__base}/assets/icons/ccna.png`} alt="" aria-hidden="true" className="object-contain cert-logo" /> }
];

const tilt = (e: React.PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = e.currentTarget, r = c.getBoundingClientRect();
  c.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 18 + 'deg');
  c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 18 + 'deg');
};
const reset = (e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry'); };

export function CertCards() {
  return <div data-name="Certificate cards" className="grid content-start gap-3">{CERTS.map(c => {
    const Tag: any = c.url ? 'a' : 'div';
    return <Tag key={c.code} className="cert" style={{ '--c': c.color }} onPointerMove={tilt} onPointerLeave={reset} {...(c.url ? { href: c.url, target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {c.logo}<b>{c.code}</b><span>{c.org} · {c.code === 'CCNA' ? 'Routing & Switching' : 'Certified'}</span>{c.id && <span className="font-mono text-slate-400">ID: {c.id}</span>}
    </Tag>;
  })}</div>;
}
