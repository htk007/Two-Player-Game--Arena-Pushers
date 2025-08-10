'use client';
import type { PlayerState } from '@/lib/types';
import { Player } from './Player';
import { ARENA_DIAMETER } from '@/lib/constants';

interface GameArenaProps {
  players: PlayerState[];
}

export const GameArena = ({ players }: GameArenaProps) => {
  return (
    <div
      className="relative bg-card rounded-full shadow-inner overflow-hidden border-4 border-card-foreground/10"
      style={{
        width: 'clamp(300px, 80vmin, 500px)',
        height: 'clamp(300px, 80vmin, 500px)',
      }}
    >
      <div className="absolute top-1/2 left-1/2 w-full h-full">
        {players.map(player => (
          <Player key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
};
