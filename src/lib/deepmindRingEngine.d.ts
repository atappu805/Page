export interface DeepMindRingConfig {
  lockup?: 'full' | 'brand' | 'none'
  lockup_position?: 'follow' | 'center'
  position_x?: number
  position_y?: number
  zoom?: number
  model_name?: string
}

export interface DeepMindRingMountOptions {
  root: HTMLElement
  signal: AbortSignal
  config?: DeepMindRingConfig
  colorMode?: 'dark' | 'light'
  reducedMotion?: boolean
  lowPower?: boolean
  priority?: boolean
  hasPoster?: boolean
}

export interface DeepMindRingHandle {
  resume(): void
  pause(): void
  update(opts: { reducedMotion?: boolean; lowPower?: boolean }): void
  updateConfig(cfg: Record<string, unknown>): boolean
  destroy(): void
}

export function setThemeMode(dark: boolean): void

declare const deepmindRingEngine: {
  mount(options: DeepMindRingMountOptions): Promise<DeepMindRingHandle | null>
}

export default deepmindRingEngine
