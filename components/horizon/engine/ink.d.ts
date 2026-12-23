export function createInkController(options: {
  applyTheme(theme: 'light' | 'dark'): void
  getHoleCenter(): { x: number; y: number } | null
}): {
  toggle(button: HTMLElement): void
  destroy(): void
}
