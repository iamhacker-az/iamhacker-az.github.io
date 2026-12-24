import React, { useState } from 'react';
const h: any = React.createElement;
export function IncidentChain() {
  const ctfs = (window as any).CTFS || [];
  const [pick, setPick] = useState(0);
  const [on, setOn] = useState(0);
  const ctf = ctfs[pick];
  if (!ctf) return null;
  const steps = ctf.steps.map(x => [x.time, x.name, x.id, x.technique, x.color || '#22d3ee', x.log, x.note, x.detect]);
  const [time, name, id, technique, color, log, note, detect] = steps[Math.min(on, steps.length - 1)];
  const mono = 'JetBrains Mono, monospace';
  const label = t => h('p', { style: { fontSize: 12, color: '#94a3b8', marginBottom: 8 } }, t);
  const nav = (t, to) => h('button', { type: 'button', disabled: to < 0 || to >= steps.length, onClick: () => setOn(to),
    style: { minHeight: 40, padding: '0 16px', borderRadius: 999, border: '1px solid #334155', fontSize: 13, opacity: to < 0 || to >= steps.length ? 0.4 : 1 } }, t);
  return h('section', { 'data-name': 'Security detection dashboard', style: { border: '1px solid #1e293b', borderRadius: 20, background: '#05080d', padding: 20, minWidth: 0 } },
    h('div', { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 } },
      h('h2', { style: { fontSize: 20, fontWeight: 700 } }, 'Incident timeline'),
      h('span', { style: { fontSize: 12, color: '#94a3b8', border: '1px solid #334155', borderRadius: 999, padding: '4px 12px' } }, ctf.example ? 'Example data' : ctf.platform + ' · ' + (ctf.team === 'red' ? 'Red' : 'Blue'))),
    h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 } },
      ...ctfs.map((c, i) => h('button', { key: i, type: 'button', 'aria-pressed': i === pick, onClick: () => { setPick(i); setOn(0); },
        style: { padding: '6px 14px', borderRadius: 999, fontSize: 13, border: '1px solid ' + (i === pick ? '#22d3ee' : '#334155'), color: i === pick ? '#67e8f9' : '#94a3b8' } }, (c.example ? 'Example: ' : '') + c.name)),
      ctf.link && /^(https?:|[\w.\/-]+$)/.test(ctf.link) ? h('a', { href: ctf.link, style: { alignSelf: 'center', fontSize: 13, color: '#7dd3fc' } }, 'Write-up ↗') : null),
    h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(116px, 1fr))', gap: 8, marginTop: 16 } },
      ...steps.map((s2, i) => h('button', { key: i, type: 'button', 'aria-pressed': i === on, onClick: () => setOn(i),
        style: { textAlign: 'left', padding: 12, borderRadius: 14, border: '1px solid ' + (i === on ? s2[4] : '#1e293b'),
          background: i === on ? s2[4] + '22' : '#0b111c', boxShadow: i === on ? '0 0 24px ' + s2[4] + '55' : 'none', transition: 'all .2s' } },
        h('span', { style: { display: 'block', height: 4, borderRadius: 4, marginBottom: 10, background: i <= on ? s2[4] : '#273042' } }),
        h('span', { style: { display: 'block', fontFamily: mono, fontSize: 11, color: '#94a3b8' } }, s2[0]),
        h('span', { style: { display: 'block', fontSize: 13, fontWeight: 600, marginTop: 4 } }, s2[1])))),
    h('div', { 'aria-live': 'polite', style: { marginTop: 16, borderRadius: 16, border: '1px solid ' + color + '66', background: '#080d16', padding: 18 } },
      h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 } },
        h('span', { style: { fontFamily: mono, fontWeight: 700, fontSize: 13, color: '#05080d', background: color, borderRadius: 8, padding: '4px 10px' } }, id),
        h('h3', { style: { fontSize: 18, fontWeight: 700 } }, technique),
        h('a', { href: 'https://attack.mitre.org/techniques/' + id.replace('.', '/') + '/', target: '_blank', rel: 'noopener noreferrer',
          style: { marginLeft: 'auto', fontSize: 13, color: '#7dd3fc' } }, 'MITRE ATT&CK ↗')),
      h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginTop: 16 } },
        h('div', { style: { minWidth: 0 } }, label('Log'),
          h('pre', { style: { fontFamily: mono, fontSize: 12, lineHeight: 1.8, whiteSpace: 'pre-wrap', wordBreak: 'break-word', background: '#02040a', borderRadius: 12, padding: 14 } }, log)),
        h('div', null, label('Analyst note'), h('p', { style: { fontSize: 14, lineHeight: 1.7, whiteSpace: 'pre-line' } }, note), detect ? h('pre', { style: { fontFamily: mono, fontSize: 12, whiteSpace: 'pre-wrap', background: '#02040a', borderRadius: 12, padding: 12, marginTop: 10 } }, detect) : null)),
      h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 } },
        nav('Previous', on - 1), h('span', { style: { fontSize: 12, color: '#94a3b8' } }, time + ', step ' + (on + 1) + ' of ' + steps.length), nav('Next', on + 1))));
}
