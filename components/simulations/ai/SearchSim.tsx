'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

type ViewMode = 'tree' | 'grid'
type Algo = 'bfs' | 'dfs' | 'astar'
type Heuristic = 'manhattan' | 'euclidean'
type Tool = 'wall' | 'start' | 'goal'

/* -------------------------------------------------------------------------- */
/*                               TREE SEARCH DATA                             */
/* -------------------------------------------------------------------------- */

interface TreeNodeDef {
  id: string
  x: number
  y: number
  h: number
  children: { id: string; cost: number }[]
}

const TREE_NODES: Record<string, TreeNodeDef> = {
  S: { id: 'S', x: 260, y: 36, h: 7, children: [{ id: 'A', cost: 2 }, { id: 'B', cost: 4 }, { id: 'C', cost: 3 }] },
  A: { id: 'A', x: 100, y: 118, h: 6, children: [{ id: 'D', cost: 3 }, { id: 'E', cost: 5 }] },
  B: { id: 'B', x: 260, y: 118, h: 4, children: [{ id: 'F', cost: 2 }, { id: 'H', cost: 4 }] },
  C: { id: 'C', x: 420, y: 118, h: 5, children: [{ id: 'I', cost: 6 }, { id: 'J', cost: 3 }] },
  D: { id: 'D', x: 52, y: 206, h: 5, children: [] },
  E: { id: 'E', x: 148, y: 206, h: 3, children: [{ id: 'G', cost: 4 }] },
  F: { id: 'F', x: 222, y: 206, h: 2, children: [{ id: 'G', cost: 2 }] },
  H: { id: 'H', x: 304, y: 206, h: 3, children: [] },
  I: { id: 'I', x: 382, y: 206, h: 4, children: [] },
  J: { id: 'J', x: 462, y: 206, h: 2, children: [{ id: 'G', cost: 3 }] },
  G: { id: 'G', x: 260, y: 286, h: 0, children: [] },
}

interface TreeFrontierItem {
  id: string
  g: number
  h: number
  f: number
  parent: string | null
}

interface TreeSearchState {
  frontier: TreeFrontierItem[]
  explored: string[]
  parentMap: Record<string, string | null>
  gMap: Record<string, number>
  current: string | null
  path: string[]
  done: boolean
  found: boolean
  log: string
}

function initTreeSearch(): TreeSearchState {
  return {
    frontier: [{ id: 'S', g: 0, h: TREE_NODES.S.h, f: TREE_NODES.S.h, parent: null }],
    explored: [],
    parentMap: { S: null },
    gMap: { S: 0 },
    current: null,
    path: [],
    done: false,
    found: false,
    log: 'Initialized frontier with Start node S (g=0, h=7, f=7).',
  }
}

function stepTreeSearch(state: TreeSearchState, algo: Algo): TreeSearchState {
  if (state.done || state.frontier.length === 0) {
    return { ...state, done: true }
  }

  const frontier = [...state.frontier]
  let picked: TreeFrontierItem

  if (algo === 'bfs') {
    picked = frontier.shift()!
  } else if (algo === 'dfs') {
    picked = frontier.pop()!
  } else {
    let bestIdx = 0
    for (let i = 1; i < frontier.length; i++) {
      if (frontier[i].f < frontier[bestIdx].f) bestIdx = i
    }
    picked = frontier.splice(bestIdx, 1)[0]
  }

  if (state.explored.includes(picked.id)) {
    return {
      ...state,
      frontier,
      log: `Skipped ${picked.id} because it is already in the explored set.`,
    }
  }

  const explored = [...state.explored, picked.id]
  const parentMap = { ...state.parentMap, [picked.id]: picked.parent }
  const gMap = { ...state.gMap, [picked.id]: picked.g }

  if (picked.id === 'G') {
    const path: string[] = []
    let cur: string | null = 'G'
    while (cur) {
      path.push(cur)
      cur = parentMap[cur] ?? null
    }
    path.reverse()
    return {
      frontier,
      explored,
      parentMap,
      gMap,
      current: 'G',
      path,
      done: true,
      found: true,
      log: `Goal G reached! Path: ${path.join(' → ')} with total cost g = ${picked.g}.`,
    }
  }

  const children = TREE_NODES[picked.id].children
  const toPush = algo === 'dfs' ? [...children].reverse() : children
  const addedLabels: string[] = []

  for (const edge of toPush) {
    if (explored.includes(edge.id)) continue
    const ng = picked.g + edge.cost
    const nh = TREE_NODES[edge.id].h
    const nf = ng + nh
    const existingIdx = frontier.findIndex((item) => item.id === edge.id)

    if (algo === 'astar') {
      if (existingIdx === -1) {
        frontier.push({ id: edge.id, g: ng, h: nh, f: nf, parent: picked.id })
        addedLabels.push(`${edge.id}(f=${nf})`)
      } else if (ng < frontier[existingIdx].g) {
        frontier[existingIdx] = { id: edge.id, g: ng, h: nh, f: nf, parent: picked.id }
        addedLabels.push(`${edge.id}*(f=${nf})`)
      }
    } else if (existingIdx === -1) {
      frontier.push({ id: edge.id, g: ng, h: nh, f: nf, parent: picked.id })
      addedLabels.push(edge.id)
    }
  }

  const structureName = algo === 'bfs' ? 'Queue' : algo === 'dfs' ? 'Stack' : 'Priority Queue'
  const log =
    addedLabels.length > 0
      ? `Expanded ${picked.id} (g=${picked.g}). Added ${addedLabels.join(', ')} to ${structureName}.`
      : `Expanded ${picked.id} (g=${picked.g}). Leaf node — no new children added.`

  return {
    frontier,
    explored,
    parentMap,
    gMap,
    current: picked.id,
    path: [],
    done: frontier.length === 0,
    found: false,
    log,
  }
}

/* -------------------------------------------------------------------------- */
/*                               GRID SEARCH DATA                             */
/* -------------------------------------------------------------------------- */

interface Coord {
  r: number
  c: number
}

const ROWS = 10
const COLS = 16
const keyOf = (r: number, c: number) => `${r},${c}`
const DIRS: [number, number][] = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
]

function makeBarrierPreset(): Set<string> {
  const walls = new Set<string>()
  for (let r = 2; r <= 7; r++) walls.add(keyOf(r, 8))
  for (let c = 5; c <= 8; c++) {
    walls.add(keyOf(2, c))
    walls.add(keyOf(7, c))
  }
  return walls
}

function makeMazePreset(): Set<string> {
  const walls = new Set<string>()
  for (let r = 0; r < 7; r++) walls.add(keyOf(r, 4))
  for (let r = 3; r < ROWS; r++) walls.add(keyOf(r, 7))
  for (let r = 0; r < 7; r++) walls.add(keyOf(r, 11))
  for (let c = 12; c < 14; c++) walls.add(keyOf(4, c))
  return walls
}

interface GridSearchState {
  frontier: string[]
  explored: Set<string>
  parent: Map<string, string | null>
  gScore: Map<string, number>
  path: string[]
  done: boolean
  found: boolean
}

function initGridSearch(start: Coord): GridSearchState {
  const sk = keyOf(start.r, start.c)
  return {
    frontier: [sk],
    explored: new Set(),
    parent: new Map([[sk, null]]),
    gScore: new Map([[sk, 0]]),
    path: [],
    done: false,
    found: false,
  }
}

function heuristicCost(a: Coord, b: Coord, heuristic: Heuristic): number {
  const dr = Math.abs(a.r - b.r)
  const dc = Math.abs(a.c - b.c)
  return heuristic === 'manhattan' ? dr + dc : Math.hypot(dr, dc)
}

function stepGridSearch(
  state: GridSearchState,
  algo: Algo,
  heuristic: Heuristic,
  goal: Coord,
  walls: Set<string>
): GridSearchState {
  if (state.done || state.frontier.length === 0) return { ...state, done: true }

  const frontier = [...state.frontier]
  const explored = new Set(state.explored)
  const parent = new Map(state.parent)
  const gScore = new Map(state.gScore)

  let currentKey: string
  if (algo === 'bfs') {
    currentKey = frontier.shift()!
  } else if (algo === 'dfs') {
    currentKey = frontier.pop()!
  } else {
    let bestIdx = 0
    let bestF = Infinity
    for (let i = 0; i < frontier.length; i++) {
      const [r, c] = frontier[i].split(',').map(Number)
      const g = gScore.get(frontier[i]) ?? Infinity
      const f = g + heuristicCost({ r, c }, goal, heuristic)
      if (f < bestF) {
        bestF = f
        bestIdx = i
      }
    }
    currentKey = frontier.splice(bestIdx, 1)[0]
  }

  if (explored.has(currentKey)) {
    return { ...state, frontier, explored, parent, gScore, done: frontier.length === 0 }
  }

  explored.add(currentKey)
  const goalKey = keyOf(goal.r, goal.c)
  if (currentKey === goalKey) {
    const path: string[] = []
    let curr: string | null | undefined = goalKey
    while (curr) {
      path.push(curr)
      curr = parent.get(curr) ?? null
    }
    return {
      frontier,
      explored,
      parent,
      gScore,
      path: path.reverse(),
      done: true,
      found: true,
    }
  }

  const [cr, cc] = currentKey.split(',').map(Number)
  const currG = gScore.get(currentKey) ?? 0
  for (const [dr, dc] of DIRS) {
    const nr = cr + dr
    const nc = cc + dc
    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue
    const nk = keyOf(nr, nc)
    if (walls.has(nk) || explored.has(nk)) continue

    const nextG = currG + 1
    if (algo === 'astar') {
      const prevG = gScore.get(nk)
      if (prevG === undefined || nextG < prevG) {
        gScore.set(nk, nextG)
        parent.set(nk, currentKey)
        if (!frontier.includes(nk)) frontier.push(nk)
      }
    } else if (!frontier.includes(nk)) {
      gScore.set(nk, nextG)
      parent.set(nk, currentKey)
      frontier.push(nk)
    }
  }

  return { frontier, explored, parent, gScore, path: [], done: frontier.length === 0, found: false }
}

/* -------------------------------------------------------------------------- */
/*                                 COMPONENT                                  */
/* -------------------------------------------------------------------------- */

export function SearchSim() {
  const [viewMode, setViewMode] = useState<ViewMode>('tree')
  const [algo, setAlgo] = useState<Algo>('bfs')
  const [heuristic, setHeuristic] = useState<Heuristic>('manhattan')
  const [running, setRunning] = useState(false)
  const [speedMs, setSpeedMs] = useState(450)

  // Tree state
  const [treeSearch, setTreeSearch] = useState<TreeSearchState>(() => initTreeSearch())

  // Grid state
  const [tool, setTool] = useState<Tool>('wall')
  const [start, setStart] = useState<Coord>({ r: 4, c: 2 })
  const [goal, setGoal] = useState<Coord>({ r: 4, c: 13 })
  const [walls, setWalls] = useState<Set<string>>(() => makeBarrierPreset())
  const [gridSearch, setGridSearch] = useState<GridSearchState>(() => initGridSearch({ r: 4, c: 2 }))
  const painting = useRef<'add' | 'remove' | null>(null)

  const resetCurrent = useCallback(
    (nextStart: Coord = start) => {
      setRunning(false)
      setTreeSearch(initTreeSearch())
      setGridSearch(initGridSearch(nextStart))
    },
    [start]
  )

  useEffect(() => {
    if (!running) return
    const delay = viewMode === 'tree' ? Math.max(250, speedMs) : Math.min(140, Math.round(speedMs / 6))
    const timer = window.setInterval(() => {
      if (viewMode === 'tree') {
        setTreeSearch((prev) => {
          if (prev.done) {
            setRunning(false)
            return prev
          }
          const next = stepTreeSearch(prev, algo)
          if (next.done) setRunning(false)
          return next
        })
      } else {
        setGridSearch((prev) => {
          if (prev.done) {
            setRunning(false)
            return prev
          }
          const next = stepGridSearch(prev, algo, heuristic, goal, walls)
          if (next.done) setRunning(false)
          return next
        })
      }
    }, delay)
    return () => window.clearInterval(timer)
  }, [running, viewMode, algo, heuristic, goal, walls, speedMs])

  const treeFrontierIds = useMemo(() => new Set(treeSearch.frontier.map((f) => f.id)), [treeSearch.frontier])
  const treeExploredIds = useMemo(() => new Set(treeSearch.explored), [treeSearch.explored])
  const treePathIds = useMemo(() => new Set(treeSearch.path), [treeSearch.path])

  const gridPathSet = useMemo(() => new Set(gridSearch.path), [gridSearch.path])
  const gridFrontierSet = useMemo(() => new Set(gridSearch.frontier), [gridSearch.frontier])

  function handleCellAction(r: number, c: number, isDrag = false) {
    const k = keyOf(r, c)
    const isStart = r === start.r && c === start.c
    const isGoal = r === goal.r && c === goal.c
    if (tool === 'start') {
      if (isDrag || isGoal || walls.has(k)) return
      const next = { r, c }
      setStart(next)
      resetCurrent(next)
      return
    }
    if (tool === 'goal') {
      if (isDrag || isStart || walls.has(k)) return
      setGoal({ r, c })
      resetCurrent()
      return
    }
    if (isStart || isGoal) return
    setWalls((prev) => {
      const next = new Set(prev)
      if (!isDrag) painting.current = next.has(k) ? 'remove' : 'add'
      if (painting.current === 'remove') next.delete(k)
      else next.add(k)
      return next
    })
    resetCurrent()
  }

  function loadGridPreset(preset: 'barrier' | 'maze' | 'open') {
    setRunning(false)
    const nextStart = { r: 4, c: 2 }
    const nextGoal = { r: 4, c: 13 }
    setStart(nextStart)
    setGoal(nextGoal)
    if (preset === 'barrier') setWalls(makeBarrierPreset())
    else if (preset === 'maze') setWalls(makeMazePreset())
    else setWalls(new Set())
    setGridSearch(initGridSearch(nextStart))
  }

  const isDone = viewMode === 'tree' ? treeSearch.done : gridSearch.done
  const gridPathLength = gridSearch.found ? Math.max(0, gridSearch.path.length - 1) : 0
  const treePathCost = treeSearch.found ? treeSearch.gMap['G'] ?? 0 : 0

  return (
    <div
      className="space-y-6 rounded-2xl border border-[#eadbd4] bg-white p-6"
      onMouseUp={() => { painting.current = null }}
      onMouseLeave={() => { painting.current = null }}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#f7ebe6] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#800000]">
            AI-1 · Interactive Search Visualizer
          </span>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
            Search Algorithms: BFS, DFS &amp; A*
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Use <strong>Tree Mode</strong> to clearly see how Queue (BFS), Stack (DFS), and Priority Queue (A*) expand nodes, or switch to <strong>Grid Mode</strong> to test walls and heuristics.
          </p>
        </div>

        <div className="flex rounded-xl border border-stone-300 bg-[#faf7f2] p-1">
          <button
            type="button"
            onClick={() => { setViewMode('tree'); setRunning(false) }}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
              viewMode === 'tree' ? 'bg-[#800000] text-white' : 'text-slate-700 hover:bg-white'
            }`}
          >
            Tree Mode (Easy to Follow)
          </button>
          <button
            type="button"
            onClick={() => { setViewMode('grid'); setRunning(false) }}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
              viewMode === 'grid' ? 'bg-[#800000] text-white' : 'text-slate-700 hover:bg-white'
            }`}
          >
            Grid Mode (Maze)
          </button>
        </div>
      </div>

      <div className="grid gap-4 rounded-xl border border-stone-200 bg-[#faf7f2] p-4 md:grid-cols-3">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Algorithm
          </label>
          <select
            value={algo}
            onChange={(e) => {
              setAlgo(e.target.value as Algo)
              resetCurrent()
            }}
            className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-slate-800"
          >
            <option value="bfs">BFS — Breadth-First (FIFO Queue)</option>
            <option value="dfs">DFS — Depth-First (LIFO Stack)</option>
            <option value="astar">A* — Informed (f = g + h)</option>
          </select>
        </div>

        {viewMode === 'grid' ? (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Heuristic (A* only)
            </label>
            <select
              value={heuristic}
              disabled={algo !== 'astar'}
              onChange={(e) => {
                setHeuristic(e.target.value as Heuristic)
                resetCurrent()
              }}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 disabled:opacity-50"
            >
              <option value="manhattan">Manhattan (|dx| + |dy|)</option>
              <option value="euclidean">Euclidean (√(dx² + dy²))</option>
            </select>
          </div>
        ) : (
          <div className="flex flex-col justify-center rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs text-slate-600">
            <strong className="text-[#800000]">How {algo.toUpperCase()} picks next:</strong>
            {algo === 'bfs' && 'Pops the oldest node in the Queue (level by level).'}
            {algo === 'dfs' && 'Pops the newest node on the Stack (deepest branch first).'}
            {algo === 'astar' && 'Pops the node with smallest f(n) = g(n) + h(n).'}
          </div>
        )}

        <div>
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <label htmlFor="ai1-speed">Animation Speed</label>
            <span className="text-[#800000]">{speedMs} ms</span>
          </div>
          <input
            id="ai1-speed"
            type="range"
            min={150}
            max={900}
            step={50}
            value={speedMs}
            onChange={(e) => setSpeedMs(Number(e.target.value))}
            className="mt-3 w-full accent-[#800000]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (isDone) resetCurrent()
            setRunning((r) => !r)
          }}
          className="rounded-lg bg-[#800000] px-4 py-2 text-sm font-semibold text-white hover:bg-[#660000]"
        >
          {running ? 'Pause' : isDone ? 'Run Again' : 'Auto Run'}
        </button>
        <button
          type="button"
          disabled={running}
          onClick={() => {
            if (viewMode === 'tree') setTreeSearch((p) => stepTreeSearch(p, algo))
            else setGridSearch((p) => stepGridSearch(p, algo, heuristic, goal, walls))
          }}
          className="rounded-lg border border-[#800000] px-4 py-2 text-sm font-semibold text-[#800000] hover:bg-[#fff7f2] disabled:opacity-50"
        >
          Step 1 Node
        </button>
        <button
          type="button"
          onClick={() => resetCurrent()}
          className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-stone-50"
        >
          Reset
        </button>
      </div>

      {viewMode === 'tree' ? (
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
            <svg viewBox="0 0 520 320" className="w-full" role="img" aria-label="Search tree visualization">
              {Object.values(TREE_NODES).map((node) =>
                node.children.map((edge) => {
                  const child = TREE_NODES[edge.id]
                  const inPath =
                    treePathIds.has(node.id) &&
                    treePathIds.has(child.id) &&
                    treeSearch.parentMap[child.id] === node.id
                  const mx = (node.x + child.x) / 2
                  const my = (node.y + child.y) / 2
                  return (
                    <g key={`${node.id}-${edge.id}`}>
                      <line
                        x1={node.x}
                        y1={node.y}
                        x2={child.x}
                        y2={child.y}
                        stroke={inPath ? '#800000' : '#cbd5e1'}
                        strokeWidth={inPath ? 3.5 : 1.8}
                      />
                      <circle cx={mx} cy={my} r={9} fill="#faf7f2" />
                      <text x={mx} y={my + 3.5} textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
                        {edge.cost}
                      </text>
                    </g>
                  )
                })
              )}

              {Object.values(TREE_NODES).map((node) => {
                const isPath = treePathIds.has(node.id)
                const isCurrent = treeSearch.current === node.id
                const isExplored = treeExploredIds.has(node.id)
                const isFrontier = treeFrontierIds.has(node.id)

                let fill = '#ffffff'
                let stroke = '#64748b'
                let textFill = '#1e293b'

                if (isPath) {
                  fill = '#800000'
                  stroke = '#5c0000'
                  textFill = '#ffffff'
                } else if (isCurrent) {
                  fill = '#f59e0b'
                  stroke = '#b45309'
                  textFill = '#ffffff'
                } else if (isExplored) {
                  fill = '#fecdd3'
                  stroke = '#be123c'
                } else if (isFrontier) {
                  fill = '#bae6fd'
                  stroke = '#0284c7'
                }

                return (
                  <g key={node.id}>
                    <circle cx={node.x} cy={node.y} r={20} fill={fill} stroke={stroke} strokeWidth={2.5} />
                    <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize="13" fontWeight="700" fill={textFill}>
                      {node.id}
                    </text>
                    <text x={node.x + 24} y={node.y + 4} fontSize="10" fontWeight="600" fill="#64748b">
                      h={node.h}
                    </text>
                  </g>
                )
              })}
            </svg>

            <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs text-slate-600">
              <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-3 rounded-full bg-sky-200 border border-sky-600" /> Frontier</span>
              <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-3 rounded-full bg-amber-500" /> Current</span>
              <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-3 rounded-full bg-rose-200 border border-rose-600" /> Explored</span>
              <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-3 rounded-full bg-[#800000]" /> Final Path</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-[#eadbd4] bg-[#fff7f2] p-4 text-sm text-slate-800">
              <p className="text-xs font-bold uppercase tracking-wider text-[#800000]">Step Explanation</p>
              <p className="mt-1.5 leading-6">{treeSearch.log}</p>
            </div>

            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {algo === 'bfs' ? 'Frontier (FIFO Queue)' : algo === 'dfs' ? 'Frontier (LIFO Stack)' : 'Frontier (Priority Queue)'}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {treeSearch.frontier.length === 0 ? (
                  <span className="text-xs text-slate-500">Empty</span>
                ) : (
                  (algo === 'astar'
                    ? [...treeSearch.frontier].sort((a, b) => a.f - b.f)
                    : treeSearch.frontier
                  ).map((item) => (
                    <span key={item.id} className="rounded-md border border-sky-300 bg-sky-100 px-2.5 py-1 font-mono text-xs font-bold text-sky-900">
                      {item.id} {algo === 'astar' ? `(f=${item.f})` : `(g=${item.g})`}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">Explored Order</p>
              <p className="mt-1.5 font-mono text-xs font-semibold text-slate-800">
                {treeSearch.explored.length > 0 ? treeSearch.explored.join(' → ') : 'None yet'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3">
                <p className="text-xs font-semibold uppercase text-slate-500">Nodes expanded</p>
                <p className="mt-1 text-2xl font-bold text-[#800000]">{treeSearch.explored.length}</p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3">
                <p className="text-xs font-semibold uppercase text-slate-500">Path cost</p>
                <p className="mt-1 text-2xl font-bold text-slate-800">
                  {treeSearch.found ? treePathCost : '—'}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1.5">
              {([
                ['wall', 'Draw Walls'],
                ['start', 'Move Start'],
                ['goal', 'Move Goal'],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTool(id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    tool === id ? 'bg-[#800000] text-white' : 'border border-stone-300 text-slate-700 hover:bg-[#fff7f2]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => loadGridPreset('barrier')} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#fff7f2]">U-Barrier</button>
              <button type="button" onClick={() => loadGridPreset('maze')} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#fff7f2]">Maze</button>
              <button type="button" onClick={() => loadGridPreset('open')} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#fff7f2]">Clear Walls</button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div
              className="mx-auto grid w-fit select-none gap-[2px] rounded-xl border border-stone-300 bg-stone-200 p-2"
              style={{ gridTemplateColumns: `repeat(${COLS}, minmax(24px, 30px))` }}
            >
              {Array.from({ length: ROWS * COLS }, (_, idx) => {
                const r = Math.floor(idx / COLS)
                const c = idx % COLS
                const k = keyOf(r, c)
                const isStart = r === start.r && c === start.c
                const isGoal = r === goal.r && c === goal.c
                const isWall = walls.has(k)
                const isPath = gridPathSet.has(k)
                const isExplored = gridSearch.explored.has(k)
                const isFrontier = gridFrontierSet.has(k)

                let bg = 'bg-white hover:bg-stone-100'
                let text = ''
                if (isStart) { bg = 'bg-emerald-600 text-white'; text = 'S' }
                else if (isGoal) { bg = 'bg-amber-500 text-white'; text = 'G' }
                else if (isWall) { bg = 'bg-slate-800' }
                else if (isPath) { bg = 'bg-[#800000] text-white' }
                else if (isExplored) { bg = 'bg-rose-200' }
                else if (isFrontier) { bg = 'bg-sky-200' }

                return (
                  <button
                    key={k}
                    type="button"
                    onMouseDown={() => handleCellAction(r, c, false)}
                    onMouseEnter={(e) => {
                      if (e.buttons === 1 && tool === 'wall') handleCellAction(r, c, true)
                    }}
                    className={`flex h-7 w-7 items-center justify-center rounded-[3px] text-[10px] font-bold ${bg}`}
                  >
                    {text}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3">
              <p className="text-xs font-semibold uppercase text-slate-500">Nodes explored</p>
              <p className="mt-1 text-2xl font-bold text-[#800000]">{gridSearch.explored.size}</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3">
              <p className="text-xs font-semibold uppercase text-slate-500">Frontier size</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">{gridSearch.frontier.length}</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3">
              <p className="text-xs font-semibold uppercase text-slate-500">Path length</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">{gridSearch.done ? (gridSearch.found ? `${gridPathLength} steps` : 'No path') : '—'}</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-[#faf7f2] p-3">
              <p className="text-xs font-semibold uppercase text-slate-500">Path cost</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">{gridSearch.done ? (gridSearch.found ? gridPathLength : '∞') : '—'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
