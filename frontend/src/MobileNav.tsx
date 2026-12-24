import React, { useState } from 'react';
import { Home, FileText, Search, BookOpen, Menu, Folder, Send, FlaskConical, Shield } from 'lucide-react';

const MORE = [
  { key: 'projects', label: 'Projects', Icon: Folder },
  { key: 'contact', label: 'Contact', Icon: Send },
  { key: 'labs', label: 'Labs & Tools', Icon: FlaskConical }
];

export function MobileNav({ page }: { page: string }) {
  const [open, setOpen] = useState(false);
  const note = page.startsWith('notes');
  const item = (key: string, label: string, Icon: any, on: boolean) =>
    <a key={key} href={'#' + key} className="mnav-item" aria-current={on ? 'page' : undefined} onClick={() => setOpen(false)}><Icon size={20} aria-hidden="true" /><span>{label}</span></a>;
  return <nav className="mnav" aria-label="Mobile navigation">
    {open && <div className="mnav-more">
      {MORE.map(m => item(m.key, m.label, m.Icon, page === m.key))}
      <a className="mnav-item" href={((window as any).__base || '.') + '/mitre.html'}><Shield size={20} aria-hidden="true" /><span>ATT&amp;CK</span></a>
    </div>}
    {item('home', 'Home', Home, page === 'home')}
    {item('posts', 'Posts', FileText, page.startsWith('posts'))}
    <button type="button" className="mnav-search" aria-label="Search" onClick={() => { setOpen(false); document.querySelector<HTMLElement>('.sp-trigger')?.click(); }}><Search size={22} aria-hidden="true" /></button>
    {item('notes', 'Notes', BookOpen, note)}
    <button type="button" className="mnav-item" aria-expanded={open} aria-current={MORE.some(m => m.key === page) ? 'page' : undefined} onClick={() => setOpen(!open)}><Menu size={20} aria-hidden="true" /><span>More</span></button>
  </nav>;
}
