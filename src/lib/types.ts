export interface Vector {
  x: number;
  y: number;
}

export interface PlayerState {
  id: number;
  position: Vector;
  velocity: Vector;
  isDashing: boolean;
  dashCooldown: number;
  dashDuration: number;
  score: number;
  color: string;
}

export type GameStatus = 'pre-match' | 'countdown' | 'playing' | 'ko' | 'post-match';

export interface Controls {
  up: string;
  down: string;
  left: string;
  right: string;
  dash: string;
}
