import { useCallback, useSyncExternalStore, type RefObject } from 'react'

function subscribe(onChange: () => void) {
  document.addEventListener('fullscreenchange', onChange)
  return () => document.removeEventListener('fullscreenchange', onChange)
}

export function exitVideoFullscreen() {
  if (document.fullscreenElement instanceof HTMLIFrameElement) {
    document.exitFullscreen().catch(() => undefined)
  }
}

export function useFullscreen(ref: RefObject<HTMLElement | null>) {
  const isFullscreen = useSyncExternalStore(
    subscribe,
    () => Boolean(document.fullscreenElement) && document.fullscreenElement === ref.current,
  )

  const toggle = useCallback(() => {
    const request = document.fullscreenElement
      ? document.exitFullscreen()
      : ref.current?.requestFullscreen?.()
    request?.catch(() => undefined)
  }, [ref])

  return { isSupported: Boolean(document.fullscreenEnabled), isFullscreen, toggle }
}
