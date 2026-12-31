'use client'

import { useMemo, useState } from 'react'

const GRID_SIZE = 5
const ACTIONS = ['Up', 'Right', 'Down', 'Left'] as const
const ARROWS = ['↑', '→', '↓', '←'] as const
const DELTAS: [number, number][] = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
]

const START: [number, number] = [0, 0]
const GOAL: [number, number] = [4, 4]
const HAZARDS = new Set(['1,3', '3,1'])
const WALLS = new Set(['1,1', '2,3'])
const STEP_REWARD = -0.1
const GOAL_REWARD = 10
const HAZARD_REWARD = -10

const keyOf = (r: number, c: number) => `${r},${c}`

function createEmptyQ(): number[][][] {
  return Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => [0, 0, 0, 0])
  )
}

function cloneQ(q: number[][][]): number[][][] {
  return q.map((row) => row.map((cell) => [...cell]))
}

function stepEnv(
  r: number,
  c: number,
  action: number,
  slipProb: number
): { nr: number; nc: number; reward: number; terminal: boolean; slipped: boolean } {
  let actualAction = action
  let slipped = false
  if (Math.random() < slipProb) {
    slipped = true
    const perp = action % 2 === 0 ? [1, 3] : [0, 2]
    actualAction = perp[Math.random() < 0.5 ? 0 : 1]
  }
  const [dr, dc] = DELTAS[actualAction]
  let nr = r + dr
  let nc = c + dc
  if (nr < 0 || nr >= GRID_SIZE || nc < 0 || nc >= GRID_SIZE || WALLS.has(keyOf(nr, nc))) {
    nr = r
    nc = c
  }
  const nk = keyOf(nr, nc)
  if (nr === GOAL[0] && nc === GOAL[1]) {
    return { nr, nc, reward: GOAL_REWARD, terminal: true, slipped }
  }
  if (HAZARDS.has(nk)) {
    return { nr, nc, reward: HAZARD_REWARD, terminal: true, slipped }
  }
  return { nr, nc, reward: STEP_REWARD, terminal: false, slipped }
}

function bestAction(qValues: number[]): number {
  let best = 0
  for (let i = 1; i < qValues.length; i++) {
    if (qValues[i] > qValues[best]) best = i
  }
  return best
}

interface LastUpdate {
  s: string
  a: string
  mode: 'Explore' | 'Exploit'
  slipped: boolean
  r: number
  sNext: string
  oldQ: number
  maxNextQ: number
  newQ: number
}

export function QlearningSim() {
  const [qTable, setQTable] = useState<number[][][]>(() => createEmptyQ())
  const [alpha, setAlpha] = useState(0.5)
  const [gamma, setGamma] = useState(0.9)
  const [epsilon, setEpsilon] = useState(0.2)
  const [slip, setSlip] = useState(0.1)
  const [returns, setReturns] = useState<number[]>([])
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 0])
  const [lastUpdate, setLastUpdate] = useState<LastUpdate | null>(null)

  // Live single-step agent state
  const [agentPos, setAgentPos] = useState<[number, number]>(START)
  const [liveReturn, setLiveReturn] = useState(0)

  function stepOneMove() {
    const [r, c] = agentPos
    const q = cloneQ(qTable)
    const exploring = Math.random() < epsilon
    const action = exploring ? Math.floor(Math.random() * 4) : bestAction(q[r][c])
    const { nr, nc, reward, terminal, slipped } = stepEnv(r, c, action, slip)

    const oldQ = q[r][c][action]
    const maxNextQ = terminal ? 0 : Math.max(...q[nr][nc])
    const newQ = oldQ + alpha * (reward + gamma * maxNextQ - oldQ)
    q[r][c][action] = newQ

    setQTable(q)
    setSelectedCell([r, c])
    setLastUpdate({
      s: `(${r},${c})`,
      a: ACTIONS[action],
      mode: exploring ? 'Explore' : 'Exploit',
      slipped,
      r: reward,
      sNext: `(${nr},${nc})`,
      oldQ,
      maxNextQ,
      newQ,
    })

    const nextReturn = liveReturn + reward
    if (terminal) {
      setReturns((prev) => [...prev, Number(nextReturn.toFixed(2))])
      setAgentPos(START)
      setLiveReturn(0)
    } else {
      setAgentPos([nr, nc])
      setLiveReturn(nextReturn)
    }
  }

  function trainEpisodes(count: number) {
    const q = cloneQ(qTable)
    const newReturns: number[] = []
    let latestUpdate: LastUpdate | null = lastUpdate

    for (let ep = 0; ep < count; ep++) {
      let r = START[0]
      let c = START[1]
      let totalReturn = 0

      for (let step = 0; step < 60; step++) {
        const exploring = Math.random() < epsilon
        const action = exploring ? Math.floor(Math.random() * 4) : bestAction(q[r][c])
        const { nr, nc, reward, terminal, slipped } = stepEnv(r, c, action, slip)
        totalReturn += reward

        const oldQ = q[r][c][action]
        const maxNextQ = terminal ? 0 : Math.max(...q[nr][nc])
        const newQ = oldQ + alpha * (reward + gamma * maxNextQ - oldQ)
        q[r][c][action] = newQ

        if (ep === count - 1) {
          latestUpdate = {
            s: `(${r},${c})`,
            a: ACTIONS[action],
            mode: exploring ? 'Explore' : 'Exploit',
            slipped,
            r: reward,
            sNext: `(${nr},${nc})`,
            oldQ,
            maxNextQ,
            newQ,
          }
        }

        r = nr
        c = nc
        if (terminal) break
      }
      newReturns.push(Number(totalReturn.toFixed(2)))
    }

    setQTable(q)
    setReturns((prev) => [...prev, ...newReturns])
    setLastUpdate(latestUpdate)
    setAgentPos(START)
    setLiveReturn(0)
  }

  function resetAll() {
    setQTable(createEmptyQ())
    setReturns([])
    setLastUpdate(null)
    setAgentPos(START)
    setLiveReturn(0)
  }

  const greedyPath = useMemo(() => {
    const path = new Set<string>()
    let r = START[0]
    let c = START[1]
    for (let i = 0; i < 20; i++) {
      const k = keyOf(r, c)
      if (path.has(k)) break
      path.add(k)
      if (r === GOAL[0] && c === GOAL[1]) break
      if (HAZARDS.has(k)) break
      const act = bestAction(qTable[r][c])
      if (Math.max(...qTable[r][c]) === 0 && Math.min(...qTable[r][c]) === 0) break
      const [dr, dc] = DELTAS[act]
      const nr = r + dr
      const nc = c + dc
      if (nr < 0 || nr >= GRID_SIZE || nc < 0 || nc >= GRID_SIZE || WALLS.has(keyOf(nr, nc))) break
      r = nr
      c = nc
    }
    return path
  }, [qTable])

  const avgRecent = useMemo(() => {
    if (returns.length === 0) return null
    const slice = returns.slice(-20)
    return slice.reduce((a, b) => a + b, 0) / slice.length
  }, [returns])

  const chartPoints = useMemo(() => {
    if (returns.length === 0) return ''
    const windowSize = Math.max(1, Math.floor(returns.length / 40))
    const sampled: number[] = []
    for (let i = 0; i < returns.length; i += windowSize) {
      const chunk = returns.slice(i, i + windowSize)
      sampled.push(chunk.reduce((a, b) => a + b, 0) / chunk.length)
    }
    if (sampled.length === 1) return `35,70 300,70`
    const minVal = Math.min(-12, ...sampled)
    const maxVal = Math.max(10, ...sampled)
    const span = maxVal - minVal || 1
    return sampled
      .map((val, idx) => {
        const x = 35 + (idx / (sampled.length - 1)) * 270
        const y = 120 - ((val - minVal) / span) * 100
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  }, [returns])

  const selectedQs = qTable[selectedCell[0]][selectedCell[1]]

  return (
    <div className="space-y-6 rounded-2xl border border-[#eadbd4] bg-white p-6">
      <div>
        <span className="inline-block rounded-full bg-[#f7ebe6] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#800000]">
          AI-5 · Interactive Q-learning Simulation
        </span>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
          Reinforcement Learning: Q-learning Gridworld
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Use <strong>Step 1 Move</strong> to watch the agent explore and update one Q-value at a time, or batch-train 100/500 episodes to see the greedy policy converge toward the Goal (+10) while avoiding Pits (-10).
        </p>
      </div>

      <div className="grid gap-4 rounded-xl border border-stone-200 bg-[#faf7f2] p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="rl-alpha">Learning rate (α)</label>
            <span className="text-[#800000]">{alpha.toFixed(2)}</span>
          </div>
          <input id="rl-alpha" type="range" min={0.05} max={1} step={0.05} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="mt-2.5 w-full accent-[#800000]" />
          <p className="mt-1 text-[11px] text-slate-500">How fast new rewards overwrite old Q-values</p>
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="rl-gamma">Discount (γ)</label>
            <span className="text-[#800000]">{gamma.toFixed(2)}</span>
          </div>
          <input id="rl-gamma" type="range" min={0.1} max={0.99} step={0.01} value={gamma} onChange={(e) => setGamma(Number(e.target.value))} className="mt-2.5 w-full accent-[#800000]" />
          <p className="mt-1 text-[11px] text-slate-500">Importance of future vs immediate rewards</p>
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="rl-eps">Exploration (ε)</label>
            <span className="text-[#800000]">{epsilon.toFixed(2)}</span>
          </div>
          <input id="rl-eps" type="range" min={0} max={1} step={0.05} value={epsilon} onChange={(e) => setEpsilon(Number(e.target.value))} className="mt-2.5 w-full accent-[#800000]" />
          <p className="mt-1 text-[11px] text-slate-500">Chance of picking a random action</p>
        </div>

        <div>
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="rl-slip">Slip probability</label>
            <span className="text-[#800000]">{slip.toFixed(2)}</span>
          </div>
          <input id="rl-slip" type="range" min={0} max={0.4} step={0.05} value={slip} onChange={(e) => setSlip(Number(e.target.value))} className="mt-2.5 w-full accent-[#800000]" />
          <p className="mt-1 text-[11px] text-slate-500">Chance of sliding sideways instead</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={stepOneMove}
          className="rounded-lg border-2 border-[#800000] bg-[#fff7f2] px-4 py-2 text-sm font-bold text-[#800000] hover:bg-[#f7ebe6]"
        >
          Step 1 Move (Watch Agent)
        </button>
        <button
          type="button"
          onClick={() => trainEpisodes(100)}
          className="rounded-lg bg-[#800000] px-4 py-2 text-sm font-semibold text-white hover:bg-[#660000]"
        >
          Train 100 Episodes
        </button>
        <button
          type="button"
          onClick={() => trainEpisodes(500)}
          className="rounded-lg bg-[#5c0000] px-4 py-2 text-sm font-semibold text-white hover:bg-[#450000]"
        >
          Train 500 Episodes
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-stone-50"
        >
          Reset Q-Table
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
              5×5 Gridworld (Value Shading &amp; Policy)
            </p>
            <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800">
              Agent at ({agentPos[0]}, {agentPos[1]})
            </span>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, idx) => {
              const r = Math.floor(idx / GRID_SIZE)
              const c = idx % GRID_SIZE
              const k = keyOf(r, c)
              const isStart = r === START[0] && c === START[1]
              const isGoal = r === GOAL[0] && c === GOAL[1]
              const isHazard = HAZARDS.has(k)
              const isWall = WALLS.has(k)
              const isAgent = r === agentPos[0] && c === agentPos[1]
              const isSelected = r === selectedCell[0] && c === selectedCell[1]
              const onPath = greedyPath.has(k)
              const maxQ = Math.max(...qTable[r][c])
              const bestAct = bestAction(qTable[r][c])

              let bg = 'bg-white'
              if (isWall) bg = 'bg-slate-800 text-white'
              else if (isGoal) bg = 'bg-emerald-600 text-white'
              else if (isHazard) bg = 'bg-rose-700 text-white'
              else if (maxQ > 0) bg = 'bg-emerald-50'
              else if (maxQ < 0) bg = 'bg-rose-50'

              return (
                <button
                  key={k}
                  type="button"
                  disabled={isWall}
                  onClick={() => setSelectedCell([r, c])}
                  className={`relative flex h-16 flex-col items-center justify-center rounded-lg border text-xs transition ${bg} ${
                    isAgent
                      ? 'ring-3 ring-sky-500 border-sky-600'
                      : isSelected
                      ? 'ring-2 ring-[#800000]'
                      : onPath && !isGoal && !isHazard
                      ? 'border-[#800000] border-2'
                      : 'border-stone-300'
                  }`}
                >
                  {isAgent && (
                    <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-sky-600" title="Agent" />
                  )}
                  {isWall ? (
                    <span className="font-bold">WALL</span>
                  ) : isGoal ? (
                    <>
                      <span className="font-bold">GOAL</span>
                      <span className="text-[10px]">+10</span>
                    </>
                  ) : isHazard ? (
                    <>
                      <span className="font-bold">PIT</span>
                      <span className="text-[10px]">-10</span>
                    </>
                  ) : (
                    <>
                      <span className="text-base font-bold text-[#800000]">
                        {maxQ === 0 && Math.min(...qTable[r][c]) === 0 ? '·' : ARROWS[bestAct]}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-700">
                        {maxQ.toFixed(1)}
                      </span>
                      {isStart && <span className="text-[9px] font-bold uppercase text-emerald-700">Start</span>}
                    </>
                  )}
                </button>
              )
            })}
          </div>
          <p className="mt-3 text-xs text-slate-600">
            <strong>Blue dot</strong> = live agent · <strong>Arrows</strong> = best learned move · <strong>Maroon border</strong> = greedy path from Start to Goal.
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">
              Average Return per Episode
            </p>
            <svg viewBox="0 0 320 140" className="mt-2 w-full" role="img" aria-label="Average return per episode chart">
              <line x1="35" y1="15" x2="35" y2="120" stroke="#cbd5e1" strokeWidth="1.2" />
              <line x1="35" y1="120" x2="305" y2="120" stroke="#cbd5e1" strokeWidth="1.2" />
              {chartPoints ? (
                <polyline fill="none" stroke="#800000" strokeWidth="2.2" points={chartPoints} />
              ) : (
                <text x="170" y="70" textAnchor="middle" fontSize="11" fill="#64748b">
                  Step or train episodes to plot returns
                </text>
              )}
              <text x="170" y="135" textAnchor="middle" fontSize="9.5" fill="#475569">
                Episodes ({returns.length})
              </text>
            </svg>
          </div>

          <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4 text-xs">
            <p className="font-bold uppercase tracking-wider text-[#800000]">
              Cell ({selectedCell[0]}, {selectedCell[1]}) Action Q-Values
            </p>
            <div className="mt-2 grid grid-cols-4 gap-2 text-center">
              {ACTIONS.map((act, i) => (
                <div key={act} className="rounded-lg border border-stone-200 bg-white p-2">
                  <div className="font-semibold text-slate-500">{ARROWS[i]} {act}</div>
                  <div className="mt-0.5 font-mono font-bold text-slate-900">{selectedQs[i].toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {lastUpdate && (
        <div className="rounded-xl border border-[#eadbd4] bg-[#fff7f2] p-4 text-xs text-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#800000] px-2 py-0.5 font-bold text-white">{lastUpdate.mode}</span>
            {lastUpdate.slipped && <span className="rounded bg-amber-100 px-2 py-0.5 font-bold text-amber-800">Slipped!</span>}
            <span>
              Moved from <strong>{lastUpdate.s}</strong> → <strong>{lastUpdate.sNext}</strong> (Action: <strong>{lastUpdate.a}</strong>, Reward: <strong>{lastUpdate.r}</strong>)
            </span>
          </div>
          <p className="mt-2 font-mono">
            Q({lastUpdate.s}, {lastUpdate.a}) ← {lastUpdate.oldQ.toFixed(2)} + {alpha.toFixed(2)} × [{lastUpdate.r} + {gamma.toFixed(2)} × {lastUpdate.maxNextQ.toFixed(2)} − {lastUpdate.oldQ.toFixed(2)}] = <strong>{lastUpdate.newQ.toFixed(2)}</strong>
          </p>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Episodes trained</p>
          <p className="mt-1 text-2xl font-bold text-[#800000]">{returns.length}</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Latest episode return</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">
            {returns.length > 0 ? returns[returns.length - 1].toFixed(2) : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Avg return (last 20)</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">
            {avgRecent !== null ? avgRecent.toFixed(2) : '—'}
          </p>
        </div>
      </div>
    </div>
  )
}
