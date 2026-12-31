'use client'

import { useMemo, useRef, useState } from 'react'

type StageView = 'raw' | 'conf' | 'nms'

interface RawBox {
  id: string
  label: string
  score: number
  x: number
  y: number
  w: number
  h: number
  color: string
}

interface Scene {
  id: string
  name: string
  sky: string
  ground: string
  boxes: RawBox[]
}

const SCENES: Scene[] = [
  {
    id: 'street',
    name: 'Street Scene',
    sky: '#e0f2fe',
    ground: '#cbd5e1',
    boxes: [
      { id: 'B1', label: 'car', score: 0.92, x: 75, y: 175, w: 175, h: 95, color: '#2563eb' },
      { id: 'B2', label: 'car', score: 0.78, x: 92, y: 185, w: 165, h: 88, color: '#2563eb' },
      { id: 'B3', label: 'car', score: 0.41, x: 64, y: 168, w: 190, h: 105, color: '#2563eb' },
      { id: 'B4', label: 'person', score: 0.88, x: 325, y: 145, w: 68, h: 145, color: '#15803d' },
      { id: 'B5', label: 'person', score: 0.63, x: 336, y: 152, w: 62, h: 136, color: '#15803d' },
      { id: 'B6', label: 'traffic light', score: 0.74, x: 470, y: 55, w: 42, h: 96, color: '#d97706' },
      { id: 'B7', label: 'car', score: 0.24, x: 430, y: 190, w: 120, h: 72, color: '#2563eb' },
    ],
  },
  {
    id: 'desk',
    name: 'Workspace Desk',
    sky: '#fef3c7',
    ground: '#d6d3d1',
    boxes: [
      { id: 'B1', label: 'laptop', score: 0.94, x: 140, y: 110, w: 200, h: 145, color: '#800000' },
      { id: 'B2', label: 'laptop', score: 0.71, x: 155, y: 122, w: 185, h: 132, color: '#800000' },
      { id: 'B3', label: 'cup', score: 0.85, x: 405, y: 175, w: 65, h: 82, color: '#0284c7' },
      { id: 'B4', label: 'cup', score: 0.44, x: 412, y: 180, w: 60, h: 78, color: '#0284c7' },
      { id: 'B5', label: 'phone', score: 0.61, x: 65, y: 195, w: 54, h: 76, color: '#7c3aed' },
      { id: 'B6', label: 'keyboard', score: 0.29, x: 165, y: 245, w: 165, h: 48, color: '#0f766e' },
    ],
  },
  {
    id: 'park',
    name: 'Park & Pets',
    sky: '#dbeafe',
    ground: '#bbf7d0',
    boxes: [
      { id: 'B1', label: 'dog', score: 0.90, x: 120, y: 170, w: 135, h: 105, color: '#b45309' },
      { id: 'B2', label: 'dog', score: 0.75, x: 134, y: 178, w: 128, h: 98, color: '#b45309' },
      { id: 'B3', label: 'person', score: 0.86, x: 295, y: 95, w: 95, h: 190, color: '#15803d' },
      { id: 'B4', label: 'bicycle', score: 0.69, x: 410, y: 165, w: 145, h: 112, color: '#2563eb' },
      { id: 'B5', label: 'bicycle', score: 0.31, x: 422, y: 172, w: 132, h: 102, color: '#2563eb' },
    ],
  },
]

function SceneObjects({ sceneId }: { sceneId: string }) {
  if (sceneId === 'street') {
    return (
      <g>
        {/* Main Car */}
        <rect x="85" y="210" width="155" height="42" rx="10" fill="#3b82f6" />
        <path d="M 110 210 L 130 182 L 200 182 L 220 210 Z" fill="#60a5fa" />
        <circle cx="122" cy="254" r="14" fill="#1e293b" />
        <circle cx="204" cy="254" r="14" fill="#1e293b" />
        {/* Person */}
        <circle cx="359" cy="162" r="13" fill="#fcd34d" />
        <rect x="342" y="177" width="34" height="58" rx="8" fill="#16a34a" />
        <rect x="344" y="235" width="12" height="48" fill="#1e293b" />
        <rect x="362" y="235" width="12" height="48" fill="#1e293b" />
        {/* Traffic light */}
        <rect x="486" y="146" width="10" height="80" fill="#475569" />
        <rect x="476" y="60" width="30" height="86" rx="6" fill="#1e293b" />
        <circle cx="491" cy="78" r="8" fill="#ef4444" />
        <circle cx="491" cy="103" r="8" fill="#eab308" />
        <circle cx="491" cy="128" r="8" fill="#22c55e" />
        {/* Distant small car */}
        <rect x="438" y="212" width="104" height="32" rx="8" fill="#93c5fd" />
        <circle cx="462" cy="246" r="10" fill="#334155" />
        <circle cx="518" cy="246" r="10" fill="#334155" />
      </g>
    )
  }
  if (sceneId === 'desk') {
    return (
      <g>
        {/* Laptop */}
        <rect x="155" y="118" width="170" height="108" rx="6" fill="#334155" />
        <rect x="165" y="128" width="150" height="88" fill="#e2e8f0" />
        <polygon points="145,226 335,226 350,248 130,248" fill="#64748b" />
        {/* Keyboard */}
        <rect x="172" y="252" width="150" height="34" rx="4" fill="#475569" />
        {/* Cup */}
        <rect x="415" y="185" width="44" height="62" rx="6" fill="#0ea5e9" />
        <path d="M 459 198 C 472 198, 472 228, 459 228" fill="none" stroke="#0ea5e9" strokeWidth="5" />
        {/* Phone */}
        <rect x="72" y="200" width="40" height="66" rx="6" fill="#1e293b" />
        <rect x="76" y="208" width="32" height="48" fill="#ddd6fe" />
      </g>
    )
  }
  return (
    <g>
      {/* Dog */}
      <ellipse cx="185" cy="222" rx="48" ry="26" fill="#d97706" />
      <circle cx="225" cy="192" r="18" fill="#d97706" />
      <rect x="148" y="238" width="12" height="28" fill="#b45309" />
      <rect x="205" y="238" width="12" height="28" fill="#b45309" />
      {/* Person */}
      <circle cx="342" cy="116" r="16" fill="#fde68a" />
      <rect x="318" y="136" width="48" height="78" rx="10" fill="#15803d" />
      <rect x="322" y="214" width="16" height="62" fill="#1e293b" />
      <rect x="346" y="214" width="16" height="62" fill="#1e293b" />
      {/* Bicycle */}
      <circle cx="438" cy="242" r="24" fill="none" stroke="#1d4ed8" strokeWidth="5" />
      <circle cx="524" cy="242" r="24" fill="none" stroke="#1d4ed8" strokeWidth="5" />
      <path d="M 438 242 L 478 202 L 510 202 L 524 242 M 478 202 L 478 242 L 438 242" fill="none" stroke="#2563eb" strokeWidth="4" />
    </g>
  )
}

function computeIoU(a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) {
  const x1 = Math.max(a.x, b.x)
  const y1 = Math.max(a.y, b.y)
  const x2 = Math.min(a.x + a.w, b.x + b.w)
  const y2 = Math.min(a.y + a.h, b.y + b.h)
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1)
  const areaA = a.w * a.h
  const areaB = b.w * b.h
  const union = areaA + areaB - inter
  return { inter, areaA, areaB, union, iou: union > 0 ? inter / union : 0 }
}

export function YoloSim() {
  const [sceneId, setSceneId] = useState('street')
  const [stageView, setStageView] = useState<StageView>('nms')
  const [confThresh, setConfThresh] = useState(0.35)
  const [iouThresh, setIouThresh] = useState(0.50)
  const [showGrid, setShowGrid] = useState(true)

  const [boxA, setBoxA] = useState({ x: 1, y: 1, w: 4, h: 4 })
  const [boxB, setBoxB] = useState({ x: 3, y: 3, w: 4, h: 4 })
  const dragging = useRef<{ target: 'A' | 'B'; offsetX: number; offsetY: number } | null>(null)

  const scene = useMemo(() => SCENES.find((s) => s.id === sceneId) ?? SCENES[0], [sceneId])

  const pipeline = useMemo(() => {
    const afterConf = scene.boxes.filter((b) => b.score >= confThresh)
    const afterConfIds = new Set(afterConf.map((b) => b.id))
    const sorted = [...afterConf].sort((a, b) => b.score - a.score)
    const kept: RawBox[] = []
    const suppressedBy = new Map<string, { by: string; iou: number }>()

    for (const box of sorted) {
      let sup: { by: string; iou: number } | null = null
      for (const k of kept) {
        if (k.label !== box.label) continue
        const { iou } = computeIoU(box, k)
        if (iou > iouThresh) {
          sup = { by: k.id, iou }
          break
        }
      }
      if (sup) suppressedBy.set(box.id, sup)
      else kept.push(box)
    }

    return {
      rawCount: scene.boxes.length,
      confCount: afterConf.length,
      afterConfIds,
      kept,
      keptIds: new Set(kept.map((b) => b.id)),
      suppressedBy,
    }
  }, [scene, confThresh, iouThresh])

  const iouMetrics = useMemo(() => computeIoU(boxA, boxB), [boxA, boxB])

  function handleSandboxMove(e: React.MouseEvent<SVGSVGElement>) {
    if (!dragging.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const gx = ((e.clientX - rect.left) / rect.width) * 10
    const gy = ((e.clientY - rect.top) / rect.height) * 10
    const nx = Math.max(0, Math.min(6, Math.round((gx - dragging.current.offsetX) * 2) / 2))
    const ny = Math.max(0, Math.min(6, Math.round((gy - dragging.current.offsetY) * 2) / 2))
    if (dragging.current.target === 'A') setBoxA((p) => ({ ...p, x: nx, y: ny }))
    else setBoxB((p) => ({ ...p, x: nx, y: ny }))
  }

  return (
    <div className="space-y-6 rounded-2xl border border-[#eadbd4] bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#f7ebe6] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#800000]">
            AI-8 · Live Filtering &amp; NMS Simulation
          </span>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
            Object Detection with YOLO
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Step through the 3 YOLO stages (Raw Grid Boxes → Confidence Filter → NMS) and drag boxes in the IoU sandbox. Sample detections are precomputed; filtering and NMS run live.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {SCENES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSceneId(s.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                sceneId === s.id ? 'bg-[#800000] text-white' : 'border border-stone-300 text-slate-700 hover:bg-[#fff7f2]'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-[#faf7f2] p-3">
        <div className="flex flex-wrap gap-2">
          {([
            ['raw', `1. Raw Boxes (${pipeline.rawCount})`],
            ['conf', `2. After Confidence (${pipeline.confCount})`],
            ['nms', `3. Final After NMS (${pipeline.kept.length})`],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setStageView(id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                stageView === id ? 'bg-[#800000] text-white' : 'border border-stone-300 bg-white text-slate-700 hover:bg-[#fff7f2]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <input type="checkbox" checked={showGrid} onChange={(e) => setShowGrid(e.target.checked)} className="accent-[#800000]" />
          Show 7×7 YOLO Grid
        </label>
      </div>

      <div className="grid gap-4 rounded-xl border border-stone-200 bg-[#faf7f2] p-4 sm:grid-cols-2">
        <div>
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="yolo-conf">Confidence threshold</label>
            <span className="text-[#800000]">{confThresh.toFixed(2)}</span>
          </div>
          <input id="yolo-conf" type="range" min={0.05} max={0.95} step={0.05} value={confThresh} onChange={(e) => setConfThresh(Number(e.target.value))} className="mt-2.5 w-full accent-[#800000]" />
          <p className="mt-1 text-[11px] text-slate-500">Drops any box with score &lt; {confThresh.toFixed(2)}</p>
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="yolo-iou">NMS IoU threshold</label>
            <span className="text-[#800000]">{iouThresh.toFixed(2)}</span>
          </div>
          <input id="yolo-iou" type="range" min={0.1} max={0.9} step={0.05} value={iouThresh} onChange={(e) => setIouThresh(Number(e.target.value))} className="mt-2.5 w-full accent-[#800000]" />
          <p className="mt-1 text-[11px] text-slate-500">Removes duplicate boxes overlapping &gt; {iouThresh.toFixed(2)} IoU</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3">
          <svg viewBox="0 0 600 320" className="w-full rounded-lg border border-stone-300" role="img" aria-label="YOLO detection preview">
            <rect x="0" y="0" width="600" height="190" fill={scene.sky} />
            <rect x="0" y="190" width="600" height="130" fill={scene.ground} />
            <SceneObjects sceneId={scene.id} />

            {showGrid &&
              Array.from({ length: 6 }, (_, i) => {
                const gx = ((i + 1) * 600) / 7
                const gy = ((i + 1) * 320) / 7
                return (
                  <g key={i} stroke="#64748b" strokeOpacity="0.25" strokeDasharray="3 3">
                    <line x1={gx} y1="0" x2={gx} y2="320" />
                    <line x1="0" y1={gy} x2="600" y2={gy} />
                  </g>
                )
              })}

            {scene.boxes.map((b) => {
              const visible =
                stageView === 'raw' ||
                (stageView === 'conf' && pipeline.afterConfIds.has(b.id)) ||
                (stageView === 'nms' && pipeline.keptIds.has(b.id))
              if (!visible) return null

              const isFinalKept = pipeline.keptIds.has(b.id)
              return (
                <g key={b.id}>
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    fill={isFinalKept ? b.color : 'none'}
                    fillOpacity={isFinalKept ? 0.1 : 0}
                    stroke={b.color}
                    strokeWidth={stageView === 'nms' || isFinalKept ? 2.5 : 1.6}
                    strokeDasharray={stageView !== 'nms' && !isFinalKept ? '5 3' : undefined}
                  />
                  <rect x={b.x} y={b.y - 18} width={118} height={18} rx={3} fill={b.color} />
                  <text x={b.x + 5} y={b.y - 5} fontSize="10.5" fontWeight="700" fill="#ffffff">
                    {b.id}: {b.label} ({b.score.toFixed(2)})
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-stone-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#800000] text-white">
                <tr>
                  <th className="px-3 py-2">Box</th>
                  <th className="px-3 py-2">Class</th>
                  <th className="px-3 py-2">Score</th>
                  <th className="px-3 py-2">Pipeline Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 bg-white">
                {scene.boxes.map((b) => {
                  const kept = pipeline.keptIds.has(b.id)
                  const sup = pipeline.suppressedBy.get(b.id)
                  const status = kept
                    ? 'Kept (Final)'
                    : b.score < confThresh
                    ? `Dropped (< ${confThresh.toFixed(2)})`
                    : `Suppressed by ${sup?.by} (IoU ${sup?.iou.toFixed(2)})`
                  return (
                    <tr key={b.id} className={kept ? 'bg-emerald-50/50' : 'text-slate-500'}>
                      <td className="px-3 py-2 font-semibold">{b.id}</td>
                      <td className="px-3 py-2">{b.label}</td>
                      <td className="px-3 py-2 font-mono">{b.score.toFixed(2)}</td>
                      <td className={`px-3 py-2 font-medium ${kept ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {status}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
              Interactive IoU Sandbox (Drag Box A or Box B)
            </p>
            <p className="text-xs text-slate-600">
              Drag the boxes to test IoU ≈ 0 (disjoint), 0.5 (partial overlap), and 1.0 (identical).
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setBoxA({ x: 1, y: 1, w: 4, h: 4 })
              setBoxB({ x: 1, y: 1, w: 4, h: 4 })
            }}
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50"
          >
            Align (IoU = 1)
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[240px_1fr]">
          <svg
            viewBox="0 0 240 240"
            className="h-60 w-60 cursor-grab select-none rounded-lg border border-stone-300 bg-white"
            onMouseMove={handleSandboxMove}
            onMouseUp={() => { dragging.current = null }}
            onMouseLeave={() => { dragging.current = null }}
          >
            {Array.from({ length: 11 }, (_, i) => {
              const p = i * 24
              return (
                <g key={i} stroke="#e2e8f0" strokeWidth="1">
                  <line x1={p} y1="0" x2={p} y2="240" />
                  <line x1="0" y1={p} x2="240" y2={p} />
                </g>
              )
            })}
            <rect
              x={boxA.x * 24}
              y={boxA.y * 24}
              width={boxA.w * 24}
              height={boxA.h * 24}
              fill="#3b82f6"
              fillOpacity="0.35"
              stroke="#1d4ed8"
              strokeWidth="2"
              onMouseDown={(e) => {
                const rect = e.currentTarget.ownerSVGElement!.getBoundingClientRect()
                const gx = ((e.clientX - rect.left) / rect.width) * 10
                const gy = ((e.clientY - rect.top) / rect.height) * 10
                dragging.current = { target: 'A', offsetX: gx - boxA.x, offsetY: gy - boxA.y }
              }}
            />
            <rect
              x={boxB.x * 24}
              y={boxB.y * 24}
              width={boxB.w * 24}
              height={boxB.h * 24}
              fill="#800000"
              fillOpacity="0.35"
              stroke="#800000"
              strokeWidth="2"
              onMouseDown={(e) => {
                const rect = e.currentTarget.ownerSVGElement!.getBoundingClientRect()
                const gx = ((e.clientX - rect.left) / rect.width) * 10
                const gy = ((e.clientY - rect.top) / rect.height) * 10
                dragging.current = { target: 'B', offsetX: gx - boxB.x, offsetY: gy - boxB.y }
              }}
            />
            <text x={boxA.x * 24 + 6} y={boxA.y * 24 + 16} fontSize="11" fontWeight="700" fill="#1e3a8a" pointerEvents="none">A</text>
            <text x={boxB.x * 24 + 6} y={boxB.y * 24 + 16} fontSize="11" fontWeight="700" fill="#800000" pointerEvents="none">B</text>
          </svg>

          <div className="grid grid-cols-2 gap-3 self-center sm:grid-cols-4">
            <div className="rounded-lg border border-stone-200 bg-white p-3">
              <p className="text-[11px] font-semibold uppercase text-slate-500">Intersection</p>
              <p className="mt-1 font-mono text-lg font-bold text-slate-900">{iouMetrics.inter.toFixed(1)}</p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-white p-3">
              <p className="text-[11px] font-semibold uppercase text-slate-500">Union</p>
              <p className="mt-1 font-mono text-lg font-bold text-slate-900">{iouMetrics.union.toFixed(1)}</p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-white p-3">
              <p className="text-[11px] font-semibold uppercase text-slate-500">IoU</p>
              <p className="mt-1 font-mono text-lg font-bold text-[#800000]">{iouMetrics.iou.toFixed(3)}</p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-white p-3">
              <p className="text-[11px] font-semibold uppercase text-slate-500">Match (≥ 0.5)</p>
              <p className={`mt-1 text-lg font-bold ${iouMetrics.iou >= 0.5 ? 'text-emerald-700' : 'text-slate-500'}`}>
                {iouMetrics.iou >= 0.5 ? 'Yes' : 'No'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
