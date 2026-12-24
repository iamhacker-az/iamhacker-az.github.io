import React, { useEffect, useRef, useState } from 'react';

const PLAYLIST = 'https://open.spotify.com/playlist/7wVMTVmFIMGQ1qWkiWhOn7';

// Hər mahnı üçün: Spotify → Share → Copy Song Link → /track/ sonrasındakı ID
const TRACKS = [
  { title: "A Man Without Love", id: '0oUBuOO4g9P4lREqfqR5nq' },
  { title: "Angeleyes", id: '7rWgGyRK7RAqAAXy4bLft9' },
  { title: "Lay All Your Love On Me", id: '4euAGZTszWPrriggYK0HG9' },
  { title: "End of Beginning", id: '3qhlB30KknSejmIvZZLjOD' },
  { title: "Dark Paradise", id: '6qqdFWe7C4LsBjWbXQdsHA' },
  { title: "Ribs", id: '2MvvoeRt8NcOXWESkxWn3g' },
  { title: "Drive By", id: '0KAiuUOrLTIkzkpfpn9jb9' },
  { title: "International Love (feat. Chris Brown)", id: '62zFEHfAYl5kdHYOivj4BC' },
  { title: "Just Can’t Get Enough", id: '3JA9Jsuxr4xgHXEawAdCp4' },
  { title: "Out of My League", id: '2AYEOC02WLhUiOoaig2SEH' },
  { title: "Hit the Road Jack", id: '22PjDmIT2S8upSueZN300S' },
  { title: "Loser", id: '7bxaFZ1O3cHkgLKMsdC3xR' },
  { title: "Live While We're Young", id: '6aGjEZ7kq3YXgD0EDt80O5' },
  { title: "The One That Got Away", id: '3oL3XRtkP1WVbMxf7dtTdu' },
  { title: "sweets parade(萌妹进行曲版)", id: '6fISEv7df4sqwvlc9f9seb' },
  { title: "brooklynbloodpop x cannibal", id: '7cJDQnSV8DQ64K8pTTcoAz' },
  { title: "My Way", id: '3ejfcz0QPyV717Vd3ta04V' },
];
const uri = (i: number) => `spotify:track:${TRACKS[i].id}`;

// Albom şəkilləri Spotify oEmbed-dən gəlir
const covers: Record<string, Promise<any>> = {};
function __cover(el: HTMLElement | null, id: string){if(!el)return;covers[id]=covers[id]||fetch('https://open.spotify.com/oembed?url=https://open.spotify.com/track/'+id).then(r=>r.json()).then(d=>d.thumbnail_url).catch(()=>{delete covers[id]});covers[id].then(u=>{if(u){el.style.backgroundImage='url("'+u+'")';el.classList.add('has-art')}})}

let apiPromise: Promise<any> | null = null;
function loadApi() {
  apiPromise ??= new Promise(resolve => {
    (window as any).onSpotifyIframeApiReady = resolve;
    const s = document.createElement('script');
    s.src = 'https://open.spotify.com/embed/iframe-api/v1';
    document.body.appendChild(s);
  });
  return apiPromise;
}

const hasIds = TRACKS.every(t => !t.id.startsWith('TRACK_ID'));

export function SpotifyPlayer() {
  if (!hasIds) return <iframe title="Spotify playlist" src="https://open.spotify.com/embed/playlist/7wVMTVmFIMGQ1qWkiWhOn7?theme=0" width="100%" height="352" className="block rounded-xl" frameBorder="0" allow="autoplay; encrypted-media" loading="lazy" />;
  return <CustomPlayer />;
}

// The player lives outside React so music keeps playing between pages
const M: any = (window as any).__mp || ((window as any).__mp = {index:0,state:{position:0,duration:0,isPaused:true},ready:false,started:false,ctrl:null,subs:new Set,ended:false,init:false,
emit(){this.subs.forEach(f=>f())},
start(){if(this.init)return;this.init=true;const host=document.createElement("div");host.setAttribute("aria-hidden","true");host.style.cssText="position:fixed;left:0;top:0;width:300px;height:80px;opacity:0;pointer-events:none;z-index:-10";const el=document.createElement("div");host.appendChild(el);document.body.appendChild(host);
loadApi().then(api=>api.createController(el,{uri:uri(0),width:300,height:80},c=>{this.ctrl=c;c.addListener("ready",()=>{this.ready=true;this.emit()});c.addListener("playback_update",e=>{this.state=e.data;if(!e.data.isPaused)this.started=true;const{position:a,duration:b}=e.data;if(b>0&&a>=b&&!this.ended){this.ended=true;this.play(this.index+1)}else this.emit()})}))},
play(i){this.index=(i+TRACKS.length)%TRACKS.length;this.ended=false;this.started=true;this.state={position:0,duration:0,isPaused:true};this.ctrl?.loadUri(uri(this.index));this.ctrl?.play();this.emit()},
toggle(){this.ctrl?.togglePlay()},
stop(){this.ctrl?.pause();this.started=false;this.emit()},
title(){return TRACKS[this.index].title},
cover(el){__cover(el,TRACKS[this.index].id)}});

function CustomPlayer() {
  const [, force] = useState(0);
  useEffect(() => {
    const redraw = () => force(n => n + 1);
    M.subs.add(redraw); M.start(); redraw();
    return () => { M.subs.delete(redraw); };
  }, []);
  const index = M.index, state = M.state, ready = M.ready, ctrl = { current: M.ctrl }, play = (i: number) => M.play(i);

  return (
    /* From Uiverse.io by Praashoo7 - https://uiverse.io/Praashoo7/thin-sloth-31
       MIT License, Copyright (c) Praashoo7 (Prashant) */
    <section aria-label="Spotify playlist" className="tsp">
      <a className="tsp-head" href={PLAYLIST} target="_blank" rel="noopener noreferrer" aria-label="Open playlist on Spotify">
        <svg viewBox="0 0 64 64" width="50" height="50" aria-hidden="true"><circle cx="32" cy="32" r="25" fill="#3dca76" /><g fill="none" stroke="#fff" strokeLinecap="round"><path d="M18 25c9-3 21-2 29 3" strokeWidth="5" /><path d="M20 34c7-2 17-1 23 3" strokeWidth="4" /><path d="M21 42c6-1 13-1 18 2" strokeWidth="3" /></g></svg>
        <span>Cyber Security</span>
      </a>
      <ol className="tsp-list">
        {TRACKS.map((t, i) => {
          const playing = i === index && !state.isPaused;
          return <li key={t.id}>
            <button type="button" className="tsp-row" disabled={!ready} aria-current={i === index ? 'true' : undefined} aria-label={(playing ? 'Pause ' : 'Play ') + t.title}
              onClick={() => i === index && state.duration ? ctrl.current?.togglePlay() : play(i)}>
              <span className="tsp-mark" aria-hidden="true">{playing ? <span className="tsp-bars"><i /><i /><i /><i /></span> : <span className="tsp-play" />}</span>
              <span className="tsp-cover" aria-hidden="true" ref={el => __cover(el, t.id)} />
              <span className="min-w-0"><span className="tsp-name">{t.title}</span><span className="tsp-artist">Track {i + 1}</span></span>
            </button>
          </li>;
        })}
      </ol>
    </section>
  );
}
