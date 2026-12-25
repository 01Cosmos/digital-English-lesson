export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const a = result[i] as T
    result[i] = result[j] as T
    result[j] = a
  }
  return result
}

export function shuffleUntil<T>(items: readonly T[], isAcceptable: (result: T[]) => boolean): T[] {
  for (let attempt = 0; attempt < 100; attempt++) {
    const result = shuffle(items)
    if (isAcceptable(result)) return result
  }
  return [...items.slice(1), ...items.slice(0, 1)]
}
