import type { Controls, PlayerState } from './types';

export const ARENA_DIAMETER = 500;
export const PLAYER_DIAMETER = 50;
export const PLAYER_RADIUS = PLAYER_DIAMETER / 2;

export const PLAYER_ACCELERATION = 0.5;
export const PLAYER_FRICTION = 0.95;
export const MAX_SPEED = 6;

export const DASH_COOLDOWN = 2000; // ms
export const DASH_DURATION = 150;  // ms
export const DASH_IMPULSE = 25;
export const DASH_FRICTION_MULTIPLIER = 0.98;

export const COLLISION_PUSH_FACTOR = 0.5;
export const DASH_COLLISION_MULTIPLIER = 2.5;

export const WINNING_SCORE = 3;

export const PLAYER_COLORS = {
  1: 'hsl(var(--primary))',
  2: 'hsl(var(--accent))',
};

export const INITIAL_PLAYER_STATE: Omit<PlayerState, 'id' | 'color'> = {
  position: { x: 0, y: 0 },
  velocity: { x: 0, y: 0 },
  isDashing: false,
  dashCooldown: 0,
  dashDuration: 0,
  score: 0,
};

export const PLAYER_CONTROLS: { [key: number]: Controls } = {
  1: {
    up: 'w',
    down: 's',
    left: 'a',
    right: 'd',
    dash: 'e',
  },
  2: {
    up: 'ArrowUp',
    down: 'ArrowDown',
    left: 'ArrowLeft',
    right: 'ArrowRight',
    dash: 'Enter',
  },
};
