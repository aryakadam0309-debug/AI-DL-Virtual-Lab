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
            Diagrams &amp; Figures · {code}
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

function Sc1Diagram() {
  return (
    <DiagramCard
      code="SC-1"
      title="McCulloch-Pitts neuron & linear separability"
      subtitle="Excitatory (+1) · Inhibitory (veto)"
      caption="Top: excitatory inputs sum against threshold θ, while any active inhibitory input vetoes firing. Bottom: AND and OR are linearly separable, whereas XOR cannot be separated by any single line."
    >
      <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
        <p className="text-xs font-semibold text-[#29211f]">The MP neuron (illustrative sketch)</p>
        <svg viewBox="0 0 460 156" className="mx-auto mt-2 w-full max-w-lg" role="img" aria-label="McCulloch-Pitts neuron with excitatory inputs x1..xm, inhibitory veto z, threshold theta, and binary output y">
          <text x={210} y={18} textAnchor="middle" fontSize="10" fontWeight="600" fill="#57534e">excitatory (+1 each)</text>
          <line x1={76} y1={34} x2={176} y2={62} stroke="#57534e" strokeWidth={1.6} />
          <line x1={76} y1={68} x2={172} y2={72} stroke="#57534e" strokeWidth={1.6} />
          <line x1={76} y1={102} x2={176} y2={84} stroke="#57534e" strokeWidth={1.6} />
          <text x={52} y={38} fontSize="11" fontWeight="600" fill="#29211f">x₁</text>
          <text x={52} y={72} fontSize="11" fontWeight="600" fill="#29211f">x₂</text>
          <text x={44} y={106} fontSize="11" fontWeight="600" fill="#29211f">x_m</text>
          <circle cx={210} cy={72} r={32} fill="#ffffff" stroke="#800000" strokeWidth={2.4} />
          <text x={210} y={76} textAnchor="middle" fontSize="13" fontWeight="700" fill="#800000">Σ ≥ θ</text>
          <line x1={210} y1={132} x2={210} y2={108} stroke="#800000" strokeWidth={2} />
          <line x1={201} y1={108} x2={219} y2={108} stroke="#800000" strokeWidth={2.4} />
          <text x={210} y={146} textAnchor="middle" fontSize="10" fontWeight="600" fill="#800000">inhibitory z: any 1 vetoes</text>
          <line x1={242} y1={72} x2={342} y2={72} stroke="#29211f" strokeWidth={1.8} />
          <polygon points="348,72 338,67 338,77" fill="#29211f" />
          <text x={360} y={76} fontSize="11.5" fontWeight="600" fill="#29211f">y ∈ {'{0, 1}'}</text>
        </svg>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { title: 'AND', pts: [0, 0, 0, 1], line: 'M 44 18 L 112 86', note: 'separable' },
          { title: 'OR', pts: [0, 1, 1, 1], line: 'M 20 56 L 76 112', note: 'separable' },
          { title: 'XOR', pts: [0, 1, 1, 0], line: '', note: 'no single line works' },
        ].map((g) => {
          const coords = [[34, 96], [34, 32], [98, 96], [98, 32]]
          return (
            <div key={g.title} className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-3 text-center">
              <p className="text-xs font-bold text-[#29211f]">{g.title}</p>
              <svg viewBox="0 0 132 126" className="mx-auto mt-1 w-36" role="img" aria-label={`${g.title} truth table plot`}>
                <rect x={22} y={20} width={88} height={88} fill="#ffffff" stroke="#e7ddd7" />
                {g.line && <path d={g.line} stroke="#1d4e89" strokeWidth={1.8} strokeDasharray="4 3" />}
                {coords.map(([x, y], idx) => (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r={6.5}
                    fill={g.pts[idx] ? '#800000' : '#ffffff'}
                    stroke="#800000"
                    strokeWidth={2}
                  />
                ))}
                <text x={34} y={118} textAnchor="middle" fontSize="9" fill="#78716c">0</text>
                <text x={98} y={118} textAnchor="middle" fontSize="9" fill="#78716c">1</text>
                <text x={14} y={99} textAnchor="end" fontSize="9" fill="#78716c">0</text>
                <text x={14} y={35} textAnchor="end" fontSize="9" fill="#78716c">1</text>
              </svg>
              <p className={`text-[10.5px] font-semibold ${g.line ? 'text-[#1d4e89]' : 'text-[#800000]'}`}>{g.note}</p>
            </div>
          )
        })}
      </div>
    </DiagramCard>
  )
}

function Sc2Diagram() {
  const sig = (z: number) => 1 / (1 + Math.exp(-z))
  const fns: { name: string; fn: (z: number) => number; df: (z: number) => number }[] = [
    { name: 'Sigmoid', fn: sig, df: (z) => sig(z) * (1 - sig(z)) },
    { name: 'Tanh', fn: Math.tanh, df: (z) => 1 - Math.tanh(z) ** 2 },
    { name: 'ReLU', fn: (z) => Math.max(0, z), df: (z) => (z > 0 ? 1 : 0) },
    { name: 'Leaky ReLU', fn: (z) => (z >= 0 ? z : 0.1 * z), df: (z) => (z >= 0 ? 1 : 0.1) },
    { name: 'ELU', fn: (z) => (z > 0 ? z : Math.exp(z) - 1), df: (z) => (z > 0 ? 1 : Math.exp(z)) },
    { name: 'Swish', fn: (z) => z * sig(z), df: (z) => sig(z) + z * sig(z) * (1 - sig(z)) },
    {
      name: 'GELU',
      fn: (z) => 0.5 * z * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (z + 0.044715 * z ** 3))),
      df: (z) => sig(1.702 * z) + z * 1.702 * sig(1.702 * z) * (1 - sig(1.702 * z)),
    },
    { name: 'Softplus', fn: (z) => Math.log(1 + Math.exp(z)), df: sig },
  ]
  const zs = Array.from({ length: 41 }, (_, i) => -4 + i * 0.2)
  const sx = (z: number) => 18 + ((z + 4) / 8) * 104
  const sy = (v: number) => 66 - (Math.max(-1.4, Math.min(2.8, v)) / 3.4) * 52

  const layers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const lx = (l: number) => 48 + ((l - 1) / 9) * 320
  const ly = (g: number) => 144 - (Math.log10(g) / -6) * 116

  return (
    <DiagramCard
      code="SC-2"
      title="Common activations, derivatives & gradient decay"
      subtitle="Solid: f(z) · Dashed: f′(z)"
      caption="Top: common activation functions (maroon) and their derivatives (blue dashed). Bottom: best-case gradient factor across 1 to 10 layers — sigmoid decays exponentially as 0.25ᴸ, whereas active ReLU stays at 1."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {fns.map((item) => (
          <div key={item.name} className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-2.5 text-center">
            <p className="text-[11px] font-bold text-[#29211f]">{item.name}</p>
            <svg viewBox="0 0 140 84" className="mt-1 w-full" role="img" aria-label={`${item.name} function and derivative`}>
              <line x1={18} x2={122} y1={sy(0)} y2={sy(0)} stroke="#d6cbc4" />
              <line x1={sx(0)} x2={sx(0)} y1={10} y2={76} stroke="#d6cbc4" />
              <polyline fill="none" stroke="#1d4e89" strokeWidth={1.4} strokeDasharray="3 2" points={zs.map((z) => `${sx(z)},${sy(item.df(z))}`).join(' ')} />
              <polyline fill="none" stroke="#800000" strokeWidth={2} points={zs.map((z) => `${sx(z)},${sy(item.fn(z))}`).join(' ')} />
            </svg>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
        <p className="text-xs font-semibold text-[#29211f]">Best-case gradient factor vs number of layers (log scale)</p>
        <svg viewBox="0 0 410 176" className="mx-auto mt-2 w-full max-w-lg" role="img" aria-label="Log plot of gradient factor across 10 layers showing ReLU at 1, 0.8^L slope, and Sigmoid dropping to 10^-6">
          {[1, 1e-2, 1e-4, 1e-6].map((g) => (
            <g key={g}>
              <line x1={48} x2={368} y1={ly(g)} y2={ly(g)} stroke="#ece3de" />
              <text x={42} y={ly(g) + 3} textAnchor="end" fontSize="9" fill="#78716c">{g === 1 ? '10⁰' : g === 1e-2 ? '10⁻²' : g === 1e-4 ? '10⁻⁴' : '10⁻⁶'}</text>
            </g>
          ))}
          {[2, 4, 6, 8, 10].map((l) => (
            <text key={l} x={lx(l)} y={158} textAnchor="middle" fontSize="9" fill="#78716c">{l}</text>
          ))}
          <polyline fill="none" stroke="#1d4e89" strokeWidth={2.2} points={layers.map((l) => `${lx(l)},${ly(1)}`).join(' ')} />
          <polyline fill="none" stroke="#d97706" strokeWidth={2} points={layers.map((l) => `${lx(l)},${ly(0.8 ** l)}`).join(' ')} />
          <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={layers.map((l) => `${lx(l)},${ly(0.25 ** l)}`).join(' ')} />
          <g transform="translate(58 92)">
            <rect x={0} y={0} width={154} height={46} rx={5} fill="#ffffff" stroke="#eadbd4" />
            <line x1={8} x2={22} y1={11} y2={11} stroke="#1d4e89" strokeWidth={2} /><text x={26} y={14} fontSize="8.8" fill="#29211f">ReLU, active (slope 1)</text>
            <line x1={8} x2={22} y1={24} y2={24} stroke="#d97706" strokeWidth={2} /><text x={26} y={27} fontSize="8.8" fill="#29211f">Slope 0.8 per layer</text>
            <line x1={8} x2={22} y1={37} y2={37} stroke="#800000" strokeWidth={2} /><text x={26} y={40} fontSize="8.8" fill="#29211f">Sigmoid (max slope 0.25)</text>
          </g>
          <text x={208} y={172} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">Number of layers</text>
        </svg>
      </div>
    </DiagramCard>
  )
}

function Sc3Diagram() {
  const epochs = [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40]
  const pErr = [6, 3, 5, 4, 3, 5, 3, 6, 4, 3, 4]
  const aMse = [0.252, 0.246, 0.249, 0.246, 0.247, 0.246, 0.247, 0.246, 0.246, 0.246, 0.246]
  const ex = (e: number) => 42 + (e / 40) * 238
  const py = (v: number) => 148 - ((v - 1.5) / 5) * 116
  const ay = (v: number) => 148 - ((v - 0.244) / 0.01) * 116

  return (
    <DiagramCard
      code="SC-3"
      title="Perceptron vs ADALINE on separable and overlapping data"
      subtitle="Quantized error vs MSE"
      caption="On overlapping (non-separable) data, the Perceptron keeps misclassifying and never settles, while ADALINE's mean squared error settles near the least-squares Wiener-Hopf minimum."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Perceptron: errors per epoch (overlapping)</p>
          <svg viewBox="0 0 300 176" className="mt-2 w-full" role="img" aria-label="Perceptron errors oscillating between 3 and 6 per epoch on overlapping data">
            {[2, 4, 6].map((v) => (
              <g key={v}>
                <line x1={42} x2={280} y1={py(v)} y2={py(v)} stroke="#ece3de" />
                <text x={36} y={py(v) + 3} textAnchor="end" fontSize="9" fill="#78716c">{v}</text>
              </g>
            ))}
            {[0, 10, 20, 30, 40].map((e) => (
              <text key={e} x={ex(e)} y={162} textAnchor="middle" fontSize="9" fill="#78716c">{e}</text>
            ))}
            <polyline fill="none" stroke="#800000" strokeWidth={2} points={epochs.map((e, i) => `${ex(e)},${py(pErr[i])}`).join(' ')} />
            {epochs.map((e, i) => (
              <circle key={e} cx={ex(e)} cy={py(pErr[i])} r={3} fill="#800000" />
            ))}
            <text x={161} y={173} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">Epoch</text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">ADALINE: mean squared error (overlapping)</p>
          <svg viewBox="0 0 300 176" className="mt-2 w-full" role="img" aria-label="ADALINE MSE settling near 0.246 across epochs">
            {[0.246, 0.248, 0.250, 0.252].map((v) => (
              <g key={v}>
                <line x1={42} x2={280} y1={ay(v)} y2={ay(v)} stroke="#ece3de" />
                <text x={36} y={ay(v) + 3} textAnchor="end" fontSize="8.5" fill="#78716c">{v.toFixed(3)}</text>
              </g>
            ))}
            {[0, 10, 20, 30, 40].map((e) => (
              <text key={e} x={ex(e)} y={162} textAnchor="middle" fontSize="9" fill="#78716c">{e}</text>
            ))}
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2} points={epochs.map((e, i) => `${ex(e)},${ay(aMse[i])}`).join(' ')} />
            {epochs.map((e, i) => (
              <circle key={e} cx={ex(e)} cy={ay(aMse[i])} r={3} fill="#1d4e89" />
            ))}
            <text x={161} y={173} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">Epoch</text>
          </svg>
        </div>
      </div>
    </DiagramCard>
  )
}

function Sc4Diagram() {
  const xs = Array.from({ length: 41 }, (_, i) => i / 40)
  const centres = [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1]
  const rx = (x: number) => 36 + x * 230
  const ry = (y: number) => 152 - y * 118
  const sy = (v: number) => 94 - v * 64

  return (
    <DiagramCard
      code="SC-4"
      title="MLP hidden representation & RBF Gaussian interpolation"
      subtitle="XOR ReLU map · 7 RBF centres"
      caption="Left: the 2-2-1 ReLU hidden layer maps (0,1) and (1,0) to the same point (1,0), making XOR linearly separable. Right: 7 local Gaussian basis functions combine linearly to fit sin(2πx)."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Hidden space h = ReLU(xW + c) for XOR</p>
          <svg viewBox="0 0 284 178" className="mt-2 w-full" role="img" aria-label="Hidden layer maps (0,1) and (1,0) to (1,0) separated by dashed line from (0,0) and (2,1)">
            <rect x={36} y={24} width={220} height={128} fill="#ffffff" stroke="#e7ddd7" />
            <line x1={82} y1={146} x2={246} y2={76} stroke="#1d4e89" strokeWidth={2} strokeDasharray="5 4" />
            <circle cx={60} cy={136} r={6} fill="#ffffff" stroke="#800000" strokeWidth={2} />
            <text x={60} y={124} textAnchor="middle" fontSize="9" fill="#57534e">(0,0) → 0</text>
            <circle cx={230} cy={46} r={6} fill="#ffffff" stroke="#800000" strokeWidth={2} />
            <text x={210} y={38} textAnchor="middle" fontSize="9" fill="#57534e">(2,1) → 0</text>
            <circle cx={145} cy={136} r={6.5} fill="#800000" />
            <text x={145} y={122} textAnchor="middle" fontSize="9" fontWeight="600" fill="#800000">(0,1) &amp; (1,0) → (1,0)</text>
            <text x={146} y={168} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">h₁</text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">7 Gaussian RBF units &amp; sine fit</p>
          <svg viewBox="0 0 284 178" className="mt-2 w-full" role="img" aria-label="Seven overlapping Gaussian curves and sine wave fit">
            {centres.map((c, ci) => (
              <polyline
                key={ci}
                fill="none"
                stroke="#a45a4d"
                strokeOpacity={0.45}
                strokeWidth={1.3}
                points={xs.map((x) => `${rx(x)},${ry(Math.exp(-((x - c) ** 2) / (2 * 0.12 ** 2)))}`).join(' ')}
              />
            ))}
            <polyline
              fill="none"
              stroke="#1d4e89"
              strokeWidth={2.2}
              points={xs.map((x) => `${rx(x)},${sy(Math.sin(2 * Math.PI * x))}`).join(' ')}
            />
            {centres.map((c) => (
              <circle key={c} cx={rx(c)} cy={sy(Math.sin(2 * Math.PI * c))} r={3.5} fill="#800000" />
            ))}
            <text x={151} y={170} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e">x ∈ [0, 1]</text>
          </svg>
        </div>
      </div>
    </DiagramCard>
  )
}

function Sc5Diagram() {
  const n = 7
  const gx = (i: number) => 28 + (i / (n - 1)) * 184
  const gy = (j: number) => 24 + (j / (n - 1)) * 136

  return (
    <DiagramCard
      code="SC-5"
      title="Self-Organizing Map: unfolded grid & U-matrix"
      subtitle="Topology preservation"
      caption="Left: an ordered SOM grid unfolds smoothly over the 2-D input distribution (unlike a tangled random start). Right: dark ridges in the U-matrix mark borders between clusters."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">Trained 7×7 map unfolded in input space</p>
          <svg viewBox="0 0 240 182" className="mt-2 w-full" role="img" aria-label="Ordered 7 by 7 SOM mesh grid unfolded without tangles">
            <rect x={12} y={10} width={216} height={162} rx={8} fill="#ffffff" stroke="#eadbd4" />
            {Array.from({ length: n }, (_, r) => (
              <polyline
                key={`r${r}`}
                fill="none"
                stroke="#800000"
                strokeWidth={1.4}
                points={Array.from({ length: n }, (__, c) => `${gx(c) + Math.sin(r) * 3},${gy(r) + Math.cos(c) * 3}`).join(' ')}
              />
            ))}
            {Array.from({ length: n }, (_, c) => (
              <polyline
                key={`c${c}`}
                fill="none"
                stroke="#800000"
                strokeWidth={1.4}
                points={Array.from({ length: n }, (__, r) => `${gx(c) + Math.sin(r) * 3},${gy(r) + Math.cos(c) * 3}`).join(' ')}
              />
            ))}
            {Array.from({ length: n }, (_, r) =>
              Array.from({ length: n }, (__, c) => (
                <circle key={`${r}-${c}`} cx={gx(c) + Math.sin(r) * 3} cy={gy(r) + Math.cos(c) * 3} r={2.6} fill="#800000" />
              ))
            )}
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">U-matrix concept (valleys = clusters, ridges = borders)</p>
          <div className="mx-auto mt-3 grid max-w-[190px] grid-cols-6 overflow-hidden rounded-lg border border-stone-300">
            {[
              0, 0, 1, 3, 0, 0,
              0, 0, 1, 3, 0, 0,
              1, 1, 2, 3, 1, 0,
              3, 3, 3, 2, 2, 1,
              0, 0, 2, 1, 0, 0,
              0, 0, 2, 1, 0, 0,
            ].map((val, idx) => (
              <div
                key={idx}
                className="aspect-square"
                style={{
                  backgroundColor:
                    val === 0 ? '#f7ebe6' : val === 1 ? '#e2b5a8' : val === 2 ? '#a45a4d' : '#58111a',
                }}
              />
            ))}
          </div>
          <p className="mt-2 text-center text-[11px] text-slate-500">
            Light = small weight distance (cluster) · Dark = large distance (border)
          </p>
        </div>
      </div>
    </DiagramCard>
  )
}

function Sc6Diagram() {
  const xPat = [
    1, 0, 0, 0, 1,
    0, 1, 0, 1, 0,
    0, 0, 1, 0, 0,
    0, 1, 0, 1, 0,
    1, 0, 0, 0, 1,
  ]
  const noisyPat = [
    1, 0, 1, 0, 1,
    0, 0, 0, 1, 0,
    0, 1, 1, 0, 0,
    0, 1, 0, 0, 1,
    1, 0, 0, 0, 1,
  ]

  return (
    <DiagramCard
      code="SC-6"
      title="DHN & BAM architectures and associative pattern recall"
      subtitle="Auto- vs Hetero-associative"
      caption="Top: DHN connects all N neurons symmetrically (w_ii = 0), while BAM passes signals forward through M and backward through Mᵀ. Bottom: a noisy 5×5 input converges to the stored X pattern as energy drops."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">DHN: 1 layer, all-to-all (w_ij = w_ji)</p>
          <svg viewBox="0 0 220 140" className="mx-auto mt-2 w-full max-w-[220px]" role="img" aria-label="4-node complete symmetric Hopfield network">
            {[
              [55, 32, 165, 32], [55, 32, 55, 108], [55, 32, 165, 108],
              [165, 32, 55, 108], [165, 32, 165, 108], [55, 108, 165, 108],
            ].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#a45a4d" strokeWidth={1.6} />
            ))}
            {[[55, 32, '1'], [165, 32, '2'], [55, 108, '3'], [165, 108, '4']].map(([x, y, lbl]) => (
              <g key={String(lbl)}>
                <circle cx={Number(x)} cy={Number(y)} r={14} fill="#ffffff" stroke="#800000" strokeWidth={2.2} />
                <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#800000">{lbl}</text>
              </g>
            ))}
          </svg>
        </div>

        <div className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
          <p className="text-xs font-semibold text-[#29211f]">BAM: 2 layers (M forward, Mᵀ back)</p>
          <svg viewBox="0 0 240 140" className="mx-auto mt-2 w-full max-w-[240px]" role="img" aria-label="Two-layer BAM with F_A connected to F_B via matrix M">
            {[26, 56, 86, 116].map((y1) =>
              [40, 72, 104].map((y2) => (
                <line key={`${y1}-${y2}`} x1={62} y1={y1} x2={178} y2={y2} stroke="#a45a4d" strokeOpacity={0.6} strokeWidth={1.2} />
              ))
            )}
            {[26, 56, 86, 116].map((y) => (
              <circle key={`a${y}`} cx={62} cy={y} r={9} fill="#ffffff" stroke="#800000" strokeWidth={2} />
            ))}
            {[40, 72, 104].map((y) => (
              <circle key={`b${y}`} cx={178} cy={y} r={9} fill="#ffffff" stroke="#1d4e89" strokeWidth={2} />
            ))}
            <text x={62} y={136} textAnchor="middle" fontSize="10" fontWeight="600" fill="#800000">F_A (n)</text>
            <text x={178} y={136} textAnchor="middle" fontSize="10" fontWeight="600" fill="#1d4e89">F_B (p)</text>
            <text x={120} y={18} textAnchor="middle" fontSize="10" fontWeight="700" fill="#57534e">M ⇄ Mᵀ</text>
          </svg>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Stored (X)', pat: xPat },
          { label: 'Noisy input', pat: noisyPat },
          { label: 'Recalled', pat: xPat },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-3 text-center">
            <p className="mb-2 text-xs font-semibold text-[#29211f]">{item.label}</p>
            <div className="mx-auto grid w-24 grid-cols-5 overflow-hidden rounded border border-stone-300">
              {item.pat.map((v, i) => (
                <div key={i} className={`aspect-square ${v ? 'bg-[#29211f]' : 'bg-white'}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </DiagramCard>
  )
}

export function ScTheoryDiagram({ code }: { code: string }) {
  switch (code) {
    case 'SC-1':
      return <Sc1Diagram />
    case 'SC-2':
      return <Sc2Diagram />
    case 'SC-3':
      return <Sc3Diagram />
    case 'SC-4':
      return <Sc4Diagram />
    case 'SC-5':
      return <Sc5Diagram />
    case 'SC-6':
      return <Sc6Diagram />
    default:
      return null
  }
}
