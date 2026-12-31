'use client'

import type { ReactNode } from 'react'

function DiagramCard({
  code,
  title,
  subtitle,
  children,
}: {
  code: string
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#eadbd4] bg-white p-5 shadow-[0_8px_28px_rgba(75,35,25,.045)] sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-100 pb-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#800000]">
            Diagrams &amp; Charts · {code}
          </p>
          <h4 className="mt-1 font-serif text-lg font-semibold text-[#29211f] sm:text-xl">
            {title}
          </h4>
        </div>
        {subtitle && (
          <span className="rounded-full bg-[#f7ebe6] px-3 py-1 text-[11px] font-semibold text-[#800000]">
            {subtitle}
          </span>
        )}
      </div>
      <div className="mt-5 flex flex-col gap-6">{children}</div>
    </div>
  )
}

function FlowPipeline({
  title,
  steps,
}: {
  title: string
  steps: string[]
}) {
  const n = steps.length
  const boxW = 118
  const gap = 24
  const totalW = n * boxW + (n - 1) * gap + 16
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-[.12em] text-[#9a6258]">
        {title}
      </p>
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${totalW} 78`}
          className="w-full min-w-[520px]"
          role="img"
          aria-label={title}
        >
          {steps.map((label, i) => {
            const x = 8 + i * (boxW + gap)
            const words = label.split('\n')
            return (
              <g key={label}>
                <rect
                  x={x}
                  y={10}
                  width={boxW}
                  height={56}
                  rx={10}
                  fill="#fffaf7"
                  stroke="#a45a4d"
                  strokeWidth={1.6}
                />
                {words.map((line, lineIdx) => (
                  <text
                    key={lineIdx}
                    x={x + boxW / 2}
                    y={
                      words.length === 1
                        ? 42
                        : words.length === 2
                          ? 34 + lineIdx * 16
                          : 26 + lineIdx * 14
                    }
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#29211f"
                  >
                    {line}
                  </text>
                ))}
                {i < n - 1 && (
                  <path
                    d={`M ${x + boxW + 3} 38 H ${x + boxW + gap - 4} M ${x + boxW + gap - 9} 33 L ${x + boxW + gap - 3} 38 L ${x + boxW + gap - 9} 43`}
                    fill="none"
                    stroke="#800000"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

function MiniTable({
  title,
  headers,
  rows,
}: {
  title: string
  headers: string[]
  rows: string[][]
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-[.12em] text-[#9a6258]">
        {title}
      </p>
      <div className="overflow-x-auto rounded-xl border border-[#eadbd4]">
        <table className="w-full min-w-[420px] border-collapse text-left text-xs sm:text-sm">
          <thead className="bg-[#800000] text-white">
            <tr>
              {headers.map((h) => (
                <th key={h} className="px-3.5 py-2.5 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri} className={ri % 2 ? 'bg-[#fffaf7]' : 'bg-white'}>
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={`border-t border-stone-100 px-3.5 py-2.5 text-slate-700 ${ci === 0 ? 'font-semibold text-[#29211f]' : ''}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Ai1Diagrams() {
  const bars = [
    { label: 'Manhattan', value: 6.0, fill: '#800000' },
    { label: 'Euclidean', value: 4.24, fill: '#a45a4d' },
    { label: 'Chebyshev', value: 3.0, fill: '#2d6a4f' },
    { label: 'True cost', value: 3.0, fill: '#57534e' },
  ]
  return (
    <DiagramCard
      code="AI-1"
      title="Search algorithms, heuristics and A* loop"
      subtitle="BFS · DFS · A*"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">
            Heuristic estimate vs true cost
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            (0,0) to (3,3), diagonal cost 1 — above dashed line overestimates (inadmissible)
          </p>
          <svg
            viewBox="0 0 320 205"
            className="mt-3 w-full"
            role="img"
            aria-label="Bar chart comparing Manhattan 6.00, Euclidean 4.24, Chebyshev 3.00, and true cost 3.00"
          >
            {[0, 1, 2, 3, 4, 5, 6, 7].map((tick) => {
              const y = 172 - tick * 21
              return (
                <g key={tick}>
                  <line x1={34} x2={306} y1={y} y2={y} stroke="#ece3de" strokeWidth={1} />
                  <text x={27} y={y + 4} textAnchor="end" fontSize="9.5" fill="#78716c">
                    {tick}
                  </text>
                </g>
              )
            })}
            <line x1={34} x2={306} y1={172 - 3 * 21} y2={172 - 3 * 21} stroke="#29211f" strokeWidth={1.3} strokeDasharray="5 4" />
            <text x={302} y={172 - 3 * 21 - 5} textAnchor="end" fontSize="8.5" fill="#800000" fontWeight="600">
              true cost = 3.00
            </text>
            {bars.map((bar, i) => {
              const x = 48 + i * 64
              const h = bar.value * 21
              const y = 172 - h
              return (
                <g key={bar.label}>
                  <rect x={x} y={y} width={44} height={h} rx={4} fill={bar.fill} />
                  <text x={x + 22} y={y - 5} textAnchor="middle" fontSize="10" fontWeight="700" fill="#29211f">
                    {bar.value.toFixed(2)}
                  </text>
                  <text x={x + 22} y={190} textAnchor="middle" fontSize="9.5" fill="#57534e">
                    {bar.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">
            Manhattan vs diagonal path
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            Same start (0,0) and goal (3,3) on a 4-move vs 8-move grid
          </p>
          <svg
            viewBox="0 0 300 205"
            className="mt-3 w-full"
            role="img"
            aria-label="Grid comparing 8-move diagonal path of 3 steps with 4-move Manhattan path of 6 steps"
          >
            {[0, 1, 2, 3, 4].map((v) => {
              const x = 46 + v * 52
              const y = 170 - v * 36
              return (
                <g key={v}>
                  <line x1={x} x2={x} y1={26} y2={170} stroke="#e7ddd7" strokeWidth={1} />
                  <line x1={46} x2={254} y1={y} y2={y} stroke="#e7ddd7" strokeWidth={1} />
                  <text x={x} y={186} textAnchor="middle" fontSize="9.5" fill="#78716c">{v}</text>
                  <text x={36} y={y + 3} textAnchor="end" fontSize="9.5" fill="#78716c">{v}</text>
                </g>
              )
            })}
            <path d="M 46 170 L 202 170 L 202 62" fill="none" stroke="#800000" strokeWidth={2.4} strokeDasharray="6 4" />
            <line x1={46} y1={170} x2={202} y2={62} stroke="#2d6a4f" strokeWidth={2.8} />
            <circle cx={46} cy={170} r={5} fill="#2d6a4f" />
            <circle cx={202} cy={170} r={4} fill="#800000" />
            <circle cx={202} cy={62} r={5} fill="#2d6a4f" />
            <text x={54} y={160} fontSize="9.5" fill="#29211f" fontWeight="600">S (0,0)</text>
            <text x={208} y={58} fontSize="9.5" fill="#29211f" fontWeight="600">G (3,3)</text>
            <g transform="translate(56 26)">
              <rect x={0} y={-10} width={150} height={38} rx={6} fill="#ffffff" stroke="#eadbd4" />
              <line x1={10} x2={28} y1={2} y2={2} stroke="#2d6a4f" strokeWidth={2.4} />
              <text x={34} y={5} fontSize="9.5" fill="#29211f">8-move path: 3 steps</text>
              <line x1={10} x2={28} y1={18} y2={18} stroke="#800000" strokeWidth={2} strokeDasharray="4 3" />
              <text x={34} y={21} fontSize="9.5" fill="#29211f">4-move path: 6 steps</text>
            </g>
          </svg>
        </div>
      </div>

      <MiniTable
        title="Comparison of algorithms"
        headers={['Algorithm', 'Frontier', 'Optimal?', 'Uses']}
        rows={[
          ['BFS', 'Queue (FIFO)', 'Yes (equal costs)', 'Depth'],
          ['DFS', 'Stack (LIFO)', 'No', 'Memory-light'],
          ['A*', 'Priority by f = g + h', 'Yes (admissible h)', 'g(n) + h(n)'],
        ]}
      />

      <FlowPipeline
        title="A* loop"
        steps={[
          'Start',
          'Pop node with\nlowest f = g + h',
          'Goal?',
          'Expand\nneighbours',
          'Update\nfrontier',
        ]}
      />
    </DiagramCard>
  )
}

function Ai2Diagrams() {
  return (
    <DiagramCard
      code="AI-2"
      title="Chain & triangle CSPs and search + inference loop"
      subtitle="FC · AC-3 · MRV"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">
            Chain: A ≠ B, B ≠ C (A = R, then B = G, C = R)
          </p>
          <svg viewBox="0 0 300 135" className="mt-3 w-full" role="img" aria-label="Chain constraint graph A to B to C">
            <line x1={62} y1={68} x2={150} y2={68} stroke="#2d6a4f" strokeWidth={2.2} />
            <line x1={150} y1={68} x2={238} y2={68} stroke="#2d6a4f" strokeWidth={2.2} />
            {[
              { x: 62, name: 'A', val: '{R}' },
              { x: 150, name: 'B', val: '{G}' },
              { x: 238, name: 'C', val: '{R}' },
            ].map((node) => (
              <g key={node.name}>
                <circle cx={node.x} cy={68} r={28} fill="#ffffff" stroke="#2d6a4f" strokeWidth={2.4} />
                <text x={node.x} y={64} textAnchor="middle" fontSize="13" fontWeight="700" fill="#29211f">{node.name}</text>
                <text x={node.x} y={80} textAnchor="middle" fontSize="11" fontWeight="600" fill="#2d6a4f">{node.val}</text>
              </g>
            ))}
            <text x={150} y={120} textAnchor="middle" fontSize="10" fill="#2d6a4f" fontWeight="600">
              Consistent — solved with no backtracking
            </text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">
            Triangle: all different, A = R
          </p>
          <svg viewBox="0 0 300 135" className="mt-3 w-full" role="img" aria-label="Triangle constraint graph where B-C arc fails">
            <line x1={150} y1={28} x2={86} y2={92} stroke="#78716c" strokeWidth={2} />
            <line x1={150} y1={28} x2={214} y2={92} stroke="#78716c" strokeWidth={2} />
            <line x1={86} y1={92} x2={214} y2={92} stroke="#800000" strokeWidth={2.8} strokeDasharray="5 4" />
            {[
              { x: 150, y: 28, name: 'A', val: '{R}', stroke: '#a45a4d' },
              { x: 86, y: 92, name: 'B', val: '{G}', stroke: '#800000' },
              { x: 214, y: 92, name: 'C', val: '{G}', stroke: '#800000' },
            ].map((node) => (
              <g key={node.name}>
                <circle cx={node.x} cy={node.y} r={22} fill="#ffffff" stroke={node.stroke} strokeWidth={2.4} />
                <text x={node.x} y={node.y - 2} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#29211f">{node.name}</text>
                <text x={node.x} y={node.y + 11} textAnchor="middle" fontSize="10" fontWeight="600" fill={node.stroke}>{node.val}</text>
              </g>
            ))}
            <text x={150} y={128} textAnchor="middle" fontSize="10" fill="#800000" fontWeight="700">
              B–C arc fails: dead end
            </text>
          </svg>
        </div>
      </div>

      <MiniTable
        title="Forward checking vs AC-3 on the triangle"
        headers={['Step', 'Forward checking', 'AC-3']}
        rows={[
          ['After A = R', 'D(B) = D(C) = {G}; no empty domain', 'D(B) = D(C) = {G}'],
          ['Checks arc (B, C)', 'No (both unassigned)', 'Yes: B = G has no support in D(C)'],
          ['Result', 'Dead end found only after trying B', 'D(B) empty: backtrack at once'],
        ]}
      />

      <FlowPipeline
        title="Search + inference loop"
        steps={[
          'Assign\na variable',
          'Propagate\n(FC or AC-3)',
          'Empty\ndomain?',
          'Backtrack',
          'Next variable\n(MRV)',
        ]}
      />
    </DiagramCard>
  )
}

function Ai3Diagrams() {
  // Exact worked-example triangular sets: Cold (0,0,20), Warm (10,20,30), Hot (20,40,40)
  const sx = (t: number) => 48 + (t / 40) * 510
  const sy = (mu: number) => 176 - mu * 140
  const ops = [
    { label: 'A AND B\n= min', val: 0.4, fill: '#a45a4d' },
    { label: 'A OR B\n= max', val: 0.7, fill: '#2d6a4f' },
    { label: 'NOT A\n= 1 − μA', val: 0.3, fill: '#800000' },
  ]

  return (
    <DiagramCard
      code="AI-3"
      title="Membership functions, fuzzy pipeline and operators"
      subtitle="Mamdani inference"
    >
      <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
        <p className="text-xs font-semibold text-[#29211f]">
          Triangular membership functions (temperature worked example)
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500">
          Cold (0, 0, 20), Warm (10, 20, 30), Hot (20, 40, 40) — at T = 15 °C: μCold = 0.25, μWarm = 0.50, μHot = 0.00
        </p>
        <svg viewBox="0 0 584 210" className="mt-3 w-full" role="img" aria-label="Triangular membership functions for Cold, Warm, and Hot temperatures">
          {[0, 0.25, 0.5, 0.75, 1].map((v) => (
            <g key={v}>
              <line x1={48} x2={558} y1={sy(v)} y2={sy(v)} stroke="#ece3de" strokeWidth={1} />
              <text x={40} y={sy(v) + 4} textAnchor="end" fontSize="10" fill="#78716c">{v.toFixed(2)}</text>
            </g>
          ))}
          {[0, 5, 10, 15, 20, 25, 30, 35, 40].map((t) => (
            <text key={t} x={sx(t)} y={194} textAnchor="middle" fontSize="10" fill="#78716c">{t}</text>
          ))}
          <text x={303} y={208} textAnchor="middle" fontSize="10" fill="#57534e" fontWeight="600">Temperature (°C)</text>
          {/* Cold */}
          <polygon points={`${sx(0)},${sy(0)} ${sx(0)},${sy(1)} ${sx(20)},${sy(0)}`} fill="#a45a4d" fillOpacity={0.18} stroke="#a45a4d" strokeWidth={2.2} />
          {/* Warm */}
          <polygon points={`${sx(10)},${sy(0)} ${sx(20)},${sy(1)} ${sx(30)},${sy(0)}`} fill="#2d6a4f" fillOpacity={0.18} stroke="#2d6a4f" strokeWidth={2.2} />
          {/* Hot */}
          <polygon points={`${sx(20)},${sy(0)} ${sx(40)},${sy(1)} ${sx(40)},${sy(0)}`} fill="#800000" fillOpacity={0.16} stroke="#800000" strokeWidth={2.2} />
          {/* x = 15 marker */}
          <line x1={sx(15)} x2={sx(15)} y1={24} y2={sy(0)} stroke="#29211f" strokeWidth={1.6} strokeDasharray="4 4" />
          <circle cx={sx(15)} cy={sy(0.25)} r={4.5} fill="#a45a4d" />
          <circle cx={sx(15)} cy={sy(0.5)} r={4.5} fill="#2d6a4f" />
          <rect x={sx(15) + 8} y={28} width={175} height={24} rx={6} fill="#ffffff" stroke="#eadbd4" />
          <text x={sx(15) + 16} y={44} fontSize="10" fontWeight="600" fill="#29211f">
            x = 15 °C → Cold 0.25, Warm 0.50
          </text>
          {/* Labels */}
          <text x={sx(3.5)} y={sy(0.86)} fontSize="11" fontWeight="700" fill="#a45a4d">Cold</text>
          <text x={sx(20)} y={sy(1.06)} textAnchor="middle" fontSize="11" fontWeight="700" fill="#2d6a4f">Warm</text>
          <text x={sx(37)} y={sy(0.86)} textAnchor="end" fontSize="11" fontWeight="700" fill="#800000">Hot</text>
        </svg>
        <p className="mt-2 text-[11px] text-slate-500">
          Note: The PDF chart sheet shows an illustrative shifted Cold set (giving 0.23 at 15 °C); this plot matches the worked example formula Cold = (0, 0, 20), giving 0.25.
        </p>
      </div>

      <FlowPipeline
        title="Fuzzy inference pipeline"
        steps={[
          'Crisp\ninput',
          'Fuzzification',
          'Rule base\nIF–THEN',
          'Inference\n(min / max)',
          'Defuzzification',
          'Crisp\noutput',
        ]}
      />

      <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
        <p className="text-xs font-semibold text-[#29211f]">
          AND = min, OR = max, NOT = 1 − μ (μA = 0.7, μB = 0.4)
        </p>
        <svg viewBox="0 0 460 175" className="mt-3 w-full max-w-lg" role="img" aria-label="Bar chart of fuzzy operators AND 0.4, OR 0.7, NOT A 0.3">
          {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v) => {
            const y = 136 - v * 110
            return (
              <g key={v}>
                <line x1={42} x2={438} y1={y} y2={y} stroke="#ece3de" strokeWidth={1} />
                <text x={35} y={y + 4} textAnchor="end" fontSize="9.5" fill="#78716c">{v.toFixed(1)}</text>
              </g>
            )
          })}
          {ops.map((op, i) => {
            const x = 80 + i * 120
            const h = op.val * 110
            const lines = op.label.split('\n')
            return (
              <g key={op.label}>
                <rect x={x} y={136 - h} width={72} height={h} rx={5} fill={op.fill} />
                <text x={x + 36} y={130 - h} textAnchor="middle" fontSize="11" fontWeight="700" fill="#29211f">{op.val.toFixed(1)}</text>
                {lines.map((line, li) => (
                  <text key={li} x={x + 36} y={152 + li * 13} textAnchor="middle" fontSize="10" fill="#57534e">{line}</text>
                ))}
              </g>
            )
          })}
        </svg>
      </div>
    </DiagramCard>
  )
}

function Ai4Diagrams() {
  const curve = [
    [0, 4.5], [10, 4.35], [15, 3.9], [22, 3.68], [32, 3.24], [48, 3.09], [85, 2.75], [300, 2.75],
  ]
  const cities: [number, number][] = [
    [40, 140], [44, 108], [96, 62], [122, 86], [136, 72], [206, 22], [228, 86], [198, 128], [212, 160], [142, 152],
  ]
  const cx = (g: number) => 44 + (g / 300) * 246
  const cy = (l: number) => 168 - ((l - 2.65) / 1.95) * 142
  const poly = curve.map(([g, l]) => `${cx(g)},${cy(l)}`).join(' ')
  const tour = cities.map(([x, y]) => `${x},${y}`).join(' ')

  return (
    <DiagramCard
      code="AI-4"
      title="GA loop, fitness curve and crossover/mutation table"
      subtitle="TSP permutation GA"
    >
      <FlowPipeline
        title="Genetic algorithm loop"
        steps={[
          'Initial\npopulation',
          'Fitness\nevaluation',
          'Selection',
          'Crossover',
          'Mutation',
          'New\ngeneration',
        ]}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">
            Tour length vs generation (demo run)
          </p>
          <svg viewBox="0 0 306 196" className="mt-3 w-full" role="img" aria-label="Step plot showing tour length decreasing from 4.50 to 2.75 over 300 generations">
            {[2.75, 3.0, 3.25, 3.5, 3.75, 4.0, 4.25, 4.5].map((l) => (
              <g key={l}>
                <line x1={44} x2={290} y1={cy(l)} y2={cy(l)} stroke="#ece3de" strokeWidth={1} />
                <text x={38} y={cy(l) + 3} textAnchor="end" fontSize="9" fill="#78716c">{l.toFixed(2)}</text>
              </g>
            ))}
            {[0, 50, 100, 150, 200, 250, 300].map((g) => (
              <text key={g} x={cx(g)} y={182} textAnchor="middle" fontSize="9" fill="#78716c">{g}</text>
            ))}
            <polyline fill="none" stroke="#800000" strokeWidth={2.4} points={poly} />
            <text x={167} y={194} textAnchor="middle" fontSize="9.5" fill="#57534e" fontWeight="600">Generation</text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">
            Evolved tour, 10 cities (demo)
          </p>
          <svg viewBox="0 0 264 186" className="mt-3 w-full" role="img" aria-label="Polygon representing an evolved 10-city closed TSP tour">
            <rect x={16} y={12} width={232} height={162} rx={8} fill="#ffffff" stroke="#eadbd4" />
            <polygon points={tour} fill="#2d6a4f" fillOpacity={0.07} stroke="#2d6a4f" strokeWidth={2.2} />
            {cities.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={4.5} fill="#2d6a4f" />
            ))}
          </svg>
        </div>
      </div>

      <MiniTable
        title="Crossover and mutation on a tour (order crossover idea)"
        headers={['Step', 'Tour permutation']}
        rows={[
          ['Parent 1', '1 2 3 4 5 6 7 8'],
          ['Parent 2', '3 7 5 1 6 8 2 4'],
          ['Child (keep 3–5 from P1, fill from P2 start)', '7 1 3 4 5 6 8 2'],
          ['Mutation (swap positions 2 and 7)', '7 8 3 4 5 6 1 2'],
        ]}
      />
      <p className="-mt-4 text-[11px] text-slate-500">
        Illustrative order-crossover table from the diagram sheet fills remaining cities from the start of Parent 2; the Worked Example above wraps around starting after the copied segment (position 6).
      </p>
    </DiagramCard>
  )
}

function Ai5Diagrams() {
  const policy = [
    ['↓', '↓', '↓', '↓', '↓'],
    ['→', '↓', '→', '↓', '↓'],
    ['→', '↓', 'X', '→', '↓'],
    ['→', '↓', '↓', '→', '↓'],
    ['→', '→', '→', '→', 'G'],
  ]
  const stepsData = [
    [0, 50], [6, 36], [12, 54], [18, 22], [24, 16], [30, 12], [45, 9], [60, 14],
    [80, 10], [100, 11], [115, 20], [130, 10], [150, 9], [160, 21], [180, 10], [200, 11],
    [220, 20], [240, 10], [260, 17], [280, 9], [300, 12],
  ]
  const sx = (e: number) => 40 + (e / 300) * 244
  const sy = (s: number) => 168 - (s / 58) * 140

  return (
    <DiagramCard
      code="AI-5"
      title="Agent–environment loop, learned policy and Q-learning update"
      subtitle="Tabular Q-learning"
    >
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[.12em] text-[#9a6258]">
          Agent–environment loop
        </p>
        <svg viewBox="0 0 560 112" className="w-full max-w-2xl" role="img" aria-label="Agent sends action a to environment and receives next state s prime and reward r">
          <rect x={44} y={28} width={140} height={54} rx={10} fill="#fffaf7" stroke="#a45a4d" strokeWidth={1.8} />
          <text x={114} y={59} textAnchor="middle" fontSize="13" fontWeight="700" fill="#29211f">Agent</text>
          <rect x={376} y={28} width={140} height={54} rx={10} fill="#fffaf7" stroke="#a45a4d" strokeWidth={1.8} />
          <text x={446} y={59} textAnchor="middle" fontSize="13" fontWeight="700" fill="#29211f">Environment</text>
          <path d="M 186 42 H 372 M 365 36 L 373 42 L 365 48" fill="none" stroke="#800000" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <text x={280} y={32} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#800000">action a</text>
          <path d="M 374 70 H 188 M 195 64 L 187 70 L 195 76" fill="none" stroke="#2d6a4f" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          <text x={280} y={92} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#2d6a4f">state s′, reward r</text>
        </svg>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">
            Learned policy (arrows = best action)
          </p>
          <div className="mx-auto mt-3 grid max-w-[230px] grid-cols-5 overflow-hidden rounded-lg border border-stone-300">
            {policy.flatMap((row, r) =>
              row.map((cell, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`flex aspect-square items-center justify-center border border-stone-200 text-base font-bold ${
                    cell === 'X'
                      ? 'bg-[#f7d9d9] text-[#800000]'
                      : cell === 'G'
                        ? 'bg-[#d8f3dc] text-[#2d6a4f]'
                        : 'bg-white text-[#800000]'
                  }`}
                >
                  {cell}
                </div>
              ))
            )}
          </div>
          <p className="mt-2 text-center text-[11px] text-slate-500">
            X = pit (−10) · G = goal (+10) · step = −1
          </p>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">
            Steps per episode (demo Q-learning)
          </p>
          <svg viewBox="0 0 300 196" className="mt-3 w-full" role="img" aria-label="Learning curve showing steps per episode dropping from around 50 to around 10">
            {[10, 20, 30, 40, 50].map((v) => (
              <g key={v}>
                <line x1={40} x2={284} y1={sy(v)} y2={sy(v)} stroke="#ece3de" strokeWidth={1} />
                <text x={34} y={sy(v) + 3} textAnchor="end" fontSize="9" fill="#78716c">{v}</text>
              </g>
            ))}
            {[0, 50, 100, 150, 200, 250, 300].map((e) => (
              <text key={e} x={sx(e)} y={182} textAnchor="middle" fontSize="9" fill="#78716c">{e}</text>
            ))}
            <polyline
              fill="none"
              stroke="#2d6a4f"
              strokeWidth={1.8}
              points={stepsData.map(([e, s]) => `${sx(e)},${sy(s)}`).join(' ')}
            />
            <text x={162} y={194} textAnchor="middle" fontSize="9.5" fill="#57534e" fontWeight="600">Episode</text>
          </svg>
        </div>
      </div>

      <div className="rounded-xl border border-[#d9b9ad] bg-[#fff7f2] px-5 py-4">
        <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#800000]">
          Q-learning update
        </p>
        <p className="mt-2 overflow-x-auto font-mono text-sm font-semibold text-[#29211f] sm:text-base">
          Q(s, a) ← Q(s, a) + α [ r + γ max<sub>a′</sub> Q(s′, a′) − Q(s, a) ]
        </p>
        <p className="mt-2 text-xs text-slate-600">
          α = learning rate, γ = discount factor, ε-greedy exploration (demo: α = 0.5, γ = 0.9, ε = 0.2, +10 goal, −10 pit, −1 step)
        </p>
      </div>
    </DiagramCard>
  )
}

function Ai6Diagrams() {
  // 9x9 crisp bitmap of letter T
  const tGrid = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
  ]
  const noiseSet = new Set(['0,2', '0,7', '2,0', '3,2', '4,7', '5,1', '6,6', '7,2', '7,8', '8,5', '8,1'])

  return (
    <DiagramCard
      code="AI-6"
      title="OCR pipeline, preprocessing examples and recognition comparison"
      subtitle="Preprocessing → CTC / TrOCR"
    >
      <FlowPipeline
        title="OCR pipeline"
        steps={[
          'Scanned\nimage',
          'Pre-processing\n(gray, binarise)',
          'Text / line\ndetection',
          'Segmentation',
          'Recognition\n(CNN / Trans.)',
          'Post-process\n+ text',
        ]}
      />

      <div className="grid gap-5 sm:grid-cols-3">
        {[
          { label: 'Noisy input', mode: 'noisy' },
          { label: 'Thresholded', mode: 'thresh' },
          { label: 'Ink pixels (1 = ink)', mode: 'ink' },
        ].map((item) => (
          <div key={item.mode} className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4 text-center">
            <p className="mb-2 text-xs font-semibold text-[#29211f]">{item.label}</p>
            <svg viewBox="0 0 90 90" className="mx-auto w-28 overflow-hidden rounded-md border border-stone-200" role="img" aria-label={item.label}>
              {tGrid.flatMap((row, r) =>
                row.map((val, c) => {
                  const noisy = noiseSet.has(`${r},${c}`)
                  let fill = '#ffffff'
                  if (item.mode === 'noisy') {
                    fill = val ? '#29211f' : noisy ? '#8d7b74' : ((r * 7 + c * 13) % 5 === 0 ? '#e6ded9' : '#f7f3f0')
                  } else if (item.mode === 'thresh') {
                    fill = val || noisy ? '#29211f' : '#ffffff'
                  } else {
                    fill = val ? '#ffffff' : '#29211f'
                  }
                  return <rect key={`${r}-${c}`} x={c * 10} y={r * 10} width={10} height={10} fill={fill} />
                })
              )}
            </svg>
          </div>
        ))}
      </div>

      <MiniTable
        title="Character recognition options"
        headers={['Approach', 'Idea', 'Strength']}
        rows={[
          ['Template matching', 'Compare with stored glyphs', 'Simple, fast'],
          ['CNN classifier', 'Learn features per character', 'Robust to noise'],
          ['CRNN + CTC', 'Read whole text lines', 'No segmentation needed'],
          ['Transformer OCR †', 'Image to text sequence', 'Handles layouts, handwriting'],
        ]}
      />
    </DiagramCard>
  )
}

function Ai7Diagrams() {
  const joints: { x: number; y: number; name: string }[] = [
    { x: 110, y: 26, name: 'nose' },
    { x: 102, y: 20, name: 'L-eye' },
    { x: 118, y: 20, name: 'R-eye' },
    { x: 94, y: 26, name: 'L-ear' },
    { x: 126, y: 26, name: 'R-ear' },
    { x: 80, y: 56, name: 'L-sh' },
    { x: 140, y: 56, name: 'R-sh' },
    { x: 64, y: 92, name: 'L-el' },
    { x: 156, y: 92, name: 'R-el' },
    { x: 56, y: 126, name: 'L-wr' },
    { x: 164, y: 126, name: 'R-wr' },
    { x: 90, y: 118, name: 'L-hip' },
    { x: 130, y: 118, name: 'R-hip' },
    { x: 88, y: 158, name: 'L-kn' },
    { x: 132, y: 158, name: 'R-kn' },
    { x: 86, y: 196, name: 'L-an' },
    { x: 134, y: 196, name: 'R-an' },
  ]
  const edges: [number, number][] = [
    [0, 1], [0, 2], [1, 3], [2, 4],
    [5, 6], [5, 7], [7, 9], [6, 8], [8, 10],
    [5, 11], [6, 12], [11, 12],
    [11, 13], [13, 15], [12, 14], [14, 16],
  ]

  return (
    <DiagramCard
      code="AI-7"
      title="PoseNet skeleton, joint angle and pipeline"
      subtitle="17 COCO keypoints"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">
            17 keypoints and skeleton
          </p>
          <svg viewBox="0 0 220 214" className="mx-auto mt-2 w-full max-w-[230px]" role="img" aria-label="17 COCO human pose keypoints connected into a skeleton">
            {edges.map(([a, b], i) => (
              <line
                key={i}
                x1={joints[a].x}
                y1={joints[a].y}
                x2={joints[b].x}
                y2={joints[b].y}
                stroke={i < 4 ? '#800000' : '#2d6a4f'}
                strokeWidth={2.4}
                strokeLinecap="round"
              />
            ))}
            {joints.map((j, i) => (
              <circle
                key={j.name}
                cx={j.x}
                cy={j.y}
                r={i === 0 ? 4 : 3.5}
                fill="#800000"
              />
            ))}
            <text x={117} y={32} fontSize="8.5" fontWeight="600" fill="#57534e">nose</text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">
            Joint angle from 3 keypoints
          </p>
          <svg viewBox="0 0 260 200" className="mt-2 w-full" role="img" aria-label="Vector angle diagram showing u=(1,0), v=(1,1), angle 45 degrees">
            <line x1={52} y1={148} x2={192} y2={148} stroke="#a45a4d" strokeWidth={2.6} />
            <line x1={52} y1={148} x2={178} y2={48} stroke="#800000" strokeWidth={2.6} />
            <path d="M 104 148 A 52 52 0 0 0 92 116" fill="none" stroke="#29211f" strokeWidth={1.6} />
            <text x={114} y={134} fontSize="11.5" fontWeight="700" fill="#29211f">45°</text>
            <circle cx={52} cy={148} r={5} fill="#800000" />
            <circle cx={192} cy={148} r={5} fill="#a45a4d" />
            <circle cx={178} cy={48} r={5} fill="#800000" />
            <text x={198} y={152} fontSize="11" fontWeight="600" fill="#29211f">u = (1, 0)</text>
            <text x={128} y={42} fontSize="11" fontWeight="600" fill="#29211f">v = (1, 1)</text>
            <text x={130} y={182} textAnchor="middle" fontSize="11" fontWeight="600" fill="#800000">
              cos θ = u·v / (|u| |v|) = 0.707
            </text>
          </svg>
        </div>
      </div>

      <FlowPipeline
        title="PoseNet pipeline"
        steps={[
          'Camera\nframe',
          'Pose network\n(PoseNet)',
          'Heatmaps +\noffsets',
          'Keypoints\n+ scores',
          'Skeleton /\nangles',
        ]}
      />

      <div className="rounded-xl border border-stone-200 bg-[#faf7f2] px-4 py-3 text-xs leading-6 text-slate-700">
        <strong className="text-[#800000]">Reading the output:</strong> Each keypoint has (x, y) and a confidence score. Low-confidence points are hidden; angles use the three joints around the vertex.
      </div>
    </DiagramCard>
  )
}

function Ai8Diagrams() {
  return (
    <DiagramCard
      code="AI-8"
      title="IoU, NMS, YOLO pipelines and precision / recall"
      subtitle="Intersection over Union, non-maximum suppression at threshold 0.5, classic vs NMS-free YOLO pipelines, and detector precision/recall."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
            IoU: A (0,0)–(4,4), B (2,2)–(6,6)
          </p>
          <svg viewBox="0 0 260 225" className="mx-auto mt-2 w-full max-w-[270px]" role="img" aria-label="IoU of boxes A and B with overlap 4 and IoU 0.14">
            <line x1="34" y1="185" x2="240" y2="185" stroke="#475569" strokeWidth="1.3" />
            <line x1="34" y1="20" x2="34" y2="185" stroke="#475569" strokeWidth="1.3" />
            {[0, 1, 2, 3, 4, 5, 6].map((v) => {
              const x = 48 + v * 28
              const y = 172 - v * 24
              return (
                <g key={v}>
                  <line x1={x} y1="185" x2={x} y2="189" stroke="#475569" strokeWidth="1" />
                  <text x={x} y="200" textAnchor="middle" fontSize="9.5" fill="#475569">{v}</text>
                  <line x1="30" y1={y} x2="34" y2={y} stroke="#475569" strokeWidth="1" />
                  <text x="26" y={y + 3} textAnchor="end" fontSize="9.5" fill="#475569">{v}</text>
                </g>
              )
            })}
            <rect x="48" y={172 - 4 * 24} width={4 * 28} height={4 * 24} fill="#bfdbfe" fillOpacity="0.7" stroke="#2563eb" strokeWidth="1.4" />
            <rect x={48 + 2 * 28} y={172 - 6 * 24} width={4 * 28} height={4 * 24} fill="#fecaca" fillOpacity="0.6" stroke="#800000" strokeWidth="1.4" />
            <rect x={48 + 2 * 28} y={172 - 4 * 24} width={2 * 28} height={2 * 24} fill="#facc15" fillOpacity="0.85" stroke="#ca8a04" strokeWidth="1.4" />
            <text x="64" y="156" fontSize="11" fontWeight="700" fill="#1e3a8a">A</text>
            <text x="200" y="42" fontSize="11" fontWeight="700" fill="#800000">B</text>
            <text x={48 + 3 * 28} y={172 - 3 * 24 - 2} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#713f12">overlap</text>
            <text x={48 + 3 * 28} y={172 - 3 * 24 + 10} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#713f12">4</text>
            <text x="140" y="217" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1f2937">
              IoU = 4 / (16 + 16 − 4) = 4/28 ≈ 0.14
            </text>
          </svg>
        </div>

        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
            NMS at IoU threshold 0.5
          </p>
          <svg viewBox="0 0 320 215" className="mt-2 w-full" role="img" aria-label="NMS bar chart: B1 0.90 keep, B2 0.75 removed, B3 0.60 keep">
            <line x1="48" y1="22" x2="48" y2="178" stroke="#cbd5e1" strokeWidth="1.2" />
            <line x1="48" y1="178" x2="300" y2="178" stroke="#cbd5e1" strokeWidth="1.2" />
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v) => {
              const y = 178 - v * 145
              return (
                <g key={v}>
                  <line x1="44" y1={y} x2="300" y2={y} stroke="#e7e5e4" strokeDasharray="3 3" />
                  <text x="40" y={y + 3} textAnchor="end" fontSize="9.5" fill="#64748b">{v.toFixed(1)}</text>
                </g>
              )
            })}
            {[
              { label: 'B1', val: 0.9, note: 'keep', fill: '#15803d', x: 74 },
              { label: 'B2', val: 0.75, note: 'removed (IoU 0.70)', fill: '#800000', x: 152 },
              { label: 'B3', val: 0.6, note: 'keep (IoU 0.10)', fill: '#15803d', x: 230 },
            ].map((b) => {
              const h = b.val * 145
              const y = 178 - h
              return (
                <g key={b.label}>
                  <rect x={b.x} y={y} width="46" height={h} rx="4" fill={b.fill} />
                  <text x={b.x + 23} y={y - 14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">{b.val.toFixed(2)}</text>
                  <text x={b.x + 23} y={y - 4} textAnchor="middle" fontSize="8.5" fontWeight="600" fill={b.fill}>{b.note}</text>
                  <text x={b.x + 23} y="195" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1f2937">{b.label}</text>
                </g>
              )
            })}
            <text x="14" y="102" transform="rotate(-90 14 102)" textAnchor="middle" fontSize="9.5" fill="#475569">
              Confidence score
            </text>
          </svg>
        </div>
      </div>

      <FlowPipeline
        title="Classic YOLO pipeline"
        steps={[
          'Image',
          'S × S grid',
          'Boxes + objectness\n+ class scores',
          'Confidence\nfilter',
          'NMS',
          'Final\ndetections',
        ]}
      />

      <FlowPipeline
        title="NMS-free pipeline (YOLOv10, YOLO26) †: no NMS step"
        steps={[
          'Image',
          'One-to-one\nmatching',
          'One box\nper object',
          'Confidence\nfilter',
          'Final\ndetections',
        ]}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
            Precision / recall (TP 8, FP 2, FN 4)
          </p>
          <svg viewBox="0 0 280 170" className="mt-2 w-full max-w-xs" role="img" aria-label="Precision 0.80 and Recall 0.67">
            <line x1="42" y1="18" x2="42" y2="140" stroke="#cbd5e1" strokeWidth="1.2" />
            <line x1="42" y1="140" x2="255" y2="140" stroke="#cbd5e1" strokeWidth="1.2" />
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v) => {
              const y = 140 - v * 114
              return (
                <g key={v}>
                  <line x1="38" y1={y} x2="255" y2={y} stroke="#e7e5e4" strokeDasharray="3 3" />
                  <text x="34" y={y + 3} textAnchor="end" fontSize="9" fill="#64748b">{v.toFixed(1)}</text>
                </g>
              )
            })}
            <rect x="76" y={140 - 0.8 * 114} width="54" height={0.8 * 114} rx="4" fill="#2563eb" />
            <text x="103" y={140 - 0.8 * 114 - 5} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3a8a">0.80</text>
            <text x="103" y="156" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1f2937">Precision</text>

            <rect x="166" y={140 - 0.67 * 114} width="54" height={0.67 * 114} rx="4" fill="#15803d" />
            <text x="193" y={140 - 0.67 * 114 - 5} textAnchor="middle" fontSize="10" fontWeight="700" fill="#14532d">0.67</text>
            <text x="193" y="156" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1f2937">Recall</text>
          </svg>
        </div>

        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
            Pipeline steps removed by NMS-free
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-[#800000] text-white">
                  <th className="border border-[#800000] px-3 py-2 text-left">Step</th>
                  <th className="border border-[#800000] px-3 py-2 text-left">Classic</th>
                  <th className="border border-[#800000] px-3 py-2 text-left">NMS-free</th>
                </tr>
              </thead>
              <tbody className="bg-white text-slate-700">
                <tr>
                  <td className="border border-stone-200 px-3 py-2 font-semibold">Thresholds</td>
                  <td className="border border-stone-200 px-3 py-2">Conf + IoU</td>
                  <td className="border border-stone-200 px-3 py-2">Conf only</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 px-3 py-2 font-semibold">Post-process</td>
                  <td className="border border-stone-200 px-3 py-2">NMS</td>
                  <td className="border border-stone-200 px-3 py-2">None</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 px-3 py-2 font-semibold">Latency</td>
                  <td className="border border-stone-200 px-3 py-2">Varies with boxes</td>
                  <td className="border border-stone-200 px-3 py-2">Fixed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DiagramCard>
  )
}

export function AiTheoryDiagram({ code }: { code: string }) {
  switch (code) {
    case 'AI-1':
      return <Ai1Diagrams />
    case 'AI-2':
      return <Ai2Diagrams />
    case 'AI-3':
      return <Ai3Diagrams />
    case 'AI-4':
      return <Ai4Diagrams />
    case 'AI-5':
      return <Ai5Diagrams />
    case 'AI-6':
      return <Ai6Diagrams />
    case 'AI-7':
      return <Ai7Diagrams />
    case 'AI-8':
      return <Ai8Diagrams />
    default:
      return null
  }
}
