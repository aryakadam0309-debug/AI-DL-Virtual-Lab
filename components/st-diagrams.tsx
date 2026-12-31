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
  padL = 38,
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
      {xLabel && <text x={(padL + w - padR) / 2} y={h - 3} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#57534e">{xLabel}</text>}
      {yLabel && (
        <text x={10} y={(padT + h - padB) / 2} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#57534e" transform={`rotate(-90 10 ${(padT + h - padB) / 2})`}>
          {yLabel}
        </text>
      )}
    </g>
  )
}

export function StFigure({ id }: { id: string }) {
  switch (id) {
    case 'st1-fig3': {
      const zs = Array.from({ length: 41 }, (_, i) => -4 + i * 0.2)
      const pdf = (z: number) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)
      const cdf = (z: number) => 1 / (1 + Math.exp(-1.702 * z))
      const px = (z: number) => 38 + ((z + 4) / 8) * 188
      const py = (v: number) => 138 - (v / 0.44) * 110
      const px2 = (z: number) => 286 + ((z + 4) / 8) * 188
      const cy = (v: number) => 138 - v * 110
      return (
        <FigBox
          fig="Figure 3"
          caption="PDF vs CDF for the standard normal. Left: interval probability is the shaded area (0.6827 between −1 and 1). Right: the same probability is the vertical distance F(1) − F(−1) = 0.8413 − 0.1587."
        >
          <svg viewBox="0 0 490 170" className="w-full" role="img" aria-label="Standard normal PDF and CDF with axes">
            <GridAxes xMin={-4} xMax={4} yMin={0} yMax={0.44} xTicks={[-4, -2, 0, 2, 4]} yTicks={[0, 0.1, 0.2, 0.3, 0.4]} xLabel="z" yLabel="f(z)" w={236} h={166} padL={38} padR={10} padT={20} padB={28} />
            <text x={132} y={12} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">PDF: probability is an area</text>
            <polygon points={`${px(-1)},138 ${zs.filter((z) => z >= -1 && z <= 1).map((z) => `${px(z)},${py(pdf(z))}`).join(' ')} ${px(1)},138`} fill="#800000" fillOpacity={0.28} />
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={zs.map((z) => `${px(z)},${py(pdf(z))}`).join(' ')} />
            <text x={px(1.2)} y={34} fontSize="8.5" fontWeight="700" fill="#800000">area = 0.6827</text>

            <GridAxes xMin={-4} xMax={4} yMin={0} yMax={1} xTicks={[-4, -2, 0, 2, 4]} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1.0]} xLabel="z" yLabel="F(z)" w={484} h={166} padL={286} padR={10} padT={20} padB={28} />
            <text x={380} y={12} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#800000">CDF: probability accumulates</text>
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2.2} points={zs.map((z) => `${px2(z)},${cy(cdf(z))}`).join(' ')} />
            <line x1={px2(-1)} y1={cy(0.1587)} x2={px2(-1)} y2={138} stroke="#94a3b8" strokeDasharray="3 2" />
            <line x1={px2(1)} y1={cy(0.8413)} x2={px2(1)} y2={138} stroke="#94a3b8" strokeDasharray="3 2" />
            <line x1={302} y1={cy(0.1587)} x2={302} y2={cy(0.8413)} stroke="#800000" strokeWidth={2} />
            <text x={308} y={84} fontSize="8.5" fontWeight="700" fill="#800000">F(1)−F(−1) = 0.6827</text>
          </svg>
        </FigBox>
      )
    }

    case 'st1-fig4': {
      const binom = [0.001, 0.01, 0.044, 0.117, 0.205, 0.246, 0.205, 0.117, 0.044, 0.01, 0.001]
      const pois = [0.05, 0.149, 0.224, 0.224, 0.168, 0.101, 0.05, 0.022, 0.008]
      const exps = Array.from({ length: 25 }, (_, i) => i * 0.5)
      return (
        <FigBox
          fig="Figure 4"
          caption="The four distributions with worked-example values highlighted: P(−1<Z<1)=0.6827 (Normal), P(X=5)=0.2461 (Binomial), P(X=2)=0.2240 (Poisson), and P(X>2)=0.3679 (Exponential, mean 2)."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[#eadbd4] bg-white p-2.5">
              <p className="text-[10.5px] font-bold text-[#800000]">Binomial(n = 10, p = 0.5)</p>
              <svg viewBox="0 0 236 108" className="mt-1 w-full">
                <GridAxes xMin={0} xMax={10} yMin={0} yMax={0.28} xTicks={[0, 2, 4, 6, 8, 10]} yTicks={[0, 0.1, 0.2]} w={232} h={104} padL={30} padR={10} padT={10} padB={20} />
                {binom.map((v, k) => (
                  <rect key={k} x={30 + (k / 10) * 184 - 5} y={84 - (v / 0.28) * 74} width={10} height={(v / 0.28) * 74} fill={k === 5 ? '#800000' : '#cbb9ae'} />
                ))}
                <text x={156} y={22} fontSize="8" fontWeight="700" fill="#800000">P(X=5)=0.2461</text>
              </svg>
            </div>
            <div className="rounded-lg border border-[#eadbd4] bg-white p-2.5">
              <p className="text-[10.5px] font-bold text-[#800000]">Poisson(λ = 3) &amp; Exponential(λ = 0.5)</p>
              <svg viewBox="0 0 236 108" className="mt-1 w-full">
                <GridAxes xMin={0} xMax={12} yMin={0} yMax={0.5} xTicks={[0, 2, 4, 6, 8, 10, 12]} yTicks={[0, 0.25, 0.5]} w={232} h={104} padL={30} padR={10} padT={10} padB={20} />
                {pois.map((v, k) => (
                  <rect key={k} x={30 + (k / 12) * 192 - 4} y={84 - (v / 0.5) * 74} width={8} height={(v / 0.5) * 74} fill={k === 2 ? '#800000' : '#cbb9ae'} />
                ))}
                <polyline fill="none" stroke="#1d4e89" strokeWidth={1.8} points={exps.map((x) => `${30 + (x / 12) * 192},${84 - ((0.5 * Math.exp(-0.5 * x)) / 0.5) * 74}`).join(' ')} />
                <text x={112} y={22} fontSize="8" fontWeight="700" fill="#1d4e89">Exp P(X&gt;2)=0.3679</text>
              </svg>
            </div>
          </div>
        </FigBox>
      )
    }

    case 'st1-fig5':
      return (
        <FigBox
          fig="Figure 5"
          caption="How the four distributions are related (after Leemis and McQueston [1]): Binomial approaches Poisson (large n, small p) or Normal (np and n(1−p) ≥ 10); Poisson event counts pair with Exponential waiting times."
        >
          <svg viewBox="0 0 540 142" className="w-full" role="img" aria-label="Distribution relationship map">
            <rect x={22} y={14} width={170} height={44} rx={8} fill="#ffffff" stroke="#800000" strokeWidth={1.8} />
            <text x={107} y={33} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#800000">Binomial(n, p)</text>
            <text x={107} y={48} textAnchor="middle" fontSize="9" fill="#57534e">n trials, success chance p</text>
            <rect x={346} y={14} width={170} height={44} rx={8} fill="#ffffff" stroke="#1d4e89" strokeWidth={1.8} />
            <text x={431} y={33} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4e89">Normal(μ, σ²)</text>
            <text x={431} y={48} textAnchor="middle" fontSize="9" fill="#57534e">bell curve</text>
            <rect x={22} y={88} width={170} height={44} rx={8} fill="#ffffff" stroke="#2d6a4f" strokeWidth={1.8} />
            <text x={107} y={107} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#2d6a4f">Poisson(λ)</text>
            <text x={107} y={122} textAnchor="middle" fontSize="9" fill="#57534e">count in fixed interval</text>
            <rect x={346} y={88} width={170} height={44} rx={8} fill="#ffffff" stroke="#2d6a4f" strokeWidth={1.8} />
            <text x={431} y={107} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#2d6a4f">Exponential(λ)</text>
            <text x={431} y={122} textAnchor="middle" fontSize="9" fill="#57534e">waiting time</text>
            <line x1={194} y1={36} x2={344} y2={36} stroke="#57534e" strokeWidth={1.6} />
            <text x={269} y={28} textAnchor="middle" fontSize="8.5" fill="#57534e">np, n(1−p) ≥ 10</text>
            <line x1={107} y1={58} x2={107} y2={86} stroke="#57534e" strokeWidth={1.6} />
            <text x={156} y={76} textAnchor="middle" fontSize="8.5" fill="#57534e">large n, small p</text>
            <line x1={194} y1={110} x2={344} y2={110} stroke="#2d6a4f" strokeWidth={1.6} />
            <text x={269} y={103} textAnchor="middle" fontSize="8.5" fill="#2d6a4f">Poisson process (rate λ)</text>
          </svg>
        </FigBox>
      )

    case 'st2-fig8': {
      const ns = [5, 10, 20, 30, 50, 80, 120, 150]
      const sx = (n: number) => 46 + (n / 155) * 430
      const sy = (se: number) => 144 - (se / 0.5) * 116
      return (
        <FigBox
          fig="Figure 8"
          caption="Standard error against sample size for σ = 1: SE = 0.1826 at n = 30 and halves to 0.0913 at n = 120 (four times as much data halves the standard error)."
        >
          <svg viewBox="0 0 510 176" className="w-full" role="img" aria-label="Standard error curve 1/sqrt(n) with axes">
            <GridAxes xMin={0} xMax={155} yMin={0} yMax={0.5} xTicks={[0, 30, 60, 90, 120, 150]} yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5]} xLabel="sample size n" yLabel="SE = σ/√n" w={500} h={172} padL={46} padR={24} padT={18} padB={28} />
            <polyline fill="none" stroke="#800000" strokeWidth={2.4} points={ns.map((n) => `${sx(n)},${sy(1 / Math.sqrt(n))}`).join(' ')} />
            <circle cx={sx(30)} cy={sy(0.1826)} r={4.5} fill="#1d4e89" />
            <text x={sx(30) + 8} y={sy(0.1826) - 8} fontSize="9" fontWeight="700" fill="#1d4e89">n = 30: SE = 0.1826</text>
            <circle cx={sx(120)} cy={sy(0.0913)} r={4.5} fill="#2d6a4f" />
            <text x={sx(120)} y={sy(0.0913) - 10} textAnchor="middle" fontSize="9" fontWeight="700" fill="#2d6a4f">n = 120: SE = 0.0913</text>
          </svg>
        </FigBox>
      )
    }

    case 'st2-fig9':
      return (
        <FigBox
          fig="Figure 9"
          caption="Central Limit Theorem in action on Exponential(1) (skewness 2): as n grows (2 → 10 → 30 → 120), the distribution of sample means becomes narrower (SE = 1/√n) and symmetric around μ = 1."
        >
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { title: 'n = 2 (SE=0.71, skew=1.41)', bars: [45, 72, 64, 46, 30, 18, 10, 5] },
              { title: 'n = 10 (SE=0.32, skew=0.63)', bars: [12, 34, 66, 82, 68, 42, 20, 8] },
              { title: 'n = 30 (SE=0.18, skew=0.37)', bars: [6, 22, 58, 90, 88, 54, 20, 5] },
            ].map((p) => (
              <div key={p.title} className="rounded-lg border border-[#eadbd4] bg-white p-2.5">
                <p className="text-[10px] font-bold text-[#800000]">{p.title}</p>
                <svg viewBox="0 0 180 96" className="mt-1 w-full">
                  <GridAxes xMin={0} xMax={3} yMin={0} yMax={1} xTicks={[0, 1, 2, 3]} yTicks={[0, 0.5, 1]} w={176} h={92} padL={24} padR={8} padT={8} padB={18} />
                  {p.bars.map((h, i) => (
                    <rect key={i} x={28 + i * 17} y={74 - h * 0.65} width={14} height={h * 0.65} fill="#cbb9ae" />
                  ))}
                </svg>
              </div>
            ))}
          </div>
        </FigBox>
      )

    case 'st3-fig11': {
      const zs = Array.from({ length: 61 }, (_, i) => -4 + i * 0.18)
      const g = (z: number, mu: number) => Math.exp(-0.5 * (z - mu) ** 2) / Math.sqrt(2 * Math.PI)
      const zx = (z: number) => 42 + ((z + 4) / 11) * 438
      const zy = (v: number) => 144 - (v / 0.44) * 116
      return (
        <FigBox
          fig="Figure 11"
          caption="Null H₀: Normal(0, 1) and alternative H₁: Normal(δ, 1) with δ = 2.828 (d = 0.5, n = 64, α = 0.05). Red: Type I error α; orange: Type II error β = 0.193; blue: power = 0.807."
        >
          <svg viewBox="0 0 510 176" className="w-full" role="img" aria-label="Null and alternative distributions with axes">
            <GridAxes xMin={-4} xMax={7} yMin={0} yMax={0.44} xTicks={[-4, -2, 0, 2, 4, 6]} yTicks={[0, 0.1, 0.2, 0.3, 0.4]} xLabel="Z" yLabel="density" w={500} h={172} padL={42} padR={20} padT={18} padB={28} />
            <polygon points={`${zx(1.96)},144 ${zs.filter((z) => z >= 1.96).map((z) => `${zx(z)},${zy(g(z, 2.828))}`).join(' ')} ${zx(6.8)},144`} fill="#1d4e89" fillOpacity={0.22} />
            <polygon points={`${zx(-1)},144 ${zs.filter((z) => z >= -1 && z <= 1.96).map((z) => `${zx(z)},${zy(g(z, 2.828))}`).join(' ')} ${zx(1.96)},144`} fill="#d97706" fillOpacity={0.28} />
            <polyline fill="none" stroke="#57534e" strokeWidth={2} points={zs.map((z) => `${zx(z)},${zy(g(z, 0))}`).join(' ')} />
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2.2} points={zs.map((z) => `${zx(z)},${zy(g(z, 2.828))}`).join(' ')} />
            <line x1={zx(1.96)} x2={zx(1.96)} y1={18} y2={144} stroke="#800000" strokeDasharray="4 3" />
            <text x={zx(1.96) + 5} y={32} fontSize="9" fontWeight="700" fill="#800000">critical 1.96</text>
            <text x={zx(3.4)} y={94} fontSize="9.5" fontWeight="700" fill="#1d4e89">power = 0.807</text>
            <text x={zx(1.3)} y={134} textAnchor="end" fontSize="9" fontWeight="700" fill="#b45309">β = 0.193</text>
          </svg>
        </FigBox>
      )
    }

    case 'st3-fig12': {
      const lx = (logn: number) => 48 + ((logn - 0.7) / 2.6) * 430
      const py = (p: number) => 144 - p * 116
      return (
        <FigBox
          fig="Figure 12"
          caption="Power against sample size per group (log scale, α = 0.05, two-sided): 80% power requires n = 25 (d = 0.8), n = 63 (d = 0.5), and n = 393 (d = 0.2)."
        >
          <svg viewBox="0 0 510 176" className="w-full" role="img" aria-label="Power vs sample size curves for d=0.2, 0.5, 0.8">
            <GridAxes xMin={0.7} xMax={3.3} yMin={0} yMax={1} xTicks={[1, 2, 3]} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1.0]} xLabel="log₁₀(n per group)" yLabel="power" w={500} h={172} padL={48} padR={22} padT={18} padB={28} />
            <line x1={48} x2={478} y1={py(0.8)} y2={py(0.8)} stroke="#57534e" strokeDasharray="4 3" />
            <polyline fill="none" stroke="#2d6a4f" strokeWidth={2.2} points={`${lx(0.8)},${py(0.26)} ${lx(1.4)},${py(0.80)} ${lx(1.8)},${py(0.97)} ${lx(2.3)},${py(1.0)}`} />
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2.2} points={`${lx(0.8)},${py(0.11)} ${lx(1.4)},${py(0.42)} ${lx(1.8)},${py(0.80)} ${lx(2.3)},${py(0.99)}`} />
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={`${lx(0.8)},${py(0.06)} ${lx(1.6)},${py(0.15)} ${lx(2.2)},${py(0.45)} ${lx(2.59)},${py(0.80)} ${lx(3.1)},${py(0.98)}`} />
            <circle cx={lx(1.4)} cy={py(0.8)} r={4} fill="#2d6a4f" /><text x={lx(1.4)} y={py(0.8) - 8} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#2d6a4f">n=25 (d=0.8)</text>
            <circle cx={lx(1.8)} cy={py(0.8)} r={4} fill="#1d4e89" /><text x={lx(1.8) + 22} y={py(0.8) + 12} fontSize="8.5" fontWeight="700" fill="#1d4e89">n=63 (d=0.5)</text>
            <circle cx={lx(2.59)} cy={py(0.8)} r={4} fill="#800000" /><text x={lx(2.59)} y={py(0.8) + 14} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#800000">n=393 (d=0.2)</text>
          </svg>
        </FigBox>
      )
    }

    case 'st4-fig15':
      return (
        <FigBox
          fig="Figure 15"
          caption="Worked example: Left, bootstrap 95% percentile interval [2.4, 6.2] excludes 0. Right, exact permutation null across all 252 splits has 4 splits with |diff| ≥ 4.2 (p = 4/252 = 0.016)."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-[#eadbd4] bg-white p-3">
              <p className="text-[11px] font-semibold text-[#29211f]">Bootstrap (10,000 resamples): 95% CI [2.4, 6.2]</p>
              <svg viewBox="0 0 245 138" className="mt-1 w-full">
                <GridAxes xMin={0} xMax={8} yMin={0} yMax={1750} xTicks={[0, 2, 4, 6, 8]} yTicks={[0, 500, 1000, 1500]} xLabel="mean(B) − mean(A)" w={240} h={134} padL={36} padR={10} padT={10} padB={26} />
                {[4, 14, 34, 62, 86, 94, 72, 42, 18, 6].map((h, i) => (
                  <rect key={i} x={42 + i * 18} y={108 - h * 0.9} width={15} height={h * 0.9} fill="#cbb9ae" />
                ))}
                <line x1={94} x2={94} y1={10} y2={108} stroke="#800000" strokeDasharray="4 3" />
                <line x1={186} x2={186} y1={10} y2={108} stroke="#800000" strokeDasharray="4 3" />
              </svg>
            </div>
            <div className="rounded-lg border border-[#eadbd4] bg-white p-3">
              <p className="text-[11px] font-semibold text-[#29211f]">Permutation null (252 splits): p = 4/252 = 0.016</p>
              <svg viewBox="0 0 245 138" className="mt-1 w-full">
                <GridAxes xMin={-5} xMax={5} yMin={0} yMax={20} xTicks={[-4, -2, 0, 2, 4]} yTicks={[0, 5, 10, 15, 20]} xLabel="diff after shuffling" w={240} h={134} padL={32} padR={10} padT={10} padB={26} />
                {[6, 16, 36, 68, 92, 92, 68, 36, 16, 6].map((h, i) => (
                  <rect key={i} x={38 + i * 18} y={108 - h * 0.9} width={15} height={h * 0.9} fill={i === 0 || i === 9 ? '#800000' : '#cbb9ae'} />
                ))}
                <line x1={48} x2={48} y1={10} y2={108} stroke="#800000" strokeDasharray="4 3" />
                <line x1={210} x2={210} y1={10} y2={108} stroke="#800000" strokeDasharray="4 3" />
              </svg>
            </div>
          </div>
        </FigBox>
      )

    case 'st5-fig19': {
      const ps = Array.from({ length: 41 }, (_, i) => i / 40)
      const betaShape = (p: number, a: number, b: number) => Math.pow(p, a - 1) * Math.pow(1 - p, b - 1)
      const px = (p: number) => 34 + p * 184
      const py = (v: number, maxV: number) => 116 - (v / maxV) * 90
      return (
        <FigBox
          fig="Figure 19"
          caption="Same data (7 heads, 3 tails) with two priors: flat Beta(1, 1) gives Beta(8, 4) with mean 0.67 (95% CI 0.39–0.89); strong Beta(20, 20) pulls the posterior to Beta(27, 23) with mean 0.54 (95% CI 0.40–0.67)."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-[#eadbd4] bg-white p-3">
              <p className="text-[11px] font-semibold text-[#2d6a4f]">Flat prior Beta(1, 1) → Beta(8, 4), mean 0.67</p>
              <svg viewBox="0 0 232 142" className="mt-1 w-full">
                <GridAxes xMin={0} xMax={1} yMin={0} yMax={6} xTicks={[0, 0.2, 0.4, 0.6, 0.8, 1.0]} yTicks={[0, 2, 4, 6]} xLabel="p" w={228} h={138} padL={34} padR={10} padT={10} padB={22} />
                <line x1={34} x2={218} y1={100} y2={100} stroke="#57534e" strokeDasharray="4 3" />
                <polyline fill="#2d6a4f" fillOpacity={0.18} stroke="#2d6a4f" strokeWidth={2} points={ps.map((p) => `${px(p)},${py(betaShape(p, 8, 4), 0.00024)}`).join(' ')} />
              </svg>
            </div>
            <div className="rounded-lg border border-[#eadbd4] bg-white p-3">
              <p className="text-[11px] font-semibold text-[#800000]">Strong prior Beta(20, 20) → Beta(27, 23), mean 0.54</p>
              <svg viewBox="0 0 232 142" className="mt-1 w-full">
                <GridAxes xMin={0} xMax={1} yMin={0} yMax={6} xTicks={[0, 0.2, 0.4, 0.6, 0.8, 1.0]} yTicks={[0, 2, 4, 6]} xLabel="p" w={228} h={138} padL={34} padR={10} padT={10} padB={22} />
                <polyline fill="none" stroke="#57534e" strokeDasharray="4 3" strokeWidth={1.6} points={ps.map((p) => `${px(p)},${py(betaShape(p, 20, 20), 4.2e-12)}`).join(' ')} />
                <polyline fill="#800000" fillOpacity={0.18} stroke="#800000" strokeWidth={2} points={ps.map((p) => `${px(p)},${py(betaShape(p, 27, 23), 7e-15)}`).join(' ')} />
              </svg>
            </div>
          </div>
        </FigBox>
      )
    }

    case 'st6-fig21': {
      const means = [
        50.2, 50.8, 50.4, 48.8, 50.8, 50.1, 49.7, 50.5, 50.3, 49.9,
        50.4, 49.6, 50.5, 49.9, 49.3, 49.7, 52.1, 51.8, 53.1, 52.9,
        49.6, 51.9, 51.7, 52.2, 54.0, 51.0, 51.8, 53.9, 52.7,
      ]
      const sx = (i: number) => 46 + (i / (means.length - 1)) * 432
      const sy = (m: number) => 144 - ((m - 46) / 9) * 116
      return (
        <FigBox
          fig="Figure 21"
          caption="X-bar chart for μ₀ = 50, σ = 2, n = 5 (LCL = 47.32, UCL = 52.68). After a +1σ shift at subgroup 21, red points beyond UCL trigger out-of-control signals."
        >
          <svg viewBox="0 0 510 176" className="w-full" role="img" aria-label="X-bar control chart with axes">
            <GridAxes xMin={0} xMax={35} yMin={46} yMax={55} xTicks={[0, 5, 10, 15, 20, 25, 30, 35]} yTicks={[46, 48, 50, 52, 54]} xLabel="subgroup number" yLabel="subgroup mean" w={500} h={172} padL={46} padR={22} padT={18} padB={28} />
            <line x1={46} x2={478} y1={sy(52.68)} y2={sy(52.68)} stroke="#800000" strokeWidth={1.6} strokeDasharray="5 3" />
            <line x1={46} x2={478} y1={sy(50)} y2={sy(50)} stroke="#1d4e89" strokeWidth={1.4} />
            <line x1={46} x2={478} y1={sy(47.32)} y2={sy(47.32)} stroke="#800000" strokeWidth={1.6} strokeDasharray="5 3" />
            <line x1={sx(16)} x2={sx(16)} y1={18} y2={144} stroke="#d97706" strokeDasharray="3 3" />
            <polyline fill="none" stroke="#57534e" strokeWidth={1.6} points={means.map((m, i) => `${sx(i)},${sy(m)}`).join(' ')} />
            {means.map((m, i) => (
              <circle key={i} cx={sx(i)} cy={sy(m)} r={m > 52.68 ? 4 : 2.6} fill={m > 52.68 ? '#800000' : '#57534e'} />
            ))}
            <text x={52} y={sy(52.68) - 4} fontSize="8.5" fontWeight="700" fill="#800000">UCL = 52.68</text>
            <text x={52} y={sy(47.32) - 4} fontSize="8.5" fontWeight="700" fill="#800000">LCL = 47.32</text>
          </svg>
        </FigBox>
      )
    }

    case 'st7-fig24':
      return (
        <FigBox
          fig="Figure 24"
          caption="2² worked example: (1)=20, a=30, b=25, ab=45. Non-parallel lines in the interaction plot show that A's effect is 10 at B low but 20 at B high (interaction AB = 5)."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-[#eadbd4] bg-white p-3">
              <p className="text-[11px] font-semibold text-[#29211f]">2² corner responses</p>
              <svg viewBox="0 0 220 140" className="mt-1 w-full">
                <rect x={54} y={28} width={112} height={80} fill="none" stroke="#94a3b8" strokeWidth={1.6} />
                {[
                  { x: 54, y: 108, v: '20', lbl: '(1)' },
                  { x: 166, y: 108, v: '30', lbl: 'a' },
                  { x: 54, y: 28, v: '25', lbl: 'b' },
                  { x: 166, y: 28, v: '45', lbl: 'ab' },
                ].map((c) => (
                  <g key={c.lbl}>
                    <circle cx={c.x} cy={c.y} r={14} fill="#ffffff" stroke="#800000" strokeWidth={2} />
                    <text x={c.x} y={c.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#800000">{c.v}</text>
                    <text x={c.x + (c.x < 100 ? -22 : 22)} y={c.y + 4} textAnchor="middle" fontSize="9.5" fill="#57534e">{c.lbl}</text>
                  </g>
                ))}
              </svg>
            </div>
            <div className="rounded-lg border border-[#eadbd4] bg-white p-3">
              <p className="text-[11px] font-semibold text-[#29211f]">Interaction plot: lines not parallel</p>
              <svg viewBox="0 0 232 142" className="mt-1 w-full">
                <GridAxes xMin={0} xMax={1} yMin={15} yMax={50} xTicks={[0, 1]} yTicks={[15, 25, 35, 45]} xLabel="Factor A (low → high)" yLabel="mean response" w={228} h={138} padL={38} padR={14} padT={10} padB={24} />
                <line x1={68} y1={98} x2={186} y2={76} stroke="#1d4e89" strokeWidth={2.2} />
                <line x1={68} y1={86} x2={186} y2={26} stroke="#800000" strokeWidth={2.2} />
                <circle cx={68} cy={98} r={3.8} fill="#1d4e89" /><circle cx={186} cy={76} r={3.8} fill="#1d4e89" />
                <circle cx={68} cy={86} r={3.8} fill="#800000" /><circle cx={186} cy={26} r={3.8} fill="#800000" />
                <text x={125} y={24} fontSize="8.5" fontWeight="700" fill="#800000">B high (+20)</text>
                <text x={125} y={103} fontSize="8.5" fontWeight="700" fill="#1d4e89">B low (+10)</text>
              </svg>
            </div>
          </div>
        </FigBox>
      )

    case 'st8-fig29': {
      const arAcf = [0.8, 0.64, 0.51, 0.41, 0.33, 0.26, 0.21, 0.17]
      const maPacf = [0.49, -0.31, 0.21, -0.14, 0.10, -0.07, 0.05, -0.03]
      return (
        <FigBox
          fig="Figure 29"
          caption="Theoretical ACF and PACF patterns: AR(1) (φ = 0.8) has a geometrically decaying ACF and a single PACF spike at lag 1; MA(1) (θ = 0.8) cuts off in ACF after lag 1 while PACF tails off."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-[#eadbd4] bg-white p-3">
              <p className="text-[11px] font-semibold text-[#800000]">AR(1), φ = 0.8: ACF tails off</p>
              <svg viewBox="0 0 245 138" className="mt-1 w-full">
                <GridAxes xMin={1} xMax={8} yMin={0} yMax={1} xTicks={[1, 2, 3, 4, 5, 6, 7, 8]} yTicks={[0, 0.5, 1.0]} xLabel="lag k" yLabel="ACF" w={240} h={134} padL={34} padR={12} padT={10} padB={26} />
                {arAcf.map((v, i) => (
                  <rect key={i} x={34 + (i / 7) * 194 - 5} y={108 - v * 98} width={10} height={v * 98} fill="#800000" />
                ))}
              </svg>
            </div>
            <div className="rounded-lg border border-[#eadbd4] bg-white p-3">
              <p className="text-[11px] font-semibold text-[#1d4e89]">MA(1), θ = 0.8: PACF tails off</p>
              <svg viewBox="0 0 245 138" className="mt-1 w-full">
                <GridAxes xMin={1} xMax={8} yMin={-0.5} yMax={1} xTicks={[1, 2, 3, 4, 5, 6, 7, 8]} yTicks={[-0.5, 0, 0.5, 1.0]} xLabel="lag k" yLabel="PACF" w={240} h={134} padL={34} padR={12} padT={10} padB={26} />
                {maPacf.map((v, i) => {
                  const y0 = 108 - (0.5 / 1.5) * 98
                  const h = (Math.abs(v) / 1.5) * 98
                  return <rect key={i} x={34 + (i / 7) * 194 - 5} y={v >= 0 ? y0 - h : y0} width={10} height={h} fill="#1d4e89" />
                })}
              </svg>
            </div>
          </div>
        </FigBox>
      )
    }

    case 'st9-fig1': {
      const pts = [
        [1, 2.7],
        [2, 5.1],
        [3, 5.8],
        [4, 8.2],
        [5, 10.6],
      ]
      const sx = (x: number) => 46 + (x / 6) * 410
      const sy = (y: number) => 144 - (y / 12) * 116
      const yhat = (x: number) => 1.0 + 1.88 * x
      return (
        <FigBox
          fig="Figure 9.1"
          caption="Ordinary Least Squares (OLS) minimises the sum of squared vertical residuals eᵢ = yᵢ − ŷᵢ (maroon segments) between observed points and the fitted line."
        >
          <svg viewBox="0 0 500 172" className="w-full" role="img" aria-label="OLS regression line and vertical residuals">
            <GridAxes xMin={0} xMax={6} yMin={0} yMax={12} xTicks={[0, 1, 2, 3, 4, 5, 6]} yTicks={[0, 3, 6, 9, 12]} xLabel="predictor x" yLabel="response y" w={500} h={172} padL={46} padR={24} padT={18} padB={28} />
            <line x1={sx(0.4)} y1={sy(yhat(0.4))} x2={sx(5.6)} y2={sy(yhat(5.6))} stroke="#1d4e89" strokeWidth={2.4} />
            {pts.map(([x, y], i) => (
              <g key={i}>
                <line x1={sx(x)} y1={sy(y)} x2={sx(x)} y2={sy(yhat(x))} stroke="#800000" strokeWidth={1.8} strokeDasharray="3 2" />
                <circle cx={sx(x)} cy={sy(y)} r={4.2} fill="#800000" />
              </g>
            ))}
            <text x={360} y={42} fontSize="9.5" fontWeight="700" fill="#1d4e89">ŷ = β̂₀ + β̂₁x</text>
            <text x={360} y={56} fontSize="9" fill="#800000">eᵢ = yᵢ − ŷᵢ</text>
          </svg>
        </FigBox>
      )
    }

    case 'st9-fig2': {
      return (
        <FigBox
          fig="Figure 9.2"
          caption="Residual diagnostics: random scatter around 0 (left) supports linearity and constant variance; a curved or funnel pattern (right) signals model misspecification."
        >
          <svg viewBox="0 0 510 155" className="w-full" role="img" aria-label="Good vs misspecified residual plots">
            <g>
              <rect x={28} y={20} width={205} height={105} fill="#ffffff" stroke="#cbd5e1" rx={6} />
              <line x1={28} y1={72} x2={233} y2={72} stroke="#1d4e89" strokeDasharray="4 3" />
              {[
                [46, 58], [66, 84], [86, 64], [106, 80], [126, 68], [146, 78], [166, 60], [186, 86], [206, 70],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r={3.2} fill="#2d6a4f" />
              ))}
              <text x={130} y={140} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#2d6a4f">Good: homoscedastic random scatter</text>
            </g>
            <g transform="translate(255 0)">
              <rect x={28} y={20} width={205} height={105} fill="#ffffff" stroke="#cbd5e1" rx={6} />
              <line x1={28} y1={72} x2={233} y2={72} stroke="#1d4e89" strokeDasharray="4 3" />
              {[
                [46, 98], [66, 82], [86, 62], [106, 48], [126, 44], [146, 50], [166, 64], [186, 84], [206, 104],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r={3.2} fill="#800000" />
              ))}
              <text x={130} y={140} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#800000">Violation: non-linear U-pattern</text>
            </g>
          </svg>
        </FigBox>
      )
    }

    default:
      return null
  }
}
