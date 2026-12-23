'use client'

import { useEffect, useRef } from 'react'

const DURATION_MS = 680

// Revelado de luces a imagen nítida, una sola vez al entrar en pantalla.
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const frame = ref.current
    if (!frame) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let canvas: HTMLCanvasElement | null = null

    const reveal = () => {
      if (document.documentElement.hasAttribute('data-paused')) return
      const { width: w, height: h } = frame.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio || 1, 2)
      canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      canvas.className = 'reveal-canvas'
      canvas.setAttribute('aria-hidden', 'true')
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      frame.appendChild(canvas)
      ctx.scale(dpr, dpr)

      const light = document.documentElement.dataset.theme === 'light'
      const bg = light ? '234, 237, 240' : '10, 10, 14'
      const lamp = light ? '168, 72, 20' : '255, 208, 134'
      const stepX = Math.max(12, Math.round(w / 40))
      const stepY = Math.max(8, Math.round(h / 26))
      const cols = Math.ceil(w / stepX)
      const rows = Math.ceil(h / stepY)
      const delays = Array.from({ length: cols * rows }, (_, i) => {
        const x = i % cols
        const y = Math.floor(i / cols)
        const hash =
          Math.abs(
            Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233) * 43758.5453,
          ) % 1
        return (x / cols) * 0.42 + (y / rows) * 0.28 + hash * 0.22
      })
      const start = performance.now()

      const draw = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION_MS)
        ctx.clearRect(0, 0, w, h)
        delays.forEach((delay, i) => {
          const local = (t - delay * 0.72) / 0.28
          if (local >= 1) return
          const x = (i % cols) * stepX
          const y = Math.floor(i / cols) * stepY
          const off = local <= 0
          ctx.fillStyle = `rgba(${bg}, ${off ? 1 : (1 - local) * 0.85})`
          ctx.fillRect(x, y, stepX + 0.5, stepY + 0.5)
          ctx.fillStyle = `rgba(${lamp}, ${off ? 0.22 : Math.sin(local * Math.PI) * 0.9})`
          ctx.fillRect(x + 2, y + Math.floor(stepY * 0.4), stepX - 4, 2)
        })
        if (t < 1) raf = requestAnimationFrame(draw)
        else canvas?.remove()
      }
      draw(start)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        reveal()
      },
      { threshold: 0.16 },
    )
    observer.observe(frame)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      canvas?.remove()
    }
  }, [])

  return ref
}

const WORD_MS = 700
const STEP_MS = 55

// Las palabras de una frase se encienden en orden, una sola vez, al entrar en
// pantalla. Sin JS, sin soporte o sin movimiento el texto ya está encendido:
// solo se apaga mientras espera fuera de la vista.
export function useLightUp<T extends HTMLElement>(paused: boolean) {
  const ref = useRef<T>(null)
  const done = useRef(false)

  useEffect(() => {
    const phrase = ref.current
    if (!phrase || done.current) return
    const finish = () => {
      done.current = true
      delete phrase.dataset.light
    }
    if (
      paused ||
      !('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      // Ya a la vista (ancla, recarga a mitad de página): se queda encendida.
      (!phrase.dataset.light &&
        phrase.getBoundingClientRect().top < innerHeight)
    ) {
      finish()
      return
    }

    let timer = 0
    phrase.dataset.light = 'waiting'
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        phrase.dataset.light = 'play'
        const words = phrase.querySelectorAll('.about-word').length
        timer = window.setTimeout(finish, WORD_MS + STEP_MS * words + 100)
      },
      // El margen superior cuenta como visto lo que un salto deja por encima.
      { rootMargin: '100000px 0px -12% 0px' },
    )
    observer.observe(phrase)

    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [paused])

  return ref
}
