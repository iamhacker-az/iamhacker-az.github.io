// AbuseIPDB blacklist → threats.json. Açar yalnız ABUSEIPDB_KEY mühit dəyişənindən oxunur.
import { writeFileSync } from 'node:fs';
const key = process.env.ABUSEIPDB_KEY;
if (!key) throw new Error('ABUSEIPDB_KEY yoxdur');
const res = await fetch('https://api.abuseipdb.com/api/v2/blacklist?limit=10000', { headers: { Key: key, Accept: 'application/json' } });
if (!res.ok) throw new Error('AbuseIPDB xətası: ' + res.status);
const { data } = await res.json();
if (!data?.length) throw new Error('Boş cavab, köhnə fayl saxlanılır');
const by = {};
for (const d of data) if (d.countryCode) by[d.countryCode] = (by[d.countryCode] || 0) + 1;
// IP-lər burada gizlədilir, tam ünvan sayta heç vaxt düşmür
const mask = ip => ip.includes(':') ? ip.split(':').slice(0, 2).join(':') + ':…' : ip.split('.').slice(0, 2).join('.') + '.x.x';
writeFileSync(process.argv[2] || 'threats.json', JSON.stringify({
  updated: new Date().toISOString(),
  total: data.length,
  avg: Math.round(data.reduce((s, d) => s + d.abuseConfidenceScore, 0) / data.length),
  countries: Object.entries(by).sort((a, b) => b[1] - a[1]),
  feed: data.slice(0, 40).map(d => ({ ip: mask(d.ipAddress), cc: d.countryCode || '??', score: d.abuseConfidenceScore, at: d.lastReportedAt })),
}));
