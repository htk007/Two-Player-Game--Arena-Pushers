'use client';

import { useIsMobile } from '@/hooks/use-mobile';
import { useGameLogic } from '@/hooks/useGameLogic';
import { GameArena } from '@/components/game/GameArena';
import { HUD } from '@/components/game/HUD';
import { MobileControls } from '@/components/game/MobileControls';
import { GameOverlay } from '@/components/game/GameOverlay';
import { Card } from '@/components/ui/card';

export default function Home() {
  const {
    gameState,
    players,
    winner,
    wins,
    countdown,
    koMessage,
    handleStartGame,
    handleResetGame,
    handleTouchStart,
    handleTouchEnd,
  } = useGameLogic();
  const isMobile = useIsMobile();

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-screen overflow-hidden bg-background font-body">
      <GameOverlay
        gameState={gameState}
        winner={winner}
        countdown={countdown}
        koMessage={koMessage}
        onStart={handleStartGame}
        onReset={handleResetGame}
      />

      <Card className="absolute top-4 sm:top-8 w-[calc(100%-2rem)] max-w-3xl p-4 shadow-lg z-10">
        <HUD
          scores={{ player1: players[0].score, player2: players[1].score }}
          wins={wins}
        />
      </Card>
      
      <div className="flex items-center justify-center flex-grow w-full">
         <GameArena players={players} />
      </div>

      {isMobile !== undefined && isMobile && (
        <MobileControls
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          players={players}
        />
      )}
      
      <footer className="absolute bottom-2 text-center text-xs text-muted-foreground">
        <p>P1: WASD to move, E to dash. P2: Arrows to move, Enter to dash.</p>
        <p>First to 3 KOs wins the match!</p>
      </footer>
    </div>
  );
}
