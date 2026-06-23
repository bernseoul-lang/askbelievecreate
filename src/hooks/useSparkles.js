import { useMemo } from 'react'

const EMOJIS = ['✨', '🌸', '💖', '⭐', '🦋', '🌷']

/**
 * Generates a fixed set of randomly-placed, randomly-delayed
 * sparkle particles to drift across the background.
 */
export function useSparkles(count = 28) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        left: `${Math.random() * 100}vw`,
        top: `${Math.random() * 100}vh`,
        delay: `${Math.random() * 8}s`,
        size: `${0.8 + Math.random() * 1.4}rem`,
      })),
    [count],
  )
}
