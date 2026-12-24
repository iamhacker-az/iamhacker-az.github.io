import { ScoreCard } from './ScoreCard.tsx';
import React from 'react';
import { SpotifyPlayer } from './SpotifyPlayer.tsx';
export function RightPanel() {
  return <aside data-name="Certificates and music" className="grid gap-4 items-start sm:grid-cols-2 xl:flex xl:flex-col xl:items-stretch">
    <ScoreCard />
    <SpotifyPlayer />
  </aside>;
}