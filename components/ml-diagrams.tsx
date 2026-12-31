'use client'

import type { ReactNode } from 'react'

function DiagramCard({
  code,
  title,
  subtitle,
  caption,
  children,
}: {
  code: string
  title: string
  subtitle?: string
  caption?: string
  children: ReactNode
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#eadbd4] bg-white p-5 shadow-[0_8px_28px_rgba(75,35,25,.045)] sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-100 pb-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#800000]">
            Handbook Figure · {code}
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
      <div className="mt-5 flex flex-col gap-5">{children}</div>
      {caption && (
        <p className="mt-4 rounded-xl border border-stone-100 bg-[#fffaf7] px-4 py-2.5 text-xs leading-6 text-slate-600">
          {caption}
        </p>
      )}
    </div>
  )
}

function Ml1Diagram() {
  const depths = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]
  const train = [0.78, 0.87, 0.875, 0.885, 0.94, 0.96, 0.978, 0.985, 0.992, 0.996, 1.0, 1.0]
  const test = [0.785, 0.88, 0.87, 0.87, 0.85, 0.838, 0.805, 0.822, 0.822, 0.822, 0.822, 0.822]
  const sx = (d: number) => 48 + ((d - 1) / 14) * 320
  const sy = (a: number) => 176 - ((a - 0.76) / 0.26) * 144

  return (
    <DiagramCard
      code="ML-2"
      title="Overfitting in decision trees: accuracy vs depth"
      subtitle="Noisy two-moons (60/40 split)"
      caption="Training accuracy climbs to 100% as the tree grows deeper, while test accuracy peaks at depth 2 (88%) and drops to ~82% for an unlimited tree that memorizes noise."
    >
      <div className="grid gap-5 md:grid-cols-[1.35fr_1fr]">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <svg viewBox="0 0 396 208" className="w-full" role="img" aria-label="Training accuracy rises to 1.00 while test accuracy peaks at depth 2 and drops near 0.82">
            {[0.8, 0.85, 0.9, 0.95, 1.0].map((v) => (
              <g key={v}>
                <line x1={48} x2={368} y1={sy(v)} y2={sy(v)} stroke="#ece3de" strokeWidth={1} />
                <text x={41} y={sy(v) + 3.5} textAnchor="end" fontSize="9.5" fill="#78716c">{v.toFixed(2)}</text>
              </g>
            ))}
            {[1, 5, 10, 15].map((d) => (
              <text key={d} x={sx(d)} y={192} textAnchor="middle" fontSize="9.5" fill="#78716c">{d}</text>
            ))}
            <line x1={sx(2)} x2={sx(2)} y1={28} y2={176} stroke="#57534e" strokeWidth={1.2} strokeDasharray="4 3" />
            <text x={sx(2) + 5} y={38} fontSize="9" fontWeight="600" fill="#57534e">best depth = 2</text>
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={depths.map((d, i) => `${sx(d)},${sy(train[i])}`).join(' ')} />
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2.2} points={depths.map((d, i) => `${sx(d)},${sy(test[i])}`).join(' ')} />
            {depths.map((d, i) => (
              <g key={d}>
                <circle cx={sx(d)} cy={sy(train[i])} r={2.8} fill="#800000" />
                <rect x={sx(d) - 2.6} y={sy(test[i]) - 2.6} width={5.2} height={5.2} fill="#1d4e89" />
              </g>
            ))}
            <g transform="translate(248 118)">
              <rect x={0} y={0} width={108} height={42} rx={6} fill="#ffffff" stroke="#eadbd4" />
              <line x1={8} x2={24} y1={14} y2={14} stroke="#800000" strokeWidth={2.2} />
              <text x={30} y={17} fontSize="9.5" fill="#29211f">training</text>
              <line x1={8} x2={24} y1={29} y2={29} stroke="#1d4e89" strokeWidth={2.2} />
              <text x={30} y={32} fontSize="9.5" fill="#29211f">test</text>
            </g>
            <text x={208} y={205} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">Maximum tree depth</text>
          </svg>
        </div>

        <div className="flex flex-col justify-center gap-3">
          <div className="rounded-xl border border-[#2d6a4f]/30 bg-[#eef7f1] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#2d6a4f]">Pruned · Depth 2</p>
            <p className="mt-1 text-xl font-bold text-[#29211f]">Train 87% · Test 88%</p>
            <p className="mt-1 text-xs leading-5 text-slate-600">Simple axis-aligned boundary captures the main pattern with minimal variance.</p>
          </div>
          <div className="rounded-xl border border-[#800000]/25 bg-[#fff5f2] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#800000]">Unpruned · Unlimited</p>
            <p className="mt-1 text-xl font-bold text-[#29211f]">Train 100% · Test 82%</p>
            <p className="mt-1 text-xs leading-5 text-slate-600">Zero resubstitution error, but fragmented leaves chase noisy training points.</p>
          </div>
        </div>
      </div>
    </DiagramCard>
  )
}

function Ml2Diagram() {
  const ratioPts: [number, number][] = [
    [0, 0.01], [0.5, 0.08], [1, 0.30], [1.5, 0.45], [2, 0.62], [2.5, 0.78], [3, 0.90],
  ]
  const noise = [0, 10, 50, 100, 200]
  const knnAll = [0.95, 0.92, 0.905, 0.835, 0.79]
  const pcaKnn = [0.95, 0.915, 0.945, 0.915, 0.86]
  const ncaKnn = [0.95, 0.91, 0.96, 0.915, 0.885]

  const lx = (logp: number) => 42 + (logp / 3) * 238
  const ly = (r: number) => 168 - r * 140
  const mx = (n: number) => 42 + (n / 200) * 238
  const my = (a: number) => 168 - ((a - 0.78) / 0.2) * 140

  return (
    <DiagramCard
      code="ML-3"
      title="Curse of dimensionality & mitigation"
      subtitle="Distance concentration (p = 1 → 1,000)"
      caption="Left: the nearest-to-farthest distance ratio rises from 0.30 (p = 10) to 0.90 (p = 1,000). Right: adding 200 noise features lowers plain KNN CV accuracy to ~0.79, whereas PCA+KNN and NCA+KNN recover accuracy."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Distances concentrate as p grows</p>
          <svg viewBox="0 0 302 198" className="mt-2 w-full" role="img" aria-label="Nearest to farthest distance ratio increases from 0.30 at p=10 to 0.90 at p=1000">
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v) => (
              <g key={v}>
                <line x1={42} x2={280} y1={ly(v)} y2={ly(v)} stroke="#ece3de" />
                <text x={36} y={ly(v) + 3} textAnchor="end" fontSize="9" fill="#78716c">{v.toFixed(1)}</text>
              </g>
            ))}
            {[[0, '10⁰'], [1, '10¹'], [2, '10²'], [3, '10³']].map(([lp, lbl]) => (
              <text key={String(lp)} x={lx(Number(lp))} y={182} textAnchor="middle" fontSize="9" fill="#78716c">{lbl}</text>
            ))}
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={ratioPts.map(([lp, r]) => `${lx(lp)},${ly(r)}`).join(' ')} />
            {ratioPts.map(([lp, r]) => (
              <circle key={lp} cx={lx(lp)} cy={ly(r)} r={3} fill="#800000" />
            ))}
            <text x={161} y={195} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">Features p (log scale)</text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Mitigation (2 informative + noise features)</p>
          <svg viewBox="0 0 302 198" className="mt-2 w-full" role="img" aria-label="Comparison of plain KNN, PCA plus KNN, and NCA plus KNN as noise features increase to 200">
            {[0.8, 0.85, 0.9, 0.95].map((v) => (
              <g key={v}>
                <line x1={42} x2={280} y1={my(v)} y2={my(v)} stroke="#ece3de" />
                <text x={36} y={my(v) + 3} textAnchor="end" fontSize="9" fill="#78716c">{v.toFixed(2)}</text>
              </g>
            ))}
            {[0, 50, 100, 150, 200].map((n) => (
              <text key={n} x={mx(n)} y={182} textAnchor="middle" fontSize="9" fill="#78716c">{n}</text>
            ))}
            <polyline fill="none" stroke="#57534e" strokeWidth={2} points={noise.map((n, i) => `${mx(n)},${my(knnAll[i])}`).join(' ')} />
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2} points={noise.map((n, i) => `${mx(n)},${my(pcaKnn[i])}`).join(' ')} />
            <polyline fill="none" stroke="#800000" strokeWidth={2} points={noise.map((n, i) => `${mx(n)},${my(ncaKnn[i])}`).join(' ')} />
            <g transform="translate(52 118)">
              <rect x={0} y={0} width={118} height={46} rx={5} fill="#ffffff" stroke="#eadbd4" />
              <line x1={7} x2={21} y1={11} y2={11} stroke="#57534e" strokeWidth={2} /><text x={25} y={14} fontSize="8.8" fill="#29211f">KNN all features</text>
              <line x1={7} x2={21} y1={24} y2={24} stroke="#1d4e89" strokeWidth={2} /><text x={25} y={27} fontSize="8.8" fill="#29211f">PCA (5) + KNN</text>
              <line x1={7} x2={21} y1={37} y2={37} stroke="#800000" strokeWidth={2} /><text x={25} y={40} fontSize="8.8" fill="#29211f">NCA (2) + KNN</text>
            </g>
            <text x={161} y={195} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">Added noise features</text>
          </svg>
        </div>
      </div>
    </DiagramCard>
  )
}

function Ml3Diagram() {
  const kVals = [1, 2, 3, 4, 5, 6, 7, 8]
  const wcss = [29500, 12200, 3600, 800, 720, 660, 610, 570]
  const ex = (k: number) => 52 + ((k - 1) / 7) * 238
  const ey = (w: number) => 168 - (w / 32000) * 140
  const blobs = [
    { cx: 52, cy: 48, color: '#1d4e89' },
    { cx: 112, cy: 62, color: '#2d6a4f' },
    { cx: 204, cy: 86, color: '#b45309' },
    { cx: 122, cy: 138, color: '#800000' },
  ]

  return (
    <DiagramCard
      code="ML-4"
      title="K-Means clusters and elbow plot"
      subtitle="Bend at K = 4"
      caption="Within-cluster sum of squares (inertia J) falls steeply up to K = 4 and flattens afterwards. Combine the elbow plot with the silhouette score when real data have less obvious bends."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">K = 4: clusters and centroids (×)</p>
          <svg viewBox="0 0 264 186" className="mt-2 w-full" role="img" aria-label="Four well-separated spherical clusters with X centroid markers">
            <rect x={8} y={8} width={248} height={170} rx={8} fill="#ffffff" stroke="#eadbd4" />
            {blobs.map((b, bi) => (
              <g key={bi}>
                {[[-14, -8], [-8, 12], [12, -10], [10, 10], [-2, -15], [16, 2], [-15, 4], [2, 16]].map(([dx, dy], pi) => (
                  <circle key={pi} cx={b.cx + dx} cy={b.cy + dy} r={3.2} fill={b.color} fillOpacity={0.78} />
                ))}
                <text x={b.cx} y={b.cy + 6} textAnchor="middle" fontSize="18" fontWeight="900" fill="#1f2937">×</text>
              </g>
            ))}
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Elbow plot: bend at K = 4</p>
          <svg viewBox="0 0 308 194" className="mt-2 w-full" role="img" aria-label="Inertia curve dropping steeply until K equals 4 and flattening">
            {[0, 10000, 20000, 30000].map((w) => (
              <g key={w}>
                <line x1={52} x2={290} y1={ey(w)} y2={ey(w)} stroke="#ece3de" />
                <text x={46} y={ey(w) + 3} textAnchor="end" fontSize="8.8" fill="#78716c">{w / 1000}k</text>
              </g>
            ))}
            <line x1={ex(4)} x2={ex(4)} y1={24} y2={168} stroke="#57534e" strokeDasharray="4 3" />
            <text x={ex(4) + 5} y={36} fontSize="9" fontWeight="700" fill="#800000">elbow (K = 4)</text>
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={kVals.map((k, i) => `${ex(k)},${ey(wcss[i])}`).join(' ')} />
            {kVals.map((k, i) => (
              <g key={k}>
                <circle cx={ex(k)} cy={ey(wcss[i])} r={3.2} fill="#800000" />
                <text x={ex(k)} y={181} textAnchor="middle" fontSize="9" fill="#78716c">{k}</text>
              </g>
            ))}
            <text x={171} y={193} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">Number of clusters K</text>
          </svg>
        </div>
      </div>
    </DiagramCard>
  )
}

function Ml4Diagram() {
  return (
    <DiagramCard
      code="ML-1"
      title="5-fold cross-validation & data leakage impact"
      subtitle="Pure-noise labels (n = 100, p = 2,000)"
      caption="Left: each fold serves as the held-out test set exactly once. Right: selecting features on all data before CV produces a wildly optimistic 0.86 accuracy on pure noise; selecting inside each fold returns 0.52 (near chance 0.50)."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">5-fold cross-validation</p>
          <div className="mt-3 flex flex-col gap-2">
            {[0, 1, 2, 3, 4].map((split) => (
              <div key={split} className="grid grid-cols-[54px_repeat(5,1fr)] items-center gap-1.5">
                <span className="text-[11px] font-medium text-slate-600">split {split + 1}</span>
                {[0, 1, 2, 3, 4].map((fold) => (
                  <div
                    key={fold}
                    className={`flex h-6 items-center justify-center rounded text-[10px] font-semibold ${
                      fold === split ? 'bg-[#800000] text-white' : 'bg-[#eadbd4] text-[#57534e]'
                    }`}
                  >
                    {fold === split ? 'test' : 'train'}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Leakage on pure-noise labels</p>
          <svg viewBox="0 0 290 176" className="mt-2 w-full" role="img" aria-label="Bar chart showing leaky selection achieves 0.86 versus correct inside-fold selection 0.52">
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((v) => {
              const y = 140 - v * 116
              return (
                <g key={v}>
                  <line x1={38} x2={272} y1={y} y2={y} stroke="#ece3de" />
                  <text x={32} y={y + 3} textAnchor="end" fontSize="9" fill="#78716c">{v.toFixed(1)}</text>
                </g>
              )
            })}
            <line x1={38} x2={272} y1={140 - 0.5 * 116} y2={140 - 0.5 * 116} stroke="#29211f" strokeDasharray="4 3" />
            <text x={268} y={140 - 0.5 * 116 - 5} textAnchor="end" fontSize="8.5" fontWeight="600" fill="#29211f">chance = 0.50</text>
            <rect x={68} y={140 - 0.86 * 116} width={64} height={0.86 * 116} rx={5} fill="#800000" />
            <text x={100} y={140 - 0.86 * 116 - 5} textAnchor="middle" fontSize="11" fontWeight="700" fill="#800000">0.86</text>
            <text x={100} y={156} textAnchor="middle" fontSize="9" fill="#57534e">Leaky: all data</text>
            <text x={100} y={167} textAnchor="middle" fontSize="9" fill="#57534e">selected first</text>
            <rect x={176} y={140 - 0.52 * 116} width={64} height={0.52 * 116} rx={5} fill="#1d4e89" />
            <text x={208} y={140 - 0.52 * 116 - 5} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4e89">0.52</text>
            <text x={208} y={156} textAnchor="middle" fontSize="9" fill="#57534e">Correct: inside</text>
            <text x={208} y={167} textAnchor="middle" fontSize="9" fill="#57534e">each fold</text>
          </svg>
        </div>
      </div>
    </DiagramCard>
  )
}

function Ml5Diagram() {
  const bars = [0.125, 0.095, 0.084, 0.068, 0.052, 0.041, 0.036, 0.031, 0.026, 0.022, 0.019, 0.017, 0.015, 0.013, 0.011]
  const cum = [0.13, 0.22, 0.30, 0.37, 0.42, 0.46, 0.50, 0.53, 0.56, 0.58, 0.60, 0.62, 0.64, 0.65, 0.66]

  return (
    <DiagramCard
      code="ML-5"
      title="PCA directions, scree plot and cumulative EVR"
      subtitle="PC1 ⊥ PC2"
      caption="Left: PC1 points along the direction of greatest variance and PC2 is orthogonal to it. Right: choose k where the cumulative explained variance ratio (maroon curve) crosses the target threshold (e.g., 90%)."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">PC1 follows largest variance</p>
          <svg viewBox="0 0 264 190" className="mt-2 w-full" role="img" aria-label="Diagonal data cloud with perpendicular PC1 and PC2 arrows">
            <rect x={16} y={10} width={232} height={164} rx={8} fill="#ffffff" stroke="#eadbd4" />
            <g transform="translate(132 92) rotate(-32)">
              <ellipse cx={0} cy={0} rx={84} ry={26} fill="#eadbd4" fillOpacity={0.55} />
              <line x1={0} y1={0} x2={68} y2={0} stroke="#800000" strokeWidth={2.8} />
              <polygon points="73,0 64,-5 64,5" fill="#800000" />
              <line x1={0} y1={0} x2={0} y2={-28} stroke="#1d4e89" strokeWidth={2.5} />
              <polygon points="0,-33 -4.5,-24 4.5,-24" fill="#1d4e89" />
            </g>
            <text x={192} y={48} fontSize="10.5" fontWeight="700" fill="#800000">PC1</text>
            <text x={102} y={62} fontSize="10.5" fontWeight="700" fill="#1d4e89">PC2</text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Scree bars &amp; cumulative EVR (first 15 PCs)</p>
          <svg viewBox="0 0 302 190" className="mt-2 w-full" role="img" aria-label="Scree plot bars declining with rising cumulative explained variance curve">
            <line x1={34} x2={270} y1={162} y2={162} stroke="#d6cbc4" />
            <line x1={34} x2={270} y1={162 - 0.9 * 130} y2={162 - 0.9 * 130} stroke="#57534e" strokeDasharray="4 3" />
            <text x={274} y={162 - 0.9 * 130 + 3} fontSize="8.5" fill="#57534e">90%</text>
            {bars.map((b, i) => {
              const x = 40 + i * 15
              const h = (b / 0.14) * 120
              return <rect key={i} x={x} y={162 - h} width={10} height={h} rx={2} fill="#1d4e89" fillOpacity={0.78} />
            })}
            <polyline
              fill="none"
              stroke="#800000"
              strokeWidth={2.2}
              points={cum.map((c, i) => `${45 + i * 15},${162 - c * 130}`).join(' ')}
            />
            <text x={152} y={180} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">Principal component index</text>
          </svg>
        </div>
      </div>
    </DiagramCard>
  )
}

function Ml6Diagram() {
  const dx = (d: number) => 42 + ((d + 6.5) / 9) * 238
  const dy = (m: number) => 162 - ((m + 0.3) / 3.8) * 130

  return (
    <DiagramCard
      code="ML-6"
      title="Delta-adjustment tipping-point sensitivity"
      subtitle="MNAR probing (δ* ≈ −5.4)"
      caption="Mean imputation collapses missing points onto a flat horizontal line (shrinking r from 0.73 to 0.56). Delta adjustment probes MNAR by shifting only imputed values by δ until the 95% CI crosses the null."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col justify-center gap-3">
          <div className="rounded-xl border border-[#1d4e89]/25 bg-[#f3f7fb] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#1d4e89]">Complete data</p>
            <p className="mt-1 text-xl font-bold text-[#29211f]">r = 0.73 · Var = 0.92</p>
            <p className="mt-1 text-xs leading-5 text-slate-600">True hidden values preserve natural spread around the trend line.</p>
          </div>
          <div className="rounded-xl border border-[#800000]/25 bg-[#fff5f2] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#800000]">After mean imputation (39% missing)</p>
            <p className="mt-1 text-xl font-bold text-[#29211f]">r = 0.56 · Var = 0.55</p>
            <p className="mt-1 text-xs leading-5 text-slate-600">Every filled-in case sits on a flat mean line, shrinking variance and weakening correlation.</p>
          </div>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Pooled mean &amp; 95% CI vs MNAR shift δ</p>
          <svg viewBox="0 0 302 188" className="mt-2 w-full" role="img" aria-label="Delta adjustment plot showing pooled mean and 95 percent interval crossing zero at delta around minus 5.4">
            {[0, 1, 2, 3].map((v) => (
              <g key={v}>
                <line x1={42} x2={280} y1={dy(v)} y2={dy(v)} stroke="#ece3de" />
                <text x={36} y={dy(v) + 3} textAnchor="end" fontSize="9" fill="#78716c">{v}</text>
              </g>
            ))}
            {[-6, -4, -2, 0, 2].map((d) => (
              <text key={d} x={dx(d)} y={176} textAnchor="middle" fontSize="9" fill="#78716c">{d}</text>
            ))}
            {/* 95% CI band */}
            <polygon
              points={`${dx(-6.2)},${dy(0.95)} ${dx(2.2)},${dy(3.55)} ${dx(2.2)},${dy(2.38)} ${dx(-6.2)},${dy(-0.22)}`}
              fill="#1d4e89"
              fillOpacity={0.18}
            />
            <line x1={dx(-6.2)} y1={dy(0.36)} x2={dx(2.2)} y2={dy(2.96)} stroke="#1d4e89" strokeWidth={2.2} />
            <line x1={42} x2={280} y1={dy(0)} y2={dy(0)} stroke="#29211f" strokeDasharray="4 3" />
            <line x1={dx(-5.4)} x2={dx(-5.4)} y1={28} y2={162} stroke="#800000" strokeWidth={1.8} />
            <text x={dx(-5.4) + 5} y={42} fontSize="9" fontWeight="700" fill="#800000">δ* ≈ −5.4</text>
            <text x={dx(0)} y={dy(0) - 6} textAnchor="middle" fontSize="8" fill="#57534e">δ = 0 (MAR)</text>
          </svg>
        </div>
      </div>
    </DiagramCard>
  )
}

function Ml7Diagram() {
  const bins = [55, 29, 25, 20, 12, 8, 6, 4, 2, 1, 0, 0, 0, 0, 0, 0]
  const outBins = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 2, 2, 2]

  return (
    <DiagramCard
      code="ML-7"
      title="Isolation Forest anomaly score separation"
      subtitle="300 normal + 15 outliers"
      caption="Outliers are isolated closer to the root, giving higher anomaly scores (mean ~0.64 vs ~0.42 for normal points). Set the cut-off from expected contamination rather than hard-coding 0.5."
    >
      <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
        <svg viewBox="0 0 540 190" className="w-full" role="img" aria-label="Histogram comparing normal point scores clustered below 0.5 and injected outliers above 0.55">
          {[0, 20, 40, 60].map((c) => {
            const y = 152 - (c / 62) * 124
            return (
              <g key={c}>
                <line x1={48} x2={512} y1={y} y2={y} stroke="#ece3de" />
                <text x={40} y={y + 3.5} textAnchor="end" fontSize="9.5" fill="#78716c">{c}</text>
              </g>
            )
          })}
          {bins.map((cnt, i) => {
            const x = 56 + i * 28
            const h = (cnt / 62) * 124
            const oh = (outBins[i] / 62) * 124
            return (
              <g key={i}>
                {cnt > 0 && <rect x={x} y={152 - h} width={24} height={h} rx={2} fill="#1d4e89" fillOpacity={0.8} />}
                {outBins[i] > 0 && <rect x={x} y={152 - h - oh} width={24} height={oh} rx={2} fill="#800000" />}
              </g>
            )
          })}
          <line x1={56 + 5.2 * 28} x2={56 + 5.2 * 28} y1={24} y2={152} stroke="#29211f" strokeWidth={1.5} strokeDasharray="4 4" />
          <text x={56 + 5.2 * 28 + 6} y={36} fontSize="10" fontWeight="600" fill="#29211f">s = 0.5</text>
          {['0.4', '0.5', '0.6', '0.7', '0.8'].map((lbl, i) => (
            <text key={lbl} x={88 + i * 96} y={168} textAnchor="middle" fontSize="9.5" fill="#78716c">{lbl}</text>
          ))}
          <text x={280} y={184} textAnchor="middle" fontSize="10" fontWeight="600" fill="#57534e">Anomaly score s(v, ψ)</text>
          <g transform="translate(382 32)">
            <rect x={0} y={0} width={120} height={42} rx={6} fill="#ffffff" stroke="#eadbd4" />
            <rect x={8} y={10} width={12} height={10} rx={2} fill="#1d4e89" /><text x={25} y={19} fontSize="9.5" fill="#29211f">normal points</text>
            <rect x={8} y={25} width={12} height={10} rx={2} fill="#800000" /><text x={25} y={34} fontSize="9.5" fill="#29211f">injected outliers</text>
          </g>
        </svg>
      </div>
    </DiagramCard>
  )
}

function Ml8Diagram() {
  const sx = (z: number) => 48 + ((z + 6) / 12) * 440
  const sy = (p: number) => 164 - p * 134
  const zs = Array.from({ length: 49 }, (_, i) => -6 + i * 0.25)
  const path = zs.map((z) => `${sx(z)},${sy(1 / (1 + Math.exp(-z)))}`).join(' ')

  return (
    <DiagramCard
      code="ML-8"
      title="Sigmoid function: log-odds → probability"
      subtitle="σ(z) = 1 / (1 + e⁻ᶻ)"
      caption="The logistic sigmoid maps linear log-odds z = wᵀv + b into [0, 1]. Marked points match the worked example: z = 0.0 gives p = 0.50, and z = 0.8 gives p ≈ 0.69."
    >
      <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
        <svg viewBox="0 0 518 198" className="w-full" role="img" aria-label="Sigmoid curve with marked points at z=0 p=0.50 and z=0.8 p=0.69">
          {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((p) => (
            <g key={p}>
              <line x1={48} x2={488} y1={sy(p)} y2={sy(p)} stroke="#ece3de" />
              <text x={40} y={sy(p) + 3.5} textAnchor="end" fontSize="9.5" fill="#78716c">{p.toFixed(1)}</text>
            </g>
          ))}
          {[-6, -4, -2, 0, 2, 4, 6].map((z) => (
            <text key={z} x={sx(z)} y={178} textAnchor="middle" fontSize="9.5" fill="#78716c">{z}</text>
          ))}
          <line x1={sx(0)} x2={sx(0)} y1={30} y2={164} stroke="#cbd5e1" strokeDasharray="4 3" />
          <line x1={48} x2={488} y1={sy(0.5)} y2={sy(0.5)} stroke="#cbd5e1" strokeDasharray="4 3" />
          <polyline fill="none" stroke="#800000" strokeWidth={2.6} points={path} />
          <circle cx={sx(0)} cy={sy(0.5)} r={5} fill="#29211f" />
          <text x={sx(0) - 10} y={sy(0.5) - 10} textAnchor="end" fontSize="10" fontWeight="600" fill="#29211f">z = 0.0, p = 0.50</text>
          <circle cx={sx(0.8)} cy={sy(0.69)} r={5} fill="#1d4e89" />
          <text x={sx(0.8) + 12} y={sy(0.69) + 4} fontSize="10" fontWeight="600" fill="#1d4e89">z = 0.8, p ≈ 0.69</text>
          <text x={268} y={193} textAnchor="middle" fontSize="10" fontWeight="600" fill="#57534e">z = wᵀv + b (log-odds)</text>
        </svg>
      </div>
    </DiagramCard>
  )
}

function Ml9Diagram() {
  const mx = (m: number) => 42 + ((m + 2.5) / 5.5) * 242
  const ly = (l: number) => 164 - (l / 3.5) * 134
  const ms = Array.from({ length: 45 }, (_, i) => -2.2 + i * 0.12)

  return (
    <DiagramCard
      code="ML-9"
      title="Maximum-margin SVM and hinge vs log-loss"
      subtitle="Sparsity beyond margin m = 1"
      caption="Left: only support vectors on or inside the margin (yf ≤ 1) affect the SVM boundary. Right: hinge loss hits exactly 0 for m ≥ 1, giving sparse support vectors, whereas log-loss never hits 0."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Soft-margin linear SVM</p>
          <svg viewBox="0 0 268 186" className="mt-2 w-full" role="img" aria-label="SVM hyperplane with parallel margin lines and circled support vectors">
            <rect x={10} y={8} width={248} height={170} rx={8} fill="#ffffff" stroke="#eadbd4" />
            <line x1={20} y1={52} x2={248} y2={156} stroke="#29211f" strokeWidth={2.2} />
            <line x1={20} y1={24} x2={248} y2={128} stroke="#57534e" strokeWidth={1.3} strokeDasharray="4 4" />
            <line x1={20} y1={80} x2={248} y2={184} stroke="#57534e" strokeWidth={1.3} strokeDasharray="4 4" />
            {/* Class +1 squares */}
            {[[138, 42], [176, 56], [202, 42], [154, 70], [108, 64]].map(([x, y], i) => (
              <g key={`p${i}`}>
                {i >= 3 && <circle cx={x} cy={y} r={9} fill="none" stroke="#d97706" strokeWidth={2} />}
                <rect x={x - 3.5} y={y - 3.5} width={7} height={7} fill="#800000" />
              </g>
            ))}
            {/* Class -1 circles */}
            {[[64, 128], [94, 146], [52, 102], [116, 122], [152, 140]].map(([x, y], i) => (
              <g key={`n${i}`}>
                {i >= 2 && <circle cx={x} cy={y} r={9} fill="none" stroke="#d97706" strokeWidth={2} />}
                <circle cx={x} cy={y} r={3.8} fill="#1d4e89" />
              </g>
            ))}
            <text x={242} y={28} textAnchor="end" fontSize="9.5" fontWeight="600" fill="#d97706">circled = support vectors</text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Hinge loss is 0 beyond the margin</p>
          <svg viewBox="0 0 302 186" className="mt-2 w-full" role="img" aria-label="Hinge loss drops to zero at margin 1 while log loss stays strictly positive">
            {[0, 1, 2, 3].map((v) => (
              <g key={v}>
                <line x1={42} x2={284} y1={ly(v)} y2={ly(v)} stroke="#ece3de" />
                <text x={36} y={ly(v) + 3} textAnchor="end" fontSize="9" fill="#78716c">{v}</text>
              </g>
            ))}
            {[-2, -1, 0, 1, 2, 3].map((m) => (
              <text key={m} x={mx(m)} y={177} textAnchor="middle" fontSize="9" fill="#78716c">{m}</text>
            ))}
            <line x1={mx(1)} x2={mx(1)} y1={26} y2={164} stroke="#57534e" strokeDasharray="4 3" />
            <text x={mx(1) + 4} y={38} fontSize="8.5" fill="#57534e">margin yf = 1</text>
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={ms.map((m) => `${mx(m)},${ly(Math.max(0, 1 - m))}`).join(' ')} />
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2.2} points={ms.map((m) => `${mx(m)},${ly(Math.log(1 + Math.exp(-m)))}`).join(' ')} />
            <g transform="translate(158 58)">
              <rect x={0} y={0} width={114} height={38} rx={5} fill="#ffffff" stroke="#eadbd4" />
              <line x1={7} x2={22} y1={12} y2={12} stroke="#800000" strokeWidth={2.2} /><text x={26} y={15} fontSize="9" fill="#29211f">hinge (SVM)</text>
              <line x1={7} x2={22} y1={26} y2={26} stroke="#1d4e89" strokeWidth={2.2} /><text x={26} y={29} fontSize="9" fill="#29211f">log-loss (LR)</text>
            </g>
          </svg>
        </div>
      </div>
    </DiagramCard>
  )
}

function Ml10Diagram() {
  const bVals = [10, 25, 50, 100, 150, 200, 250, 300]
  const m1 = [0.23, 0.165, 0.148, 0.125, 0.132, 0.125, 0.116, 0.116]
  const bag = [0.155, 0.108, 0.105, 0.108, 0.106, 0.108, 0.109, 0.109]
  const sqrtp = [0.162, 0.108, 0.095, 0.091, 0.090, 0.088, 0.087, 0.089]
  const bx = (b: number) => 48 + (b / 300) * 440
  const by = (e: number) => 164 - ((e - 0.07) / 0.18) * 134

  return (
    <DiagramCard
      code="ML-10"
      title="OOB error settles as trees are added"
      subtitle="800 cases, 20 features"
      caption="Random feature subsampling (m ≈ √p ≈ 4) lowers tree correlation and beats plain bagging on all features (0.089 vs 0.109 at 300 trees), while m = 1 over-randomizes and weakens each tree (0.116)."
    >
      <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
        <svg viewBox="0 0 518 196" className="w-full" role="img" aria-label="OOB error curves vs number of trees showing sqrt p lowest at 0.089">
          {[0.1, 0.125, 0.15, 0.175, 0.2, 0.225].map((e) => (
            <g key={e}>
              <line x1={48} x2={488} y1={by(e)} y2={by(e)} stroke="#ece3de" />
              <text x={41} y={by(e) + 3.5} textAnchor="end" fontSize="9.5" fill="#78716c">{e.toFixed(3)}</text>
            </g>
          ))}
          {[0, 50, 100, 150, 200, 250, 300].map((b) => (
            <text key={b} x={bx(b)} y={178} textAnchor="middle" fontSize="9.5" fill="#78716c">{b}</text>
          ))}
          <polyline fill="none" stroke="#57534e" strokeWidth={2.2} points={bVals.map((b, i) => `${bx(b)},${by(m1[i])}`).join(' ')} />
          <polyline fill="none" stroke="#1d4e89" strokeWidth={2.2} points={bVals.map((b, i) => `${bx(b)},${by(bag[i])}`).join(' ')} />
          <polyline fill="none" stroke="#800000" strokeWidth={2.5} points={bVals.map((b, i) => `${bx(b)},${by(sqrtp[i])}`).join(' ')} />
          <g transform="translate(306 32)">
            <rect x={0} y={0} width={166} height={56} rx={6} fill="#ffffff" stroke="#eadbd4" />
            <line x1={8} x2={24} y1={14} y2={14} stroke="#57534e" strokeWidth={2.2} /><text x={30} y={17} fontSize="9.5" fill="#29211f">max_features = 1 (0.116)</text>
            <line x1={8} x2={24} y1={30} y2={30} stroke="#1d4e89" strokeWidth={2.2} /><text x={30} y={33} fontSize="9.5" fill="#29211f">all features / bag (0.109)</text>
            <line x1={8} x2={24} y1={46} y2={46} stroke="#800000" strokeWidth={2.4} /><text x={30} y={49} fontSize="9.5" fill="#29211f">max_features = √p (0.089)</text>
          </g>
          <text x={268} y={192} textAnchor="middle" fontSize="10" fontWeight="600" fill="#57534e">Number of trees B</text>
        </svg>
      </div>
    </DiagramCard>
  )
}

function Ml11Diagram() {
  const rx = (r: number) => 42 + (r / 400) * 240
  const ry = (l: number) => 164 - ((l - 0.35) / 0.65) * 134
  const e1 = [[2, 0.51], [25, 0.68], [60, 0.80], [150, 0.90], [300, 0.96], [400, 0.99]]
  const e01 = [[0, 0.69], [20, 0.48], [55, 0.435], [140, 0.44], [260, 0.465], [400, 0.50]]
  const e002 = [[0, 0.69], [40, 0.55], [100, 0.47], [200, 0.44], [274, 0.435], [400, 0.44]]

  const rounds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  const eps = [0.30, 0.41, 0.42, 0.44, 0.46, 0.44, 0.41, 0.44, 0.43, 0.47, 0.46, 0.42]
  const ax = (m: number) => 40 + ((m - 1) / 11) * 240
  const ay = (w: number) => 164 - (w / 0.72) * 134

  return (
    <DiagramCard
      code="ML-11"
      title="Boosting shrinkage & AdaBoost reweighting"
      subtitle="Early stopping + half-and-half reset"
      caption="Left: smaller learning rate η needs more boosting rounds but reaches a similar best validation loss (~0.435) without exploding early. Right: after each AdaBoost update, previously misclassified cases carry total weight exactly 0.5."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Shrinkage &amp; early stopping</p>
          <svg viewBox="0 0 300 192" className="mt-2 w-full" role="img" aria-label="Validation log-loss for learning rates 1.0, 0.1, and 0.02">
            {[0.4, 0.6, 0.8, 1.0].map((v) => (
              <g key={v}>
                <line x1={42} x2={282} y1={ry(v)} y2={ry(v)} stroke="#ece3de" />
                <text x={36} y={ry(v) + 3} textAnchor="end" fontSize="9" fill="#78716c">{v.toFixed(1)}</text>
              </g>
            ))}
            {[0, 100, 200, 300, 400].map((r) => (
              <text key={r} x={rx(r)} y={177} textAnchor="middle" fontSize="9" fill="#78716c">{r}</text>
            ))}
            <polyline fill="none" stroke="#57534e" strokeWidth={2} points={e1.map(([r, l]) => `${rx(r)},${ry(l)}`).join(' ')} />
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={e01.map(([r, l]) => `${rx(r)},${ry(l)}`).join(' ')} />
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2.2} points={e002.map(([r, l]) => `${rx(r)},${ry(l)}`).join(' ')} />
            <circle cx={rx(2)} cy={ry(0.51)} r={3.5} fill="#57534e" />
            <circle cx={rx(55)} cy={ry(0.435)} r={3.5} fill="#800000" />
            <circle cx={rx(274)} cy={ry(0.435)} r={3.5} fill="#1d4e89" />
            <g transform="translate(184 86)">
              <rect x={0} y={0} width={88} height={46} rx={5} fill="#ffffff" stroke="#eadbd4" />
              <line x1={7} x2={20} y1={11} y2={11} stroke="#57534e" strokeWidth={2} /><text x={24} y={14} fontSize="8.8" fill="#29211f">η = 1.0</text>
              <line x1={7} x2={20} y1={24} y2={24} stroke="#800000" strokeWidth={2} /><text x={24} y={27} fontSize="8.8" fill="#29211f">η = 0.1</text>
              <line x1={7} x2={20} y1={37} y2={37} stroke="#1d4e89" strokeWidth={2} /><text x={24} y={40} fontSize="8.8" fill="#29211f">η = 0.02</text>
            </g>
            <text x={162} y={189} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">Boosting rounds</text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">AdaBoost: mistakes reset to ½</p>
          <svg viewBox="0 0 300 192" className="mt-2 w-full" role="img" aria-label="AdaBoost error rate before update vs constant 0.5 total weight after update">
            {[0, 0.2, 0.4, 0.5, 0.6].map((w) => (
              <g key={w}>
                <line x1={40} x2={280} y1={ay(w)} y2={ay(w)} stroke="#ece3de" />
                <text x={34} y={ay(w) + 3} textAnchor="end" fontSize="9" fill="#78716c">{w.toFixed(1)}</text>
              </g>
            ))}
            {[2, 4, 6, 8, 10, 12].map((m) => (
              <text key={m} x={ax(m)} y={177} textAnchor="middle" fontSize="9" fill="#78716c">{m}</text>
            ))}
            <line x1={ax(1)} x2={ax(12)} y1={ay(0.5)} y2={ay(0.5)} stroke="#1d4e89" strokeWidth={2} strokeDasharray="5 3" />
            <polyline fill="none" stroke="#800000" strokeWidth={2} points={rounds.map((m, i) => `${ax(m)},${ay(eps[i])}`).join(' ')} />
            {rounds.map((m, i) => (
              <g key={m}>
                <circle cx={ax(m)} cy={ay(eps[i])} r={3} fill="#800000" />
                <rect x={ax(m) - 2.6} y={ay(0.5) - 2.6} width={5.2} height={5.2} fill="#1d4e89" />
              </g>
            ))}
            <g transform="translate(52 28)">
              <rect x={0} y={0} width={166} height={36} rx={5} fill="#ffffff" stroke="#eadbd4" />
              <circle cx={11} cy={12} r={3} fill="#800000" /><text x={20} y={15} fontSize="8.5" fill="#29211f">εm before update</text>
              <rect x={8} y={22} width={6} height={6} fill="#1d4e89" /><text x={20} y={28} fontSize="8.5" fill="#29211f">same mistakes after (0.50)</text>
            </g>
            <text x={160} y={189} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">AdaBoost round m</text>
          </svg>
        </div>
      </div>
    </DiagramCard>
  )
}

export function MlTheoryDiagram({ code }: { code: string }) {
  switch (code) {
    case 'ML-1':
      return <Ml4Diagram />
    case 'ML-2':
      return <Ml1Diagram />
    case 'ML-3':
      return <Ml2Diagram />
    case 'ML-4':
      return <Ml3Diagram />
    case 'ML-5':
      return <Ml5Diagram />
    case 'ML-6':
      return <Ml6Diagram />
    case 'ML-7':
      return <Ml7Diagram />
    case 'ML-8':
      return <Ml8Diagram />
    case 'ML-9':
      return <Ml9Diagram />
    case 'ML-10':
      return <Ml10Diagram />
    case 'ML-11':
      return <Ml11Diagram />
    default:
      return null
  }
}
