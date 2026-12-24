import React from 'react';

// Yeni lab və ya alət əlavə etmək üçün bu siyahıya sətir yaz
const GROUPS = [
  { title: 'Labs', items: [
    { name: 'TryHackMe', text: 'Profile and rooms', url: 'https://tryhackme.com/p/zerbaliy3v' },
    { name: 'Hack The Box', text: 'Profile and labs', url: 'https://app.hackthebox.com/profile/zerbaliy3v' }] },
  { title: 'Tools', items: [
    { name: 'MITRE ATT&CK', text: 'Coverage map', url: '/mitre.html' }] }
];

export function Labs() {
  return <div data-name="Labs and tools" className="min-w-0 space-y-5 xl:col-span-2">
    <h1 className="font-mono text-base font-bold">LABS &amp; TOOLS</h1>
    {GROUPS.map(g => <section key={g.title}><h2 className="mb-2 text-sm font-semibold">{g.title}</h2>
      <div className="grid gap-3 sm:grid-cols-2">{g.items.map(i => {
        const local = i.url.startsWith('/');
        return <a key={i.name} href={local ? (window as any).__base + i.url : i.url} {...(local ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="rounded-xl border border-slate-700 bg-black p-4 hover:border-cyan-400">
          <b className="block">{i.name}</b><span className="text-xs text-slate-400">{i.text}</span></a>;
      })}</div></section>)}
  </div>;
}
