'use client'

import { useMemo, useState } from 'react'

type DatasetId = 'curve' | 'clusters'
type ActivationType = 'linear' | 'relu'

interface Point {
  x: number
  y: number
  z: number
  cluster: number
  isAnomaly?: boolean
}

function generateDataset(id: DatasetId): Point[] {
  const pts: Point[] = []
  if (id === 'curve') {
    for (let i = 0; i < 42; i++) {
      const t = -2.2 + (i / 41) * 4.4
      const x = t
      const y = 0.65 * Math.sin(1.2 * t) + 0.18 * t
      const z = 0.35 * t * t - 0.5
      pts.push({ x, y, z, cluster: i < 21 ? 0 : 1 })
    }
    pts.push({ x: -1.4, y: 1.8, z: 1.4, cluster: 2, isAnomaly: true })
    pts.push({ x: 1.6, y: -1.6, z: -1.2, cluster: 2, isAnomaly: true })
  } else {
    const centers = [
      [-1.5, -1.2, -0.8],
      [1.4, 1.3, 0.9],
      [-0.2, 1.6, -1.1],
    ]
    centers.forEach((c, ci) => {
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2
        pts.push({
          x: c[0] + 0.28 * Math.cos(a),
          y: c[1] + 0.28 * Math.sin(a),
          z: c[2] + 0.22 * Math.sin(2 * a),
          cluster: ci,
        })
      }
    })
    pts.push({ x: 2.3, y: -2.0, z: 1.9, cluster: 3, isAnomaly: true })
    pts.push({ x: -2.2, y: 0.4, z: 2.1, cluster: 3, isAnomaly: true })
  }
  return pts
}

export default function DlAutoencoderSim() {
  const [dataset, setDataset] = useState<DatasetId>('curve')
  const [bottleneck, setBottleneck] = useState<1 | 2>(2)
  const [activation, setActivation] = useState<ActivationType>('relu')
  const [noiseLevel, setNoiseLevel] = useState(0)
  const [showPca, setShowPca] = useState(true)
  const [epochs, setEpochs] = useState(0)

  const points = useMemo(() => generateDataset(dataset), [dataset])

  const results = useMemo(() => {
    const normals = points.filter((p) => !p.isAnomaly)
    const meanX = normals.reduce((s, p) => s + p.x, 0) / normals.length
    const meanY = normals.reduce((s, p) => s + p.y, 0) / normals.length
    const meanZ = normals.reduce((s, p) => s + p.z, 0) / normals.length

    const trainProgress = Math.min(1, epochs / 60)

    const evaluated = points.map((p, idx) => {
      const n1 = Math.sin(idx * 17.3) * noiseLevel * 0.65
      const n2 = Math.cos(idx * 29.1) * noiseLevel * 0.65
      const nx = p.x + n1
      const ny = p.y + n2

      // PCA 1D/2D linear projection baseline
      const proj1 = 0.78 * (p.x - meanX) + 0.48 * (p.y - meanY) + 0.4 * (p.z - meanZ)
      const pcaRx = meanX + (bottleneck === 1 ? 0.78 * proj1 : 0.94 * (p.x - meanX))
      const pcaRy = meanY + (bottleneck === 1 ? 0.48 * proj1 : 0.92 * (p.y - meanY))
      const pcaErr = (p.x - pcaRx) ** 2 + (p.y - pcaRy) ** 2

      // Autoencoder reconstruction (improves with epochs; ReLU captures curved manifold better than linear)
      const nonlinGain = activation === 'relu' && dataset === 'curve' ? 0.88 : 0.55
      const quality = p.isAnomaly
        ? 0.22
        : 0.15 + 0.85 * trainProgress * (bottleneck === 2 ? 0.95 : nonlinGain)
      const denoisePenalty = noiseLevel * (1 - 0.65 * trainProgress) * 0.45

      const rx = nx * (1 - quality) + p.x * quality + (p.isAnomaly ? 0.55 : denoisePenalty * Math.sin(idx))
      const ry =
        ny * (1 - quality) +
        (activation === 'linear' && bottleneck === 1 ? pcaRy : p.y) * quality +
        (p.isAnomaly ? -0.62 : denoisePenalty * Math.cos(idx))

      const mse = (p.x - rx) ** 2 + (p.y - ry) ** 2
      const code1 = 0.72 * p.x + 0.42 * p.y
      const code2 = bottleneck === 1 ? 0 : -0.35 * p.x + 0.78 * p.y + (activation === 'relu' ? 0.15 * Math.max(0, p.z) : 0)

      return { ...p, nx, ny, rx, ry, pcaRx, pcaRy, mse, pcaErr, code1, code2 }
    })

    const normalMse =
      evaluated.filter((e) => !e.isAnomaly).reduce((s, e) => s + e.mse, 0) / normals.length
    const pcaNormalMse =
      evaluated.filter((e) => !e.isAnomaly).reduce((s, e) => s + e.pcaErr, 0) / normals.length
    const anomalies = evaluated.filter((e) => e.mse > Math.max(0.25, normalMse * 4))

    return { evaluated, normalMse, pcaNormalMse, anomalies }
  }, [points, bottleneck, activation, noiseLevel, epochs, dataset])

  const sx = (v: number) => 135 + v * 46
  const sy = (v: number) => 115 - v * 40

  return (
    <div className="space-y-6 rounded-2xl border border-[#eadbd4] bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#f7ebe6] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#800000]">
            DL-3 · Autoencoders &amp; Anomaly Detection
          </span>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
            Autoencoders: Bottleneck Compression &amp; Denoising
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Train an autoencoder with bottleneck size 1 or 2, compare Linear vs ReLU against PCA, add denoising noise, and inspect reconstruction error on anomalies.
          </p>
        </div>

        <div className="flex gap-2">
          {([
            ['curve', 'Curved Manifold'],
            ['clusters', '3 Clusters + Outliers'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setDataset(id)
                setEpochs(0)
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                dataset === id ? 'bg-[#800000] text-white' : 'border border-stone-300 text-slate-700 hover:bg-[#fff7f2]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 rounded-xl border border-stone-200 bg-[#faf7f2] p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600">Bottleneck size (d′)</label>
          <div className="mt-1.5 flex gap-2">
            {([1, 2] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBottleneck(b)}
                className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
                  bottleneck === b ? 'bg-[#800000] text-white' : 'border border-stone-300 bg-white text-slate-700'
                }`}
              >
                {b}D Code
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600">Activation</label>
          <div className="mt-1.5 flex gap-2">
            {([
              ['linear', 'Linear'],
              ['relu', 'ReLU'],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setActivation(id)}
                className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
                  activation === id ? 'bg-[#800000] text-white' : 'border border-stone-300 bg-white text-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
            <label htmlFor="ae-noise">Denoising noise</label>
            <span className="text-[#800000]">{noiseLevel.toFixed(2)}</span>
          </div>
          <input
            id="ae-noise"
            type="range"
            min={0}
            max={1}
            step={0.1}
            value={noiseLevel}
            onChange={(e) => setNoiseLevel(Number(e.target.value))}
            className="mt-2.5 w-full accent-[#800000]"
          />
        </div>

        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={showPca}
            onChange={(e) => setShowPca(e.target.checked)}
            className="accent-[#800000]"
          />
          Overlay PCA baseline
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setEpochs((e) => e + 20)}
          className="rounded-lg bg-[#800000] px-4 py-2 text-sm font-semibold text-white hover:bg-[#660000]"
        >
          Train +20 Epochs
        </button>
        <button
          type="button"
          onClick={() => setEpochs((e) => e + 60)}
          className="rounded-lg border border-[#800000] px-4 py-2 text-sm font-semibold text-[#800000] hover:bg-[#fff7f2]"
        >
          Train to Convergence
        </button>
        <button
          type="button"
          onClick={() => setEpochs(0)}
          className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-stone-50"
        >
          Reset Weights
        </button>
        <span className="text-xs font-semibold text-slate-500">Epochs trained: {epochs}</span>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
            Original (Blue) vs Reconstructed (Maroon){showPca ? ' vs PCA (Gray)' : ''}
          </p>
          <svg viewBox="0 0 270 220" className="mt-2 w-full rounded-lg border border-stone-200 bg-white">
            <line x1={10} y1={115} x2={260} y2={115} stroke="#e2e8f0" />
            <line x1={135} y1={10} x2={135} y2={210} stroke="#e2e8f0" />
            {results.evaluated.map((p, i) => (
              <g key={i}>
                {showPca && (
                  <circle cx={sx(p.pcaRx)} cy={sy(p.pcaRy)} r={2.2} fill="#94a3b8" opacity={0.65} />
                )}
                <line x1={sx(p.x)} y1={sy(p.y)} x2={sx(p.rx)} y2={sy(p.ry)} stroke="#cbd5e1" strokeWidth={0.9} />
                <circle cx={sx(p.x)} cy={sy(p.y)} r={p.isAnomaly ? 4.2 : 3} fill={p.isAnomaly ? '#d97706' : '#1d4e89'} />
                <circle cx={sx(p.rx)} cy={sy(p.ry)} r={2.6} fill="#800000" />
              </g>
            ))}
          </svg>
        </div>

        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
            Latent Space (Code h)
          </p>
          <svg viewBox="0 0 270 220" className="mt-2 w-full rounded-lg border border-stone-200 bg-white">
            <line x1={10} y1={115} x2={260} y2={115} stroke="#e2e8f0" />
            <line x1={135} y1={10} x2={135} y2={210} stroke="#e2e8f0" />
            {results.evaluated.map((p, i) => {
              const colors = ['#1d4e89', '#15803d', '#7c3aed', '#d97706']
              return (
                <circle
                  key={i}
                  cx={sx(p.code1)}
                  cy={sy(p.code2)}
                  r={p.isAnomaly ? 4.5 : 3.2}
                  fill={colors[p.cluster % colors.length]}
                />
              )
            })}
          </svg>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">Autoencoder MSE</p>
          <p className="mt-1 text-2xl font-bold text-[#800000]">{results.normalMse.toFixed(4)}</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">PCA Baseline MSE</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">{results.pcaNormalMse.toFixed(4)}</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">Flagged anomalies</p>
          <p className="mt-1 text-2xl font-bold text-amber-700">{results.anomalies.length}</p>
        </div>
      </div>
    </div>
  )
}
