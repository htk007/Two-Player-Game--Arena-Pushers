'use client';
import { PLAYER_COLORS, WINNING_SCORE } from '@/lib/constants';

interface HUDProps {
  scores: { player1: number; player2: number };
  wins: { player1: number; player2: number };
}

export const HUD = ({ scores, wins }: HUDProps) => {
  return (
    <div className="flex items-start justify-between w-full font-headline text-foreground">
      {/* Player 1 Score */}
      <div className="flex flex-col items-center flex-1 text-center">
        <h2 className="text-xl sm:text-2xl font-bold" style={{ color: PLAYER_COLORS[1] }}>
          Player 1
        </h2>
        <div className="flex items-baseline gap-2">
            <p className="text-4xl sm:text-6xl font-black" style={{ color: PLAYER_COLORS[1] }}>
                {scores.player1}
            </p>
            <span className="text-lg sm:text-2xl font-bold text-muted-foreground">/{WINNING_SCORE}</span>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">Wins: {wins.player1}</p>
      </div>

      {/* VS Separator */}
      <div className="px-2 sm:px-4 flex items-center h-full">
        <p className="text-2xl sm:text-4xl font-black text-muted-foreground self-center mt-6 sm:mt-8">VS</p>
      </div>

      {/* Player 2 Score */}
      <div className="flex flex-col items-center flex-1 text-center">
        <h2 className="text-xl sm:text-2xl font-bold" style={{ color: PLAYER_COLORS[2] }}>
          Player 2
        </h2>
        <div className="flex items-baseline gap-2">
            <p className="text-4xl sm:text-6xl font-black" style={{ color: PLAYER_COLORS[2] }}>
                {scores.player2}
            </p>
            <span className="text-lg sm:text-2xl font-bold text-muted-foreground">/{WINNING_SCORE}</span>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">Wins: {wins.player2}</p>
      </div>
    </div>
  );
};
