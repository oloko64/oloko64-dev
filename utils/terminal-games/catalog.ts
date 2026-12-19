export const GAME_META = {
  snake: {
    id: 'snake',
    title: 'snake',
    controls: 'arrows/WASD or swipe to steer'
  },
  pong: {
    id: 'pong',
    title: 'pong',
    controls: 'W/S or ↑/↓ or drag to move · first to 7'
  },
  asteroids: {
    id: 'asteroids',
    title: 'asteroids',
    controls: '←/→ or A/D rotate · ↑/W thrust · space shoot'
  }
} as const

export type TerminalGameId = keyof typeof GAME_META

export interface TerminalGameInfo {
  id: TerminalGameId
  title: string
  controls: string
}

export const TERMINAL_GAME_LIST: readonly TerminalGameInfo[] = Object.values(GAME_META)
