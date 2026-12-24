import React, { useEffect, useRef, useState } from 'react';
const card = 'rounded-xl border border-slate-700/80 bg-[#031018]/95 p-4';
export function MdNote() {
  const w = window as any;
  const ref = useRef<HTMLDivElement>(null);
  const [toc, setToc] = useState<HTMLElement[]>([]);
  useEffect(() => {
    const el = ref.current!;
    el.innerHTML = document.getElementById('md')!.innerHTML;
    el.querySelectorAll('.headerlink').forEach(a => a.remove());
    el.querySelectorAll('pre').forEach(pre => {
      const b = document.createElement('button');
      b.textContent = 'Copy'; b.className = 'copy';
      b.onclick = () => navigator.clipboard?.writeText(pre.querySelector('code')?.textContent ?? '').then(() => { b.textContent = 'Copied'; });
      pre.appendChild(b);
    });
    setToc(Array.from(el.querySelectorAll('h2')));
  }, []);
  return <>
    <aside className={card + ' text-xs'}>
      <a href="#notes" className="block border-b border-slate-800 pb-3 text-slate-400 hover:text-cyan-300">← All sections</a>
      {w.__notes.map((n: any) => <a key={n.url} href={n.url} className={'mt-2 block rounded px-2 py-1.5 ' + (n.on ? 'bg-cyan-950/50 text-cyan-300' : 'text-slate-400')}>{n.title}</a>)}
    </aside>
    <article className="min-w-0 rounded-xl border border-slate-700/80 bg-[#03080e]/95 p-6"><div ref={ref} className="md" /></article>
    <aside className={card + ' text-xs'}><h2 className="font-mono font-semibold">ON THIS PAGE</h2>{toc.map(h => <button key={h.id} onClick={() => h.scrollIntoView({ behavior: 'smooth' })} className="mt-3 block text-left text-slate-300 hover:text-cyan-300">{h.textContent}</button>)}</aside>
  </>;
}
