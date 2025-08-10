'use client';

import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PlayerState } from '@/lib/types';
import { cn } from '@/lib/utils';
import { DASH_COOLDOWN } from '@/lib/constants';

interface MobileControlsProps {
  onTouchStart: (key: string) => void;
  onTouchEnd: (key: string) => void;
  players: PlayerState[];
}

const ControlButton = ({ onTouchStart, onTouchEnd, controlKey, children, className }: any) => (
  <Button
    variant="ghost"
    className={cn("z-20 size-16 bg-card/50 backdrop-blur-sm text-foreground hover:bg-card/80 active:bg-card", className)}
    onTouchStart={() => onTouchStart(controlKey)}
    onTouchEnd={() => onTouchEnd(controlKey)}
    onContextMenu={(e) => e.preventDefault()}
  >
    {children}
  </Button>
);

export const MobileControls = ({ onTouchStart, onTouchEnd, players }: MobileControlsProps) => {
  const [player1, player2] = players;

  const getCooldownPercent = (cooldown: number) => {
      if (cooldown <= 0) return 100;
      return (1 - cooldown / DASH_COOLDOWN) * 100;
  }

  return (
    <div className="fixed inset-0 flex items-end justify-between p-4 pointer-events-none md:hidden">
      {/* Player 1 Controls */}
      <div className="grid grid-cols-3 grid-rows-3 gap-2 pointer-events-auto">
        <div className="col-start-2">
            <ControlButton onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} controlKey="p1_up"><ChevronUp size={32} /></ControlButton>
        </div>
        <div>
            <ControlButton onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} controlKey="p1_left"><ChevronLeft size={32} /></ControlButton>
        </div>
        <div className="row-start-2">
            <ControlButton onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} controlKey="p1_down"><ChevronDown size={32} /></ControlButton>
        </div>
        <div className="row-start-2">
            <ControlButton onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} controlKey="p1_right"><ChevronRight size={32} /></ControlButton>
        </div>
        <div className="relative col-span-3 mt-2">
          <Button
            variant="default"
            className="relative z-20 w-full h-16 text-lg font-bold overflow-hidden"
            style={{ backgroundColor: player1.color }}
            onTouchStart={() => onTouchStart('p1_dash')}
            onTouchEnd={() => onTouchEnd('p1_dash')}
            onContextMenu={(e) => e.preventDefault()}
            disabled={player1.dashCooldown > 0}
          >
             <div className="absolute top-0 left-0 h-full bg-black/30" style={{ width: `${100 - getCooldownPercent(player1.dashCooldown)}%` }}/>
            DASH
          </Button>
        </div>
      </div>

      {/* Player 2 Controls */}
      <div className="grid grid-cols-3 grid-rows-3 gap-2 pointer-events-auto">
        <div className="col-start-2">
            <ControlButton onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} controlKey="p2_up"><ChevronUp size={32} /></ControlButton>
        </div>
        <div>
            <ControlButton onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} controlKey="p2_left"><ChevronLeft size={32} /></ControlButton>
        </div>
        <div className="row-start-2">
            <ControlButton onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} controlKey="p2_down"><ChevronDown size={32} /></ControlButton>
        </div>
        <div className="row-start-2">
            <ControlButton onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} controlKey="p2_right"><ChevronRight size={32} /></ControlButton>
        </div>
        <div className="relative col-span-3 mt-2">
          <Button
            variant="default"
            className="relative z-20 w-full h-16 text-lg font-bold overflow-hidden"
            style={{ backgroundColor: player2.color }}
            onTouchStart={() => onTouchStart('p2_dash')}
            onTouchEnd={() => onTouchEnd('p2_dash')}
            onContextMenu={(e) => e.preventDefault()}
            disabled={player2.dashCooldown > 0}
          >
            <div className="absolute top-0 left-0 h-full bg-black/30" style={{ width: `${100 - getCooldownPercent(player2.dashCooldown)}%` }}/>
            DASH
          </Button>
        </div>
      </div>
    </div>
  );
};
