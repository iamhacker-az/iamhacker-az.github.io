import React from 'react';
import { LayoutGrid, Hexagon, CloudCog, Router, AppWindow, FileCode, SquareTerminal, Languages, Folder } from 'lucide-react';
import { PiLinuxLogo } from 'react-icons/pi';

export const GROUPS: { title: string; color: string; items: { name: string; slug?: string; Icon: any; color: string }[] }[] = [
  { title: 'Certifications', color: '#7c7ce0', items: [
    { name: 'BTL1', Icon: Hexagon, color: '#fb7199' },
    { name: 'SAL1', Icon: CloudCog, color: '#22e584' },
    { name: 'CCNA', Icon: Router, color: '#22d3ee' }] },
  { title: 'Systems & Scripting', color: '#4fa9bd', items: [
    { name: 'Linux', Icon: PiLinuxLogo, color: '#94a3b8' },
    { name: 'Windows', Icon: AppWindow, color: '#94a3b8' },
    { name: 'Python', Icon: FileCode, color: '#94a3b8' },
    { name: 'PowerShell', Icon: SquareTerminal, color: '#94a3b8' },
    { name: 'Bash', Icon: SquareTerminal, color: '#94a3b8' }] },
  { title: 'Language', color: '#34c77b', items: [
    { name: 'English', Icon: Languages, color: '#94a3b8' }] },
];
// Yuxarıda olmayan qovluqlar avtomatik "Other" qrupuna düşür
export type Section = { slug: string; title: string; text: string };
const known = GROUPS.flatMap(g => g.items.map(i => i.name.toLowerCase()));
export const EXTRA: Section[] = ((window as any).__sections || []).filter((s: Section) => !known.includes(s.slug));
if (EXTRA.length) GROUPS.push({ title: 'Other', color: '#94a3b8', items: EXTRA.map(s => ({ name: s.title, slug: s.slug, Icon: Folder, color: '#94a3b8' })) });
export const slugOf = (i: { name: string; slug?: string }) => i.slug || i.name.toLowerCase();
export const AllIcon = LayoutGrid;
export type Entry = { section: string; title: string; url: string };
export const pages = (): Entry[] => (window as any).__index || [];
export const countOf = (name?: string) =>
  String(pages().filter(p => !name || p.section === name.toLowerCase()).length).padStart(2, '0');
