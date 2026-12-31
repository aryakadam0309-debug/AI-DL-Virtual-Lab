'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

const SAMPLES = [
  { id: 'hello', label: 'HELLO WORLD', text: 'HELLO WORLD' },
  { id: 'ocr', label: 'OCR LAB 2026', text: 'OCR LAB 2026' },
  { id: 'aidl', label: 'AI VIRTUAL LAB', text: 'AI VIRTUAL LAB' },
] as const

const CONFUSION_MAP: Record<string, string> = {
  O: '0',
  '0': 'O',
  B: '8',
  E: 'F',
  I: '1',
  L: 'I',
  S: '5',
  A: '4',
  G: '6',
  Z: '2',
  T: '7',
}

function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  for (let i = 0; i <= m; i++) dp[i][0] = i
  for (let j = 0; j <= n; j++) dp[0][j] = j
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
    }
  }
  return dp[m][n]
}

function seededRand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

export function OcrSim() {
  const [sampleId, setSampleId] = useState<(typeof SAMPLES)[number]['id']>('hello')
  const [noise, setNoise] = useState(0)
  const [blur, setBlur] = useState(0)
  const [skew, setSkew] = useState(0)
  const [threshold, setThreshold] = useState(128)

  const grayCanvasRef = useRef<HTMLCanvasElement>(null)
  const binCanvasRef = useRef<HTMLCanvasElement>(null)
  const [projection, setProjection] = useState<number[]>([])
  const [inkRatio, setInkRatio] = useState(0)

  const sample = useMemo(() => SAMPLES.find((s) => s.id === sampleId) ?? SAMPLES[0], [sampleId])

  useEffect(() => {
    const grayCanvas = grayCanvasRef.current
    const binCanvas = binCanvasRef.current
    if (!grayCanvas || !binCanvas) return

    const W = 380
    const H = 100
    const gCtx = grayCanvas.getContext('2d')
    const bCtx = binCanvas.getContext('2d')
    if (!gCtx || !bCtx) return

    // 1. Render clean text with optional skew and blur onto offscreen/gray canvas
    gCtx.save()
    gCtx.fillStyle = '#f8fafc'
    gCtx.fillRect(0, 0, W, H)
    gCtx.filter = blur > 0 ? `blur(${blur.toFixed(1)}px)` : 'none'
    gCtx.translate(W / 2, H / 2)
    gCtx.rotate((skew * Math.PI) / 180)
    gCtx.fillStyle = '#1e293b'
    gCtx.font = 'bold 34px monospace'
    gCtx.textAlign = 'center'
    gCtx.textBaseline = 'middle'
    gCtx.fillText(sample.text, 0, 0)
    gCtx.restore()

    // 2. Add salt-and-pepper / Gaussian-like noise
    const imgData = gCtx.getImageData(0, 0, W, H)
    const data = imgData.data
    if (noise > 0) {
      for (let i = 0; i < data.length; i += 4) {
        const r = seededRand(i + noise * 17)
        const delta = (r - 0.5) * 2 * (noise * 3.2)
        const gray = Math.max(0, Math.min(255, data[i] + delta))
        data[i] = gray
        data[i + 1] = gray
        data[i + 2] = gray
      }
      gCtx.putImageData(imgData, 0, 0)
    }

    // 3. Binarize with threshold T (pixel <= T -> ink) & compute vertical projection
    const binData = bCtx.createImageData(W, H)
    const colCounts = new Array<number>(W).fill(0)
    let inkCount = 0

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const idx = (y * W + x) * 4
        const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]
        const isInk = lum <= threshold
        const val = isInk ? 18 : 255
        binData.data[idx] = val
        binData.data[idx + 1] = val
        binData.data[idx + 2] = val
        binData.data[idx + 3] = 255
        if (isInk) {
          colCounts[x]++
          inkCount++
        }
      }
    }
    bCtx.putImageData(binData, 0, 0)

    // Downsample projection to 76 bars for clean display
    const bars: number[] = []
    for (let i = 0; i < W; i += 5) {
      const slice = colCounts.slice(i, i + 5)
      bars.push(Math.max(...slice))
    }
    setProjection(bars)
    setInkRatio(inkCount / (W * H))
  }, [sample.text, noise, blur, skew, threshold])

  // Simulated OCR recognition driven by actual degradation parameters & threshold quality
  const ocrResult = useMemo(() => {
    const thresholdPenalty = Math.abs(threshold - 128) / 120
    const degradation = noise * 0.014 + blur * 0.13 + Math.abs(skew) * 0.075 + thresholdPenalty * 0.45

    const chars = sample.text.split('')
    const recognisedChars: string[] = []

    chars.forEach((ch, idx) => {
      if (ch === ' ') {
        recognisedChars.push(' ')
        return
      }
      const r = seededRand(idx * 31 + Math.round(noise * 7 + blur * 13 + Math.abs(skew) * 19 + threshold))
      if (threshold > 205 && r < 0.45) {
        recognisedChars.push('#')
        return
      }
      if (threshold < 60 && r < 0.55) {
        return // dropped thin strokes at very low threshold
      }
      if (r < degradation * 0.72) {
        if (r < degradation * 0.18 && blur > 1.2) {
          // deletion under heavy blur
          return
        }
        recognisedChars.push(CONFUSION_MAP[ch] ?? (r < 0.3 ? '?' : ch))
      } else {
        recognisedChars.push(ch)
      }
    })

    const output = recognisedChars.join('')
    const charEdits = levenshtein(sample.text, output)
    const cer = charEdits / sample.text.length

    const refWords = sample.text.split(' ')
    const outWords = output.trim().split(/\s+/)
    let wordErrors = 0
    for (let i = 0; i < Math.max(refWords.length, outWords.length); i++) {
      if (refWords[i] !== outWords[i]) wordErrors++
    }
    const wer = wordErrors / refWords.length

    return { output, charEdits, cer, wer }
  }, [sample.text, noise, blur, skew, threshold])

  return (
    <div className="space-y-6 rounded-2xl border border-[#eadbd4] bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#f7ebe6] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#800000]">
            AI-6 · Live Preprocessing &amp; OCR Pipeline
          </span>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
            Optical Character Recognition (OCR)
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Adjust noise, blur, skew, and binarization threshold T to see how preprocessing affects segmentation and Character Error Rate (CER).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSampleId(s.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                sampleId === s.id
                  ? 'bg-[#800000] text-white'
                  : 'border border-stone-300 text-slate-700 hover:bg-[#fff7f2]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 rounded-xl border border-stone-200 bg-[#faf7f2] p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="ocr-noise">Noise level</label>
            <span className="text-[#800000]">{noise}%</span>
          </div>
          <input id="ocr-noise" type="range" min={0} max={40} step={2} value={noise} onChange={(e) => setNoise(Number(e.target.value))} className="mt-2.5 w-full accent-[#800000]" />
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="ocr-blur">Blur radius</label>
            <span className="text-[#800000]">{blur.toFixed(1)} px</span>
          </div>
          <input id="ocr-blur" type="range" min={0} max={3} step={0.3} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="mt-2.5 w-full accent-[#800000]" />
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="ocr-skew">Skew angle</label>
            <span className="text-[#800000]">{skew}°</span>
          </div>
          <input id="ocr-skew" type="range" min={-5} max={5} step={0.5} value={skew} onChange={(e) => setSkew(Number(e.target.value))} className="mt-2.5 w-full accent-[#800000]" />
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="ocr-thresh">Threshold (T)</label>
            <span className="text-[#800000]">{threshold}</span>
          </div>
          <input id="ocr-thresh" type="range" min={40} max={220} step={4} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="mt-2.5 w-full accent-[#800000]" />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
            1. Grayscale Input (Noise + Blur + Skew)
          </p>
          <canvas
            ref={grayCanvasRef}
            width={380}
            height={100}
            className="mt-2 w-full rounded-lg border border-stone-300 bg-white"
          />
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#800000]">
            2. Binarized Image (pixel ≤ {threshold} → ink)
          </p>
          <canvas
            ref={binCanvasRef}
            width={380}
            height={100}
            className="mt-2 w-full rounded-lg border border-stone-300 bg-white"
          />
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
              3. Vertical Projection Profile (Column Ink Counts)
            </p>
            <svg viewBox="0 0 380 90" className="mt-2 w-full rounded-lg border border-stone-200 bg-white" role="img" aria-label="Column ink projection profile">
              {projection.map((val, i) => {
                const h = Math.min(78, (val / 70) * 78)
                return (
                  <rect
                    key={i}
                    x={i * 5}
                    y={84 - h}
                    width={4}
                    height={h}
                    fill="#800000"
                    fillOpacity={0.75}
                  />
                )
              })}
            </svg>
            <p className="mt-1.5 text-[11px] text-slate-500">
              Clear valleys between peaks indicate clean character segmentation. Skew or heavy blur merges peaks.
            </p>
          </div>

          <div className="rounded-xl border border-[#eadbd4] bg-[#fff7f2] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
              4. Recognised Text vs Reference
            </p>
            <div className="mt-2 space-y-1.5 font-mono text-sm">
              <div>
                <span className="text-xs font-sans font-semibold text-slate-500">Reference: </span>
                <span className="font-bold text-slate-900">{sample.text}</span>
              </div>
              <div>
                <span className="text-xs font-sans font-semibold text-slate-500">Recognised: </span>
                <span className={`font-bold ${ocrResult.cer === 0 ? 'text-emerald-700' : 'text-[#800000]'}`}>
                  {ocrResult.output || '(empty)'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">CER (Char Error)</p>
          <p className="mt-1 text-2xl font-bold text-[#800000]">{(ocrResult.cer * 100).toFixed(1)}%</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">WER (Word Error)</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">{(ocrResult.wer * 100).toFixed(1)}%</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">Edit distance</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">{ocrResult.charEdits} edits</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase text-slate-500">Ink coverage</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">{(inkRatio * 100).toFixed(1)}%</p>
        </div>
      </div>
    </div>
  )
}
