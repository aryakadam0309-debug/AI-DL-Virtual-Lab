'use client'

import { useMemo, useState } from 'react'

type Mode = 'simple' | 'multiple'
type PresetId = 'linear' | 'outlier' | 'curved'

interface Pt {
  x: number
  y: number
}

const PRESETS: Record<PresetId, { label: string; pts: Pt[] }> = {
  linear: {
    label: 'Study Hours vs Score',
    pts: [
      { x: 1, y: 2.8 },
      { x: 2, y: 4.9 },
      { x: 3, y: 6.2 },
      { x: 4, y: 8.5 },
      { x: 5, y: 9.7 },
      { x: 6, y: 12.1 },
      { x: 7, y: 13.8 },
    ],
  },
  outlier: {
    label: 'High-Leverage Outlier',
    pts: [
      { x: 1, y: 2.6 },
      { x: 2, y: 4.2 },
      { x: 3, y: 5.8 },
      { x: 4, y: 7.4 },
      { x: 5, y: 9.1 },
      { x: 8, y: 4.5 },
    ],
  },
  curved: {
    label: 'Non-Linear (Curved)',
    pts: [
      { x: 1, y: 1.5 },
      { x: 2, y: 2.4 },
      { x: 3, y: 4.1 },
      { x: 4, y: 6.8 },
      { x: 5, y: 10.2 },
      { x: 6, y: 14.5 },
    ],
  },
}

function solve3x3(A: number[][], b: number[]): number[] {
  const M = A.map((row, i) => [...row, b[i]])
  for (let col = 0; col < 3; col++) {
    let pivot = col
    for (let r = col + 1; r < 3; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r
    }
    ;[M[col], M[pivot]] = [M[pivot], M[col]]
    const div = M[col][col] || 1e-9
    for (let c = col; c < 4; c++) M[col][c] /= div
    for (let r = 0; r < 3; r++) {
      if (r === col) continue
      const factor = M[r][col]
      for (let c = col; c < 4; c++) M[r][c] -= factor * M[col][c]
    }
  }
  return [M[0][3], M[1][3], M[2][3]]
}

export function St9Sim() {
  const [mode, setMode] = useState<Mode>('simple')
  const [preset, setPreset] = useState<PresetId>('linear')
  const [points, setPoints] = useState<Pt[]>(() => PRESETS.linear.pts)
  const [useManualLine, setUseManualLine] = useState(false)
  const [manualB0, setManualB0] = useState(1.0)
  const [manualB1, setManualB1] = useState(1.8)

  // Multiple regression controls: y = 2 + 1.5*x1 + trueB2*x2 + noise
  const [trueB2, setTrueB2] = useState(2.0)
  const [noiseStd, setNoiseStd] = useState(0.6)
  const [collinearity, setCollinearity] = useState(0.1)

  const simpleStats = useMemo(() => {
    const n = points.length
    const meanX = points.reduce((s, p) => s + p.x, 0) / n
    const meanY = points.reduce((s, p) => s + p.y, 0) / n
    let sxx = 0
    let sxy = 0
    let sst = 0
    for (const p of points) {
      sxx += (p.x - meanX) ** 2
      sxy += (p.x - meanX) * (p.y - meanY)
      sst += (p.y - meanY) ** 2
    }
    const olsB1 = sxx > 0 ? sxy / sxx : 0
    const olsB0 = meanY - olsB1 * meanX

    const b0 = useManualLine ? manualB0 : olsB0
    const b1 = useManualLine ? manualB1 : olsB1

    const residuals = points.map((p) => {
      const yhat = b0 + b1 * p.x
      return { x: p.x, y: p.y, yhat, e: p.y - yhat }
    })
    const sse = residuals.reduce((s, r) => s + r.e ** 2, 0)
    const r2 = sst > 0 ? Math.max(0, 1 - sse / sst) : 1
    const rmse = Math.sqrt(sse / n)

    return { n, olsB0, olsB1, b0, b1, residuals, sse, sst, r2, rmse }
  }, [points, useManualLine, manualB0, manualB1])

  const multiStats = useMemo(() => {
    const rows: { x1: number; x2: number; y: number }[] = []
    const n = 24
    for (let i = 0; i < n; i++) {
      const x1 = 1 + (i / (n - 1)) * 7
      const z = Math.sin(i * 2.1) * 2.2
      const x2 = collinearity * (x1 - 4.5) + Math.sqrt(Math.max(0.05, 1 - collinearity * collinearity)) * z + 3
      const eps = Math.cos(i * 3.7) * noiseStd
      const y = 2.0 + 1.5 * x1 + trueB2 * x2 + eps
      rows.push({ x1, x2, y })
    }

    // Normal equations X^T X beta = X^T y
    const XtX = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ]
    const Xty = [0, 0, 0]
    for (const r of rows) {
      const vec = [1, r.x1, r.x2]
      for (let i = 0; i < 3; i++) {
        Xty[i] += vec[i] * r.y
        for (let j = 0; j < 3; j++) XtX[i][j] += vec[i] * vec[j]
      }
    }
    const [b0, b1, b2] = solve3x3(XtX, Xty)
    const meanY = rows.reduce((s, r) => s + r.y, 0) / n
    let sse = 0
    let sst = 0
    const res = rows.map((r) => {
      const yhat = b0 + b1 * r.x1 + b2 * r.x2
      const e = r.y - yhat
      sse += e * e
      sst += (r.y - meanY) ** 2
      return { yhat, e }
    })
    const r2 = sst > 0 ? 1 - sse / sst : 1
    const adjR2 = 1 - ((1 - r2) * (n - 1)) / (n - 2 - 1)
    const rmse = Math.sqrt(sse / (n - 3))
    const vif = 1 / Math.max(0.05, 1 - collinearity * collinearity)

    return { rows, b0, b1, b2, r2, adjR2, rmse, vif, res }
  }, [trueB2, noiseStd, collinearity])

  const sx = (x: number) => 42 + (x / 10) * 320
  const sy = (y: number) => 205 - (y / 18) * 180

  function handlePlotClick(e: React.MouseEvent<SVGSVGElement>) {
    if (mode !== 'simple') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * 380
    const py = ((e.clientY - rect.top) / rect.height) * 230
    const x = Math.max(0.5, Math.min(9.5, Number((((px - 42) / 320) * 10).toFixed(2))))
    const y = Math.max(0.5, Math.min(17.5, Number((((205 - py) / 180) * 18).toFixed(2))))
    setPoints((prev) => [...prev, { x, y }])
  }

  return (
    <div className="space-y-6 rounded-2xl border border-[#eadbd4] bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#f7ebe6] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#800000]">
            ST-9 · OLS Regression &amp; Diagnostics
          </span>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
            Linear and Multiple Linear Regression
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Fit OLS lines by clicking to add points, compare your manual slope/intercept against exact OLS, or explore multiple regression with collinearity (VIF).
          </p>
        </div>

        <div className="flex rounded-xl border border-stone-300 bg-[#faf7f2] p-1">
          <button
            type="button"
            onClick={() => setMode('simple')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              mode === 'simple' ? 'bg-[#800000] text-white' : 'text-slate-700 hover:bg-white'
            }`}
          >
            Simple (1 Predictor)
          </button>
          <button
            type="button"
            onClick={() => setMode('multiple')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              mode === 'multiple' ? 'bg-[#800000] text-white' : 'text-slate-700 hover:bg-white'
            }`}
          >
            Multiple (2 Predictors)
          </button>
        </div>
      </div>

      {mode === 'simple' ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-[#faf7f2] p-3">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(PRESETS) as PresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setPreset(id)
                    setPoints(PRESETS[id].pts)
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    preset === id ? 'bg-[#800000] text-white' : 'border border-stone-300 bg-white text-slate-700'
                  }`}
                >
                  {PRESETS[id].label}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={useManualLine}
                onChange={(e) => {
                  setManualB0(Number(simpleStats.olsB0.toFixed(2)))
                  setManualB1(Number(simpleStats.olsB1.toFixed(2)))
                  setUseManualLine(e.target.checked)
                }}
                className="accent-[#800000]"
              />
              Manual slope/intercept mode
            </label>
          </div>

          {useManualLine && (
            <div className="grid gap-4 rounded-xl border border-stone-200 bg-[#faf7f2] p-4 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
                  <label htmlFor="st9-b0">Intercept (β₀)</label>
                  <span className="text-[#800000]">{manualB0.toFixed(2)}</span>
                </div>
                <input id="st9-b0" type="range" min={-5} max={8} step={0.1} value={manualB0} onChange={(e) => setManualB0(Number(e.target.value))} className="mt-2 w-full accent-[#800000]" />
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
                  <label htmlFor="st9-b1">Slope (β₁)</label>
                  <span className="text-[#800000]">{manualB1.toFixed(2)}</span>
                </div>
                <input id="st9-b1" type="range" min={-1} max={3.5} step={0.05} value={manualB1} onChange={(e) => setManualB1(Number(e.target.value))} className="mt-2 w-full accent-[#800000]" />
              </div>
            </div>
          )}

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
                Scatter Plot &amp; Fitted Line (Click to Add Point)
              </p>
              <svg viewBox="0 0 380 230" className="mt-2 w-full cursor-crosshair rounded-lg border border-stone-200 bg-white" onClick={handlePlotClick}>
                <line x1={42} y1={205} x2={362} y2={205} stroke="#94a3b8" />
                <line x1={42} y1={25} x2={42} y2={205} stroke="#94a3b8" />
                <line
                  x1={sx(0)}
                  y1={sy(simpleStats.b0)}
                  x2={sx(10)}
                  y2={sy(simpleStats.b0 + 10 * simpleStats.b1)}
                  stroke="#1d4e89"
                  strokeWidth={2.4}
                />
                {simpleStats.residuals.map((r, i) => (
                  <g key={i}>
                    <line x1={sx(r.x)} y1={sy(r.y)} x2={sx(r.x)} y2={sy(r.yhat)} stroke="#800000" strokeWidth={1.5} strokeDasharray="3 2" />
                    <circle cx={sx(r.x)} cy={sy(r.y)} r={4.2} fill="#800000" />
                  </g>
                ))}
              </svg>
            </div>

            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
                Residuals vs Fitted (eᵢ = yᵢ − ŷᵢ)
              </p>
              <svg viewBox="0 0 380 230" className="mt-2 w-full rounded-lg border border-stone-200 bg-white">
                <line x1={42} y1={115} x2={362} y2={115} stroke="#1d4e89" strokeDasharray="4 3" />
                <line x1={42} y1={25} x2={42} y2={205} stroke="#94a3b8" />
                {simpleStats.residuals.map((r, i) => (
                  <circle
                    key={i}
                    cx={42 + (Math.max(0, Math.min(18, r.yhat)) / 18) * 320}
                    cy={115 - Math.max(-6, Math.min(6, r.e)) * 14}
                    r={4}
                    fill="#800000"
                  />
                ))}
              </svg>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
              <p className="text-xs font-semibold uppercase text-slate-500">Fitted Equation</p>
              <p className="mt-1 font-mono text-sm font-bold text-[#800000]">
                ŷ = {simpleStats.b0.toFixed(2)} + {simpleStats.b1.toFixed(2)}x
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
              <p className="text-xs font-semibold uppercase text-slate-500">R²</p>
              <p className="mt-1 text-2xl font-bold text-[#1d4e89]">{simpleStats.r2.toFixed(3)}</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
              <p className="text-xs font-semibold uppercase text-slate-500">SSE</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">{simpleStats.sse.toFixed(2)}</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
              <p className="text-xs font-semibold uppercase text-slate-500">RMSE</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">{simpleStats.rmse.toFixed(3)}</p>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid gap-4 rounded-xl border border-stone-200 bg-[#faf7f2] p-4 sm:grid-cols-3">
            <div>
              <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
                <label htmlFor="st9-b2">True β₂ (x₂ effect)</label>
                <span className="text-[#800000]">{trueB2.toFixed(1)}</span>
              </div>
              <input id="st9-b2" type="range" min={-2} max={4} step={0.5} value={trueB2} onChange={(e) => setTrueB2(Number(e.target.value))} className="mt-2 w-full accent-[#800000]" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
                <label htmlFor="st9-noise">Noise σ</label>
                <span className="text-[#800000]">{noiseStd.toFixed(2)}</span>
              </div>
              <input id="st9-noise" type="range" min={0} max={2.5} step={0.1} value={noiseStd} onChange={(e) => setNoiseStd(Number(e.target.value))} className="mt-2 w-full accent-[#800000]" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
                <label htmlFor="st9-col">Collinearity ρ(x₁, x₂)</label>
                <span className="text-[#800000]">{collinearity.toFixed(2)}</span>
              </div>
              <input id="st9-col" type="range" min={0} max={0.95} step={0.05} value={collinearity} onChange={(e) => setCollinearity(Number(e.target.value))} className="mt-2 w-full accent-[#800000]" />
            </div>
          </div>

          <div className="rounded-xl border border-[#eadbd4] bg-[#fff7f2] p-4 font-mono text-sm text-slate-800">
            <strong className="text-[#800000]">OLS Normal Equation Fit (β̂ = (XᵀX)⁻¹Xᵀy): </strong>
            ŷ = {multiStats.b0.toFixed(2)} + {multiStats.b1.toFixed(2)}·x₁ + {multiStats.b2.toFixed(2)}·x₂
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
              <p className="text-xs font-semibold uppercase text-slate-500">R²</p>
              <p className="mt-1 text-2xl font-bold text-[#1d4e89]">{multiStats.r2.toFixed(4)}</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
              <p className="text-xs font-semibold uppercase text-slate-500">Adjusted R²</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">{multiStats.adjR2.toFixed(4)}</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
              <p className="text-xs font-semibold uppercase text-slate-500">RMSE</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">{multiStats.rmse.toFixed(3)}</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
              <p className="text-xs font-semibold uppercase text-slate-500">VIF (Collinearity)</p>
              <p className={`mt-1 text-2xl font-bold ${multiStats.vif > 5 ? 'text-rose-700' : 'text-emerald-700'}`}>
                {multiStats.vif.toFixed(2)}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
