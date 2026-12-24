import React, { useState } from 'react';
import { BrandIcon } from './BrandIcon.tsx';
import { Link2, ExternalLink, Copy, Check, Download, Send } from 'lucide-react';
export function Contact() {
  const [copied, setCopied] = useState('');
  const copy = (value: string, label: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText(value).then(() => setCopied(label)).catch(() => setCopied(''));
  };
  const contacts = [{
    color: '#8b6dff',
    icon: <BrandIcon name="proton" className="h-12 w-12" />,
    name: 'ProtonMail',
    value: 'zerbaliy3v@proton.me',
    detail: 'Encrypted Mail · Primary',
    url: 'mailto:zerbaliy3v@proton.me',
    copy: true
  }, {
    color: '#007ebb',
    icon: <BrandIcon name="linkedin" className="h-12 w-12" />,
    name: 'LinkedIn',
    value: 'linkedin.com/in/zerbaliy3v',
    detail: 'Professional Network',
    url: 'https://linkedin.com/in/zerbaliy3v',
    copy: false
  }, {
    color: '#94a3b8',
    icon: <BrandIcon name="github" className="h-12 w-12" />,
    name: 'GitHub',
    value: 'github.com/zerbaliy3v',
    detail: 'Code & Threat Labs',
    url: 'https://github.com/zerbaliy3v',
    copy: false
  }, {
    color: '#9fef00',
    icon: <BrandIcon name="hackthebox" className="h-12 w-12" />,
    name: 'Hack The Box',
    value: 'app.hackthebox.com/profile/zerbaliy3v',
    detail: 'Rank: Pro Hacker',
    url: 'https://app.hackthebox.com/profile/zerbaliy3v',
    copy: false
  }, {
    color: '#d32027',
    icon: <BrandIcon name="tryhackme" className="h-12 w-12" />,
    name: 'TryHackMe',
    value: 'tryhackme.com/p/zerbaliy3v',
    detail: 'Level 12 · Active',
    url: 'https://tryhackme.com/p/zerbaliy3v',
    copy: false
  }, {
    color: '#5865f2',
    icon: <BrandIcon name="discord" className="h-12 w-12" />,
    name: 'Discord',
    value: 'zerbaliy3v',
    detail: 'Direct Messaging',
    url: '',
    copy: true
  }];
  const publicKey = `-----BEGIN PGP PUBLIC KEY BLOCK-----
Comment: User ID:	zerbaliy3v <zerbaliy3v@proton.me>
Comment: Valid from:	12/21/2026 11:31 PM
Comment: Valid until:	12/21/2029 12:00 PM
Comment: Type:	255-bit EdDSA (secret key available)
Comment: Usage:	Signing, Encryption, Certifying User IDs
Comment: Fingerprint:	3DF8E5DDC9FB01E4535B5DD1DC4A6CF9943B1E3C


mDMEayl+fBYJKwYBBAHaRw8BAQdAMN/by7zenm4pqbkzamAZ6KjW4V0ZGFIsLp57
u0PNj0e0IXplcmJhbGl5M3YgPHplcmJhbGl5M3ZAcHJvdG9uLm1lPoiZBBMWCgBB
FiEEPfjl3cn7AeRTW13R3Eps+ZQ7HjwFAmspfnwCGwMFCQWkSgQFCwkIBwICIgIG
FQoJCAsCBBYCAwECHgcCF4AACgkQ3Eps+ZQ7HjxawwD/YlvRYoNMXq5xbbopFeP6
5rN8ukMLfZUe99eipLcWqJoBAKk56c3j9SZWThYOlSUCiVgN6AhlyZb6tR97A3cB
RzsOuDgEayl+fBIKKwYBBAGXVQEFAQEHQLkQB6S9oMF6hsrxM5kEonEXtncjh8pr
0GYMPztaO5hdAwEIB4h+BBgWCgAmFiEEPfjl3cn7AeRTW13R3Eps+ZQ7HjwFAmsp
fnwCGwwFCQWkSgQACgkQ3Eps+ZQ7HjyWkwEAywRrxeIgiBKE1n70rJNVjeQMOMgF
Oh/H+vLS98m93BQA/1xB79cwDppu8WHWGtC7VZxQKMXNJYrTEl4bHFvRiRUO
=F6RY
-----END PGP PUBLIC KEY BLOCK-----
`;
  return <><section data-name="Contact directory" className="contact-panel flex min-w-0 flex-col p-6 lg:self-stretch">
    <h1 className="font-mono text-base font-bold">CONTACT</h1>
    <p className="mt-2 font-mono text-[11px] text-slate-400">zerbaliy3v · Cyber Security Analyst</p>
    <div className="mt-6 grid flex-1 gap-3 sm:grid-cols-2 md:auto-rows-fr md:grid-cols-3">{contacts.map(c => {
      const web = c.url.startsWith('https:');
      const handle = c.value.split('/').pop() as string;
      const main = web ? { label: 'Copy URL', text: c.url } : { label: c.url ? 'Copy Email' : 'Copy ID', text: c.value };
      return <article data-name="Contact method" key={c.name} className="contact-card" style={{ '--c': c.color } as React.CSSProperties}>
        <span className="contact-tile">{c.icon}</span>
        <div className="w-full min-w-0 text-center"><h2 className="text-sm font-semibold">{c.name}</h2><p className="truncate font-mono text-[10px] text-slate-400" title={c.value + ' · ' + c.detail}>{c.detail}</p></div>
        <button type="button" onClick={() => copy(main.text, c.name)} className="contact-btn inline-flex items-center gap-2"><Link2 size={14} />{copied === c.name ? 'Copied ✓' : main.label}</button>
        <div className="flex gap-2">
          {c.url && <a href={c.url} target={web ? '_blank' : undefined} rel="noopener noreferrer" className="contact-mini" title={web ? 'Open ' + c.name : 'Write e-mail'} aria-label={web ? 'Open ' + c.name : 'Write e-mail'}>{web ? <ExternalLink size={15} /> : <Send size={15} />}</a>}
          {web && <button type="button" onClick={() => copy(handle, c.name + '-id')} className="contact-mini" title="Copy username" aria-label={'Copy ' + c.name + ' username'}>{copied === c.name + '-id' ? <Check size={15} /> : <Copy size={15} />}</button>}
          {c.name === 'Discord' && <a href="https://discord.com/app" target="_blank" rel="noopener noreferrer" className="contact-mini" title="Open Discord" aria-label="Open Discord"><ExternalLink size={15} /></a>}
          {c.name === 'ProtonMail' && <a href={'data:application/pgp-keys;charset=utf-8,' + encodeURIComponent(publicKey)} download="zerbaliy3v-public.asc" className="contact-mini" title="Download PGP key" aria-label="Download PGP key"><Download size={15} /></a>}
        </div>
      </article>;
    })}</div>
    <p className="mt-5 rounded-lg border border-violet-900/60 bg-violet-950/30 p-3 text-xs text-slate-300">🔒 All communications are handled securely. PGP encryption strongly encouraged.</p>
  </section>
  <aside data-name="Contact details" className="space-y-4">
    <section className="contact-panel p-4"><h2 className="font-mono text-xs font-bold">PGP PUBLIC KEY &amp; FINGERPRINT</h2>
      <div className="mt-4 rounded-lg border border-cyan-900 bg-[#06151c] p-3 text-center font-mono text-[12px] leading-6 text-cyan-200"><span className="block text-[10px] text-slate-400">FINGERPRINT</span>3DF8 E5DD C9FB 01E4 535B<br />5DD1 DC4A 6CF9 943B 1E3C</div>
      <button type="button" onClick={() => copy('3DF8E5DDC9FB01E4535B5DD1DC4A6CF9943B1E3C', 'fp')} className="contact-btn mt-3 w-full">{copied === 'fp' ? 'Copied ✓' : 'Copy Fingerprint'}</button>
      <a href={`data:application/pgp-keys;charset=utf-8,${encodeURIComponent(publicKey)}`} download="zerbaliy3v-public.asc" className="contact-btn mt-2 block w-full text-center">↓ Download Public Key</a>
    </section>
    <section className="contact-panel p-4 text-center"><h2 className="text-left font-mono text-xs font-bold">vCard / QR CONNECT</h2>
      <div className="qr-frame"><img src={`${(window as any).__base}/contact-qr.svg`} alt="QR code with zerbaliy3v contact card" className="h-[160px] w-[160px] rounded-lg bg-white p-1" /></div>
      <p className="mt-3 font-mono text-xs font-bold">SCAN TO SAVE CONTACT</p><p className="mt-1 text-[11px] text-slate-400">vCard · email and website links</p>
    </section>
  </aside></>;
}
