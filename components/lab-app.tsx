'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, BrainCircuit, Check, CheckCircle2, ChevronDown, FlaskConical, Menu, RotateCcw, Search, Sparkles, Target, X } from 'lucide-react'
import { domainDescriptions, domains, experiments, getExperiment, getPrerequisites, getRelatedExperiments, type Domain, type Experiment } from '@/lib/experiments'
import { simulationRegistry } from '@/components/registry'

const icons = { Mathematics: BookOpen, Statistics: Target, 'Machine Learning': FlaskConical, 'Deep Learning': Sparkles, 'Artificial Intelligence': BrainCircuit, 'Soft Computing': BrainCircuit } satisfies Record<Domain, typeof BookOpen>
const sections = ['Aim', 'Theory', 'Pre-test', 'Procedure', 'Simulation', 'Post-test', 'References & Assignments'] as const
type Section = (typeof sections)[number]

export function Header() {
  const [menu, setMenu] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const results = experiments.filter((item) => `${item.code} ${item.title} ${item.domain}`.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
  const nav = [{ href: '/domains', label: 'Domains' }, { href: '/experiments', label: 'Experiments' }, { href: '/about', label: 'About' }, { href: '/team', label: 'Team' }, { href: '/contact', label: 'Contact' }]
  return <>
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#faf7f2]/95 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"><Link href="/" className="flex items-center gap-3" aria-label="AI-DL Virtual Lab home"><span className="flex size-10 items-center justify-center rounded-lg bg-[#800000] text-sm font-bold text-white">SP</span><span className="hidden leading-tight sm:block"><span className="block text-[10px] font-semibold uppercase tracking-[.14em] text-[#800000]">SPIT · Mumbai</span><span className="text-sm font-semibold text-[#1f2937]">AI-DL Virtual Lab</span></span></Link><nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">{nav.map((item) => <Link key={item.href} href={item.href} className="hover:text-[#800000]">{item.label}</Link>)}</nav><div className="flex items-center gap-2"><button onClick={() => setSearchOpen(true)} aria-label="Search" className="rounded-lg p-2 text-slate-600 hover:bg-white"><Search className="size-4" /></button><Link href="/auth/sign-in" className="rounded-lg bg-[#800000] px-3 py-2 text-sm font-semibold text-white hover:bg-[#990000]">Sign In</Link><button onClick={() => setMenu((value) => !value)} className="rounded-lg p-2 lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'}>{menu ? <X className="size-5" /> : <Menu className="size-5" />}</button></div></div>{menu && <nav className="flex flex-col gap-1 border-t border-stone-200 bg-white px-5 py-3 lg:hidden">{nav.map((item) => <Link key={item.href} href={item.href} onClick={() => setMenu(false)} className="rounded-md px-3 py-2 text-sm">{item.label}</Link>)}</nav>}</header>
    {searchOpen && <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/30 px-5 pt-24" role="dialog" aria-modal="true" aria-label="Search" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false) }}><div className="w-full max-w-2xl rounded-xl border border-stone-200 bg-white p-4 shadow-2xl"><div className="flex items-center gap-3 border-b border-stone-200 pb-3"><Search className="size-5 text-slate-400" /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search code or experiment title..." className="w-full bg-transparent text-sm outline-none" /><button onClick={() => setSearchOpen(false)} aria-label="Close search"><X className="size-4" /></button></div><div className="max-h-80 overflow-y-auto pt-2">{results.length ? results.map((item) => <Link key={item.code} href={`/experiments/${item.slug}`} onClick={() => setSearchOpen(false)} className="block rounded-lg px-3 py-3 hover:bg-[#fff7f2]"><span className="mr-3 text-xs font-bold text-[#800000]">{item.code}</span><span className="text-sm font-semibold text-slate-800">{item.title}</span><p className="mt-1 text-xs text-slate-500">{item.domain} · {item.level}</p></Link>) : <p className="p-6 text-center text-sm text-slate-500">No experiments found.</p>}</div></div></div>}
  </>
}

function Status({ value }: { value: Experiment['implementationStatus'] }) { return <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${value === 'Interactive' ? 'bg-green-50 text-green-700' : value === 'Available' ? 'bg-blue-50 text-blue-700' : 'bg-stone-100 text-slate-600'}`}>{value}</span> }
function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) { return <label className="relative flex items-center"><span className="sr-only">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className="w-full appearance-none rounded-lg border border-stone-200 bg-white px-3 py-2.5 pr-9 text-sm text-slate-700 outline-none focus:border-[#800000] focus:ring-2 focus:ring-[#800000]/15">{options.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 size-4 text-slate-400" /></label> }
function ExperimentCard({ item }: { item: Experiment }) { return <Link href={`/experiments/${item.slug}`} className="group rounded-xl border border-stone-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#c7a399] hover:shadow-lg"><div className="mb-4 flex items-start justify-between gap-3"><span className="rounded-full bg-[#f7ebe6] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#800000]">{item.code}</span><Status value={item.implementationStatus} /></div><h3 className="min-h-14 font-serif text-lg font-semibold text-[#1f2937] group-hover:text-[#800000]">{item.title}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{item.description}</p><div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 text-xs"><span className="text-slate-500">{item.domain} · {item.level}</span><ArrowRight className="size-4 text-[#800000]" /></div></Link> }
function Catalog({ title = 'Experiment catalog', domainFilter }: { title?: string; domainFilter?: Domain }) { const [query, setQuery] = useState(''); const [domain, setDomain] = useState(domainFilter ?? 'All'); const [level, setLevel] = useState('All'); const [status, setStatus] = useState('All'); const filtered = useMemo(() => experiments.filter((item) => (!query || `${item.code} ${item.title}`.toLowerCase().includes(query.toLowerCase())) && (domain === 'All' || item.domain === domain) && (level === 'All' || item.level === level) && (status === 'All' || item.implementationStatus === status)), [query, domain, level, status]); return <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#800000]">AI-DL Virtual Lab · {experiments.length} total</p><h1 className="mt-2 font-serif text-4xl font-semibold text-[#1f2937]">{title}</h1><p className="mt-3 max-w-2xl text-slate-600">Browse structured AI and deep-learning experiments. Status reflects what is genuinely available in this lab.</p><div className="mt-8 grid gap-3 rounded-xl border border-stone-200 bg-white p-4 md:grid-cols-[1.5fr_repeat(3,1fr)]"><label className="flex items-center gap-2 rounded-lg border border-stone-200 px-3"><Search className="size-4 text-slate-400" /><span className="sr-only">Search experiments</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search code or title" className="w-full bg-transparent py-2 text-sm outline-none" /></label><SelectField label="Domain" value={domain} onChange={setDomain} options={['All', ...domains]} /><SelectField label="Level" value={level} onChange={setLevel} options={['All', 'Beginner', 'Intermediate', 'Advanced']} /><SelectField label="Status" value={status} onChange={setStatus} options={['All', 'Interactive', 'Available', 'Coming Soon']} /></div><p className="mt-5 text-sm text-slate-500">Showing {filtered.length} of {experiments.length} experiments</p><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((item) => <ExperimentCard key={item.code} item={item} />)}</div></section> }

function HomeSimulation() {
  const [inputCount, setInputCount] = useState(2)
  const [inputs, setInputs] = useState([0.7, 0.3])
  const [hiddenLayers, setHiddenLayers] = useState(1)
  const [hiddenNeurons, setHiddenNeurons] = useState(3)
  const [outputCount, setOutputCount] = useState(1)
  const [activation, setActivation] = useState('Sigmoid')
  const [ran, setRan] = useState(false)
  const [stage, setStage] = useState(0)
  const [showCalculations, setShowCalculations] = useState(false)

  const layerSizes = [inputCount, ...Array(hiddenLayers).fill(hiddenNeurons), outputCount]

  // Simple fixed demonstration parameters: every connection weight is 1.0
  // and every hidden/output neuron bias is 0.0.
  const weights = layerSizes.slice(1).map((neurons, layerIndex) =>
    Array.from({ length: neurons }, () => Array(layerSizes[layerIndex]).fill(1.0))
  )
  const biases = layerSizes.slice(1).map((neurons) => Array(neurons).fill(0.0))

  const activate = (value: number) => {
    if (activation === 'ReLU') return Math.max(0, value)
    if (activation === 'Leaky ReLU') return value >= 0 ? value : value * 0.01
    if (activation === 'Tanh') return Math.tanh(value)
    if (activation === 'Linear') return value
    if (activation === 'Binary Step') return value >= 0 ? 1 : 0
    if (activation === 'Bipolar Step') return value >= 0 ? 1 : -1
    return 1 / (1 + Math.exp(-Math.max(-60, Math.min(60, value))))
  }

  const forwardPass = useMemo(() => {
    const layerOutputs: number[][] = [inputs.slice(0, inputCount)]
    const connectionLabels: string[] = []
    const biasLabels: string[] = []

    for (let layer = 0; layer < layerSizes.length - 1; layer++) {
      const previous = layerOutputs[layer]
      const zValues = Array.from({ length: layerSizes[layer + 1] }, (_, neuron) => {
        const sum = previous.reduce(
          (total, input, inputIndex) => total + input * weights[layer][neuron][inputIndex],
          biases[layer][neuron]
        )
        return sum
      })

      const outputs = activation === 'Softmax'
        ? (() => {
            const max = Math.max(...zValues)
            const exps = zValues.map((value) => Math.exp(value - max))
            const total = exps.reduce((sum, value) => sum + value, 0)
            return exps.map((value) => value / total)
          })()
        : zValues.map(activate)

      layerOutputs.push(outputs)

      zValues.forEach((_, neuron) => {
        const targetPrefix = layer === layerSizes.length - 2
          ? 'y'
          : `h${layer + 1}.`
        const target = `${targetPrefix}${neuron + 1}`
        previous.forEach((__, inputIndex) => {
          const source = layer === 0 ? `x${inputIndex + 1}` : `h${layer}.${inputIndex + 1}`
          connectionLabels.push(`${source}→${target}: ${weights[layer][neuron][inputIndex].toFixed(1)}`)
        })
        biasLabels.push(`${target}: ${biases[layer][neuron].toFixed(1)}`)
      })
    }

    return { layerOutputs, connectionLabels, biasLabels }
  }, [inputs, inputCount, hiddenLayers, hiddenNeurons, outputCount, activation])

  const values = forwardPass.layerOutputs[forwardPass.layerOutputs.length - 1]

  useEffect(() => {
    if (!ran || stage >= layerSizes.length - 1) return
    const timer = window.setTimeout(
      () => setStage((current) => Math.min(current + 1, layerSizes.length - 1)),
      650
    )
    return () => window.clearTimeout(timer)
  }, [ran, stage, layerSizes.length])

  const run = () => { setRan(true); setStage(0) }
  const step = () => { setRan(true); setStage((current) => Math.min(current + 1, layerSizes.length - 1)) }
  const reset = () => {
    setInputs(Array.from({ length: inputCount }, (_, index) => index === 0 ? 0.7 : 0.3))
    setRan(false)
    setStage(0)
  }
  const setArchitecture = (setter: (value: number) => void, value: string) => {
    const nextValue = Number(value)
    setter(nextValue)
    if (setter === setInputCount) {
      setInputs(Array.from({ length: nextValue }, (_, index) => inputs[index] ?? (index === 0 ? 0.7 : 0.3)))
    }
    setRan(false)
    setStage(0)
  }

  const architectureControls: { label: string; value: number; onChange: (value: string) => void; options: string[] }[] = [
    { label: 'Input neurons', value: inputCount, onChange: (value) => setArchitecture(setInputCount, value), options: ['1', '2', '3', '4'] },
    { label: 'Hidden layers', value: hiddenLayers, onChange: (value) => setArchitecture(setHiddenLayers, value), options: ['0', '1', '2', '3'] },
    { label: 'Neurons / layer', value: hiddenNeurons, onChange: (value) => setArchitecture(setHiddenNeurons, value), options: ['1', '2', '3', '4', '5', '6'] },
    { label: 'Output neurons', value: outputCount, onChange: (value) => setArchitecture(setOutputCount, value), options: ['1', '2', '3', '4'] },
  ]

  const layerPositions = layerSizes.map((size, layerIndex) => ({
    x: 58 + layerIndex * (350 / Math.max(1, layerSizes.length - 1)),
    ys: Array.from({ length: size }, (_, index) => 46 + (index + 1) * (104 / (size + 1))),
  }))
  const neuronFill = (layer: number) => ran && stage >= layer ? '#b85c4e' : '#f2dfd7'

  return <div className="rounded-2xl border border-[#eadbd4] bg-white p-5 shadow-[0_18px_50px_rgba(128,0,0,.08)] sm:p-6">
    <div className="flex flex-wrap items-start gap-3"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#800000]">Interactive Neural Network</p><p className="mt-1 text-sm text-slate-500">Configure the architecture, then watch each layer activate.</p></div></div>
    <div className="mt-5 grid grid-cols-2 gap-2 border-y border-stone-100 py-4 sm:grid-cols-5">
      {architectureControls.map(({ label, value, onChange, options }) => <label key={label} className="text-[10px] font-bold uppercase tracking-wide text-slate-500">{label}<span className="relative mt-1 block"><select value={String(value)} onChange={(event) => onChange(event.target.value)} className="w-full appearance-none rounded-md border border-stone-200 bg-[#faf7f2] px-2 py-2 pr-7 text-xs font-semibold normal-case tracking-normal text-slate-700 outline-none focus:border-[#800000] focus:ring-2 focus:ring-[#800000]/15">{options.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown aria-hidden="true" className="pointer-events-none absolute right-2 top-2 size-3 text-slate-400" /></span></label>)}
      <label className="col-span-2 text-[10px] font-bold uppercase tracking-wide text-slate-500 sm:col-span-1">Activation<span className="relative mt-1 block"><select value={activation} onChange={(event) => { setActivation(event.target.value); setRan(false); setStage(0) }} className="w-full appearance-none rounded-md border border-stone-200 bg-[#faf7f2] px-2 py-2 pr-7 text-xs font-semibold normal-case tracking-normal text-slate-700 outline-none focus:border-[#800000] focus:ring-2 focus:ring-[#800000]/15">{['Linear','Sigmoid','Tanh','ReLU','Leaky ReLU','Binary Step','Bipolar Step','Softmax'].map((option) => <option key={option}>{option}</option>)}</select><ChevronDown aria-hidden="true" className="pointer-events-none absolute right-2 top-2 size-3 text-slate-400" /></span></label>
    </div>

    <svg viewBox="0 0 420 180" className="mx-auto mt-4 h-auto w-full max-w-[520px]" role="img" aria-label={`${inputCount} input neurons connected through ${hiddenLayers} hidden layers to ${outputCount} output neurons`}>
      <g aria-hidden="true">{layerPositions.slice(0, -1).flatMap((layer, layerIndex) => layer.ys.flatMap((y, neuronIndex) => layerPositions[layerIndex + 1].ys.map((nextY, nextIndex) => <line key={`${layerIndex}-${neuronIndex}-${nextIndex}`} x1={layer.x + 15} y1={y} x2={layerPositions[layerIndex + 1].x - 15} y2={nextY} stroke={ran && stage > layerIndex ? '#c7a399' : '#ddd1ca'} strokeWidth="1.5" />)))}</g>
      {layerPositions.map((layer, layerIndex) => <g key={layerIndex} stroke="#800000" strokeWidth="1.5">{layer.ys.map((y, neuronIndex) => <g key={neuronIndex}><circle cx={layer.x} cy={y} r={layerIndex === layerPositions.length - 1 ? 14 : 12} fill={neuronFill(layerIndex)} /><text x={layer.x} y={y + 3} textAnchor="middle" fontSize="8" fontWeight="400" stroke="none" fill={ran && stage >= layerIndex ? 'white' : '#800000'}>{layerIndex === 0 ? `x${neuronIndex + 1}` : layerIndex === layerPositions.length - 1 ? `y${neuronIndex + 1}` : `h${layerIndex}.${neuronIndex + 1}`}</text></g>)}<text x={layer.x} y="174" textAnchor="middle" fontSize="7" fontWeight="400" stroke="none" fill="#64748b">{layerIndex === 0 ? 'INPUT' : layerIndex === layerPositions.length - 1 ? 'OUTPUT' : `HIDDEN ${layerIndex}`}</text></g>)}
    </svg>

    <div className="mt-2 flex flex-wrap items-end gap-3 border-t border-stone-100 pt-4">
      {inputs.map((value, index) => <label key={index} className="min-w-28 flex-1 text-xs font-semibold text-slate-600">x{index + 1} = {value.toFixed(2)}<input aria-label={`Input x${index + 1}`} type="range" min="0" max="1" step="0.01" value={value} onChange={(event) => { setInputs((current) => current.map((item, itemIndex) => itemIndex === index ? Number(event.target.value) : item)); setRan(false); setStage(0) }} className="mt-2 w-full accent-[#800000]" /></label>)}
      <div className="flex gap-2"><button onClick={run} className="rounded-lg bg-[#800000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#990000]">Run Forward Pass</button><button onClick={step} className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-semibold text-slate-700">Step</button><button onClick={reset} className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-semibold text-slate-700">Reset</button></div>
    </div>

    <div className="mt-3 flex flex-wrap gap-4 text-xs"><button onClick={() => setShowCalculations((value) => !value)} className="font-semibold text-[#800000]">{showCalculations ? 'Hide' : 'Show'} calculations</button><span className="text-slate-500">{inputCount} → {layerSizes.slice(1, -1).join(' → ') || 'direct'} → {outputCount}</span></div>
    {ran ? <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#fff7f2] px-3 py-2 text-xs"><span><strong className="text-[#800000]">Output:</strong> {values.map((value) => value.toFixed(2)).join(', ')}</span><span>Activation: {activation}</span><span>State: {stage === layerSizes.length - 1 ? 'Complete' : `Layer ${stage}`}</span></div> : <p className="mt-4 text-xs text-slate-500">Run the network to see the forward-pass result.</p>}

    <div className="mt-2 rounded-lg bg-[#faf7f2] px-3 py-2 text-[10px] leading-5 text-slate-600">
      <p><strong className="text-[#800000]">Weights:</strong> {forwardPass.connectionLabels.join(' · ')}</p>
      <p><strong className="text-[#800000]">Biases:</strong> {forwardPass.biasLabels.join(' · ')}</p>
    </div>

    {showCalculations && <div className="mt-3 rounded-lg border border-stone-200 bg-white p-3 text-xs leading-6 text-slate-600"><p className="font-semibold text-[#1f2937]">Forward-pass calculation</p><p className="mt-1">z = Σ(input × weight) + bias, then apply {activation} to each neuron.</p>{forwardPass.layerOutputs.map((layer, index) => <p key={index}>{index === 0 ? 'Inputs' : index === layerSizes.length - 1 ? 'Output' : `Hidden layer ${index}`}: {layer.map((value) => value.toFixed(3)).join(', ')}</p>)}</div>}
  </div>
}
function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:pt-24">
        <div>
          <div className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[#800000]">
            <span className="size-2 rounded-full bg-[#800000]" /> SPIT · AI-DL VIRTUAL LAB
          </div>
          <h1 className="max-w-2xl font-serif text-5xl font-semibold leading-[1.06] tracking-tight text-[#1f2937] md:text-6xl">
            Learn AI by <span className="text-[#800000]">experimenting.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Explore 46 carefully sequenced experiments across mathematics, statistics, machine learning, deep learning, artificial intelligence, and soft computing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/experiments" className="flex items-center gap-2 rounded-lg bg-[#800000] px-5 py-3 text-sm font-semibold text-white hover:bg-[#990000]">
              Explore experiments <ArrowRight className="size-4" />
            </Link>
            <Link href="/domains" className="rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700">
              Explore domains
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
            <span><strong className="block text-xl text-[#1f2937]">46</strong>Experiments</span>
            <span><strong className="block text-xl text-[#1f2937]">5</strong>Domains</span>
            <span><strong className="block text-xl text-[#1f2937]">₹0</strong>Always free</span>
          </div>
        </div>
        <HomeSimulation />
      </section>
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#800000]">Choose your path</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold">Build understanding, one domain at a time.</h2>
            </div>
            <Link href="/domains" className="hidden text-sm font-semibold text-[#800000] sm:block">
              View all domains <ArrowRight className="ml-1 inline size-4" />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {domains.map((domain) => {
              const Icon = icons[domain];
              return (
                <Link key={domain} href={`/domains/${domain.toLowerCase().replaceAll(' ', '-')}`} className="rounded-xl border border-stone-200 p-5 hover:border-[#800000]">
                  <Icon className="size-5 text-[#800000]" />
                  <h3 className="mt-4 font-serif text-xl font-semibold">{domain}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{domainDescriptions[domain]}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

const quizQuestions = (experiment: Experiment, phase: 'pre' | 'post') => [{ question: `Which statement best describes ${experiment.title.toLowerCase()}?`, options: ['It connects assumptions to observable behavior.', 'It removes the need for data.', 'It always produces a perfect result.'], answer: 0, explanation: 'Good experiments connect assumptions, parameters, and observations.' }, { question: 'What should a student do before changing a parameter?', options: ['Record a prediction.', 'Skip the theory.', 'Delete the baseline.'], answer: 0, explanation: 'A baseline and prediction make comparisons meaningful.' }, { question: phase === 'pre' ? 'What is the purpose of a pre-test?' : 'What is the purpose of a post-test?', options: ['Check understanding before or after the activity.', 'Replace the simulation.', 'Hide all results.'], answer: 0, explanation: 'The tests make learning progress visible.' }]
function QuizSection({ experiment, phase }: { experiment: Experiment; phase: 'pre' | 'post' }) { const questions = quizQuestions(experiment, phase); const [answers, setAnswers] = useState<number[]>([]); const [submitted, setSubmitted] = useState(false); const score = answers.reduce((total, answer, index) => total + (answer === questions[index]?.answer ? 1 : 0), 0); return <div><p className="text-sm leading-7 text-slate-600">Choose one answer per question, then check your work for immediate explanations.</p><div className="mt-6 flex flex-col gap-5">{questions.map((item, index) => <fieldset key={item.question} className="rounded-xl border border-stone-200 bg-white p-5"><legend className="max-w-full font-semibold text-[#1f2937]">{index + 1}. {item.question}</legend><div className="mt-4 flex flex-col gap-2">{item.options.map((option, optionIndex) => <label key={option} className="flex cursor-pointer items-center gap-3 rounded-lg border border-stone-200 p-3 text-sm hover:bg-[#fffaf7]"><input type="radio" name={`${phase}-${index}`} checked={answers[index] === optionIndex} onChange={() => setAnswers((current) => { const next = [...current]; next[index] = optionIndex; return next })} />{option}</label>)}</div>{submitted && <p className={`mt-3 text-sm ${answers[index] === item.answer ? 'text-green-700' : 'text-red-700'}`}>{answers[index] === item.answer ? 'Correct.' : 'Review this answer.'} {item.explanation}</p>}</fieldset>)}</div><div className="mt-6 flex flex-wrap items-center gap-3"><button onClick={() => setSubmitted(true)} disabled={answers.length !== questions.length} className="rounded-lg bg-[#800000] px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">Check answers</button><button onClick={() => { setAnswers([]); setSubmitted(false) }} className="flex items-center gap-2 rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-semibold"><RotateCcw className="size-4" />Retry</button>{submitted && <span className="text-sm font-semibold text-[#800000]">Score: {score}/{questions.length}</span>}</div></div> }
function SimulationSection({ experiment, onComplete }: { experiment: Experiment; onComplete: () => void }) {
  const [value, setValue] = useState(0.7)
  const [result, setResult] = useState<number | null>(null)
  const SimulationComponent = experiment.simulationComponentKey ? simulationRegistry[experiment.simulationComponentKey] : undefined

  if (SimulationComponent) {
    return <div className="min-w-0">
      <SimulationComponent />
      <button onClick={onComplete} className="mt-6 rounded-lg border border-[#800000] px-4 py-2.5 text-sm font-semibold text-[#800000]">Mark simulation complete</button>
    </div>
  }

  if (experiment.implementationStatus !== 'Interactive') return <div className="rounded-xl border border-dashed border-stone-300 bg-white p-8"><h3 className="font-serif text-2xl font-semibold">Interactive simulation coming soon</h3><p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">This experiment has structured learning content, but its subject-specific simulation has not been implemented and tested yet.</p></div>

  return <div className="rounded-xl border border-[#eadbd4] bg-white p-6"><h3 className="font-serif text-2xl font-semibold">{experiment.code === 'DL-1' ? 'Activation function explorer' : 'Forward propagation playground'}</h3><p className="mt-2 text-sm leading-7 text-slate-600">Adjust the input, run the calculation, and compare the result with your prediction.</p><label className="mt-6 block text-sm font-semibold">Input value <input aria-label="Simulation input" type="range" min="-2" max="2" step="0.1" value={value} onChange={(event) => setValue(Number(event.target.value))} className="mt-3 w-full accent-[#800000]" /></label><div className="mt-5 flex items-center gap-3"><button onClick={() => { setResult(Number((1 / (1 + Math.exp(-value))).toFixed(3))); onComplete() }} className="rounded-lg bg-[#800000] px-4 py-2.5 text-sm font-semibold text-white">Run simulation</button><button onClick={() => setResult(null)} className="rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-semibold">Reset</button></div>{result !== null && <div className="mt-6 rounded-lg bg-[#fff7f2] p-4 text-sm"><p className="font-semibold text-[#800000]">Result: {result}</p><p className="mt-1 text-slate-600">Sigmoid(x) = 1 / (1 + e⁻ˣ), evaluated at x = {value.toFixed(1)}.</p></div>}</div>
}
function Workspace({ experiment }: { experiment: Experiment }) { const [section, setSection] = useState<Section>('Aim'); const [complete, setComplete] = useState<Section[]>([]); useEffect(() => { const hash = window.location.hash.slice(1); const linked = sections.find((item) => item.toLowerCase().replaceAll(' ', '-') === hash); if (linked) setSection(linked) }, []); const selectSection = (next: Section) => { setSection(next); window.history.replaceState(null, '', `#${next.toLowerCase().replaceAll(' ', '-')}`) }; const mark = (item: Section) => setComplete((current) => current.includes(item) ? current : [...current, item]); const content = section === 'Aim' ? <div className="flex flex-col gap-4"><p className="text-lg leading-8 text-slate-600">{experiment.description}</p><div className="grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-[#fff7f2] p-5"><h3 className="font-semibold">What you will learn</h3><ul className="mt-3 flex flex-col gap-2 text-sm leading-6 text-slate-600">{experiment.learningOutcomes.map((item) => <li key={item}>• {item}</li>)}</ul></div><div className="rounded-xl border border-stone-200 p-5"><h3 className="font-semibold">Expected outcome</h3><p className="mt-3 text-sm leading-6 text-slate-600">Explain the method, identify its important parameters, and communicate observations with evidence.</p></div></div></div> : section === 'Theory' ? <div className="flex flex-col gap-4">{experiment.theorySections.map((item) => <div key={item.title} className="rounded-xl border border-stone-200 bg-white p-5"><h3 className="font-serif text-xl font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.content}</p></div>)}</div> : section === 'Pre-test' ? <QuizSection experiment={experiment} phase="pre" /> : section === 'Procedure' ? <ol className="flex flex-col gap-3">{experiment.procedure.map((item, index) => <li key={item} className="flex gap-4 rounded-xl border border-stone-200 bg-white p-4 text-sm leading-6 text-slate-600"><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f7ebe6] text-xs font-bold text-[#800000]">{index + 1}</span>{item}</li>)}</ol> : section === 'Simulation' ? <SimulationSection experiment={experiment} onComplete={() => mark('Simulation')} /> : section === 'Post-test' ? <QuizSection experiment={experiment} phase="post" /> : <div className="flex flex-col gap-4"><div className="rounded-xl border border-stone-200 bg-white p-5"><h3 className="font-serif text-xl font-semibold">References</h3><p className="mt-3 text-sm leading-7 text-slate-600">Use your course textbook, lecture notes, and official SPIT laboratory material as verified references for this experiment.</p></div><div className="rounded-xl bg-[#fff7f2] p-5"><h3 className="font-semibold">Assignment</h3><p className="mt-3 text-sm leading-7 text-slate-600">Write a short reflection describing one parameter, one prediction, and one limitation of the method.</p></div></div>; return <section className="mx-auto max-w-7xl overflow-hidden px-5 py-8 lg:px-8"><Link href="/experiments" className="flex items-center gap-2 text-sm font-semibold text-[#800000]"><ArrowLeft className="size-4" /> Back to catalog</Link><div className="mt-6 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]"><aside className="h-fit rounded-2xl border border-stone-200 bg-white p-4 lg:sticky lg:top-24"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#800000]">{experiment.code}</p><h2 className="mt-2 font-serif text-xl font-semibold">Lab sections</h2><nav className="mt-5 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Experiment sections">{sections.map((item) => <button key={item} onClick={() => selectSection(item)} className={`flex shrink-0 items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium ${section === item ? 'bg-[#800000] text-white' : 'text-slate-600 hover:bg-[#fff7f2]'}`}><span className="flex items-center gap-2">{complete.includes(item) ? <Check className="size-4" /> : <span className="size-4" />} {item}</span>{section === item && <ArrowRight className="size-3.5" />}</button>)}</nav></aside><main><div className="border-b border-stone-200 pb-6"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#f7ebe6] px-3 py-1 text-xs font-bold text-[#800000]">{experiment.code}</span><span className="rounded-full border border-stone-200 px-3 py-1 text-xs text-slate-600">{experiment.domain}</span><Status value={experiment.implementationStatus} /></div><h1 className="mt-4 break-words font-serif text-4xl font-semibold text-[#1f2937] md:text-5xl">{experiment.title}</h1><p className="mt-3 text-sm text-slate-500">{experiment.level} · {complete.length} of {sections.length} sections complete</p></div><div className="pt-8"><h2 className="font-serif text-3xl font-semibold">{section}</h2><div className="mt-6">{content}</div>{!complete.includes(section) && section !== 'Pre-test' && section !== 'Post-test' && section !== 'Simulation' && <button onClick={() => mark(section)} className="mt-8 rounded-lg border border-[#800000] px-4 py-2.5 text-sm font-semibold text-[#800000]">Mark section complete</button>}</div></main></div></section> }
function DomainsOverview() { return <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#800000]">Explore by domain</p><h1 className="mt-2 font-serif text-4xl font-semibold">Six paths into AI</h1><div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{domains.map((domain) => { const Icon = icons[domain]; const count = experiments.filter((item) => item.domain === domain).length; return <Link key={domain} href={`/domains/${domain.toLowerCase().replaceAll(' ', '-')}`} className="rounded-2xl border border-stone-200 bg-white p-6 hover:border-[#800000] hover:shadow-lg"><Icon className="size-6 text-[#800000]" /><h2 className="mt-5 font-serif text-2xl font-semibold">{domain}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{domainDescriptions[domain]}</p><p className="mt-5 text-sm font-semibold text-[#800000]">{count} experiments <ArrowRight className="ml-1 inline size-4" /></p></Link> })}</div></section> }
function Footer() { return <footer className="border-t border-stone-200 bg-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 lg:px-8"><span>Bharatiya Vidya Bhavan&apos;s Sardar Patel Institute of Technology · AI-DL Virtual Lab</span><Link href="/contact" className="font-semibold text-[#800000] hover:underline">Contact us</Link></div></footer> }
export default function LabApp({ view = 'home', slug, domainSlug, experiment: providedExperiment }: { view?: string; slug?: string; domainSlug?: string; experiment?: Experiment | null }) { const experiment = providedExperiment ?? getExperiment(slug); const domain = domains.find((item) => item.toLowerCase().replaceAll(' ', '-') === domainSlug); return <><Header /><main>{view === 'home' && <Home />}{view === 'domains' && <DomainsOverview />}{view === 'domain' && domain && <Catalog title={`${domain} experiments`} domainFilter={domain} />}{view === 'experiments' && <Catalog />}{view === 'experiment' && (experiment ? <Workspace experiment={experiment} /> : <div className="mx-auto max-w-3xl px-5 py-24 text-center"><h1 className="font-serif text-3xl font-semibold">Experiment not found</h1><Link href="/experiments" className="mt-5 inline-flex text-sm font-semibold text-[#800000]">Return to catalog</Link></div>)}</main><Footer /></> }
