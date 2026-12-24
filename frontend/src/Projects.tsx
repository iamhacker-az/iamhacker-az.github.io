import React from 'react';
export function Projects() {
  const projects = [{
    name: 'Threat Hunter SIEM Lab',
    status: '● LIVE LAB // ACTIVE',
    description: 'Enterprise-grade home lab deploying Splunk Enterprise, Sysmon, and Zeek. Automated telemetry pipeline simulating APT attacks and validating custom Sigma & MITRE ATT&CK detection rules.',
    tags: ['Splunk', 'Sysmon', 'Sigma Rules', 'MITRE ATT&CK', 'Docker', 'Windows Event Logs'],
    position: '-782px -235px'
  }, {
    name: 'Subdomain & Origin IP Recon Engine',
    status: '● TOOL // v2.1.0',
    description: 'High-speed asynchronous Python engine for discovering hidden subdomains and bypassing WAFs/CDNs (Cloudflare) via SSL/TLS certificate transparency, DNS history, and Shodan scanning.',
    tags: ['Python', 'Asyncio', 'DNS Enumeration', 'Shodan API', 'SSL/TLS', 'WAF Bypass'],
    position: '-782px -441px'
  }, {
    name: 'Windows DFIR Triage Toolkit',
    status: '● TOOL // STABLE',
    description: 'PowerShell-based incident response triage script collecting critical volatile artifacts: Shimcache, Amcache, Prefetch, Registry hives, Event Logs, and NTFS Alternate Data Streams (ADS).',
    tags: ['PowerShell', 'DFIR', 'Windows Internals', 'Artifact Extraction', 'NTFS ADS', 'KAPE'],
    position: '-782px -635px'
  }];
  const colors = ['#2dd4bf', '#a78bfa', '#38bdf8'];
  const langs: [string, number, string][] = [['Python', 48, '#60a5fa'], ['PowerShell', 35, '#818cf8'], ['Splunk SPL', 12, '#c084fc'], ['Shell', 5, '#a3e635']];
  return <><section data-name="Projects" className="contact-panel min-w-0 p-6">
    <div className="flex flex-wrap items-center justify-between gap-2"><h1 className="font-mono text-base font-bold">PROJECTS <span className="text-violet-400">// CYBERSECURITY LABS &amp; TOOLKITS</span></h1><p className="rounded-full border border-slate-700 px-3 py-1 text-[11px] text-slate-400">3 Active Repositories · Open Source</p></div>
    <div className="mt-6 space-y-4">{projects.map((project, i) => <article key={project.name} data-name="Project card" className="project-card" style={{ '--c': colors[i] } as React.CSSProperties}>
      <div className="min-w-[240px] flex-1">
        <span className="project-status">{project.status}</span>
        <h2 className="mt-3 text-lg font-bold">{project.name}</h2>
        <p className="mt-2 text-xs leading-5 text-slate-300">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">{project.tags.map(tag => <span key={tag} className="rounded-full border border-slate-700 bg-slate-900/70 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">{tag}</span>)}</div>
        <a href="https://github.com/zerbaliy3v" target="_blank" rel="noopener noreferrer" className="contact-btn mt-4 inline-block">GitHub ↗</a>
      </div>
      <div className="project-preview"><div role="img" aria-label={project.name + ' preview'} style={{ backgroundImage: 'url(https://maker-devi-dev.s3-accelerate.amazonaws.com/user-files/user_3NnI5llC3ByNynU4XQ1ZTSYbSkP/projects-a13vz105col.png)', backgroundSize: '1344px 756px', backgroundPosition: project.position }} className="h-[108px] w-[174px]" /></div>
    </article>)}</div>
  </section>
  <aside data-name="Project details" className="space-y-4">
    <section className="contact-panel p-4"><h2 className="font-mono text-xs font-bold">PROJECT TECH STACK</h2>
      <div className="mt-4 flex flex-wrap gap-2">{['Python', 'PowerShell', 'Splunk', 'Docker', 'Bash', 'Sigma', 'KAPE', 'Wireshark', 'Suricata', 'Zeek'].map(tag => <span key={tag} className="rounded-lg border border-cyan-900 bg-cyan-950/40 px-2.5 py-1 font-mono text-[11px] text-cyan-100 hover:border-cyan-400">{tag}</span>)}</div>
    </section>
    <section className="contact-panel p-4"><h2 className="font-mono text-xs font-bold">GITHUB REPOSITORY STATS</h2>
      <dl className="mt-4 grid grid-cols-2 gap-2">{[['Total Stars', '342 ★'], ['Total Forks', '84'], ['Open Issues', '2'], ['Contributors', '5']].map(([k, v]) => <div key={k} className="rounded-lg border border-slate-800 bg-slate-900/50 p-2 text-center"><dd className="font-mono text-lg font-bold text-cyan-300">{v}</dd><dt className="text-[11px] text-slate-400">{k}</dt></div>)}</dl>
      <h3 className="mt-5 text-xs font-semibold">Active Contribution heatmap</h3>
      <div aria-label="Illustrative contribution heatmap" className="mt-2 grid gap-[3px]" style={{ gridTemplateColumns: 'repeat(16, minmax(0, 1fr))' }}>{Array.from({ length: 96 }, (_, i) => <span key={i} className={'aspect-square rounded-sm ' + (i % 11 === 0 ? 'bg-cyan-400' : i % 7 === 0 ? 'bg-cyan-800' : 'bg-[#10232c]')} />)}</div>
      <p className="mt-2 text-[11px] text-slate-400">246 commits this year</p>
      <h3 className="mt-5 text-xs font-semibold">Top Language</h3>
      <div className="mt-2 flex h-2 overflow-hidden rounded-full">{langs.map(([n, v, c]) => <span key={n} style={{ width: v + '%', background: c }} />)}</div>
      <ul className="mt-3 grid grid-cols-2 gap-1 text-[11px] text-slate-400">{langs.map(([n, v, c]) => <li key={n}><span style={{ color: c }}>●</span> {n} {v}%</li>)}</ul>
    </section>
  </aside></>;
}
