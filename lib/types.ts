export type EnergyStatus = 'idle' | 'running' | 'paused' | 'completed'

export interface EnergyState {
  initialResource: number
  remainingResource: number
  consumedResource: number
  progress: number // 0-100
  status: EnergyStatus
  transitionRate: number // pixels per second
}

export interface Point {
  x: number
  y: number
}
