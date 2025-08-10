'use client';

import type { PlayerState } from '@/lib/types';
import { PLAYER_DIAMETER } from '@/lib/constants';

interface PlayerProps {
  player: PlayerState;
}

export const Player = ({ player }: PlayerProps) => {
  const scale = typeof window !== 'undefined' ? Math.min(window.innerWidth, window.innerHeight, 500) / 500 : 1;
  const scaledDiameter = PLAYER_DIAMETER * scale;

  return (
    <div
      className="absolute rounded-full transition-shadow duration-200 border-2 border-background/50"
      style={{
        width: `${scaledDiameter}px`,
        height: `${scaledDiameter}px`,
        backgroundColor: player.color,
        transform: `translate(${player.position.x * scale}px, ${player.position.y * scale}px) translate(-50%, -50%)`,
        boxShadow: player.isDashing
          ? `0 0 ${15 * scale}px ${5 * scale}px ${player.color}, inset 0 0 ${10*scale}px rgba(255,255,255,0.7)`
          : '0 4px 8px rgba(0,0,0,0.3)',
        willChange: 'transform, box-shadow',
      }}
    />
  );
};
