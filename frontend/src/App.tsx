import { GoTop } from './GoTop.tsx';
import { MobileNav } from './MobileNav.tsx';
import { load, urlFor } from './router.ts';
import { MdNote } from './MdNote.tsx';
import React, { useEffect, useState } from 'react';
import { Header } from './Header.tsx';
import { Sidebar } from './Sidebar.tsx';
import { Dashboard } from './Dashboard.tsx';
import { RightPanel } from './RightPanel.tsx';
import { Posts } from './Posts.tsx';
import { Projects } from './Projects.tsx';
import { Contact } from './Contact.tsx';
import { Labs } from './Labs.tsx';
import { Notes } from './Notes.tsx';

export const App = () => {
  const w = window as any;
  const route: string = w.__route || 'home';
  const page = route.split('-')[0];
  const [, setTick] = useState(0);
  useEffect(() => {
    const done = () => setTick(t => t + 1);
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest('a');
      if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || a.target || a.hasAttribute('download')) return;
      const href = a.getAttribute('href') || '';
      const url = href.startsWith('#') && href.length > 1 ? urlFor(href.slice(1)) : a.href;
      if (!url.startsWith(w.__base + '/') || !url.split('#')[0].endsWith('.html')) return;
      e.preventDefault();
      load(url, true, done);
    };
    const hash = () => {
      const h = location.hash.slice(1);
      if (!h) return;
      const url = urlFor(h);
      history.replaceState({}, '', url);
      load(url, false, done);
    };
    const pop = () => { if (!location.hash) load(location.href, false, done); };
    document.addEventListener('click', click);
    window.addEventListener('hashchange', hash);
    window.addEventListener('popstate', pop);
    hash();
    return () => { document.removeEventListener('click', click); window.removeEventListener('hashchange', hash); window.removeEventListener('popstate', pop); };
  }, []);
  return <div id="home" data-name="Site" className="relative isolate font-sans text-slate-100">
    <div aria-hidden="true" data-name="Page background" className="pointer-events-none fixed inset-0 -z-10 bg-[#02060a]" style={{backgroundImage: 'linear-gradient(160deg, #080b19 0%, #07151b 55%, #02060a 100%)'}} />
    <div aria-hidden="true" data-name="Background image" className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(https://maker-devi-dev.s3-accelerate.amazonaws.com/user-files/user_3NnI5llC3ByNynU4XQ1ZTSYbSkP/image_e0328211-09d2xgf7b4mm.jpg)' }} />
    <img aria-hidden="true" alt="" src={`${(window as any).__base}/web-purple.svg`} className="pointer-events-none fixed -z-10 w-[min(520px,45vw)] left-0 top-0" /><img aria-hidden="true" alt="" src={`${(window as any).__base}/web-cyan.svg`} className="pointer-events-none fixed -z-10 w-[min(520px,45vw)] right-0 top-0 -scale-x-100" /><img aria-hidden="true" alt="" src={`${(window as any).__base}/web-purple.svg`} className="pointer-events-none fixed -z-10 w-[min(520px,45vw)] bottom-0 left-0 -scale-y-100" />
    <div className="relative mx-auto w-full max-w-[1560px] px-4 py-6"><Header page={page} /><main key={location.href} aria-label="Page content" className={`mt-5 grid grid-cols-1 gap-4 ${page === 'home' ? 'is-home' : route.startsWith('notes-') ? 'is-note' : ''} lg:[&>*:nth-child(3)]:col-span-2 xl:[&>*:nth-child(3)]:col-span-1 ${page === 'home' ? 'items-start xl:items-stretch lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_280px]' : 'items-start max-lg:[&>*:first-child]:order-last lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_280px]'}`}>{route.includes('-') ? <MdNote /> : page === 'posts' ? <Posts /> : <><Sidebar />{ page === 'projects' ? <Projects /> : page === 'contact' ? <Contact /> : page === 'labs' ? <Labs /> : page === 'notes' ? <Notes /> : <><Dashboard /><RightPanel /></>}</>}</main></div>
    <MobileNav key={String(location.href)} page={page} />
    <GoTop />
  </div>;
};
