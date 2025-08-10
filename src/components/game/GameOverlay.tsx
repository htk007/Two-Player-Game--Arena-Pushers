'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { GameStatus } from '@/lib/types';
import { PLAYER_COLORS } from '@/lib/constants';

interface GameOverlayProps {
  gameState: GameStatus;
  winner: number | null;
  countdown: string;
  koMessage: string;
  onStart: () => void;
  onReset: () => void;
}

const OverlayContainer = ({ children }: { children: React.ReactNode }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-fade-in">
    {children}
  </div>
);

const AnimatedText = ({ text, className }: { text: string, className?: string }) => (
    <h1 className={`text-7xl sm:text-9xl font-black text-foreground drop-shadow-lg animate-scale-in ${className}`}>{text}</h1>
);

export const GameOverlay = ({ gameState, winner, countdown, koMessage, onStart, onReset }: GameOverlayProps) => {
  if (gameState === 'playing') return null;

  if (gameState === 'countdown') {
    return <OverlayContainer><AnimatedText text={countdown} /></OverlayContainer>;
  }

  if (gameState === 'ko') {
    return <OverlayContainer><AnimatedText text={koMessage} /></OverlayContainer>;
  }

  return (
    <OverlayContainer>
      <Card className="w-11/12 max-w-md text-center shadow-2xl animate-scale-in">
        <CardHeader>
          <CardTitle className="text-4xl sm:text-5xl font-black tracking-tighter">
            {gameState === 'pre-match' ? 'Arena Pushers' : `PLAYER ${winner} WINS!`}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <p className="text-muted-foreground">
            {gameState === 'pre-match'
              ? 'Push your opponent out of the arena. First to 3 KOs wins!'
              : 'A glorious victory! Care for another round?'}
          </p>
          <Button
            size="lg"
            onClick={gameState === 'pre-match' ? onStart : onReset}
            className="text-xl font-bold"
            style={winner ? { backgroundColor: PLAYER_COLORS[winner as keyof typeof PLAYER_COLORS] } : {}}
          >
            {gameState === 'pre-match' ? 'Start Game' : 'Play Again'}
          </Button>
        </CardContent>
      </Card>
    </OverlayContainer>
  );
};
