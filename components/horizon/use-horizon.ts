'use client'

// Única frontera con el motor de `./engine` (JS copiado tal cual de la fuente).
import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'
import { THEME_COLORS, THEME_KEY, type Theme } from '@/lib/preferences'
import { initHorizon, type HorizonController } from './engine/horizon'
import { createInkController } from './engine/ink'

const root = () => document.documentElement
const readTheme = (): Theme =>
  root().dataset.theme === 'light' ? 'light' : 'dark'

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(root(), { attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

export function useHorizon(paused: boolean) {
  const heroRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const loaderRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const horizonRef = useRef<HorizonController | null>(null)
  const inkRef = useRef<ReturnType<typeof createInkController> | null>(null)
  const theme = useSyncExternalStore(
    subscribeTheme,
    readTheme,
    (): Theme => 'dark',
  )

  useEffect(() => {
    const heroSection = heroRef.current
    const canvas = canvasRef.current
    const loaderEl = loaderRef.current
    const counterEl = counterRef.current
    if (!heroSection || !canvas || !loaderEl || !counterEl) return

    const onPhase = (phase: string) => {
      root().dataset.phase = phase
    }
    try {
      horizonRef.current = initHorizon({
        canvas,
        heroSection,
        loaderEl,
        counterEl,
        onPhase,
      })
    } catch (error) {
      console.error(error)
      root().dataset.webgl = 'off'
      loaderEl.hidden = true
      onPhase('idle')
    }

    inkRef.current = createInkController({
      getHoleCenter: () => horizonRef.current?.getHoleCenter() ?? null,
      applyTheme(next) {
        root().dataset.theme = next
        document
          .querySelector('meta[name="theme-color"]')
          ?.setAttribute('content', THEME_COLORS[next])
        try {
          localStorage.setItem(THEME_KEY, next)
        } catch {
          // Sin almacenamiento el tema dura lo que la pestaña.
        }
        horizonRef.current?.setTheme(next)
      },
    })

    return () => {
      inkRef.current?.destroy()
      horizonRef.current?.destroy()
      inkRef.current = null
      horizonRef.current = null
    }
  }, [])

  useEffect(() => {
    horizonRef.current?.setPaused(paused)
    root().toggleAttribute('data-paused', paused)
    return () => root().removeAttribute('data-paused')
  }, [paused])

  const toggleTheme = useCallback((button: HTMLElement) => {
    inkRef.current?.toggle(button)
  }, [])

  return { heroRef, canvasRef, loaderRef, counterRef, theme, toggleTheme }
}
