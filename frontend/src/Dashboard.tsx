import { ThreatStream } from './ThreatStream.tsx';
import React from 'react';
import { usePosts } from './posts-data.ts';

export function Dashboard() {
  const posts = usePosts();
  const events = [
    { id: '1', time: '14:02', name: 'Suspicious email', type: 'Phishing' },
    { id: '2', time: '14:05', name: 'Unusual login', type: 'Authentication' },
    { id: '3', time: '14:15', name: 'Network activity', type: 'Network' },
    { id: '4', time: '14:18', name: 'Suspicious process', type: 'Endpoint' },
    { id: '5', time: '14:25', name: 'File detected', type: 'Malware' }
  ];
  return <div data-name="Home dashboard" className="grid min-w-0 gap-4 lg:grid-rows-[auto_1fr]">
    <section data-name="Introduction" className="hero2 hero-globe">
      <img className="hero-anime" src={`${(window as any).__base}/assets/bg.gif`} alt="" />
      <video src={`${(window as any).__base}/assets/globe.mp4`} poster={`${(window as any).__base}/assets/globe.jpg`} autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches} loop muted playsInline aria-hidden="true" />
      <div>
        <span className="kicker">// CYBERSECURITY</span>
        <h1>Cyber Security Analyst</h1>
        <p>Investigations, write-ups and notes on what I’m learning.</p>
        <div className="stats"><span><b>{posts.length}</b>posts</span><span><b>{((window as any).__sections || []).length}</b>note sections</span></div>
      </div>
    </section>
    <ThreatStream />
  </div>;
}
