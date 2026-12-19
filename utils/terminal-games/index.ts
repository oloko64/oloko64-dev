import type { GameDefinition } from './types'
import type { TerminalGameId } from './catalog'

export { TERMINAL_GAME_LIST, type TerminalGameInfo, type TerminalGameId } from './catalog'
export type { Game, GameDefinition, GameEnd } from './types'

const gameLoaders: Record<TerminalGameId, () => Promise<GameDefinition>> = {
  snake: () => import('./snake').then(({ snake }) => snake),
  pong: () => import('./pong').then(({ pong }) => pong),
  asteroids: () => import('./asteroids').then(({ asteroids }) => asteroids)
}

const HIGH_SCORES_KEY = 'oloko64:high-scores'

export const readHighScores = (): Record<string, number> => {
  try {
    return JSON.parse(localStorage.getItem(HIGH_SCORES_KEY) ?? '{}') as Record<string, number>
  } catch {
    return {}
  }
}

/** Saves the score if it beats the stored best. Returns the best score and whether it's new. */
export const recordHighScore = (id: string, score: number) => {
  const scores = readHighScores()
  const best = scores[id] ?? 0
  if (score <= best) return { best, isNew: false }
  try {
    localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify({ ...scores, [id]: score }))
  } catch {
    // Storage blocked: the score just isn't remembered
  }
  return { best: score, isNew: score > 0 }
}

export const loadTerminalGame = async (id: string): Promise<GameDefinition> => {
  const loader = gameLoaders[id as TerminalGameId]
  if (!loader) throw new Error(`Unknown game: ${id}`)
  return loader()
}
