import { Bug, Cloud, Database, Terminal, AppWindow, Code, ChevronRight, SquareTerminal, MessagesSquare, Folder } from 'lucide-react';
import React from 'react';
import { countOf, EXTRA } from './nav-data.tsx';
import { day } from './posts-data.ts';
export function Notes() {
    const sections = [{
    name: 'BTL1',
    sub: 'Blue Team Level 1',
    text: 'Incident response, digital forensics, SIEM analysis, phishing triage.',
    tag: 'Security Blue Team',
    icon: <Bug size={22} />
  }, {
    name: 'SAL1',
    sub: 'Security Analyst Level 1',
    text: 'Security operations, threat detection, log analysis, SOC playbook.',
    tag: 'TryHackMe',
    icon: <Cloud size={22} />
  }, {
    name: 'CCNA',
    sub: 'Routing & switching',
    text: 'Networking fundamentals, IP routing, subnetting, OSI model & packet analysis.',
    tag: 'Networking',
    icon: <Database size={22} />
  }, {
    name: 'Linux',
    sub: 'Permissions, processes, logs',
    text: 'Bash scripting, file permissions, process monitoring, journald, auditd, grep, awk.',
    tag: 'SysAdmin / OS',
    icon: <Terminal size={22} />
  }, {
    name: 'Windows',
    sub: 'Event log, registry',
    text: 'Event Viewer ID triage, registry forensics, PowerShell hunting, Sysmon events.',
    tag: 'OS Forensics',
    icon: <AppWindow size={22} />
  }, {
    name: 'Python',
    sub: 'Automation',
    text: 'Network scripting, log parsers, API integration, socket programming, async requests.',
    tag: 'SecDev',
    icon: <Code size={22} />
  }, {
    name: 'PowerShell',
    sub: 'Cmdlets',
    text: 'DFIR triage scripts, AD enumeration, CIM/WMI queries, event log collection.',
    tag: 'Scripting',
    icon: <ChevronRight size={22} />
  }, {
    name: 'Bash',
    sub: 'One-liners',
    text: 'Command-line tools, text manipulation, quick log parsing, network triage, piping.',
    tag: 'Shell & CLI',
    icon: <SquareTerminal size={22} />
  }, {
    name: 'English',
    sub: 'Technical English',
    text: 'Report writing, incident reporting vocabulary, security terminology, documentation.',
    tag: 'Communication',
    icon: <MessagesSquare size={22} />
  }, ...EXTRA.map(s => ({ name: s.title, slug: s.slug, sub: 'Notes', text: s.text, tag: 'Notes', icon: <Folder size={22} /> }))];
  const colors: Record<string, string> = { BTL1: '#60a5fa', SAL1: '#fb7185', CCNA: '#2dd4bf', Linux: '#facc15', Windows: '#38bdf8', Python: '#a3e635', PowerShell: '#818cf8', Bash: '#c084fc', English: '#f472b6' };
  const meta = (window as any).__meta || { recent: [], blocks: {} };
  const slug = (s: any): string => s.slug || s.name.toLowerCase();
  return <><section data-name="Notes knowledge base" className="contact-panel min-w-0 p-6">
    <h1 className="font-mono text-base font-bold">NOTES</h1>
    <p className="mt-2 text-xs text-slate-400">{sections.length} active sections · Technical documentation, commands &amp; reference cheatsheets</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{sections.map(section => <a key={section.name} data-name="Note section" href={'#notes-' + slug(section)} className="note-card" style={{ '--c': colors[section.name] || '#94a3b8' } as React.CSSProperties}>
      <div className="flex items-center gap-3"><span aria-hidden="true" className="contact-icon shrink-0">{section.icon}</span><div className="min-w-0"><h2 className="text-base font-bold">{section.name}</h2><p className="text-[11px] text-slate-400">{section.sub}</p></div></div>
      <p className="mt-3 flex-1 text-xs leading-5 text-slate-300">{section.text}</p>
      <span className="contact-badge mt-3 self-start">{section.tag}</span>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-800 pt-3 font-mono text-[10px] text-slate-400"><span>{Number(countOf(slug(section)))} notes<br />{meta.blocks[slug(section)] || 0} code blocks</span><span className="note-open">Read →</span></div>
    </a>)}</div>
  </section>
  <aside data-name="Recent notes and tags" className="space-y-4"><section className="contact-panel p-4"><h2 className="font-mono text-xs font-bold">RECENTLY UPDATED NOTES</h2><ol className="mt-4 space-y-4 border-l border-slate-700 pl-3">{meta.recent.map((n: any) => <li key={n.url} className="relative text-xs leading-4 before:absolute before:-left-[16px] before:top-1 before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-500"><a href={(window as any).__base + '/' + n.url} className="hover:text-cyan-300">{n.title}</a><p className="mt-1 text-[11px] text-slate-400">{day(n.date)}</p></li>)}</ol></section><section className="contact-panel p-4"><h2 className="font-mono text-xs font-bold">QUICK CHEAT SHEET TAGS</h2><div className="mt-4 flex flex-wrap gap-1.5">{['#IncidentResponse', '#Forensics', '#Networking', '#Scripts', '#WindowsEventLogs', '#LinuxCLI', '#OneLiners', '#LogAnalysis', '#SOCPlaybook', '#PythonSec'].map(tag => <span key={tag} className="rounded-full border border-cyan-900 bg-[#102737] px-2 py-1 text-[11px] text-slate-300">{tag}</span>)}</div></section></aside></>;
}