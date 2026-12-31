'use client'

import type { ReactNode } from 'react'

function FigBox({
  fig,
  caption,
  children,
}: {
  fig: string
  caption: string
  children: ReactNode
}) {
  return (
    <figure className="my-4 overflow-hidden rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold uppercase tracking-[.14em] text-[#800000]">
          {fig}
        </span>
      </div>
      {children}
      <figcaption className="mt-2.5 text-xs leading-5 text-slate-600">
        {caption}
      </figcaption>
    </figure>
  )
}

function GridAxes({
  xMin,
  xMax,
  yMin,
  yMax,
  xTicks,
  yTicks,
  xLabel,
  yLabel,
  w = 240,
  h = 160,
  padL = 36,
  padR = 14,
  padT = 18,
  padB = 28,
}: {
  xMin: number
  xMax: number
  yMin: number
  yMax: number
  xTicks: number[]
  yTicks: number[]
  xLabel?: string
  yLabel?: string
  w?: number
  h?: number
  padL?: number
  padR?: number
  padT?: number
  padB?: number
}) {
  const sx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (w - padL - padR)
  const sy = (y: number) => h - padB - ((y - yMin) / (yMax - yMin)) * (h - padT - padB)
  return (
    <g>
      <rect x={padL} y={padT} width={w - padL - padR} height={h - padT - padB} fill="#ffffff" stroke="#d6cbc4" />
      {xTicks.map((t) => (
        <g key={`x${t}`}>
          <line x1={sx(t)} x2={sx(t)} y1={padT} y2={h - padB} stroke="#f1eae5" />
          <text x={sx(t)} y={h - padB + 11} textAnchor="middle" fontSize="8" fill="#78716c">{t}</text>
        </g>
      ))}
      {yTicks.map((t) => (
        <g key={`y${t}`}>
          <line x1={padL} x2={w - padR} y1={sy(t)} y2={sy(t)} stroke="#f1eae5" />
          <text x={padL - 4} y={sy(t) + 3} textAnchor="end" fontSize="8" fill="#78716c">{t}</text>
        </g>
      ))}
      {xMin <= 0 && xMax >= 0 && <line x1={sx(0)} x2={sx(0)} y1={padT} y2={h - padB} stroke="#cbd5e1" strokeWidth={1.1} />}
      {yMin <= 0 && yMax >= 0 && <line x1={padL} x2={w - padR} y1={sy(0)} y2={sy(0)} stroke="#cbd5e1" strokeWidth={1.1} />}
      {xLabel && <text x={(padL + w - padR) / 2} y={h - 3} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#57534e">{xLabel}</text>}
      {yLabel && (
        <text x={10} y={(padT + h - padB) / 2} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#57534e" transform={`rotate(-90 10 ${(padT + h - padB) / 2})`}>
          {yLabel}
        </text>
      )}
    </g>
  )
}

export function MaFigure({ id }: { id: string }) {
  switch (id) {
    case 'ma1-fig1': {
      const sx1 = (x: number) => 30 + (x / 4.2) * 100
      const sy1 = (y: number) => 122 - (y / 3.2) * 96
      const sx2 = (x: number) => 162 + (x / 4.2) * 100
      return (
        <FigBox
          fig="Figure 1.1"
          caption="A vector can be drawn as an arrow or as a point. A table of data is a matrix: every row is one vector (one point) and every column is one feature."
        >
          <div className="grid gap-4 md:grid-cols-[1.25fr_1fr]">
            <svg viewBox="0 0 280 148" className="w-full" role="img" aria-label="Vector v=(3,2) shown on coordinate grid as arrow and as point">
              <GridAxes xMin={0} xMax={4} yMin={0} yMax={3} xTicks={[0, 1, 2, 3, 4]} yTicks={[0, 1, 2, 3]} w={140} h={146} padL={26} padR={10} padT={20} padB={24} />
              <text x={80} y={12} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">A vector = an arrow</text>
              <line x1={sx1(3)} y1={sy1(0)} x2={sx1(3)} y2={sy1(2)} stroke="#94a3b8" strokeDasharray="3 2" />
              <line x1={sx1(0)} y1={sy1(0)} x2={sx1(3)} y2={sy1(2)} stroke="#800000" strokeWidth={2.4} />
              <polygon points={`${sx1(3)},${sy1(2)} ${sx1(3) - 7},${sy1(2) + 1} ${sx1(3) - 3},${sy1(2) + 6}`} fill="#800000" />
              <text x={sx1(2.8)} y={sy1(2.35)} fontSize="9" fontWeight="700" fill="#800000">v = (3, 2)</text>

              <GridAxes xMin={0} xMax={4} yMin={0} yMax={3} xTicks={[0, 1, 2, 3, 4]} yTicks={[0, 1, 2, 3]} w={272} h={146} padL={158} padR={10} padT={20} padB={24} />
              <text x={215} y={12} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">…or a point</text>
              <circle cx={sx2(3)} cy={sy1(2)} r={4.8} fill="#800000" />
              <text x={sx2(2.7)} y={sy1(2.35)} fontSize="9" fontWeight="700" fill="#800000">(3, 2)</text>
            </svg>
            <div className="overflow-x-auto rounded-lg border border-[#eadbd4] bg-white">
              <p className="border-b border-stone-100 bg-[#fffaf7] px-3 py-1.5 text-[10.5px] font-bold text-[#800000]">A data set = a matrix</p>
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-[#800000] text-white">
                  <tr><th className="px-3 py-1.5">Row</th><th className="px-3 py-1.5">height</th><th className="px-3 py-1.5">weight</th></tr>
                </thead>
                <tbody>
                  {[['person 1', '170', '65'], ['person 2', '160', '54'], ['person 3', '182', '80']].map((r, i) => (
                    <tr key={r[0]} className={i % 2 ? 'bg-[#fffaf7]' : 'bg-white'}>
                      <td className="border-t border-stone-100 px-3 py-1.5 font-semibold">{r[0]}</td>
                      <td className="border-t border-stone-100 px-3 py-1.5">{r[1]}</td>
                      <td className="border-t border-stone-100 px-3 py-1.5">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FigBox>
      )
    }

    case 'ma1-fig2':
      return (
        <FigBox
          fig="Figure 1.2"
          caption="Left: the ordinary grid with e₁ (red) and e₂ (blue). Right: the same grid after A = [2 1; 0 1]. The unit square (area 1) becomes a parallelogram of area 2."
        >
          <svg viewBox="0 0 560 205" className="w-full" role="img" aria-label="Grid before and after matrix A=[[2,1],[0,1]]">
            <defs>
              <pattern id="ma1-g1" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#eee7e2" strokeWidth="1" />
              </pattern>
            </defs>
            <rect x={14} y={24} width={220} height={164} rx={6} fill="url(#ma1-g1)" stroke="#d6cbc4" />
            <text x={124} y={15} textAnchor="middle" fontSize="10" fontWeight="700" fill="#800000">Before: the grid and e₁, e₂</text>
            <line x1={14} x2={234} y1={144} y2={144} stroke="#94a3b8" />
            <line x1={86} x2={86} y1={24} y2={188} stroke="#94a3b8" />
            <rect x={86} y={96} width={48} height={48} fill="#fde68a" fillOpacity={0.55} stroke="#d97706" />
            <line x1={86} y1={144} x2={134} y2={144} stroke="#800000" strokeWidth={2.8} />
            <line x1={86} y1={144} x2={86} y2={96} stroke="#1d4e89" strokeWidth={2.8} />
            <text x={110} y={158} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#800000">e₁ = (1, 0)</text>
            <text x={80} y={118} textAnchor="end" fontSize="9.5" fontWeight="600" fill="#1d4e89">e₂ = (0, 1)</text>
            <text x={110} y={124} textAnchor="middle" fontSize="9" fill="#92400e">area 1</text>

            <path d="M 244 106 H 272 M 266 100 L 273 106 L 266 112" fill="none" stroke="#800000" strokeWidth={2} />

            <g>
              <rect x={284} y={24} width={262} height={164} rx={6} fill="#ffffff" stroke="#d6cbc4" />
              <text x={415} y={15} textAnchor="middle" fontSize="10" fontWeight="700" fill="#800000">After: A = [2 1; 0 1]</text>
              {[-1, 0, 1, 2].map((k) => (
                <g key={k}>
                  <line x1={284} x2={546} y1={144 - k * 48} y2={144 - k * 48} stroke="#eee7e2" />
                  <line x1={332 + k * 96 - 120} y1={188} x2={332 + k * 96 + 80} y2={24} stroke="#eee7e2" />
                </g>
              ))}
              <line x1={284} x2={546} y1={144} y2={144} stroke="#94a3b8" />
              <line x1={332} x2={332} y1={24} y2={188} stroke="#94a3b8" />
              <polygon points="332,144 428,144 476,96 380,96" fill="#fde68a" fillOpacity={0.55} stroke="#d97706" />
              <line x1={332} y1={144} x2={428} y2={144} stroke="#800000" strokeWidth={2.8} />
              <line x1={332} y1={144} x2={380} y2={96} stroke="#1d4e89" strokeWidth={2.8} />
              <text x={382} y={158} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#800000">Ae₁ = (2, 0) = 1st col</text>
              <text x={368} y={88} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#1d4e89">Ae₂ = (1, 1) = 2nd col</text>
              <text x={404} y={124} textAnchor="middle" fontSize="9" fill="#92400e">area 2</text>
            </g>
          </svg>
        </FigBox>
      )

    case 'ma1-fig3':
      return (
        <FigBox
          fig="Figure 1.3"
          caption="The four standard transformations applied to a unit square and an 'F' (grey = before, colour = after)."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { title: 'Scaling sx=2, sy=0.5', poly: '0,0 56,0 56,-14 0,-14', note: 'area = sx·sy' },
              { title: 'Rotation θ = 45°', poly: '0,0 20,-20 0,-40 -20,-20', note: 'area unchanged' },
              { title: 'Shear k = 1', poly: '0,0 28,0 56,-28 28,-28', note: 'area unchanged' },
              { title: 'Reflection (x-axis)', poly: '0,0 28,0 28,28 0,28', note: 'orientation flips' },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-[#eadbd4] bg-white p-2 text-center">
                <p className="text-[10.5px] font-bold text-[#800000]">{item.title}</p>
                <svg viewBox="-34 -50 100 90" className="mx-auto mt-1 w-24">
                  <line x1={-32} x2={64} y1={0} y2={0} stroke="#94a3b8" />
                  <line x1={0} x2={0} y1={-46} y2={36} stroke="#94a3b8" />
                  <rect x={0} y={-28} width={28} height={28} fill="#e5e7eb" stroke="#9ca3af" />
                  <polygon points={item.poly} fill="#fde68a" fillOpacity={0.65} stroke="#800000" strokeWidth={1.6} />
                </svg>
                <p className="text-[9.5px] text-slate-500">{item.note}</p>
              </div>
            ))}
          </div>
        </FigBox>
      )

    case 'ma1-fig4':
      return (
        <FigBox
          fig="Figure 1.4"
          caption="The determinant read as an area factor. Grey = original (area 1); yellow = scaled; red = orientation flipped; det = 0 squashes onto a line (area 0)."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { title: 'det = 2 (area ×2)', poly: '0,0 56,0 70,-28 14,-28', fill: '#fde68a', stroke: '#d97706' },
              { title: 'det = 0.5 (halves)', poly: '0,0 14,0 14,-28 0,-28', fill: '#fde68a', stroke: '#d97706' },
              { title: 'det = −1 (flipped)', poly: '0,0 28,0 28,28 0,28', fill: '#fecaca', stroke: '#800000' },
              { title: 'det = 0 (line)', poly: '0,0 50,-22 50,-22 0,0', fill: 'none', stroke: '#800000' },
            ].map((d) => (
              <div key={d.title} className="rounded-lg border border-[#eadbd4] bg-white p-2 text-center">
                <p className="text-[10.5px] font-bold text-[#800000]">{d.title}</p>
                <svg viewBox="-14 -42 96 80" className="mx-auto mt-1 w-24">
                  <line x1={-12} x2={78} y1={0} y2={0} stroke="#94a3b8" />
                  <line x1={0} x2={0} y1={-38} y2={34} stroke="#94a3b8" />
                  <rect x={0} y={-28} width={28} height={28} fill="#e5e7eb" stroke="#9ca3af" />
                  <polygon points={d.poly} fill={d.fill} fillOpacity={0.7} stroke={d.stroke} strokeWidth={2} />
                </svg>
              </div>
            ))}
          </div>
        </FigBox>
      )

    case 'ma1-fig5':
      return (
        <FigBox
          fig="Figure 1.5"
          caption="Flowchart: how to read what a 2×2 matrix does, and whether it can be undone."
        >
          <svg viewBox="0 0 540 110" className="w-full" role="img" aria-label="Flowchart reading columns of 2x2 matrix A and checking det A = 0">
            {[
              { x: 8, text: 'Columns (a,c)\nand (b,d)', stroke: '#800000', fill: '#ffffff' },
              { x: 142, text: 'Draw unit\nparallelogram', stroke: '#800000', fill: '#ffffff' },
              { x: 276, text: 'det A = ad − bc\n= 0 ?', stroke: '#d97706', fill: '#fef9c3' },
              { x: 410, text: 'No: invertible\nYes: collapses', stroke: '#2d6a4f', fill: '#eef7f1' },
            ].map((b, i) => (
              <g key={b.text}>
                <rect x={b.x} y={20} width={118} height={64} rx={10} fill={b.fill} stroke={b.stroke} strokeWidth={1.6} />
                {b.text.split('\n').map((line, li) => (
                  <text key={li} x={b.x + 59} y={46 + li * 16} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#29211f">{line}</text>
                ))}
                {i < 3 && <path d={`M ${b.x + 120} 52 H ${b.x + 139}`} stroke="#800000" strokeWidth={1.8} />}
              </g>
            ))}
          </svg>
        </FigBox>
      )

    case 'ma1-fig6':
      return (
        <FigBox
          fig="Figure 1.6"
          caption="Order matters: A = shear [1 1; 0 1], B = 90° rotation [0 −1; 1 0]. AB (rotate first, then shear) differs from BA (shear first, then rotate)."
        >
          <svg viewBox="0 0 520 135" className="w-full" role="img" aria-label="Comparison of AB and BA on a grid">
            {[
              { x: 80, title: 'Start', poly: '0,0 28,0 28,-28 0,-28' },
              { x: 260, title: 'AB = [1 −1; 1 0]', poly: '0,0 28,-28 0,-28 -28,0' },
              { x: 440, title: 'BA = [0 −1; 1 1]', poly: '0,0 0,-28 -28,-56 -28,-28' },
            ].map((p) => (
              <g key={p.title} transform={`translate(${p.x} 98)`}>
                <text x={0} y={-78} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#800000">{p.title}</text>
                <line x1={-46} x2={46} y1={0} y2={0} stroke="#94a3b8" />
                <line x1={0} x2={0} y1={-66} y2={18} stroke="#94a3b8" />
                <polygon points={p.poly} fill="#fde68a" fillOpacity={0.65} stroke="#800000" strokeWidth={2} />
              </g>
            ))}
          </svg>
        </FigBox>
      )

    case 'ma1-fig7':
      return (
        <FigBox
          fig="Figure 1.7"
          caption="A linear map keeps the origin fixed (middle). A translation moves the origin, so it is not linear (right)."
        >
          <svg viewBox="0 0 520 130" className="w-full" role="img" aria-label="Original square, linear map keeping origin fixed, and translation moving origin">
            {[
              { x: 80, title: 'Original', poly: '0,0 24,0 24,-24 0,-24', ox: 0, oy: 0, note: '' },
              { x: 260, title: 'Linear: origin stays', poly: '0,0 32,-8 44,-32 12,-24', ox: 0, oy: 0, note: '' },
              { x: 440, title: 'Translation: NOT linear', poly: '12,-12 36,-12 36,-36 12,-36', ox: 12, oy: -12, note: 'new origin' },
            ].map((p) => (
              <g key={p.title} transform={`translate(${p.x} 96)`}>
                <text x={0} y={-76} textAnchor="middle" fontSize="10" fontWeight="700" fill="#800000">{p.title}</text>
                <line x1={-46} x2={46} y1={0} y2={0} stroke="#94a3b8" />
                <line x1={0} x2={0} y1={-64} y2={16} stroke="#94a3b8" />
                <polygon points={p.poly} fill="#fde68a" fillOpacity={0.65} stroke="#d97706" strokeWidth={1.8} />
                <circle cx={p.ox} cy={p.oy} r={3.5} fill="#800000" />
                {p.note && <text x={p.ox + 6} y={p.oy + 10} fontSize="8.5" fontWeight="600" fill="#800000">{p.note}</text>}
              </g>
            ))}
          </svg>
        </FigBox>
      )

    case 'ma2-fig1': {
      const xs = Array.from({ length: 29 }, (_, i) => 0.8 + i * 0.05)
      const sx = (x: number) => 42 + ((x - 0.8) / 1.4) * 430
      const sy = (y: number) => 148 - ((y + 2) / 4.8) * 124
      return (
        <FigBox
          fig="Figure 2.1"
          caption="Bisection on f(x) = x² − 2 over [1, 2]: f is negative at a = 1 and positive at b = 2, so the curve crosses zero at √2 = 1.4142. Each step halves the interval (2 → 1 → 0.5 → 0.25 → 0.125)."
        >
          <svg viewBox="0 0 510 176" className="w-full" role="img" aria-label="Bisection curve f(x)=x^2-2 over [1,2] with axes">
            <GridAxes xMin={0.8} xMax={2.2} yMin={-2} yMax={2.8} xTicks={[0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2]} yTicks={[-2, -1, 0, 1, 2]} xLabel="x" yLabel="f(x)" w={500} h={172} padL={42} padR={18} padT={18} padB={28} />
            <polyline fill="none" stroke="#800000" strokeWidth={2.4} points={xs.map((x) => `${sx(x)},${sy(x * x - 2)}`).join(' ')} />
            <circle cx={sx(1)} cy={sy(-1)} r={4.5} fill="#1d4e89" />
            <text x={sx(1) + 6} y={sy(-1) + 12} fontSize="9" fontWeight="600" fill="#1d4e89">a = 1, f(1) = −1</text>
            <circle cx={sx(2)} cy={sy(2)} r={4.5} fill="#1d4e89" />
            <text x={sx(2) - 6} y={sy(2) - 8} textAnchor="end" fontSize="9" fontWeight="600" fill="#1d4e89">b = 2, f(2) = +2</text>
            <circle cx={sx(1.4142)} cy={sy(0)} r={5} fill="#2d6a4f" />
            <text x={sx(1.4142)} y={sy(0) - 10} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2d6a4f">root √2 = 1.4142</text>
          </svg>
        </FigBox>
      )
    }

    case 'ma2-fig2': {
      const xs = Array.from({ length: 29 }, (_, i) => 0.75 + i * 0.05)
      const sx = (x: number) => 42 + ((x - 0.75) / 1.4) * 430
      const sy = (y: number) => 148 - ((y + 1.6) / 4.2) * 124
      return (
        <FigBox
          fig="Figure 2.2"
          caption="Newton-Raphson on f(x) = x² − 2 from x₀ = 1: the tangent at x₀ crosses zero at x₁ = 1.5; the tangent at x₁ crosses at x₂ ≈ 1.4167."
        >
          <svg viewBox="0 0 510 176" className="w-full" role="img" aria-label="Newton-Raphson tangent steps on f(x)=x^2-2">
            <GridAxes xMin={0.75} xMax={2.15} yMin={-1.6} yMax={2.6} xTicks={[0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0]} yTicks={[-1, 0, 1, 2]} xLabel="x" yLabel="f(x)" w={500} h={172} padL={42} padR={18} padT={18} padB={28} />
            <polyline fill="none" stroke="#800000" strokeWidth={2.4} points={xs.map((x) => `${sx(x)},${sy(x * x - 2)}`).join(' ')} />
            <line x1={sx(0.8)} y1={sy(-1.4)} x2={sx(1.65)} y2={sy(0.3)} stroke="#1d4e89" strokeWidth={1.8} strokeDasharray="5 3" />
            <line x1={sx(1.3)} y1={sy(-0.35)} x2={sx(1.65)} y2={sy(0.7)} stroke="#d97706" strokeWidth={1.8} strokeDasharray="5 3" />
            <circle cx={sx(1)} cy={sy(-1)} r={4.5} fill="#1d4e89" />
            <text x={sx(1)} y={sy(-1) + 14} textAnchor="middle" fontSize="9" fontWeight="600" fill="#1d4e89">x₀ = 1</text>
            <circle cx={sx(1.5)} cy={sy(0)} r={4.5} fill="#d97706" />
            <text x={sx(1.5) + 6} y={sy(0) + 13} fontSize="9" fontWeight="600" fill="#d97706">x₁ = 1.5</text>
            <circle cx={sx(1.4167)} cy={sy(0)} r={4.5} fill="#2d6a4f" />
            <text x={sx(1.4167) - 8} y={sy(0) - 9} textAnchor="end" fontSize="9" fontWeight="700" fill="#2d6a4f">x₂ ≈ 1.4167</text>
          </svg>
        </FigBox>
      )
    }

    case 'ma2-fig4': {
      const bx = (n: number) => 48 + (n / 20) * 430
      const by = (logE: number) => 24 + (-logE / 16) * 124
      return (
        <FigBox
          fig="Figure 2.4"
          caption="Error |xₙ − √2| vs iteration on a log scale: Bisection falls along a straight line (linear convergence), while Newton-Raphson drops steeply down to double precision (≈ 2×10⁻¹⁶)."
        >
          <svg viewBox="0 0 510 176" className="w-full" role="img" aria-label="Log-scale error vs iteration comparing Bisection and Newton-Raphson">
            <GridAxes xMin={0} xMax={20} yMin={-16} yMax={0} xTicks={[0, 4, 8, 12, 16, 20]} yTicks={[0, -4, -8, -12, -16]} xLabel="iteration n" yLabel="log₁₀ error" w={500} h={172} padL={48} padR={18} padT={18} padB={28} />
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2.2} points={[0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map((n) => `${bx(n)},${by(-0.32 * n - 0.5)}`).join(' ')} />
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={`${bx(0)},${by(-0.4)} ${bx(1)},${by(-1.1)} ${bx(2)},${by(-2.6)} ${bx(3)},${by(-5.6)} ${bx(4)},${by(-11.8)} ${bx(5)},${by(-15.7)} ${bx(20)},${by(-15.7)}`} />
            <text x={bx(12)} y={by(-4.5) - 6} fontSize="9.5" fontWeight="600" fill="#1d4e89">Bisection (linear)</text>
            <text x={bx(6)} y={by(-14.2)} fontSize="9.5" fontWeight="600" fill="#800000">Newton-Raphson (quadratic → 2×10⁻¹⁶)</text>
          </svg>
        </FigBox>
      )
    }

    case 'ma2-fig6': {
      const xs = Array.from({ length: 41 }, (_, i) => -2 + i * 0.1)
      const sx1 = (x: number) => 38 + ((x + 2) / 4) * 194
      const sy1 = (y: number) => 142 - ((y + 2.5) / 5.5) * 114
      const sx2 = (x: number) => 286 + ((x + 2) / 4) * 194
      const sy2 = (y: number) => 142 - ((y + 3) / 7.5) * 114
      return (
        <FigBox
          fig="Figure 2.6"
          caption="Two classic failures: Left, at x₀ = 0 the tangent of x² − 2 is flat (f′(0) = 0), so it never crosses the axis. Right, for x³ − 2x + 2 starting at 0, tangents cycle 0 → 1 → 0 → 1 forever."
        >
          <svg viewBox="0 0 510 172" className="w-full" role="img" aria-label="Failure 1 zero derivative and Failure 2 cycling">
            <GridAxes xMin={-2} xMax={2} yMin={-2.5} yMax={3} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-2, 0, 2]} xLabel="x" w={240} h={168} padL={38} padR={10} padT={22} padB={26} />
            <text x={135} y={13} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">Failure 1: f′(0) = 0 (x² − 2)</text>
            <polyline fill="none" stroke="#800000" strokeWidth={2} points={xs.map((x) => `${sx1(x)},${sy1(x * x - 2)}`).join(' ')} />
            <line x1={sx1(-1.4)} y1={sy1(-2)} x2={sx1(1.4)} y2={sy1(-2)} stroke="#1d4e89" strokeWidth={1.8} strokeDasharray="4 3" />
            <circle cx={sx1(0)} cy={sy1(-2)} r={4} fill="#1d4e89" />

            <GridAxes xMin={-2} xMax={2} yMin={-3} yMax={4.5} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-2, 0, 2, 4]} xLabel="x" w={490} h={168} padL={286} padR={10} padT={22} padB={26} />
            <text x={383} y={13} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">Failure 2: cycling (x³ − 2x + 2)</text>
            <polyline fill="none" stroke="#800000" strokeWidth={2} points={xs.map((x) => `${sx2(x)},${sy2(x ** 3 - 2 * x + 2)}`).join(' ')} />
            <line x1={sx2(0)} y1={sy2(2)} x2={sx2(1)} y2={sy2(0)} stroke="#1d4e89" strokeDasharray="4 3" />
            <line x1={sx2(1)} y1={sy2(1)} x2={sx2(0)} y2={sy2(0)} stroke="#d97706" strokeDasharray="4 3" />
            <circle cx={sx2(0)} cy={sy2(0)} r={4} fill="#1d4e89" />
            <circle cx={sx2(1)} cy={sy2(0)} r={4} fill="#d97706" />
          </svg>
        </FigBox>
      )
    }

    case 'ma3-fig1':
      return (
        <FigBox
          fig="Figure 3.1"
          caption="Flowchart of one gradient descent run and how the final state is classified (converged, diverged, or stalled)."
        >
          <svg viewBox="0 0 540 110" className="w-full" role="img" aria-label="Gradient descent loop flowchart">
            {[
              { x: 8, text: 'Pick x₀ and η', stroke: '#800000', fill: '#ffffff' },
              { x: 142, text: 'Compute slope\nf′(xₖ)', stroke: '#800000', fill: '#ffffff' },
              { x: 276, text: 'Step downhill\nxₖ − η·f′(xₖ)', stroke: '#d97706', fill: '#fef9c3' },
              { x: 410, text: 'Converged /\nStalled / Diverged', stroke: '#2d6a4f', fill: '#eef7f1' },
            ].map((b, i) => (
              <g key={b.text}>
                <rect x={b.x} y={20} width={118} height={64} rx={10} fill={b.fill} stroke={b.stroke} strokeWidth={1.6} />
                {b.text.split('\n').map((line, li) => (
                  <text key={li} x={b.x + 59} y={46 + li * 16} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#29211f">{line}</text>
                ))}
                {i < 3 && <path d={`M ${b.x + 120} 52 H ${b.x + 139}`} stroke="#800000" strokeWidth={1.8} />}
              </g>
            ))}
          </svg>
        </FigBox>
      )

    case 'ma3-fig3': {
      const xs = Array.from({ length: 45 }, (_, i) => -2.1 + i * 0.1)
      const f = (x: number) => (x ** 4) / 4 - x * x + 0.3 * x
      const sx = (x: number) => 42 + ((x + 2.2) / 4.4) * 440
      const sy = (y: number) => 148 - ((y + 1.65) / 3.85) * 124
      return (
        <FigBox
          fig="Figure 3.3"
          caption="f(x) = x⁴/4 − x² + 0.3x: the hill at x = 0.152 divides the line into two basins — global minimum (−1.484) on the left and local minimum trap (+1.332) on the right."
        >
          <svg viewBox="0 0 510 176" className="w-full" role="img" aria-label="Double-well curve with global min -1.484, local hill 0.152, and local min 1.332">
            <GridAxes xMin={-2.2} xMax={2.2} yMin={-1.65} yMax={2.2} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2]} xLabel="x" yLabel="f(x)" w={500} h={172} padL={42} padR={18} padT={18} padB={28} />
            <rect x={42} y={18} width={sx(0.152) - 42} height={126} fill="#2d6a4f" fillOpacity={0.06} />
            <rect x={sx(0.152)} y={18} width={482 - sx(0.152)} height={126} fill="#800000" fillOpacity={0.06} />
            <polyline fill="none" stroke="#800000" strokeWidth={2.4} points={xs.map((x) => `${sx(x)},${sy(f(x))}`).join(' ')} />
            <circle cx={sx(-1.484)} cy={sy(f(-1.484))} r={4.8} fill="#2d6a4f" />
            <text x={sx(-1.484)} y={sy(f(-1.484)) - 9} textAnchor="middle" fontSize="9" fontWeight="700" fill="#2d6a4f">Global min (−1.484)</text>
            <circle cx={sx(0.152)} cy={sy(f(0.152))} r={4.8} fill="#d97706" />
            <text x={sx(0.152)} y={sy(f(0.152)) - 10} textAnchor="middle" fontSize="9" fontWeight="700" fill="#b45309">Hill (0.152)</text>
            <circle cx={sx(1.332)} cy={sy(f(1.332))} r={4.8} fill="#1d4e89" />
            <text x={sx(1.332)} y={sy(f(1.332)) - 9} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1d4e89">Local trap (+1.332)</text>
          </svg>
        </FigBox>
      )
    }

    case 'ma3-fig4': {
      const k = [0, 5, 10, 15, 20, 25]
      const kx = (i: number, x0: number) => x0 + (i / 25) * 192
      const ky = (v: number, y0: number) => y0 + 82 - ((v + 2.1) / 2.3) * 68
      return (
        <FigBox
          fig="Figure 3.4"
          caption="Four learning rates on the same function (dotted green = global minimum −1.484): too small (0.01) crawls, moderate (0.2) converges fast, above 2/L (0.5) oscillates, and far too large blows up."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { title: 'η = 0.01 (too small)', pts: [-0.5, -0.7, -0.9, -1.05, -1.16, -1.24], color: '#2d6a4f' },
              { title: 'η = 0.2 (good)', pts: [-0.5, -1.45, -1.484, -1.484, -1.484, -1.484], color: '#2d6a4f' },
              { title: 'η = 0.5 (above 2/L, oscillates)', pts: [-0.5, -1.85, -1.05, -1.85, -1.05, -1.85], color: '#d97706' },
              { title: 'η = 0.5, start x₀ = 3 (diverges)', pts: [-0.2, 0.2, 0.6, 1.1, 1.7, 2.3], color: '#800000', div: true },
            ].map((p) => (
              <div key={p.title} className="rounded-lg border border-[#eadbd4] bg-white p-2.5">
                <p className="text-[10.5px] font-bold text-[#800000]">{p.title}</p>
                <svg viewBox="0 0 236 108" className="mt-1 w-full">
                  <GridAxes xMin={0} xMax={25} yMin={-2} yMax={0} xTicks={[0, 10, 20]} yTicks={[-2, -1, 0]} w={232} h={104} padL={30} padR={10} padT={10} padB={20} />
                  {!p.div && <line x1={30} x2={222} y1={ky(-1.484, 0)} y2={ky(-1.484, 0)} stroke="#2d6a4f" strokeDasharray="3 2" />}
                  <polyline
                    fill="none"
                    stroke={p.color}
                    strokeWidth={2}
                    points={k.map((step, i) => `${kx(step, 0) - 2},${p.div ? 84 - i * 13 : ky(p.pts[i], 0)}`).join(' ')}
                  />
                </svg>
              </div>
            ))}
          </div>
        </FigBox>
      )
    }

    case 'ma4-fig1':
      return (
        <FigBox
          fig="Figure 4.1"
          caption="Left: an ordinary vector (1, 0) turns direction under A = [2 1; 1 2]. Right: eigenvectors (1, 1) and (1, −1) keep their direction, stretched by λ = 3 and λ = 1."
        >
          <svg viewBox="0 0 520 172" className="w-full" role="img" aria-label="Ordinary vector turns direction while eigenvectors stay on their line">
            <GridAxes xMin={-2} xMax={3} yMin={-1} yMax={3} xTicks={[-2, -1, 0, 1, 2, 3]} yTicks={[-1, 0, 1, 2, 3]} w={245} h={168} padL={34} padR={12} padT={22} padB={24} />
            <text x={135} y={14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">An ordinary vector gets turned</text>
            <line x1={114} y1={116} x2={154} y2={116} stroke="#1d4e89" strokeWidth={2.6} />
            <line x1={114} y1={116} x2={194} y2={84} stroke="#800000" strokeWidth={2.6} />
            <text x={136} y={129} fontSize="9" fill="#1d4e89">v = (1,0)</text>
            <text x={176} y={76} fontSize="9" fontWeight="600" fill="#800000">Av = (2,1)</text>

            <GridAxes xMin={-2} xMax={3} yMin={-1.5} yMax={3.5} xTicks={[-2, -1, 0, 1, 2, 3]} yTicks={[-1, 0, 1, 2, 3]} w={508} h={168} padL={286} padR={12} padT={22} padB={24} />
            <text x={392} y={14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">Eigenvectors only get stretched</text>
            <line x1={370} y1={112} x2={466} y2={36} stroke="#800000" strokeWidth={2.4} />
            <line x1={370} y1={112} x2={402} y2={86} stroke="#1d4e89" strokeWidth={3} />
            <line x1={370} y1={112} x2={402} y2={138} stroke="#2d6a4f" strokeWidth={2.6} />
            <text x={454} y={32} fontSize="9" fontWeight="600" fill="#800000">Au = 3u</text>
            <text x={406} y={140} fontSize="9" fontWeight="600" fill="#2d6a4f">(1,−1) → 1·(1,−1)</text>
          </svg>
        </FigBox>
      )

    case 'ma4-fig5':
      return (
        <FigBox
          fig="Figure 4.5"
          caption="For symmetric A = [2 1; 1 2], the unit circle becomes an ellipse whose perpendicular axes are the eigenvectors with lengths λ₁ = 3 and λ₂ = 1."
        >
          <svg viewBox="0 0 320 175" className="mx-auto w-full max-w-sm" role="img" aria-label="Unit circle stretched into an ellipse along perpendicular eigenvectors">
            <GridAxes xMin={-3} xMax={3} yMin={-3} yMax={3} xTicks={[-3, -2, -1, 0, 1, 2, 3]} yTicks={[-3, -2, -1, 0, 1, 2, 3]} w={310} h={172} padL={36} padR={16} padT={14} padB={24} />
            <g transform="translate(165 81)">
              <circle cx={0} cy={0} r={24} fill="none" stroke="#9ca3af" strokeWidth={1.6} />
              <g transform="rotate(-45)">
                <ellipse cx={0} cy={0} rx={72} ry={24} fill="#800000" fillOpacity={0.08} stroke="#800000" strokeWidth={2.2} />
                <line x1={0} y1={0} x2={72} y2={0} stroke="#1d4e89" strokeWidth={2.2} />
                <line x1={0} y1={0} x2={0} y2={24} stroke="#2d6a4f" strokeWidth={2.2} />
              </g>
              <text x={58} y={-44} fontSize="9.5" fontWeight="700" fill="#1d4e89">λ₁ = 3</text>
              <text x={22} y={24} fontSize="9.5" fontWeight="700" fill="#2d6a4f">λ₂ = 1</text>
            </g>
          </svg>
        </FigBox>
      )

    case 'ma4-fig7':
      return (
        <FigBox
          fig="Figure 4.7"
          caption="Power iteration with A = [2 1; 1 2], starting from (1, 0): repeated multiplication turns the vector 0° → 26.6° → 38.7° → 42.9° → 45° toward the dominant eigenvector (1, 1)."
        >
          <svg viewBox="0 0 320 175" className="mx-auto w-full max-w-sm" role="img" aria-label="Power iteration vectors converging to 45 degrees">
            <GridAxes xMin={0} xMax={1.2} yMin={0} yMax={1.2} xTicks={[0, 0.5, 1.0]} yTicks={[0, 0.5, 1.0]} w={310} h={170} padL={36} padR={16} padT={14} padB={24} />
            <line x1={36} y1={146} x2={280} y2={16} stroke="#1d4e89" strokeDasharray="5 3" strokeWidth={1.6} />
            {[
              { x: 250, y: 146, lbl: 'step 0: 0°', op: 0.35 },
              { x: 245, y: 94, lbl: 'step 1: 26.6°', op: 0.55 },
              { x: 235, y: 66, lbl: 'step 2: 38.7°', op: 0.78 },
              { x: 225, y: 50, lbl: 'step 4,5: ≈45°', op: 1.0 },
            ].map((v) => (
              <g key={v.lbl}>
                <line x1={36} y1={146} x2={v.x} y2={v.y} stroke="#800000" strokeOpacity={v.op} strokeWidth={2.2} />
                <text x={v.x + 6} y={v.y + 3} fontSize="8.5" fontWeight="600" fill="#800000">{v.lbl}</text>
              </g>
            ))}
          </svg>
        </FigBox>
      )

    case 'ma5-fig1': {
      const xs = Array.from({ length: 41 }, (_, i) => -2 + i * 0.1)
      const sx1 = (x: number) => 38 + ((x + 2) / 4) * 194
      const sy1 = (y: number) => 142 - (y / 4.2) * 116
      const sx2 = (x: number) => 286 + ((x + 2) / 4) * 194
      const sy2 = (y: number) => 142 - ((y + 1.8) / 3.4) * 116
      return (
        <FigBox
          fig="Figure 5.1"
          caption="The chord test: on a convex bowl (left) the chord stays above the curve; on a non-convex surface (right) it dips below."
        >
          <svg viewBox="0 0 510 172" className="w-full" role="img" aria-label="Convex bowl chord above curve vs non-convex curve chord below">
            <GridAxes xMin={-2} xMax={2} yMin={0} yMax={4} xTicks={[-2, -1, 0, 1, 2]} yTicks={[0, 1, 2, 3, 4]} xLabel="x" w={240} h={168} padL={38} padR={10} padT={22} padB={26} />
            <text x={135} y={14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2d6a4f">Convex: chord above curve</text>
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={xs.map((x) => `${sx1(x)},${sy1(x * x)}`).join(' ')} />
            <line x1={sx1(-1.4)} y1={sy1(1.96)} x2={sx1(1.2)} y2={sy1(1.44)} stroke="#1d4e89" strokeWidth={2} />
            <circle cx={sx1(-1.4)} cy={sy1(1.96)} r={3.8} fill="#1d4e89" />
            <circle cx={sx1(1.2)} cy={sy1(1.44)} r={3.8} fill="#1d4e89" />

            <GridAxes xMin={-2} xMax={2} yMin={-1.8} yMax={1.6} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-1, 0, 1]} xLabel="x" w={490} h={168} padL={286} padR={10} padT={22} padB={26} />
            <text x={383} y={14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">Non-convex: chord dips below</text>
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={xs.map((x) => `${sx2(x)},${sy2((x ** 4) / 4 - x * x + 0.3 * x)}`).join(' ')} />
            <line x1={sx2(-1.1)} y1={sy2(-1.17)} x2={sx2(1.1)} y2={sy2(-0.51)} stroke="#1d4e89" strokeWidth={2} />
            <circle cx={sx2(-1.1)} cy={sy2(-1.17)} r={3.8} fill="#1d4e89" />
            <circle cx={sx2(1.1)} cy={sy2(-0.51)} r={3.8} fill="#1d4e89" />
          </svg>
        </FigBox>
      )
    }

    case 'ma5-fig5':
      return (
        <FigBox
          fig="Figure 5.5"
          caption="Conditioning on f = ½(x² + κy²): when κ = 1 (round bowl, left) gradient descent goes straight to the minimum; when κ = 10 (narrow valley, right) it zig-zags across the steep walls."
        >
          <svg viewBox="0 0 510 172" className="w-full" role="img" aria-label="Round contour vs stretched elliptical contour with zig-zag path">
            <GridAxes xMin={-2} xMax={2} yMin={-2} yMax={2} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-2, -1, 0, 1, 2]} xLabel="x" yLabel="y" w={240} h={168} padL={36} padR={10} padT={22} padB={26} />
            <text x={135} y={14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2d6a4f">κ = 1 (straight to min)</text>
            <g transform="translate(133 83)">
              {[18, 34, 50].map((r) => <circle key={r} cx={0} cy={0} r={r} fill="none" stroke="#1d4e89" strokeOpacity={0.45} />)}
              <line x1={-48} y1={-28} x2={0} y2={0} stroke="#800000" strokeWidth={2.2} />
              <circle cx={0} cy={0} r={3.5} fill="#2d6a4f" />
            </g>

            <GridAxes xMin={-2} xMax={2} yMin={-2} yMax={2} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-2, -1, 0, 1, 2]} xLabel="x" w={490} h={168} padL={286} padR={10} padT={22} padB={26} />
            <text x={383} y={14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">κ = 10 (zig-zag, slow)</text>
            <g transform="translate(383 83)">
              {[1, 2, 3].map((k) => <ellipse key={k} cx={0} cy={0} rx={k * 28} ry={k * 10} fill="none" stroke="#1d4e89" strokeOpacity={0.45} />)}
              <polyline fill="none" stroke="#800000" strokeWidth={2} points="-74,-18 -56,18 -38,-14 -22,10 -9,-5 0,0" />
              <circle cx={0} cy={0} r={3.5} fill="#2d6a4f" />
            </g>
          </svg>
        </FigBox>
      )

    case 'ma5-fig7': {
      const iters = [0, 250, 500, 750, 1000, 1250, 1500]
      const lx = (it: number) => 48 + (it / 1500) * 430
      const ly = (logLoss: number) => 22 + ((1 - logLoss) / 8) * 124
      return (
        <FigBox
          fig="Figure 5.7"
          caption="Rosenbrock loss vs iteration (log scale, 1500 steps from (−1.2, 1)): Momentum and Adam descend the narrow curved valley orders of magnitude faster than plain gradient descent."
        >
          <svg viewBox="0 0 510 176" className="w-full" role="img" aria-label="Log loss vs iteration on Rosenbrock comparing GD, Momentum, and Adam">
            <GridAxes xMin={0} xMax={1500} yMin={-7} yMax={1} xTicks={[0, 250, 500, 750, 1000, 1250, 1500]} yTicks={[1, -1, -3, -5, -7]} xLabel="iteration" yLabel="log₁₀ f(x,y)" w={500} h={172} padL={48} padR={18} padT={18} padB={28} />
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2.2} points={iters.map((it, i) => `${lx(it)},${ly([0.6, -0.1, -0.4, -0.6, -0.8, -0.95, -1.1][i])}`).join(' ')} />
            <polyline fill="none" stroke="#d97706" strokeWidth={2.2} points={iters.map((it, i) => `${lx(it)},${ly([0.6, -0.8, -1.3, -1.7, -2.1, -2.4, -2.7][i])}`).join(' ')} />
            <polyline fill="none" stroke="#2d6a4f" strokeWidth={2.2} points={iters.map((it, i) => `${lx(it)},${ly([0.6, -1.5, -2.1, -2.7, -3.3, -3.9, -4.5][i])}`).join(' ')} />
            <g transform="translate(332 28)">
              <rect x={0} y={0} width={136} height={46} rx={5} fill="#ffffff" stroke="#eadbd4" />
              <line x1={8} x2={22} y1={11} y2={11} stroke="#1d4e89" strokeWidth={2} /><text x={26} y={14} fontSize="8.8" fill="#29211f">Gradient descent</text>
              <line x1={8} x2={22} y1={24} y2={24} stroke="#d97706" strokeWidth={2} /><text x={26} y={27} fontSize="8.8" fill="#29211f">Momentum (β=0.9)</text>
              <line x1={8} x2={22} y1={37} y2={37} stroke="#2d6a4f" strokeWidth={2} /><text x={26} y={40} fontSize="8.8" fill="#29211f">Adam</text>
            </g>
          </svg>
        </FigBox>
      )
    }

    case 'ma6-fig1': {
      return (
        <FigBox
          fig="Figure 6.1"
          caption="Computational graph for L = (w·x + b − y)² showing forward values (blue, top) and backward gradients ∂L/∂· (maroon, bottom) for x=2, w=1.5, b=0.5, y=5."
        >
          <svg viewBox="0 0 540 165" className="w-full" role="img" aria-label="Forward and backward pass on computational graph">
            <defs>
              <marker id="ma6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
              </marker>
            </defs>
            {[
              { x1: 72, y1: 68, x2: 126, y2: 68 },
              { x1: 186, y1: 68, x2: 234, y2: 68 },
              { x1: 294, y1: 68, x2: 342, y2: 68 },
              { x1: 402, y1: 68, x2: 450, y2: 68 },
            ].map((l, i) => (
              <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#64748b" strokeWidth={1.6} markerEnd="url(#ma6-arr)" />
            ))}
            {[
              { x: 42, label: 'w = 1.5', fwd: 'x = 2', bwd: '∂w = −6.0' },
              { x: 156, label: 'u = w·x', fwd: '3.0', bwd: '∂u = −3.0' },
              { x: 264, label: 'z = u+b', fwd: '3.5', bwd: '∂z = −3.0' },
              { x: 372, label: 'e = z−y', fwd: '−1.5', bwd: '∂e = −3.0' },
              { x: 480, label: 'L = e²', fwd: '2.25', bwd: '∂L = 1.0' },
            ].map((n) => (
              <g key={n.label}>
                <text x={n.x} y={32} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1d4e89">{n.fwd}</text>
                <rect x={n.x - 30} y={46} width={60} height={44} rx={8} fill="#ffffff" stroke="#800000" strokeWidth={1.6} />
                <text x={n.x} y={71} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1f2937">{n.label}</text>
                <text x={n.x} y={114} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">{n.bwd}</text>
              </g>
            ))}
            <text x={156} y={145} fontSize="9" fill="#1d4e89">→ Forward pass computes values</text>
            <text x={330} y={145} fontSize="9" fill="#800000">← Backward pass multiplies gradients</text>
          </svg>
        </FigBox>
      )
    }

    case 'ma6-fig2': {
      return (
        <FigBox
          fig="Figure 6.2"
          caption="Chain rule at a single gate: Downstream gradient = Upstream gradient × Local derivative."
        >
          <svg viewBox="0 0 500 130" className="w-full max-w-lg" role="img" aria-label="Chain rule local times upstream gradient diagram">
            <rect x={185} y={34} width={130} height={54} rx={10} fill="#fff7f2" stroke="#800000" strokeWidth={1.8} />
            <text x={250} y={58} textAnchor="middle" fontSize="11" fontWeight="700" fill="#800000">Gate: out = f(in)</text>
            <text x={250} y={74} textAnchor="middle" fontSize="9.5" fill="#475569">Local: ∂out / ∂in</text>

            <line x1={55} y1={48} x2={182} y2={48} stroke="#1d4e89" strokeWidth={1.8} />
            <text x={115} y={40} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#1d4e89">in →</text>

            <line x1={318} y1={48} x2={445} y2={48} stroke="#1d4e89" strokeWidth={1.8} />
            <text x={382} y={40} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#1d4e89">→ out</text>

            <line x1={445} y1={76} x2={318} y2={76} stroke="#800000" strokeWidth={1.8} />
            <text x={385} y={94} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">← Upstream: ∂L / ∂out</text>

            <line x1={182} y1={76} x2={30} y2={76} stroke="#800000" strokeWidth={1.8} />
            <text x={105} y={94} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">← Downstream: (∂L/∂out)·(∂out/∂in)</text>
          </svg>
        </FigBox>
      )
    }

    default:
      return null
  }
}
