"use client"

import { useEnergyOrbit } from '@/lib/hooks/useEnergyOrbit'
import { EnergyNode } from './EnergyNode'
import { OrbitPath } from './OrbitPath'
import { EnergyParticle } from './EnergyParticle'
import { Controls } from './Controls'
import { motion } from 'motion/react'

export function EnergyOrbit() {
  const { state, start, pause, resume, reset } = useEnergyOrbit()

  // A와 B의 위치 (반응형으로 중앙 배치)
  const sourcePos = { x: 200, y: 300 }
  const targetPos = { x: 600, y: 300 }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-8">
      <div className="w-full max-w-5xl">
        {/* Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-6xl font-extralight tracking-tight text-slate-100 mb-3">
            Energy Orbit
          </h1>
          <p className="text-sm tracking-wider text-slate-500 uppercase">
            Conceptual Hourglass
          </p>
        </motion.div>

        {/* Orbit visualization */}
        <motion.div
          className="relative w-full mx-auto mb-16"
          style={{ height: '400px' }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Background grid (subtle) */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(148, 163, 184, 0.3) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />

          {/* Orbit path */}
          <OrbitPath
            sourcePos={sourcePos}
            targetPos={targetPos}
            progress={state.progress}
            isActive={state.status === 'running' || state.status === 'paused'}
          />

          {/* Energy particle */}
          <EnergyParticle
            sourcePos={sourcePos}
            targetPos={targetPos}
            progress={state.progress}
            status={state.status}
          />

          {/* Source node (A) */}
          <EnergyNode
            position={sourcePos}
            type="source"
            isActive={state.status === 'idle' || state.status === 'running'}
          />

          {/* Target node (B) */}
          <EnergyNode
            position={targetPos}
            type="target"
            isActive={state.status === 'running' || state.status === 'paused'}
            isCompleted={state.status === 'completed'}
          />
        </motion.div>

        {/* Controls */}
        <Controls
          status={state.status}
          progress={state.progress}
          onStart={start}
          onPause={pause}
          onResume={resume}
          onReset={reset}
        />

        {/* Footer info */}
        <motion.div
          className="text-center mt-16 text-xs text-slate-600 space-y-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p>Energy flows from A to B along the orbital path</p>
          <p className="text-slate-700">
            Consumed: {state.consumedResource.toFixed(1)} / Remaining: {state.remainingResource.toFixed(1)}
          </p>
        </motion.div>
      </div>
    </div>
  )
}
