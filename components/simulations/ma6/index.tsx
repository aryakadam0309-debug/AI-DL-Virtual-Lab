'use client'

import { useMemo, useState } from 'react'

export function Ma6Sim() {
  const [x, setX] = useState(2.0)
  const [w, setW] = useState(1.5)
  const [b, setB] = useState(0.5)
  const [y, setY] = useState(5.0)
  const [lr, setLr] = useState(0.08)
  const [showBackward, setShowBackward] = useState(true)
  const [lossHistory, setLossHistory] = useState<number[]>([])

  const graph = useMemo(() => {
    const u = w * x
    const z = u + b
    const e = z - y
    const L = e * e

    const dL_dL = 1
    const dL_de = 2 * e
    const dL_dz = dL_de * 1
    const dL_du = dL_dz * 1
    const dL_db = dL_dz * 1
    const dL_dw = dL_du * x
    const dL_dx = dL_du * w

    return { u, z, e, L, dL_dL, dL_de, dL_dz, dL_du, dL_db, dL_dw, dL_dx }
  }, [x, w, b, y])

  function stepUpdate() {
    setLossHistory((prev) => [...prev.slice(-24), Number(graph.L.toFixed(4))])
    setW((prev) => Number((prev - lr * graph.dL_dw).toFixed(3)))
    setB((prev) => Number((prev - lr * graph.dL_db).toFixed(3)))
    setShowBackward(true)
  }

  function resetAll() {
    setX(2.0)
    setW(1.5)
    setB(0.5)
    setY(5.0)
    setLr(0.08)
    setLossHistory([])
    setShowBackward(true)
  }

  return (
    <div className="space-y-6 rounded-2xl border border-[#eadbd4] bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#f7ebe6] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#800000]">
            MA-6 · Computational Graph Simulator
          </span>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
            Backpropagation: The Chain Rule on a Computational Graph
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Adjust input <code>x</code>, weight <code>w</code>, bias <code>b</code>, and target <code>y</code> to inspect forward values (blue) and backward gradients ∂L/∂· (maroon) across every gate.
          </p>
        </div>

        <div className="flex rounded-xl border border-stone-300 bg-[#faf7f2] p-1">
          <button
            type="button"
            onClick={() => setShowBackward(false)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              !showBackward ? 'bg-[#1d4e89] text-white' : 'text-slate-700 hover:bg-white'
            }`}
          >
            1. Forward Only
          </button>
          <button
            type="button"
            onClick={() => setShowBackward(true)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              showBackward ? 'bg-[#800000] text-white' : 'text-slate-700 hover:bg-white'
            }`}
          >
            2. Forward + Backward
          </button>
        </div>
      </div>

      <div className="grid gap-4 rounded-xl border border-stone-200 bg-[#faf7f2] p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
            <label htmlFor="ma6-x">Input x</label>
            <span className="text-[#1d4e89]">{x.toFixed(2)}</span>
          </div>
          <input id="ma6-x" type="range" min={-3} max={4} step={0.1} value={x} onChange={(e) => setX(Number(e.target.value))} className="mt-2 w-full accent-[#1d4e89]" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
            <label htmlFor="ma6-w">Weight w</label>
            <span className="text-[#800000]">{w.toFixed(2)}</span>
          </div>
          <input id="ma6-w" type="range" min={-3} max={4} step={0.1} value={w} onChange={(e) => setW(Number(e.target.value))} className="mt-2 w-full accent-[#800000]" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
            <label htmlFor="ma6-b">Bias b</label>
            <span className="text-[#800000]">{b.toFixed(2)}</span>
          </div>
          <input id="ma6-b" type="range" min={-3} max={4} step={0.1} value={b} onChange={(e) => setB(Number(e.target.value))} className="mt-2 w-full accent-[#800000]" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
            <label htmlFor="ma6-y">Target y</label>
            <span className="text-emerald-700">{y.toFixed(2)}</span>
          </div>
          <input id="ma6-y" type="range" min={-2} max={8} step={0.5} value={y} onChange={(e) => setY(Number(e.target.value))} className="mt-2 w-full accent-emerald-700" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold uppercase text-slate-600">
            <label htmlFor="ma6-lr">Step η</label>
            <span className="text-slate-800">{lr.toFixed(2)}</span>
          </div>
          <input id="ma6-lr" type="range" min={0.01} max={0.2} step={0.01} value={lr} onChange={(e) => setLr(Number(e.target.value))} className="mt-2 w-full accent-slate-700" />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={stepUpdate}
          className="rounded-lg bg-[#800000] px-4 py-2 text-sm font-semibold text-white hover:bg-[#660000]"
        >
          Apply 1 Gradient Descent Step (Update w, b)
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-stone-50"
        >
          Reset
        </button>
      </div>

      <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
        <svg viewBox="0 0 640 190" className="w-full" role="img" aria-label="Interactive computational graph">
          <defs>
            <marker id="sim-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
            </marker>
          </defs>

          {[
            { x1: 92, y1: 86, x2: 146, y2: 86 },
            { x1: 222, y1: 86, x2: 276, y2: 86 },
            { x1: 352, y1: 86, x2: 406, y2: 86 },
            { x1: 482, y1: 86, x2: 536, y2: 86 },
          ].map((l, i) => (
            <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#64748b" strokeWidth={1.8} markerEnd="url(#sim-arr)" />
          ))}

          {[
            { cx: 54, label: 'w, x', sub: `${w.toFixed(2)} × ${x.toFixed(2)}`, fwd: `w=${w.toFixed(2)}`, bwd: `∂w=${graph.dL_dw.toFixed(2)}` },
            { cx: 184, label: 'u = w·x', sub: 'Multiply', fwd: `u=${graph.u.toFixed(2)}`, bwd: `∂u=${graph.dL_du.toFixed(2)}` },
            { cx: 314, label: 'z = u+b', sub: `b=${b.toFixed(2)}`, fwd: `z=${graph.z.toFixed(2)}`, bwd: `∂z=${graph.dL_dz.toFixed(2)}` },
            { cx: 444, label: 'e = z−y', sub: `y=${y.toFixed(2)}`, fwd: `e=${graph.e.toFixed(2)}`, bwd: `∂e=${graph.dL_de.toFixed(2)}` },
            { cx: 574, label: 'L = e²', sub: 'Square Loss', fwd: `L=${graph.L.toFixed(2)}`, bwd: `∂L=1.00` },
          ].map((n) => (
            <g key={n.label}>
              <text x={n.cx} y={34} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4e89">
                {n.fwd}
              </text>
              <rect x={n.cx - 38} y={52} width={76} height={62} rx={10} fill="#ffffff" stroke="#800000" strokeWidth={1.8} />
              <text x={n.cx} y={78} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1f2937">
                {n.label}
              </text>
              <text x={n.cx} y={96} textAnchor="middle" fontSize="9.5" fill="#64748b">
                {n.sub}
              </text>
              {showBackward && (
                <text x={n.cx} y={138} textAnchor="middle" fontSize="11" fontWeight="700" fill="#800000">
                  {n.bwd}
                </text>
              )}
            </g>
          ))}

          <text x={20} y={174} fontSize="10" fontWeight="600" fill="#1d4e89">Blue (top): Forward values</text>
          {showBackward && (
            <text x={220} y={174} fontSize="10" fontWeight="600" fill="#800000">Maroon (bottom): Backward gradients ∂L/∂node</text>
          )}
        </svg>
      </div>

      {showBackward && (
        <div className="rounded-xl border border-[#eadbd4] bg-[#fff7f2] p-4 text-xs leading-6 text-slate-800">
          <p className="font-bold uppercase tracking-wider text-[#800000]">Chain Rule Breakdown for ∂L/∂w</p>
          <p className="mt-1 font-mono">
            ∂L/∂w = (∂L/∂e) × (∂e/∂z) × (∂z/∂u) × (∂u/∂w) = ({graph.dL_de.toFixed(2)}) × (1) × (1) × ({x.toFixed(2)}) = <strong>{graph.dL_dw.toFixed(2)}</strong>
          </p>
          <p className="mt-1 font-mono">
            ∂L/∂b = (∂L/∂z) × (∂z/∂b) = ({graph.dL_dz.toFixed(2)}) × (1) = <strong>{graph.dL_db.toFixed(2)}</strong>
          </p>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">Prediction z</p>
          <p className="mt-1 text-2xl font-bold text-[#1d4e89]">{graph.z.toFixed(3)}</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">Loss L = (z−y)²</p>
          <p className="mt-1 text-2xl font-bold text-[#800000]">{graph.L.toFixed(3)}</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">Gradient ∂L/∂w</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">{graph.dL_dw.toFixed(3)}</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">Steps taken</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">{lossHistory.length}</p>
        </div>
      </div>
    </div>
  )
}
