const w = window as any;
w.__base = new URL(w.__base + '/', location.href).href.replace(/\/$/, '');
w.__notes = w.__notes.map((n: any) => ({ ...n, url: new URL(n.url, location.href).href }));
w.__index = (w.__index || []).map((p: any) => ({ ...p, url: w.__base + '/' + p.url }));
let latest = 0;
export async function load(url: string, push: boolean, done: () => void) {
  const id = ++latest;
  try {
    const res = await fetch(url.split('#')[0]);
    if (!res.ok) throw new Error();
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    if (id !== latest) return;
    const data = JSON.parse(doc.getElementById('data')!.textContent!);
    document.getElementById('md')!.innerHTML = doc.getElementById('md')!.innerHTML;
    w.__notes = data.notes.map((n: any) => ({ ...n, url: new URL(n.url, url).href }));
    w.__route = data.route;
    document.title = doc.title;
    if (push) history.pushState({}, '', url);
    window.dispatchEvent(new Event('spa'));
    done();
    window.scrollTo(0, 0);
  } catch {
    location.href = url;
  }
}
export const urlFor = (hash: string) => {
  const base = hash.split('-q=')[0];
  const file = base === 'home' ? 'index' : base.startsWith('notes-') ? base.slice(6) + '/index' : base;
  return `${w.__base}/${file}.html` + (hash.includes('-q=') ? '#' + hash : '');
};
