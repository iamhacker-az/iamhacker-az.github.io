import React from 'react';

export function ThreatStream() {
  const [data, setData] = React.useState<any>(null);
  const [rows, setRows] = React.useState<any[]>([]);
  const [q, setQ] = React.useState('');
  const [paused, setPaused] = React.useState(false);
  const [info, setInfo] = React.useState('Click a row for details.');
  const next = React.useRef(0);
  React.useEffect(() => {
    const sample = { sample: true, total: 10000, feed: Array.from({ length: 40 }, (_, i) => ({ ip: ['192.0.2', '198.51.100', '203.0.113'][i % 3] + '.x', cc: ['CN', 'US', 'RU', 'IN', 'BR', 'DE'][i * 5 % 6], score: i % 3 ? 100 - i % 9 : 88 - i % 7, at: new Date(Date.now() - i * 97000).toISOString() })) };
    fetch(((window as any).__base || '.') + '/threats.json').then(r => r.ok ? r.json() : Promise.reject()).then(d => d.feed && d.feed.length ? d : sample).catch(() => sample).then(setData);
  }, []);
  React.useEffect(() => {
    if (!data) return;
    const take = () => { const n = next.current++; return { ...data.feed[n % data.feed.length], key: n }; };
    if (!next.current) setRows(Array.from({ length: 10 }, take).reverse());
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { const row = take(); setRows(old => [row, ...old].slice(0, 40)); }, 1100);
    return () => clearInterval(t);
  }, [data, paused]);
  const h = React.createElement;
  const view = rows.map(x => ({ ...x, sev: x.score >= 95 ? 'CRITICAL' : x.score >= 85 ? 'HIGH' : 'MEDIUM', when: x.at ? new Date(x.at).toLocaleString('en-GB') : '—' }))
    .filter(x => [x.ip, x.cc, x.sev].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  const line = (cls: string, cells: any[], props?: any) => h('div', { className: 'siem-row ' + cls, ...props }, ...cells.map((c, i) => h('span', { key: i }, c)));
  return h('section', { className: 'siem', 'aria-label': 'Threat feed' },
    h('div', { className: 'siem-head' }, h('h2', null, 'Threat feed'), h('span', { className: 'siem-tag', role: 'status' }, !data ? 'Loading…' : data.sample ? 'SAMPLE DATA' : 'Snapshot ' + new Date(data.updated).toLocaleString('en-GB'))),
    h('div', { className: 'siem-tools' },
      h('input', { value: q, onChange: e => setQ(e.target.value), placeholder: 'Filter: IP, country, CRITICAL', 'aria-label': 'Filter events' }),
      h('button', { type: 'button', 'aria-pressed': paused, onClick: () => setPaused(!paused) }, paused ? 'Resume' : 'Pause'),
      h('span', { className: 'siem-tag' }, (data ? data.total.toLocaleString('en-US') : '0') + ' listed IPs')),
    h('div', { className: 'siem-term' },
      line('siem-th', ['Last reported', 'Severity', 'Source IP (masked)', 'CC', 'Score']),
      h('div', { className: 'siem-feed' }, ...view.map(x => line(x.sev, [x.when, x.sev, x.ip, x.cc, x.score + '%'], {
        key: x.key, tabIndex: 0, onKeyDown: e => e.key === 'Enter' && e.currentTarget.click(),
        onClick: () => setInfo(x.ip + ' · ' + x.cc + ' · abuse confidence ' + x.score + '% · last reported ' + x.when) })))),
    h('p', { className: 'siem-note', 'aria-live': 'polite' }, info),
    h('p', { className: 'siem-note' }, 'Source: AbuseIPDB blacklist. The stream replays the latest snapshot; it is not live traffic.'));
}
