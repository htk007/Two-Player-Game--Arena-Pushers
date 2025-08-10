'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import type { PlayerState, GameStatus, Vector } from '@/lib/types';
import {
  ARENA_DIAMETER,
  PLAYER_DIAMETER,
  PLAYER_RADIUS,
  PLAYER_ACCELERATION,
  PLAYER_FRICTION,
  MAX_SPEED,
  DASH_COOLDOWN,
  DASH_DURATION,
  DASH_IMPULSE,
  DASH_FRICTION_MULTIPLIER,
  WINNING_SCORE,
  PLAYER_COLORS,
  PLAYER_CONTROLS,
  INITIAL_PLAYER_STATE,
  COLLISION_PUSH_FACTOR,
  DASH_COLLISION_MULTIPLIER
} from '@/lib/constants';

const ARENA_RADIUS = ARENA_DIAMETER / 2;

const createInitialPlayers = (): [PlayerState, PlayerState] => [
  {
    id: 1,
    ...INITIAL_PLAYER_STATE,
    position: { x: -ARENA_RADIUS / 2, y: 0 },
    color: PLAYER_COLORS[1],
  },
  {
    id: 2,
    ...INITIAL_PLAYER_STATE,
    position: { x: ARENA_RADIUS / 2, y: 0 },
    color: PLAYER_COLORS[2],
  },
];

export const useGameLogic = () => {
  const [gameState, setGameState] = useState<GameStatus>('pre-match');
  const [players, setPlayers] = useState<[PlayerState, PlayerState]>(createInitialPlayers());
  const [winner, setWinner] = useState<number | null>(null);
  const [wins, setWins] = useState({ player1: 0, player2: 0 });
  const [countdown, setCountdown] = useState<string>('');
  const [koMessage, setKoMessage] = useState<string>('');

  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const touchState = useRef<{ [key: string]: boolean }>({});
  const gameLoopRef = useRef<number>();
  const lastUpdateTime = useRef<number>(performance.now());
  const isHandlingKO = useRef(false);

  useEffect(() => {
    try {
      const savedWins = localStorage.getItem('arena-pusher-wins');
      if (savedWins) {
        const parsedWins = JSON.parse(savedWins);
        if (typeof parsedWins.player1 === 'number' && typeof parsedWins.player2 === 'number') {
            setWins(parsedWins);
        }
      }
    } catch (error) {
        console.error("Failed to load wins from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
        localStorage.setItem('arena-pusher-wins', JSON.stringify(wins));
    } catch(error) {
        console.error("Failed to save wins to localStorage", error);
    }
  }, [wins]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    keysPressed.current[e.key.toLowerCase()] = true;
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    keysPressed.current[e.key.toLowerCase()] = false;
  }, []);

  const handleTouchStart = useCallback((key: string) => {
    touchState.current[key] = true;
  }, []);

  const handleTouchEnd = useCallback((key: string) => {
    touchState.current[key] = false;
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  const resetRound = useCallback((resetScores = false) => {
    setPlayers(currentPlayers => {
        const p1Score = resetScores ? 0 : currentPlayers[0].score;
        const p2Score = resetScores ? 0 : currentPlayers[1].score;
        return [
            { ...currentPlayers[0], ...INITIAL_PLAYER_STATE, position: { x: -ARENA_RADIUS / 2, y: 0 }, score: p1Score },
            { ...currentPlayers[1], ...INITIAL_PLAYER_STATE, position: { x: ARENA_RADIUS / 2, y: 0 }, score: p2Score },
        ]
    });
  }, []);

  const startCountdown = useCallback((onComplete: () => void) => {
    setGameState('countdown');
    let count = 3;
    setCountdown(String(count));
    const interval = setInterval(() => {
      count--;
      if (count > 0) {
        setCountdown(String(count));
      } else if (count === 0) {
        setCountdown('GO!');
      } else {
        clearInterval(interval);
        setCountdown('');
        onComplete();
      }
    }, 1000);
  }, []);

  const handleKO = useCallback((loserId: number) => {
    if (isHandlingKO.current) return;
    isHandlingKO.current = true;

    setGameState('ko');
    const winnerId = loserId === 1 ? 2 : 1;
    
    setKoMessage(`PLAYER ${winnerId} SCORES!`);
    
    setPlayers(prevPlayers => {
        const newPlayers = [...prevPlayers] as [PlayerState, PlayerState];
        const winnerPlayer = newPlayers[winnerId - 1];
        
        if (winnerPlayer.score < WINNING_SCORE) {
          winnerPlayer.score++;
        }
        
        const matchWinner = winnerPlayer.score >= WINNING_SCORE ? winnerId : null;

        if (matchWinner) {
            setWinner(matchWinner);
            setGameState('post-match');
            setWins(prev => winnerId === 1 ? { ...prev, player1: prev.player1 + 1 } : { ...prev, player2: prev.player2 + 1 });
        } else {
            setTimeout(() => {
                resetRound();
                startCountdown(() => {
                  setGameState('playing');
                  isHandlingKO.current = false;
                });
            }, 2000);
        }
        return newPlayers;
    });
  }, [resetRound, startCountdown]);

  const gameTick = useCallback(() => {
    const now = performance.now();
    const deltaTime = now - lastUpdateTime.current;
    lastUpdateTime.current = now;

    setPlayers(currentPlayers => {
      const newPlayers = currentPlayers.map(p => ({ ...p, velocity: { ...p.velocity }, position: { ...p.position } }));

      // Update players
      newPlayers.forEach(player => {
        const controls = PLAYER_CONTROLS[player.id];

        const input = {
          up: keysPressed.current[controls.up] || touchState.current[`p${player.id}_up`],
          down: keysPressed.current[controls.down] || touchState.current[`p${player.id}_down`],
          left: keysPressed.current[controls.left] || touchState.current[`p${player.id}_left`],
          right: keysPressed.current[controls.right] || touchState.current[`p${player.id}_right`],
          dash: keysPressed.current[controls.dash] || touchState.current[`p${player.id}_dash`],
        };

        // Movement
        let move: Vector = { x: 0, y: 0 };
        if (input.up) move.y -= 1;
        if (input.down) move.y += 1;
        if (input.left) move.x -= 1;
        if (input.right) move.x += 1;

        if(move.x !== 0 || move.y !== 0) {
            const len = Math.sqrt(move.x * move.x + move.y * move.y);
            move.x /= len;
            move.y /= len;
        }

        player.velocity.x += move.x * PLAYER_ACCELERATION;
        player.velocity.y += move.y * PLAYER_ACCELERATION;
        
        // Dash
        player.dashCooldown = Math.max(0, player.dashCooldown - deltaTime);
        player.dashDuration = Math.max(0, player.dashDuration - deltaTime);
        player.isDashing = player.dashDuration > 0;

        if (input.dash && player.dashCooldown === 0) {
          player.dashCooldown = DASH_COOLDOWN;
          player.dashDuration = DASH_DURATION;
          const moveDir = (move.x === 0 && move.y === 0) ? (player.id === 1 ? {x: 1, y: 0} : {x: -1, y: 0}) : move;
          player.velocity.x += moveDir.x * DASH_IMPULSE;
          player.velocity.y += moveDir.y * DASH_IMPULSE;
        }

        // Friction and speed cap
        const friction = player.isDashing ? DASH_FRICTION_MULTIPLIER : PLAYER_FRICTION;
        player.velocity.x *= friction;
        player.velocity.y *= friction;

        const speed = Math.sqrt(player.velocity.x ** 2 + player.velocity.y ** 2);
        if (speed > MAX_SPEED && !player.isDashing) {
          player.velocity.x = (player.velocity.x / speed) * MAX_SPEED;
          player.velocity.y = (player.velocity.y / speed) * MAX_SPEED;
        }
        
        // Update position
        player.position.x += player.velocity.x;
        player.position.y += player.velocity.y;
      });

      // Collision detection
      const [p1, p2] = newPlayers;
      const dx = p2.position.x - p1.position.x;
      const dy = p2.position.y - p1.position.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < PLAYER_DIAMETER && distance > 0) {
        const overlap = PLAYER_DIAMETER - distance;
        const nx = dx / distance;
        const ny = dy / distance;

        p1.position.x -= nx * overlap * 0.5;
        p1.position.y -= ny * overlap * 0.5;
        p2.position.x += nx * overlap * 0.5;
        p2.position.y += ny * overlap * 0.5;
        
        const p1Dash = p1.isDashing ? DASH_COLLISION_MULTIPLIER : 1;
        const p2Dash = p2.isDashing ? DASH_COLLISION_MULTIPLIER : 1;

        p1.velocity.x -= nx * COLLISION_PUSH_FACTOR * p2Dash;
        p1.velocity.y -= ny * COLLISION_PUSH_FACTOR * p2Dash;
        p2.velocity.x += nx * COLLISION_PUSH_FACTOR * p1Dash;
        p2.velocity.y += ny * COLLISION_PUSH_FACTOR * p1Dash;
      }
      
      // Arena boundary check
      newPlayers.forEach(player => {
        const distFromCenter = Math.sqrt(player.position.x ** 2 + player.position.y ** 2);
        if (distFromCenter > ARENA_RADIUS - PLAYER_RADIUS) {
          handleKO(player.id);
        }
      });
      
      return newPlayers as [PlayerState, PlayerState];
    });

    gameLoopRef.current = requestAnimationFrame(gameTick);
  }, [handleKO]);

  useEffect(() => {
    if (gameState === 'playing') {
      lastUpdateTime.current = performance.now();
      gameLoopRef.current = requestAnimationFrame(gameTick);
    } else {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    }

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, gameTick]);

  const handleStartGame = useCallback(() => {
    isHandlingKO.current = false;
    startCountdown(() => {
      setGameState('playing');
    });
  }, [startCountdown]);

  const handleResetGame = useCallback(() => {
    setWinner(null);
    resetRound(true);
    handleStartGame();
  }, [resetRound, handleStartGame]);

  return {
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
  };
};
