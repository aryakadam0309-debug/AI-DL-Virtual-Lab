'use client'

import React from 'react'

function FigBox({
  fig,
  caption,
  children,
}: {
  fig: string
  caption: string
  children: React.ReactNode
}) {
  return (
    <figure className="my-5 rounded-xl border border-[#eadbd4] bg-[#fffaf7] p-4">
      <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#800000]">
        {fig}
      </div>
      <div className="overflow-x-auto">{children}</div>
      <figcaption className="mt-2.5 text-xs leading-5 text-slate-600">
        {caption}
      </figcaption>
    </figure>
  )
}

export function DlFigure({ id }: { id: string }) {
  switch (id) {
    /* --------------------------------- DL-1 --------------------------------- */
    case 'dl1-fig1': {
      const x = (it: number) => 46 + (it / 100) * 430
      const y = (lr: number) => 145 - (lr / 0.11) * 120
      return (
        <FigBox
          fig="Figure 1.1"
          caption="Common learning-rate schedules plotted against iteration number (illustrative values)."
        >
          <svg viewBox="0 0 510 175" className="w-full" role="img" aria-label="Learning rate schedules">
            <line x1={46} y1={145} x2={476} y2={145} stroke="#94a3b8" strokeWidth={1.2} />
            <line x1={46} y1={20} x2={46} y2={145} stroke="#94a3b8" strokeWidth={1.2} />
            {[0, 20, 40, 60, 80, 100].map((it) => (
              <g key={it}>
                <line x1={x(it)} y1={20} x2={x(it)} y2={145} stroke="#e7e5e4" strokeDasharray="3 3" />
                <text x={x(it)} y={159} textAnchor="middle" fontSize="9.5" fill="#64748b">{it}</text>
              </g>
            ))}
            {[0, 0.02, 0.04, 0.06, 0.08, 0.10].map((lr) => (
              <g key={lr}>
                <line x1={46} y1={y(lr)} x2={476} y2={y(lr)} stroke="#e7e5e4" strokeDasharray="3 3" />
                <text x={40} y={y(lr) + 3} textAnchor="end" fontSize="9" fill="#64748b">{lr.toFixed(2)}</text>
              </g>
            ))}
            <line x1={x(0)} y1={y(0.1)} x2={x(100)} y2={y(0.1)} stroke="#475569" strokeWidth={2} />
            <polyline fill="none" stroke="#800000" strokeWidth={2.2} points={`${x(0)},${y(0.1)} ${x(80)},${y(0.002)} ${x(100)},${y(0.002)}`} />
            <polyline
              fill="none"
              stroke="#1d4e89"
              strokeWidth={2}
              points={`${x(0)},${y(0.1)} ${x(25)},${y(0.1)} ${x(25)},${y(0.05)} ${x(50)},${y(0.05)} ${x(50)},${y(0.025)} ${x(75)},${y(0.025)} ${x(75)},${y(0.0125)} ${x(100)},${y(0.0125)}`}
            />
            <polyline
              fill="none"
              stroke="#2d6a4f"
              strokeWidth={2}
              points={Array.from({ length: 21 }, (_, i) => {
                const it = i * 5
                return `${x(it)},${y(0.1 / (1 + 0.05 * it))}`
              }).join(' ')}
            />
            <g transform="translate(300 30)">
              <rect x={0} y={0} width={168} height={60} rx={6} fill="#ffffff" stroke="#eadbd4" />
              <line x1={8} x2={22} y1={13} y2={13} stroke="#475569" strokeWidth={2} /><text x={28} y={16} fontSize="8.8" fill="#1f2937">Constant</text>
              <line x1={8} x2={22} y1={26} y2={26} stroke="#800000" strokeWidth={2} /><text x={28} y={29} fontSize="8.8" fill="#1f2937">Linear decay to 1%</text>
              <line x1={8} x2={22} y1={39} y2={39} stroke="#1d4e89" strokeWidth={2} /><text x={28} y={42} fontSize="8.8" fill="#1f2937">Step decay (÷2 every 25)</text>
              <line x1={8} x2={22} y1={52} y2={52} stroke="#2d6a4f" strokeWidth={2} /><text x={28} y={55} fontSize="8.8" fill="#1f2937">1/t-style decay</text>
            </g>
            <text x={260} y={171} textAnchor="middle" fontSize="9.5" fill="#475569">Iteration</text>
          </svg>
        </FigBox>
      )
    }

    case 'dl1-fig2': {
      const lx = (step: number) => 48 + (step / 50) * 195
      const ly = (logCost: number) => 145 - ((logCost + 8) / 10) * 120
      return (
        <FigBox
          fig="Figure 1.2"
          caption="Optimizers on f = ½(x² + 20y²): SGD zig-zags across the narrow canyon while Momentum, Nesterov, RMSProp and Adam descend much faster."
        >
          <svg viewBox="0 0 530 175" className="w-full" role="img" aria-label="Optimizer paths and cost per step">
            {/* Left: Canyon contours */}
            <rect x={22} y={20} width={220} height={125} fill="#ffffff" stroke="#cbd5e1" rx={6} />
            <ellipse cx={185} cy={82} rx={95} ry={46} fill="none" stroke="#e2e8f0" strokeWidth={1.2} />
            <ellipse cx={185} cy={82} rx={62} ry={28} fill="none" stroke="#e2e8f0" strokeWidth={1.2} />
            <ellipse cx={185} cy={82} rx={30} ry={12} fill="none" stroke="#e2e8f0" strokeWidth={1.2} />
            <polyline fill="none" stroke="#64748b" strokeWidth={1.6} points="50,46 68,116 86,52 104,110 122,58 140,104 158,64 185,82" />
            <polyline fill="none" stroke="#1d4e89" strokeWidth={2} points="50,46 82,92 118,76 156,84 185,82" />
            <polyline fill="none" stroke="#800000" strokeWidth={2} points="50,46 72,56 104,68 146,78 185,82" />
            <circle cx={185} cy={82} r={4} fill="#15803d" />
            <text x={132} y={160} textAnchor="middle" fontSize="9.5" fill="#475569">Paths on f = ½(x² + 20y²)</text>

            {/* Right: Cost per step (log scale) */}
            <g transform="translate(245 0)">
              <line x1={48} y1={20} x2={48} y2={145} stroke="#94a3b8" strokeWidth={1.2} />
              <line x1={48} y1={145} x2={245} y2={145} stroke="#94a3b8" strokeWidth={1.2} />
              {[0, 10, 20, 30, 40, 50].map((s) => (
                <text key={s} x={lx(s)} y={158} textAnchor="middle" fontSize="9" fill="#64748b">{s}</text>
              ))}
              {[-8, -4, 0, 2].map((lc) => (
                <g key={lc}>
                  <line x1={48} y1={ly(lc)} x2={245} y2={ly(lc)} stroke="#e7e5e4" strokeDasharray="3 3" />
                  <text x={42} y={ly(lc) + 3} textAnchor="end" fontSize="8.5" fill="#64748b">10^{lc}</text>
                </g>
              ))}
              <polyline fill="none" stroke="#64748b" strokeWidth={1.8} points="48,38 90,46 130,52 170,58 210,64 243,68" />
              <polyline fill="none" stroke="#1d4e89" strokeWidth={2} points="48,38 90,62 130,86 170,108 210,126 243,140" />
              <polyline fill="none" stroke="#800000" strokeWidth={2} points="48,38 90,54 130,72 170,84 210,92 243,96" />
              <text x={146} y={171} textAnchor="middle" fontSize="9.5" fill="#475569">Step (log₁₀ cost)</text>
            </g>
          </svg>
        </FigBox>
      )
    }

    /* --------------------------------- DL-2 --------------------------------- */
    case 'dl2-fig1': {
      return (
        <FigBox
          fig="Figure 2.1"
          caption="Polynomials of degree 1, 2 and 9 fitted to the same 10 noisy points: degree 1 underfits, degree 2 fits well, and degree 9 overfits wildly between points."
        >
          <svg viewBox="0 0 540 165" className="w-full" role="img" aria-label="Underfit, good fit, overfit">
            {[
              { title: 'Underfit (degree 1)', sub: 'train 0.078 | test 0.10', x0: 15, path: 'M 25 118 L 155 34' },
              { title: 'Good fit (degree 2)', sub: 'train 0.003 | test 0.01', x0: 190, path: 'M 200 120 Q 265 20 330 116' },
              { title: 'Overfit (degree 9)', sub: 'train 0.000 | test 1.49', x0: 365, path: 'M 375 120 C 392 128, 405 60, 420 96 C 435 130, 445 20, 460 54 C 475 88, 490 25, 505 115' },
            ].map((p) => (
              <g key={p.title}>
                <rect x={p.x0} y={24} width={150} height={112} rx={6} fill="#ffffff" stroke="#cbd5e1" />
                <text x={p.x0 + 75} y={16} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1f2937">{p.title}</text>
                <path d={p.path} fill="none" stroke="#1d4e89" strokeWidth={2.2} />
                {[0.15, 0.3, 0.45, 0.65, 0.85].map((t, i) => (
                  <circle
                    key={i}
                    cx={p.x0 + 18 + t * 115}
                    cy={115 - Math.sin(t * Math.PI) * 72 + (i % 2 === 0 ? 5 : -6)}
                    r={3}
                    fill="#800000"
                  />
                ))}
                <text x={p.x0 + 75} y={152} textAnchor="middle" fontSize="8.8" fill="#475569">{p.sub}</text>
              </g>
            ))}
          </svg>
        </FigBox>
      )
    }

    case 'dl2-fig2': {
      return (
        <FigBox
          fig="Figure 2.2"
          caption="Left: classic U-shaped test-error curve (bias-variance trade-off). Right: training and validation loss with early stopping at the minimum validation loss."
        >
          <svg viewBox="0 0 540 165" className="w-full" role="img" aria-label="Bias-variance trade-off and early stopping">
            {/* Left: U-curve */}
            <g>
              <line x1={40} y1={24} x2={40} y2={136} stroke="#94a3b8" />
              <line x1={40} y1={136} x2={245} y2={136} stroke="#94a3b8" />
              <line x1={142} y1={24} x2={142} y2={136} stroke="#64748b" strokeDasharray="4 3" />
              <path d="M 48 34 Q 115 110 238 126" fill="none" stroke="#1d4e89" strokeWidth={2.2} />
              <path d="M 48 28 Q 138 130 238 52" fill="none" stroke="#800000" strokeWidth={2.4} />
              <text x={92} y={34} textAnchor="middle" fontSize="9" fill="#475569">underfitting</text>
              <text x={192} y={34} textAnchor="middle" fontSize="9" fill="#475569">overfitting</text>
              <text x={142} y={152} textAnchor="middle" fontSize="9.5" fill="#475569">Model capacity</text>
            </g>

            {/* Right: Early stopping */}
            <g transform="translate(275 0)">
              <line x1={40} y1={24} x2={40} y2={136} stroke="#94a3b8" />
              <line x1={40} y1={136} x2={245} y2={136} stroke="#94a3b8" />
              <line x1={148} y1={24} x2={148} y2={136} stroke="#64748b" strokeDasharray="4 3" />
              <path d="M 48 34 Q 120 108 238 128" fill="none" stroke="#1d4e89" strokeWidth={2.2} />
              <path d="M 48 32 Q 140 112 238 66" fill="none" stroke="#800000" strokeWidth={2.4} />
              <circle cx={148} cy={84} r={4} fill="#800000" />
              <text x={148} y={64} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#800000">early stop</text>
              <text x={142} y={152} textAnchor="middle" fontSize="9.5" fill="#475569">Epoch</text>
            </g>
          </svg>
        </FigBox>
      )
    }

    case 'dl2-fig3': {
      return (
        <FigBox
          fig="Figure 2.3"
          caption="How L1 and L2 change a weight (with H = 1, λ = 0.5): L1 sets small weights in [−0.5, 0.5] to exactly zero; L2 shrinks all weights proportionally."
        >
          <svg viewBox="0 0 380 165" className="w-full max-w-md" role="img" aria-label="L1 vs L2 shrinkage">
            <line x1={45} y1={84} x2={345} y2={84} stroke="#cbd5e1" />
            <line x1={195} y1={18} x2={195} y2={148} stroke="#cbd5e1" />
            <line x1={55} y1={142} x2={335} y2={26} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1.5} />
            <line x1={55} y1={124} x2={335} y2={44} stroke="#1d4e89" strokeWidth={2} />
            <polyline fill="none" stroke="#800000" strokeWidth={2.4} points="55,134 155,84 235,84 335,34" />
            <text x={215} y={76} fontSize="9" fontWeight="700" fill="#800000">L1 = 0 here</text>
            <text x={195} y={160} textAnchor="middle" fontSize="9.5" fill="#475569">Unregularised optimum w*</text>
          </svg>
        </FigBox>
      )
    }

    /* --------------------------------- DL-3 --------------------------------- */
    case 'dl3-fig1': {
      return (
        <FigBox
          fig="Figure 3.1"
          caption="Structure of an undercomplete autoencoder: the encoder squeezes the input x into a narrow bottleneck code h and the decoder rebuilds r."
        >
          <svg viewBox="0 0 540 120" className="w-full" role="img" aria-label="Undercomplete autoencoder architecture">
            <rect x={16} y={30} width={86} height={58} rx={8} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />
            <text x={59} y={55} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1f2937">Input x</text>
            <text x={59} y={71} textAnchor="middle" fontSize="9" fill="#64748b">(d numbers)</text>

            <polygon points="116,20 198,38 198,80 116,98" fill="#fff7f2" stroke="#800000" strokeWidth={1.8} />
            <text x={157} y={56} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#800000">Encoder</text>
            <text x={157} y={70} textAnchor="middle" fontSize="8.5" fill="#475569">h = s(Wx+b)</text>

            <rect x={214} y={36} width={112} height={46} rx={8} fill="#f7ebe6" stroke="#800000" strokeWidth={2} />
            <text x={270} y={56} textAnchor="middle" fontSize="10" fontWeight="700" fill="#800000">Code h (bottleneck)</text>
            <text x={270} y={71} textAnchor="middle" fontSize="8.8" fill="#475569">d′ &lt; d numbers</text>

            <polygon points="342,38 424,20 424,98 342,80" fill="#fff7f2" stroke="#800000" strokeWidth={1.8} />
            <text x={383} y={56} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#800000">Decoder</text>
            <text x={383} y={70} textAnchor="middle" fontSize="8.5" fill="#475569">r = s(W′h+b′)</text>

            <rect x={438} y={30} width={88} height={58} rx={8} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />
            <text x={482} y={54} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1f2937">Output r</text>
            <text x={482} y={70} textAnchor="middle" fontSize="8.8" fill="#800000">Loss = ‖x−r‖²</text>
          </svg>
        </FigBox>
      )
    }

    case 'dl3-fig2': {
      return (
        <FigBox
          fig="Figure 3.2"
          caption="Left: 1-D linear autoencoder (same subspace as PCA) fitted to normal data; unusual points lie far off the line. Right: reconstruction error separates unusual samples."
        >
          <svg viewBox="0 0 530 165" className="w-full" role="img" aria-label="Autoencoder subspace and anomaly error separation">
            <rect x={24} y={20} width={220} height={122} rx={6} fill="#ffffff" stroke="#cbd5e1" />
            <line x1={38} y1={128} x2={228} y2={34} stroke="#64748b" strokeDasharray="4 3" strokeWidth={1.6} />
            {[
              [55, 118], [72, 108], [90, 100], [108, 92], [126, 82], [144, 74], [162, 65], [180, 56], [198, 48],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={3} fill="#1d4e89" />
            ))}
            {[
              [82, 54], [108, 42], [156, 38], [195, 108],
            ].map(([cx, cy], i) => (
              <text key={i} x={cx} y={cy} fontSize="11" fontWeight="700" fill="#800000">×</text>
            ))}
            <text x={134} y={158} textAnchor="middle" fontSize="9.5" fill="#475569">Normal (blue) vs Unusual (×)</text>

            <g transform="translate(270 0)">
              <line x1={36} y1={142} x2={240} y2={142} stroke="#94a3b8" />
              <line x1={36} y1={22} x2={36} y2={142} stroke="#94a3b8" />
              {[18, 45, 76, 88, 62, 34, 14].map((h, i) => (
                <rect key={i} x={52 + i * 16} y={142 - h} width={13} height={h} fill="#1d4e89" />
              ))}
              <line x1={174} y1={22} x2={174} y2={142} stroke="#475569" strokeDasharray="4 3" />
              {[12, 18, 10].map((h, i) => (
                <rect key={i} x={184 + i * 16} y={142 - h} width={13} height={h} fill="#800000" />
              ))}
              <text x={174} y={32} textAnchor="middle" fontSize="8.5" fill="#475569">threshold</text>
              <text x={138} y={158} textAnchor="middle" fontSize="9.5" fill="#475569">Reconstruction error (log scale)</text>
            </g>
          </svg>
        </FigBox>
      )
    }

    /* --------------------------------- DL-4 --------------------------------- */
    case 'dl4-fig1': {
      const boxes = ['Input\n224×224×3', 'Conv\n+ ReLU', 'Max\npool', 'Conv\n+ ReLU', 'Max\npool', 'Flatten', 'Fully\nconnected', 'Softmax']
      return (
        <FigBox
          fig="Figure 4.1"
          caption="A basic CNN classifier: feature extraction (convolution → detector → pooling) followed by the classification head."
        >
          <svg viewBox="0 0 600 95" className="w-full" role="img" aria-label="CNN classifier pipeline">
            {boxes.map((label, i) => {
              const bx = 8 + i * 74
              const isHead = i >= 5
              return (
                <g key={i}>
                  <rect x={bx} y={24} width={62} height={46} rx={7} fill="#ffffff" stroke={isHead ? '#800000' : '#1d4e89'} strokeWidth={1.6} />
                  {label.split('\n').map((line, li) => (
                    <text key={li} x={bx + 31} y={44 + li * 13} textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#1f2937">
                      {line}
                    </text>
                  ))}
                  {i < boxes.length - 1 && (
                    <text x={bx + 68} y={50} textAnchor="middle" fontSize="11" fill="#64748b">→</text>
                  )}
                </g>
              )
            })}
          </svg>
        </FigBox>
      )
    }

    case 'dl4-fig2': {
      return (
        <FigBox
          fig="Figure 4.2"
          caption="Worked example step by step: the vertical edge gives a strong response (2) in the middle column of the 3×3 feature map."
        >
          <svg viewBox="0 0 540 130" className="w-full" role="img" aria-label="4x4 input, 2x2 kernel, 3x3 feature map, 2x2 max pool">
            <text x={60} y={16} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">Input 4×4</text>
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const v = c < 2 ? 0 : 1
                return (
                  <g key={`i-${r}-${c}`}>
                    <rect x={20 + c * 20} y={24 + r * 20} width={20} height={20} fill={v ? '#1e293b' : '#ffffff'} stroke="#cbd5e1" />
                    <text x={30 + c * 20} y={38 + r * 20} textAnchor="middle" fontSize="9" fill={v ? '#ffffff' : '#1f2937'}>{v}</text>
                  </g>
                )
              })
            )}

            <text x={175} y={36} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">Kernel 2×2</text>
            {[[-1, 1], [-1, 1]].map((row, r) =>
              row.map((v, c) => (
                <g key={`k-${r}-${c}`}>
                  <rect x={155 + c * 22} y={44 + r * 22} width={22} height={22} fill={v < 0 ? '#1d4e89' : '#800000'} stroke="#ffffff" />
                  <text x={166 + c * 22} y={59 + r * 22} textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">{v}</text>
                </g>
              ))
            )}

            <text x={295} y={22} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">Feature map 3×3</text>
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => {
                const v = c === 1 ? 2 : 0
                return (
                  <g key={`f-${r}-${c}`}>
                    <rect x={262 + c * 22} y={32 + r * 22} width={22} height={22} fill={v ? '#800000' : '#ffffff'} stroke="#cbd5e1" />
                    <text x={273 + c * 22} y={47 + r * 22} textAnchor="middle" fontSize="9" fontWeight="700" fill={v ? '#ffffff' : '#1f2937'}>{v}</text>
                  </g>
                )
              })
            )}

            <text x={445} y={36} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">Max pool 2×2</text>
            {[0, 1].map((r) =>
              [0, 1].map((c) => (
                <g key={`p-${r}-${c}`}>
                  <rect x={423 + c * 22} y={44 + r * 22} width={22} height={22} fill="#800000" stroke="#ffffff" />
                  <text x={434 + c * 22} y={59 + r * 22} textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">2</text>
                </g>
              ))
            )}
          </svg>
        </FigBox>
      )
    }

    /* --------------------------------- DL-5 --------------------------------- */
    case 'dl5-fig1': {
      return (
        <FigBox
          fig="Figure 5.1"
          caption="Softmax turns logits [2.0, 1.0, 0.1] into probabilities [0.659, 0.242, 0.099] summing to 1."
        >
          <svg viewBox="0 0 500 155" className="w-full" role="img" aria-label="Logits vs Softmax probabilities">
            <g>
              <line x1={38} y1={130} x2={220} y2={130} stroke="#94a3b8" />
              <line x1={38} y1={24} x2={38} y2={130} stroke="#94a3b8" />
              <text x={129} y={16} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1f2937">Logits z</text>
              {[
                { label: 'Class 1', val: 2.0, x: 56 },
                { label: 'Class 2', val: 1.0, x: 112 },
                { label: 'Class 3', val: 0.1, x: 168 },
              ].map((b) => {
                const h = (b.val / 2.2) * 98
                return (
                  <g key={b.label}>
                    <rect x={b.x} y={130 - h} width={36} height={h} fill="#1d4e89" rx={3} />
                    <text x={b.x + 18} y={125 - h} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1f2937">{b.val.toFixed(1)}</text>
                    <text x={b.x + 18} y={145} textAnchor="middle" fontSize="9" fill="#475569">{b.label}</text>
                  </g>
                )
              })}
            </g>
            <g transform="translate(250 0)">
              <line x1={38} y1={130} x2={220} y2={130} stroke="#94a3b8" />
              <line x1={38} y1={24} x2={38} y2={130} stroke="#94a3b8" />
              <text x={129} y={16} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1f2937">Softmax probabilities (sum = 1)</text>
              {[
                { label: 'Class 1', val: 0.659, x: 56 },
                { label: 'Class 2', val: 0.242, x: 112 },
                { label: 'Class 3', val: 0.099, x: 168 },
              ].map((b) => {
                const h = (b.val / 0.8) * 98
                return (
                  <g key={b.label}>
                    <rect x={b.x} y={130 - h} width={36} height={h} fill="#800000" rx={3} />
                    <text x={b.x + 18} y={125 - h} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1f2937">{b.val.toFixed(3)}</text>
                    <text x={b.x + 18} y={145} textAnchor="middle" fontSize="9" fill="#475569">{b.label}</text>
                  </g>
                )
              })}
            </g>
          </svg>
        </FigBox>
      )
    }

    case 'dl5-fig2': {
      const px = (p: number) => 46 + p * 280
      const py = (loss: number) => 138 - (Math.min(loss, 4) / 4) * 114
      const pts = [0.02, 0.05, 0.1, 0.18, 0.242, 0.35, 0.5, 0.659, 0.85, 1.0]
        .map((p) => `${px(p).toFixed(1)},${py(-Math.log(p)).toFixed(1)}`)
        .join(' ')
      return (
        <FigBox
          fig="Figure 5.2"
          caption="Cross-entropy loss −ln p falls to 0 as true-class probability p approaches 1, and grows steeply when p is small."
        >
          <svg viewBox="0 0 360 165" className="w-full max-w-md" role="img" aria-label="Cross-entropy loss curve">
            <line x1={46} y1={138} x2={336} y2={138} stroke="#94a3b8" />
            <line x1={46} y1={20} x2={46} y2={138} stroke="#94a3b8" />
            <polyline fill="none" stroke="#800000" strokeWidth={2.4} points={pts} />
            <circle cx={px(0.242)} cy={py(1.419)} r={4} fill="#1d4e89" />
            <text x={px(0.242) + 8} y={py(1.419) - 4} fontSize="8.8" fill="#1d4e89">p=0.242 → 1.419</text>
            <circle cx={px(0.659)} cy={py(0.417)} r={4} fill="#1d4e89" />
            <text x={px(0.659) + 6} y={py(0.417) - 6} fontSize="8.8" fill="#1d4e89">p=0.659 → 0.417</text>
            <text x={190} y={155} textAnchor="middle" fontSize="9.5" fill="#475569">Probability given to true class</text>
          </svg>
        </FigBox>
      )
    }

    case 'dl5-fig3': {
      return (
        <FigBox
          fig="Figure 5.3"
          caption="Parameters (millions) and ImageNet single-model top-5 error (%) for milestone CNN architectures."
        >
          <svg viewBox="0 0 500 155" className="w-full" role="img" aria-label="AlexNet vs VGG parameters and top-5 error">
            <g>
              <line x1={38} y1={128} x2={220} y2={128} stroke="#94a3b8" />
              <line x1={38} y1={24} x2={38} y2={128} stroke="#94a3b8" />
              <text x={129} y={16} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1f2937">Parameters (millions)</text>
              {[
                { label: 'AlexNet', val: 60, x: 56, fill: '#1d4e89' },
                { label: 'VGG-16', val: 138, x: 112, fill: '#2d6a4f' },
                { label: 'VGG-19', val: 144, x: 168, fill: '#2d6a4f' },
              ].map((b) => {
                const h = (b.val / 160) * 95
                return (
                  <g key={b.label}>
                    <rect x={b.x} y={128 - h} width={36} height={h} fill={b.fill} rx={3} />
                    <text x={b.x + 18} y={123 - h} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1f2937">{b.val}</text>
                    <text x={b.x + 18} y={143} textAnchor="middle" fontSize="8.8" fill="#475569">{b.label}</text>
                  </g>
                )
              })}
            </g>
            <g transform="translate(250 0)">
              <line x1={38} y1={128} x2={220} y2={128} stroke="#94a3b8" />
              <line x1={38} y1={24} x2={38} y2={128} stroke="#94a3b8" />
              <text x={129} y={16} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1f2937">ImageNet top-5 error (%)</text>
              {[
                { label: 'AlexNet', val: 18.2, x: 74, fill: '#1d4e89' },
                { label: 'VGG (16/19)', val: 7.5, x: 150, fill: '#2d6a4f' },
              ].map((b) => {
                const h = (b.val / 21) * 95
                return (
                  <g key={b.label}>
                    <rect x={b.x} y={128 - h} width={44} height={h} fill={b.fill} rx={3} />
                    <text x={b.x + 22} y={123 - h} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1f2937">{b.val}%</text>
                    <text x={b.x + 22} y={143} textAnchor="middle" fontSize="8.8" fill="#475569">{b.label}</text>
                  </g>
                )
              })}
            </g>
          </svg>
        </FigBox>
      )
    }

    /* --------------------------------- DL-6 --------------------------------- */
    case 'dl6-fig1': {
      return (
        <FigBox
          fig="Figure 6.1"
          caption="Dimension-reduced Inception module: four parallel branches joined by channel concatenation."
        >
          <svg viewBox="0 0 500 155" className="w-full" role="img" aria-label="Inception module">
            <rect x={195} y={8} width={110} height={26} rx={6} fill="#ffffff" stroke="#64748b" />
            <text x={250} y={25} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">Previous layer</text>

            {[
              { x: 25, top: '1×1 conv', bot: null },
              { x: 140, top: '1×1 (reduce)', bot: '3×3 conv' },
              { x: 260, top: '1×1 (reduce)', bot: '5×5 conv' },
              { x: 380, top: '3×3 max pool', bot: '1×1 conv' },
            ].map((b, i) => (
              <g key={i}>
                <line x1={250} y1={34} x2={b.x + 48} y2={50} stroke="#64748b" />
                <rect x={b.x} y={50} width={96} height={24} rx={5} fill="#fff7f2" stroke="#800000" />
                <text x={b.x + 48} y={65} textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#800000">{b.top}</text>
                {b.bot && (
                  <>
                    <line x1={b.x + 48} y1={74} x2={b.x + 48} y2={88} stroke="#64748b" />
                    <rect x={b.x} y={88} width={96} height={24} rx={5} fill="#ffffff" stroke="#800000" />
                    <text x={b.x + 48} y={103} textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#1f2937">{b.bot}</text>
                  </>
                )}
                <line x1={b.x + 48} y1={b.bot ? 112 : 74} x2={250} y2={126} stroke="#64748b" />
              </g>
            ))}

            <rect x={140} y={126} width={220} height={24} rx={6} fill="#fef3c7" stroke="#d97706" />
            <text x={250} y={141} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400e">Concatenate along channel axis</text>
          </svg>
        </FigBox>
      )
    }

    case 'dl6-fig2': {
      return (
        <FigBox
          fig="Figure 6.2"
          caption="A residual block: the input x is added back to the convolution output F(x) through an identity skip connection."
        >
          <svg viewBox="0 0 360 155" className="w-full max-w-sm" role="img" aria-label="Residual block with skip connection">
            <rect x={125} y={120} width={100} height={24} rx={5} fill="#ffffff" stroke="#64748b" />
            <text x={175} y={136} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">Input x</text>

            <rect x={115} y={82} width={120} height={24} rx={5} fill="#fff7f2" stroke="#800000" />
            <text x={175} y={98} textAnchor="middle" fontSize="9" fontWeight="600" fill="#800000">Layer 1 (conv + ReLU)</text>

            <rect x={115} y={46} width={120} height={24} rx={5} fill="#fff7f2" stroke="#800000" />
            <text x={175} y={62} textAnchor="middle" fontSize="9" fontWeight="600" fill="#800000">Layer 2 (conv)</text>

            <rect x={145} y={10} width={60} height={24} rx={5} fill="#fef3c7" stroke="#d97706" />
            <text x={175} y={26} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400e">+ ReLU</text>

            <line x1={175} y1={120} x2={175} y2={106} stroke="#64748b" />
            <line x1={175} y1={82} x2={175} y2={70} stroke="#64748b" />
            <line x1={175} y1={46} x2={175} y2={34} stroke="#64748b" />

            <polyline fill="none" stroke="#1d4e89" strokeWidth={2} points="225,132 280,132 280,22 205,22" />
            <text x={288} y={80} fontSize="9" fontWeight="600" fill="#1d4e89">skip x</text>
          </svg>
        </FigBox>
      )
    }

    case 'dl6-fig3': {
      const lx = (l: number) => 46 + (l / 20) * 320
      const ly = (exp: number) => 136 - ((exp + 6) / 6.5) * 114
      return (
        <FigBox
          fig="Figure 6.3"
          caption="Gradient factor through 20 layers (log scale): plain stack (0.5²⁰ ≈ 10⁻⁶) vanishes while residual stack ((1+0.01)²⁰ ≈ 1.22) survives."
        >
          <svg viewBox="0 0 400 160" className="w-full max-w-md" role="img" aria-label="Plain vs residual gradient factor">
            <line x1={46} y1={136} x2={366} y2={136} stroke="#94a3b8" />
            <line x1={46} y1={18} x2={46} y2={136} stroke="#94a3b8" />
            <polyline
              fill="none"
              stroke="#2d6a4f"
              strokeWidth={2.2}
              points={Array.from({ length: 11 }, (_, i) => `${lx(i * 2)},${ly(Math.log10(Math.pow(1.01, i * 2)))}`).join(' ')}
            />
            <polyline
              fill="none"
              stroke="#800000"
              strokeWidth={2.2}
              points={Array.from({ length: 11 }, (_, i) => `${lx(i * 2)},${ly(Math.log10(Math.pow(0.5, i * 2)))}`).join(' ')}
            />
            <text x={280} y={40} fontSize="9" fontWeight="700" fill="#2d6a4f">Residual (1+0.01)ⁿ</text>
            <text x={230} y={118} fontSize="9" fontWeight="700" fill="#800000">Plain (0.5)ⁿ</text>
            <text x={206} y={152} textAnchor="middle" fontSize="9.5" fill="#475569">Layers (0 to 20)</text>
          </svg>
        </FigBox>
      )
    }

    case 'dl6-fig4': {
      return (
        <FigBox
          fig="Figure 6.4"
          caption="An Inception-ResNet block: Inception branches → Concatenate → 1×1 linear expansion → add identity shortcut → ReLU."
        >
          <svg viewBox="0 0 500 130" className="w-full" role="img" aria-label="Inception-ResNet block">
            <rect x={175} y={8} width={110} height={22} rx={5} fill="#ffffff" stroke="#64748b" />
            <text x={230} y={23} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">Input x</text>

            <rect x={45} y={42} width={105} height={22} rx={5} fill="#fff7f2" stroke="#800000" />
            <text x={97} y={56} textAnchor="middle" fontSize="8.5" fill="#800000">1×1 (32)</text>

            <rect x={170} y={42} width={120} height={22} rx={5} fill="#fff7f2" stroke="#800000" />
            <text x={230} y={56} textAnchor="middle" fontSize="8.5" fill="#800000">1×1 → 3×3</text>

            <rect x={310} y={42} width={120} height={22} rx={5} fill="#fff7f2" stroke="#800000" />
            <text x={370} y={56} textAnchor="middle" fontSize="8.5" fill="#800000">1×1 → 3×3 → 3×3</text>

            <rect x={115} y={74} width={230} height={20} rx={5} fill="#fef3c7" stroke="#d97706" />
            <text x={230} y={87} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#92400e">Concat → 1×1 linear conv</text>

            <rect x={165} y={102} width={130} height={22} rx={5} fill="#fef3c7" stroke="#d97706" />
            <text x={230} y={116} textAnchor="middle" fontSize="9" fontWeight="700" fill="#92400e">+ x, then ReLU</text>

            <polyline fill="none" stroke="#1d4e89" strokeWidth={2} points="285,19 462,19 462,113 295,113" />
            <text x={468} y={68} fontSize="8.8" fontWeight="600" fill="#1d4e89">shortcut</text>
          </svg>
        </FigBox>
      )
    }

    case 'dl6-fig5': {
      return (
        <FigBox
          fig="Figure 6.5"
          caption="Single-crop top-5 error (%) on ILSVRC validation set: Inception-ResNet-v2 reaches 4.9%."
        >
          <svg viewBox="0 0 420 140" className="w-full max-w-md" role="img" aria-label="Inception-ResNet top-5 error chart">
            <line x1={42} y1={115} x2={395} y2={115} stroke="#94a3b8" />
            <line x1={42} y1={18} x2={42} y2={115} stroke="#94a3b8" />
            {[
              { label: 'Inc-v3', val: 5.6, x: 65, fill: '#1d4e89' },
              { label: 'Inc-Res-v1', val: 5.5, x: 145, fill: '#1d4e89' },
              { label: 'Inc-v4', val: 5.0, x: 225, fill: '#2d6a4f' },
              { label: 'Inc-Res-v2', val: 4.9, x: 305, fill: '#2d6a4f' },
            ].map((b) => {
              const h = (b.val / 6.5) * 90
              return (
                <g key={b.label}>
                  <rect x={b.x} y={115 - h} width={52} height={h} fill={b.fill} rx={3} />
                  <text x={b.x + 26} y={110 - h} textAnchor="middle" fontSize="9" fontWeight="700" fill="#1f2937">{b.val}%</text>
                  <text x={b.x + 26} y={130} textAnchor="middle" fontSize="8.8" fill="#475569">{b.label}</text>
                </g>
              )
            })}
          </svg>
        </FigBox>
      )
    }

    /* --------------------------------- DL-7 --------------------------------- */
    case 'dl7-fig1': {
      const steps = ['MatMul\nQKᵀ', 'Scale\n÷ √d_k', 'Mask\n(optional)', 'Softmax', 'MatMul\n× V']
      return (
        <FigBox
          fig="Figure 7.1"
          caption="Steps of scaled dot-product attention: Output = softmax(QKᵀ / √d_k) V."
        >
          <svg viewBox="0 0 500 90" className="w-full" role="img" aria-label="Scaled dot-product attention pipeline">
            {steps.map((s, i) => {
              const bx = 18 + i * 96
              const isSoft = s === 'Softmax'
              return (
                <g key={i}>
                  <rect x={bx} y={20} width={78} height={48} rx={8} fill={isSoft ? '#fff7f2' : '#ffffff'} stroke={isSoft ? '#800000' : '#1d4e89'} strokeWidth={1.6} />
                  {s.split('\n').map((line, li) => (
                    <text key={li} x={bx + 39} y={40 + li * 13} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">{line}</text>
                  ))}
                  {i < steps.length - 1 && (
                    <text x={bx + 87} y={48} textAnchor="middle" fontSize="12" fill="#64748b">→</text>
                  )}
                </g>
              )
            })}
          </svg>
        </FigBox>
      )
    }

    case 'dl7-fig2': {
      return (
        <FigBox
          fig="Figure 7.2"
          caption="Why scaling by 1/√d_k is needed: without scaling, the largest softmax weight approaches 1 as d_k grows, saturating gradients."
        >
          <svg viewBox="0 0 420 145" className="w-full max-w-md" role="img" aria-label="Effect of 1/sqrt(d_k) scaling">
            <line x1={42} y1={118} x2={395} y2={118} stroke="#94a3b8" />
            <line x1={42} y1={18} x2={42} y2={118} stroke="#94a3b8" />
            <line x1={42} y1={118 - 0.125 * 95} x2={395} y2={118 - 0.125 * 95} stroke="#64748b" strokeDasharray="4 3" />
            {[
              { label: 'd_k=4', no: 0.53, sc: 0.35, x: 64 },
              { label: 'd_k=16', no: 0.76, sc: 0.36, x: 148 },
              { label: 'd_k=64', no: 0.88, sc: 0.36, x: 232 },
              { label: 'd_k=256', no: 0.95, sc: 0.36, x: 316 },
            ].map((g) => (
              <g key={g.label}>
                <rect x={g.x} y={118 - g.no * 95} width={26} height={g.no * 95} fill="#800000" rx={2} />
                <rect x={g.x + 28} y={118 - g.sc * 95} width={26} height={g.sc * 95} fill="#2d6a4f" rx={2} />
                <text x={g.x + 27} y={133} textAnchor="middle" fontSize="9" fill="#475569">{g.label}</text>
              </g>
            ))}
          </svg>
        </FigBox>
      )
    }

    case 'dl7-fig3': {
      return (
        <FigBox
          fig="Figure 7.3"
          caption="Sinusoidal positional encoding (d_model = 64): low dimensions oscillate slowly across positions while high dimensions oscillate rapidly."
        >
          <svg viewBox="0 0 460 120" className="w-full max-w-lg" role="img" aria-label="Sinusoidal positional encoding heatmap">
            {Array.from({ length: 10 }, (_, r) =>
              Array.from({ length: 32 }, (_, c) => {
                const pos = r * 5
                const angle = pos / Math.pow(10000, (2 * Math.floor(c / 2)) / 64)
                const val = c % 2 === 0 ? Math.sin(angle) : Math.cos(angle)
                const fill = val >= 0 ? `rgba(128, 0, 0, ${0.15 + val * 0.85})` : `rgba(29, 78, 137, ${0.15 + Math.abs(val) * 0.85})`
                return <rect key={`${r}-${c}`} x={38 + c * 12} y={14 + r * 8} width={11.5} height={7.5} fill={fill} />
              })
            )}
            <text x={230} y={108} textAnchor="middle" fontSize="9.5" fill="#475569">Embedding dimension (0 → 64)</text>
          </svg>
        </FigBox>
      )
    }

    case 'dl7-fig4': {
      return (
        <FigBox
          fig="Figure 7.4"
          caption="Worked example (computed): raw scores [1, 0, 1], scaled by 1/√2 → [0.707, 0, 0.707], and softmax weights [0.401, 0.198, 0.401]."
        >
          <svg viewBox="0 0 510 135" className="w-full" role="img" aria-label="Attention worked example bars">
            {[
              { title: 'Raw Q·K', vals: [1.0, 0.0, 1.0], max: 1.2, fill: '#1d4e89', x0: 25 },
              { title: 'Scaled ÷√2', vals: [0.707, 0.0, 0.707], max: 0.9, fill: '#2d6a4f', x0: 190 },
              { title: 'Weights (softmax)', vals: [0.401, 0.198, 0.401], max: 0.5, fill: '#800000', x0: 355 },
            ].map((panel) => (
              <g key={panel.title}>
                <text x={panel.x0 + 68} y={16} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">{panel.title}</text>
                <line x1={panel.x0} y1={110} x2={panel.x0 + 135} y2={110} stroke="#94a3b8" />
                {panel.vals.map((v, i) => {
                  const h = (v / panel.max) * 76
                  const bx = panel.x0 + 12 + i * 42
                  return (
                    <g key={i}>
                      <rect x={bx} y={110 - h} width={28} height={h} fill={panel.fill} rx={2} />
                      <text x={bx + 14} y={105 - h} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1f2937">{v.toFixed(v === 1 || v === 0 ? 0 : 3)}</text>
                      <text x={bx + 14} y={124} textAnchor="middle" fontSize="8.8" fill="#475569">K{i + 1}</text>
                    </g>
                  )
                })}
              </g>
            ))}
          </svg>
        </FigBox>
      )
    }

    default:
      return null
  }
}
