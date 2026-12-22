export type HorizonController = {
  setPaused(paused: boolean): void
  setTheme(theme: 'light' | 'dark'): void
  getHoleCenter(): { x: number; y: number } | null
  destroy(): void
}

export function initHorizon(options: {
  canvas: HTMLCanvasElement
  heroSection: HTMLElement
  loaderEl: HTMLElement
  counterEl: HTMLElement
  onPhase?(phase: string): void
}): HorizonController
