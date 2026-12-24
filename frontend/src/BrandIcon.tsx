import React from 'react';
const FILES = { discord: 'discord.svg', hackthebox: 'hackthebox.svg', linkedin: 'linkedin.svg', proton: 'proton-mail.svg', tryhackme: 'tryhackme.svg' };
// Fayllar: docs/assets/icons/
export function BrandIcon({ name, className }: { name: keyof typeof FILES | 'github'; className: string }) {
  const url = (file: string) => (window as any).__base + '/assets/icons/' + file;
  const img = (file: string, extra = '') => <img src={url(file)} alt="" aria-hidden="true" className={'object-contain ' + className + extra} />;
  return name === 'github' ? <>{img('github-dark.png', ' ic-dark')}{img('github-light.png', ' ic-light')}</> : img(FILES[name]);
}
