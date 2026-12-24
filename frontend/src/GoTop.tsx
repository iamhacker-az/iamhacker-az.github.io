import React, { useEffect } from 'react';

/* From Uiverse.io by AKAspidey01 - https://uiverse.io/AKAspidey01/orange-donkey-78
   MIT License, Copyright (c) AKAspidey01 (Sai Ganesh) */
export function GoTop() {
  // Mobil: aşağı sürüşdürəndə alt menyu gizlənir, əvəzinə bu düymə gəlir
  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 20) root.classList.remove('nav-hidden');
      else if (y > last + 4 && y > 80) root.classList.add('nav-hidden');
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const click = () => {
    if (window.matchMedia('(max-width: 767px)').matches) document.documentElement.classList.remove('nav-hidden');
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return <button type="button" onClick={click} className="go-top">
    <span className="go-top-icon" aria-hidden="true"><svg viewBox="0 0 1024 1024" width="20" height="20" fill="#000000"><path d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z" /><path d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z" /></svg></span>
    <span className="go-top-text go-top-desktop">Top</span><span className="go-top-text go-top-mobile">Menu</span>
  </button>;
}
