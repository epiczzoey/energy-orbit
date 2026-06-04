"use client"

import { useState, useEffect, useRef } from 'react'
import type { EnergyState, EnergyStatus } from '@/lib/types'

const DURATION = 10000 // 10초 동안 에너지 이동

export function useEnergyOrbit() {
  const [state, setState] = useState<EnergyState>({
    initialResource: 100,
    remainingResource: 100,
    consumedResource: 0,
    progress: 0,
    status: 'idle',
    transitionRate: 100 / DURATION,
  })

  const startTimeRef = useRef<number | null>(null)
  const pausedTimeRef = useRef<number>(0)
  const animationFrameRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (state.status === 'running') {
      const animate = (timestamp: number) => {
        if (!startTimeRef.current) {
          startTimeRef.current = timestamp
        }

        const elapsed = timestamp - startTimeRef.current - pausedTimeRef.current
        const progress = Math.min((elapsed / DURATION) * 100, 100)
        const consumedResource = (progress / 100) * state.initialResource
        const remainingResource = state.initialResource - consumedResource

        setState(prev => ({
          ...prev,
          progress,
          consumedResource,
          remainingResource,
        }))

        if (progress < 100) {
          animationFrameRef.current = requestAnimationFrame(animate)
        } else {
          setState(prev => ({ ...prev, status: 'completed' }))
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate)

      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
        }
      }
    }
  }, [state.status, state.initialResource])

  const start = () => {
    setState(prev => ({ ...prev, status: 'running' }))
  }

  const pause = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    pausedTimeRef.current = performance.now() - (startTimeRef.current || 0)
    setState(prev => ({ ...prev, status: 'paused' }))
  }

  const resume = () => {
    setState(prev => ({ ...prev, status: 'running' }))
  }

  const reset = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    startTimeRef.current = null
    pausedTimeRef.current = 0
    setState({
      initialResource: 100,
      remainingResource: 100,
      consumedResource: 0,
      progress: 0,
      status: 'idle',
      transitionRate: 100 / DURATION,
    })
  }

  return {
    state,
    start,
    pause,
    resume,
    reset,
  }
}
