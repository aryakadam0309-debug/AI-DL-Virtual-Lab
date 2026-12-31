import type { Level } from '@/lib/experiments'

export interface AiExperimentContent {
  level: Level
  prerequisites: string[]
  prerequisiteLabel: string
  unlockLabel: string
  aim: string
  learningObjectives: string[]
  theorySections: { title: string; content: string }[]
  procedure: string[]
  observationColumns: string[]
  references: string[]
  exercises: { question: string; answer: string }[]
  vivaQuestions: { question: string; answer: string }[]
}

export const aiExperimentContent: Record<string, AiExperimentContent> = {
  'AI-1': {
    level: 'Beginner',
    prerequisites: [],
    prerequisiteLabel: 'None beyond Stage 1',
    unlockLabel: 'AI-2, AI-5',
    aim: 'To compare how breadth-first search, depth-first search and A* explore a grid, and to see what a heuristic buys.',
    learningObjectives: [
      'Define a search problem: states, initial state, actions, goal test and path cost.',
      'Explain how the frontier and the explored set work in graph search.',
      'Run BFS, DFS and A* by hand and compare nodes explored, path length and path cost.',
      'Explain admissible and consistent heuristics and why they make A* optimal.',
      'Compare the Manhattan and Euclidean heuristics on a 4-move grid.',
    ],
    theorySections: [
      {
        title: '1. What a search problem is',
        content: [
          'A search problem describes a task as moving between states. A state is one situation (here, one cell of the grid). The agent starts in the initial state, applies actions (move up, down, left or right) and stops when the goal test says it has reached the goal. Each move has a step cost, and the path cost is the sum of step costs.',
          'Search problem = (initial state, actions, transition model, goal test, path cost)',
          'Grid in the lab: state = cell (x, y); actions = 4 moves; every step costs 1; walls are blocked cells',
          'The frontier is the set of nodes that have been generated but not yet expanded. The explored set holds nodes already expanded. Graph search never re-expands an explored node, so it does not loop in a grid.',
        ].join('\n\n'),
      },
      {
        title: '2. Uninformed search: BFS, DFS and uniform-cost',
        content: [
          'Uninformed (blind) search uses only the problem definition, with no hint about where the goal is.',
          '- **BFS (breadth-first):** frontier is a FIFO queue. It expands all nodes at depth d before depth d+1. It finds the path with the fewest steps, so it is optimal when every step costs the same.',
          '- **DFS (depth-first):** frontier is a LIFO stack. It goes deep along one branch before backing up. It uses little memory but the path it finds can be very long, so it is not optimal.',
          '- **Uniform-cost search (Dijkstra\'s algorithm):** frontier is a priority queue ordered by g(n), the cost so far. It is optimal for any positive step costs [3].',
          'Algorithm | Frontier | Complete? | Optimal? | Time | Memory',
          'BFS | FIFO queue | Yes (finite b) | Yes, equal costs | O(bᵈ) | O(bᵈ)',
          'DFS | LIFO stack | No in general* | No | O(bᵐ) | O(b·m)',
          'Uniform-cost | Priority by g | Yes | Yes | O(b^(1+C*/ε)) | same order',
          'Iterative deepening † | Repeated DFS | Yes | Yes, equal costs | O(bᵈ) | O(b·d)',
          'b = branching factor, d = depth of the shallowest goal, m = maximum depth. *DFS with a visited set is complete on a finite grid; without it, DFS can loop forever on cycles. († Explained in the theory only.)',
        ].join('\n\n'),
      },
      {
        title: '3. Informed search: greedy best-first and A*',
        content: [
          'Informed search uses a heuristic h(n), an estimate of the cost from n to the goal.',
          'Greedy best-first: f(n) = h(n)   (fast, not optimal)',
          'A*: f(n) = g(n) + h(n)   (g = cost so far, h = estimated cost to go)',
          'Weighted A* †: f(n) = g(n) + w·h(n), w > 1   (faster, cost at most w × optimal)',
          'Greedy search chases the goal and ignores the cost so far, so it can take a long path. A* balances both and is optimal when h is well behaved.',
        ].join('\n\n'),
      },
      {
        title: '4. Heuristics: admissible and consistent',
        content: [
          'Admissible: h(n) ≤ h*(n) for every n (never overestimates the true remaining cost)',
          'Consistent: h(n) ≤ c(n, n′) + h(n′) for every step n → n′ (triangle inequality)',
          'Consistent ⇒ admissible. A* with a consistent h is optimal and never needs to re-expand a node.',
          'Heuristic | Formula (from (x₁,y₁) to goal (x₂,y₂)) | 4-move grid | 8-move grid, diagonal cost 1',
          'Manhattan | |x₁−x₂| + |y₁−y₂| | Admissible, consistent | Not admissible',
          'Euclidean | √((x₁−x₂)² + (y₁−y₂)²) | Admissible, consistent | Admissible',
          'Chebyshev † | max(|x₁−x₂|, |y₁−y₂|) | Admissible but weak | Admissible, exact on empty grid',
          'On a 4-move grid Manhattan ≥ Euclidean everywhere and both are admissible, so Manhattan dominates: A* with Manhattan never expands more nodes than with Euclidean (apart from tie-breaking) and usually expands fewer. The heuristic h = 0 is admissible and turns A* into uniform-cost search.',
        ].join('\n\n'),
      },
      {
        title: '5. Reading the lab counters',
        content: [
          '- **Nodes explored:** nodes taken off the frontier and expanded. Lower means more efficient search.',
          '- **Path length:** number of moves in the path found.',
          '- **Path cost:** sum of step costs (equal to length when every step costs 1).',
          '- **Compare algorithms on the same maze:** BFS and A* give the same shortest cost; A* explores fewer nodes; DFS may give a longer path.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- A* needs memory for the whole frontier, which can be huge on large problems; IDA* [4] trades time for memory.',
          '- The quality of A* depends on the heuristic. A weak heuristic makes A* behave like BFS.',
          '- The lab grid has unit costs and 4 moves. Real maps have varying costs, one-way moves and moving obstacles.',
          '- Walls are static; nothing in the lab models a changing environment (that needs replanning, for example D* Lite †).',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Route planning in maps and navigation software.',
          '- Pathfinding for characters in games and robots in warehouses.',
          '- Puzzle solving (8-puzzle, Rubik\'s cube) and network routing.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**A* on a small grid.** Start S = (0,0), goal G = (2,2), a wall at (1,1), 4 moves, cost 1, Manhattan heuristic.',
          'Node | g | h (Manhattan to G) | f = g + h',
          'S (0,0) | 0 | 4 | 4',
          '(1,0) | 1 | 3 | 4',
          '(2,0) | 2 | 2 | 4',
          '(2,1) | 3 | 1 | 4',
          'G (2,2) | 4 | 0 | 4',
          'Every node on the optimal path has f = 4, which equals the true shortest cost, so the path S → (1,0) → (2,0) → (2,1) → G has cost 4.',
          '**BFS growth in an empty grid.** On a large empty 4-move grid, the number of cells at Manhattan distance d from the start is 4d (d ≥ 1). The cells within distance 3 are 1 + 4 + 8 + 12 = 25. BFS must expand all of these before it can reach a goal at distance 4, while A* with Manhattan heads almost straight to the goal.',
          'Tip: Theory-only topics marked with † (iterative deepening, IDA*, weighted A*, diagonal moves, variable step costs and D* Lite) are explained in the notes but not available in the lab simulation.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the AI-1 simulation, draw a few walls and set the start and goal in opposite corners.',
      'Run BFS and note nodes explored, path length and cost.',
      'Run DFS on the same maze and note the same three numbers.',
      'Run A* with Manhattan, then with Euclidean, and note the numbers.',
      'Add a long wall between start and goal and repeat all runs.',
      'Write which algorithm explored the fewest nodes and which gave the shortest path.',
    ],
    observationColumns: ['Algorithm', 'Heuristic', 'Nodes explored', 'Path length', 'Path cost', 'Shortest? (Y/N)'],
    references: [
      '[1] Russell and Norvig 2021, Artificial Intelligence: A Modern Approach, 4th ed., Ch. 3',
      '[2] Hart, Nilsson and Raphael 1968, IEEE Trans. Systems Science and Cybernetics 4(2):100–107 (A*)',
      '[3] Dijkstra 1959, Numerische Mathematik 1:269–271',
      '[4] Korf 1985, Artificial Intelligence 27(1):97–109 (iterative-deepening A*)',
      '[5] Cormen et al. 2022, Introduction to Algorithms, 4th ed., Ch. 20 (graph searching)',
      '[6] Patel, Introduction to A* (Red Blob Games, online tutorial)',
    ],
    exercises: [
      {
        question: 'Compute the Manhattan and Euclidean distance from (1,2) to (4,6).',
        answer: 'Manhattan = 3 + 4 = 7. Euclidean = √(9 + 16) = 5.',
      },
      {
        question: 'A tree has b = 2. How many nodes does BFS generate up to depth 10 in the worst case?',
        answer: '1 + 2 + 4 + ... + 2¹⁰ = 2¹¹ − 1 = 2047 nodes.',
      },
      {
        question: 'A node has g = 6 and h = 4. What is f for A*? What is f for greedy search?',
        answer: 'A*: f = 10. Greedy: f = h = 4.',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why is BFS optimal only when step costs are equal?',
        answer: 'BFS finds the shallowest goal (fewest steps). With unequal costs the fewest steps may not be the cheapest path.',
      },
      {
        question: 'What makes a heuristic admissible?',
        answer: 'It never overestimates the true cost to the goal, so A* never discards the best path.',
      },
      {
        question: 'Why can greedy search return a poor path?',
        answer: 'It orders nodes by h only and ignores the cost already spent.',
      },
      {
        question: 'Why does DFS use less memory than BFS?',
        answer: 'It keeps only the current branch and its siblings, O(b·m), not a whole level.',
      },
    ],
  },

  'AI-2': {
    level: 'Intermediate',
    prerequisites: ['AI-1'],
    prerequisiteLabel: 'AI-1',
    unlockLabel: 'AI-4',
    aim: 'To solve Sudoku and scheduling puzzles with backtracking, forward checking and arc consistency, and to see how constraints prune the search space.',
    learningObjectives: [
      'Describe a problem as variables, domains and constraints.',
      'Explain backtracking search and count assignments and backtracks.',
      'Explain forward checking and arc consistency (AC-3) with small examples.',
      'Use the MRV, degree and least-constraining-value heuristics and explain why they cut the search.',
      'Explain why propagation helps but does not always solve a puzzle on its own.',
    ],
    theorySections: [
      {
        title: '1. What a CSP is',
        content: [
          'A constraint satisfaction problem (CSP) has three parts: a set of variables X, a domain D for each variable (the values it may take), and a set of constraints that say which combinations of values are allowed. A solution is a complete assignment (every variable has a value) that breaks no constraint.',
          'CSP = (X, D, C)',
          'Sudoku: X = 81 cells; D = {1,...,9} (a given clue has a one-value domain); C = 27 all-different constraints (9 rows, 9 columns, 9 boxes)',
          'Scheduling: X = tasks or exams; D = time slots; C = no two linked tasks share a slot or resource',
          'Constraints can be unary (one variable, for example X ≠ 3), binary (two variables, for example A ≠ B) or global (many variables, for example AllDifferent). A binary CSP can be drawn as a constraint graph: nodes are variables and edges are constraints.',
        ].join('\n\n'),
      },
      {
        title: '2. Backtracking search',
        content: [
          'Backtracking assigns one variable at a time. After each assignment it checks the constraints. If a variable has no legal value left, the search backtracks: it undoes the last assignment and tries another value.',
          'BACKTRACK(assignment): if complete, return it; pick an unassigned variable; for each value in its domain: if consistent, assign and recurse; if the recursion fails, undo and try the next value; return failure',
          'Plain backtracking checks a value only against variables that are already assigned, so it finds a dead end late. The lab counts assignments (values tried) and backtracks (undo steps). Fewer of each means a better solver.',
        ].join('\n\n'),
      },
      {
        title: '3. Inference: forward checking and arc consistency',
        content: [
          '- **Forward checking (FC):** after assigning X = v, delete v-conflicting values from the domains of X\'s unassigned neighbours. If any neighbour\'s domain becomes empty, backtrack at once [3].',
          '- **Arc consistency:** an arc (Xi, Xj) is consistent if every value in Di has at least one supporting value in Dj. REVISE(Xi, Xj) removes unsupported values from Di.',
          '- **AC-3** keeps a queue of arcs, runs REVISE, and re-adds the arcs affected by any removal [2]. It takes O(c·d³) time for c binary constraints and domain size d.',
          '- **MAC (maintaining arc consistency)** runs AC-3 after every assignment. It prunes more than FC but costs more per step.',
          'REVISE(Xi, Xj): remove x from Di if no y in Dj satisfies the constraint (x, y)',
          'Example: A < B with Dᴀ = Dʙ = {1,2,3} → remove A = 3 (no larger B) and B = 1 (no smaller A) → Dᴀ = {1,2}, Dʙ = {2,3}',
          'Arc consistency is a necessary condition, not a guarantee. After propagation a puzzle can still need search; a domain that becomes empty proves there is no solution along that branch.',
        ].join('\n\n'),
      },
      {
        title: '4. Ordering heuristics',
        content: [
          '- **MRV (minimum remaining values, fail-first):** choose the variable with the fewest legal values left. It meets failures early and prunes the tree.',
          '- **Degree heuristic:** break ties by choosing the variable that constrains the most unassigned variables.',
          '- **Least-constraining value (LCV):** try first the value that rules out the fewest choices for neighbours, keeping the future flexible.',
          'Variable ordering (MRV, degree) tries to fail early; value ordering (LCV) tries to succeed early. In Sudoku, MRV means picking the cell with the fewest candidates; a cell with one candidate is filled at once.',
        ].join('\n\n'),
      },
      {
        title: '5. Beyond the lab †',
        content: [
          '- Tree-structured CSPs can be solved in O(n·d²) time without backtracking.',
          '- Min-conflicts local search [6] repairs a full but conflicting assignment; it solves very large n-queens boards quickly.',
          '- Global constraints such as AllDifferent propagate more strongly than the equal set of pairwise ≠ constraints (a row of 9 cells needs 36 pairwise constraints).',
          '- Modern solvers (constraint programming, SAT and SMT, OR-Tools CP-SAT) combine propagation, learning and clever search [5].',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- CSP solving is NP-hard in general: propagation helps in practice but the worst case is still exponential.',
          '- The lab handles discrete, finite domains and binary or all-different constraints. Continuous domains and soft preferences need other methods.',
          '- Arc consistency does not detect every inconsistency; some unsolvable instances survive propagation and only search proves them unsolvable.',
          '- Puzzle examples are small. Industrial scheduling adds costs and preferences (constraint optimisation).',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Timetabling, exam and shift scheduling.',
          '- Sudoku, crosswords and n-queens puzzles.',
          '- Resource allocation, configuration of products and register allocation in compilers.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Forward checking on a chain.** Variables A, B, C with domains {R, G}, constraints A ≠ B and B ≠ C. Assign A = R: forward checking sets D(B) = {G}; C is not a neighbour of A, so D(C) stays {R, G}. Assign B = G: D(C) = {R}. Assign C = R. Solution: A = R, B = G, C = R, found with no backtracking.',
          '**Failure that only arc consistency sees.** Three mutually different variables A, B, C with two colours {R, G}. Assign A = R: forward checking gives D(B) = D(C) = {G}, and no domain is empty yet. Arc consistency checks the arc (B, C): B = G has no supporting value in D(C), because C must differ from B and C only has G. D(B) becomes empty, so the solver backtracks and soon proves that no solution exists. Forward checking would only find this after it tried to assign B.',
          '**Sudoku candidates.** A cell\'s row holds {1,2,3,4}, its column holds {5,6} and its box holds {7}. Used digits = {1,2,3,4,5,6,7}, so the candidates are {8, 9} (2 candidates).',
          'Tip: Theory-only topics marked with † (min-conflicts local search, tree-structured CSPs and global-constraint propagation) are explained in the theory only.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the AI-2 simulation and load an easy Sudoku.',
      'Run plain backtracking and note assignments and backtracks.',
      'Run forward checking on the same puzzle and note the counters.',
      'Run arc consistency with MRV and note the counters.',
      'Repeat with a hard puzzle and compare the three solvers.',
      'Write which technique reduced backtracks most and why.',
    ],
    observationColumns: ['Puzzle', 'Solver', 'Assignments', 'Backtracks', 'Solved? (Y/N)'],
    references: [
      '[1] Russell and Norvig 2021, Artificial Intelligence: A Modern Approach, 4th ed., Ch. 6',
      '[2] Mackworth 1977, Artificial Intelligence 8(1):99–118 (AC-3, consistency in networks of relations)',
      '[3] Haralick and Elliott 1980, Artificial Intelligence 14(3):263–313 (forward checking)',
      '[4] Dechter 2003, Constraint Processing, Morgan Kaufmann',
      '[5] Rossi, van Beek and Walsh (eds.) 2006, Handbook of Constraint Programming, Elsevier',
      '[6] Minton et al. 1992, Artificial Intelligence 58(1–3):161–205 (min-conflicts)',
    ],
    exercises: [
      {
        question: 'How many AllDifferent constraints does a standard Sudoku have?',
        answer: '27: 9 rows + 9 columns + 9 boxes.',
      },
      {
        question: 'How many complete assignments exist for 3 variables, each with domain size 4, before constraints?',
        answer: '4³ = 64.',
      },
      {
        question: 'Domains Dᴀ = {1,2,3}, Dʙ = {1,2,3} and A > B. Apply REVISE(A, B) and REVISE(B, A).',
        answer: 'REVISE(A,B) removes A = 1 (no smaller B): Dᴀ = {2,3}. REVISE(B,A) removes B = 3 (no larger A): Dʙ = {1,2}.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is the difference between a variable and its domain?',
        answer: 'A variable is the unknown to assign; its domain is the set of values it may take.',
      },
      {
        question: 'Why is MRV called fail-first?',
        answer: 'It picks the most constrained variable, which is the one most likely to fail soon, so dead ends are found early.',
      },
      {
        question: 'Does arc consistency always solve a Sudoku?',
        answer: 'No. It removes impossible values, but a puzzle can still need search.',
      },
      {
        question: 'What does an empty domain tell the solver?',
        answer: 'The current partial assignment cannot be completed, so it must backtrack.',
      },
    ],
  },

  'AI-3': {
    level: 'Intermediate',
    prerequisites: ['ST-1'],
    prerequisiteLabel: 'ST-1',
    unlockLabel: 'AI-5',
    aim: 'To build a small fuzzy controller (temperature to fan speed) and to follow how fuzzification, rules, aggregation and defuzzification turn vague inputs into one crisp output.',
    learningObjectives: [
      'Explain how a fuzzy set differs from a crisp set and what a membership degree means.',
      'Compute triangular and trapezoidal membership values by hand.',
      'Apply the AND (min), OR (max) and NOT (1 − μ) operators.',
      'Carry out Mamdani inference: fuzzify, fire rules, clip, aggregate and defuzzify by centroid.',
      'Explain how overlap and the shape of membership functions change the controller output.',
    ],
    theorySections: [
      {
        title: '1. Crisp sets and fuzzy sets',
        content: [
          'A crisp set answers yes or no: a person of 1.80 m is either in the set "tall" or not. A fuzzy set [1] allows partial membership. Each element x has a membership degree μ(x) between 0 and 1. A person of 1.75 m might be tall to degree 0.6.',
          'Crisp set: μ(x) ∈ {0, 1}',
          'Fuzzy set: μ(x) ∈ [0, 1]',
          'Linguistic variable: Temperature with terms {Cold, Warm, Hot}, each term is a fuzzy set',
          'A membership degree is a degree of truth, not a probability. "Warm to degree 0.7" does not mean a 70% chance of being warm.',
        ].join('\n\n'),
      },
      {
        title: '2. Membership functions',
        content: [
          'A membership function (MF) draws the fuzzy set. The lab uses triangular and trapezoidal shapes.',
          'Triangular (a, b, c): μ(x) = 0 for x ≤ a or x ≥ c; (x − a)/(b − a) for a < x ≤ b; (c − x)/(c − b) for b < x < c',
          'Trapezoidal (a, b, c, d): rises from a to b, equals 1 from b to c, falls from c to d',
          'Gaussian †: μ(x) = exp(−(x − m)² / (2σ²))',
          'Neighbouring sets normally overlap, so that an input belongs a little to two sets. The overlap gives smooth control.',
        ].join('\n\n'),
      },
      {
        title: '3. Fuzzy operators',
        content: [
          'Operation | Zadeh operator | Alternative',
          'AND (A ∩ B) | min(μA, μB) | product μA · μB',
          'OR (A ∪ B) | max(μA, μB) | probabilistic sum μA + μB − μA·μB',
          'NOT (A′) | 1 − μA | —',
          'These operators reduce to ordinary AND, OR and NOT when every membership is 0 or 1. The lab uses min, max and 1 − μ.',
        ].join('\n\n'),
      },
      {
        title: '4. Mamdani fuzzy inference',
        content: [
          'A fuzzy controller [2] has a rule base of IF-THEN rules and four steps.',
          '- **Fuzzification:** turn the crisp input into membership degrees of each input set.',
          '- **Rule evaluation:** the firing strength of a rule is the AND (min) of its antecedent degrees.',
          '- **Implication and aggregation:** clip each output set at its rule\'s firing strength (min), then combine all clipped sets with max.',
          '- **Defuzzification:** turn the aggregated set into one crisp number. The centroid (centre of gravity) is the usual choice.',
          'Rules: IF Temp is Cold THEN Fan is Low; IF Temp is Warm THEN Fan is Medium; IF Temp is Hot THEN Fan is High',
          'Centroid: x* = ∫ x·μ(x) dx / ∫ μ(x) dx   (discrete: Σ xᵢμᵢ / Σ μᵢ)',
          'Other defuzzifiers †: bisector, mean of maxima, smallest/largest of maxima',
        ].join('\n\n'),
      },
      {
        title: '5. Takagi–Sugeno inference †',
        content: [
          'In the Sugeno model [3] each rule\'s output is a number (or a linear function of the inputs) instead of a fuzzy set. The final output is a weighted average, so no area integral is needed and the model is faster and easy to tune with data.',
          'y = Σ wᵢ zᵢ / Σ wᵢ   (wᵢ = firing strength of rule i, zᵢ = its output value)',
        ].join('\n\n'),
      },
      {
        title: '6. Design tips',
        content: [
          '- Use 3 to 7 sets per variable; more sets mean many more rules (a full rule base with m sets and n inputs has mⁿ rules).',
          '- Cover the whole input range so that every input fires at least one rule.',
          '- Overlap of about 25% to 50% between neighbours gives a smooth output; no overlap gives step-like output.',
          '- Tune shapes by simulation; fuzzy rules capture expert knowledge but need testing.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Membership functions and rules are chosen by hand, so quality depends on expert knowledge; there is no automatic guarantee of optimality.',
          '- The number of rules grows exponentially with the number of inputs (the rule explosion).',
          '- Fuzzy outputs are not probabilities; do not combine them with probability rules without care.',
          '- The lab controller has one input and one output. Real controllers add error and rate-of-change inputs and are checked for stability.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Washing machines, air conditioners and rice cookers (smooth control from vague rules).',
          '- Industrial process control, automatic gearboxes and anti-lock braking.',
          '- Decision support such as credit scoring and medical triage rules.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Temperature to fan speed.** Temperature sets (°C): Cold = triangle (0, 0, 20), Warm = (10, 20, 30), Hot = (20, 40, 40). Fan speed sets (%): Low = (0, 0, 50), Medium = (25, 50, 75), High = (50, 100, 100). Rules: Cold → Low, Warm → Medium, Hot → High.',
          '1. Fuzzify T = 15 °C: μCold = (20 − 15)/20 = 0.25; μWarm = (15 − 10)/10 = 0.5; μHot = 0 (15 is below 20).',
          '2. Firing strengths: Low 0.25, Medium 0.5, High 0.',
          '3. Clip Low at 0.25 and Medium at 0.5, then aggregate with max.',
          '4. Centroid of the aggregated shape = 40.2% fan speed (computed numerically). It sits between Low and Medium, closer to Medium, because Medium fires more strongly.',
          'By symmetry, T = 25 °C gives μWarm = 0.5, μHot = 0.25, μCold = 0, and a fan speed of about 59.8%.',
          'Tip: Theory-only topics marked with † (Takagi–Sugeno inference, Gaussian sets, product and probabilistic-sum operators, and defuzzifiers other than centroid) are explained in the theory only.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the AI-3 simulation and keep the default sets and rules.',
      'Move the temperature slider to 15 °C and note the membership degrees and the fan speed.',
      'Repeat at 5, 25 and 35 °C.',
      'Drag the Warm set wider and note how the output curve changes.',
      'Edit a rule (for example, make Warm → High) and observe the output.',
      'Write how overlap between sets affects smoothness.',
    ],
    observationColumns: ['Temperature (°C)', 'μ Cold', 'μ Warm', 'μ Hot', 'Fan speed (%)'],
    references: [
      '[1] Zadeh 1965, Information and Control 8(3):338–353 (fuzzy sets)',
      '[2] Mamdani and Assilian 1975, Int. J. Man-Machine Studies 7(1):1–13',
      '[3] Takagi and Sugeno 1985, IEEE Trans. Systems, Man and Cybernetics 15(1):116–132',
      '[4] Lee 1990, IEEE Trans. Systems, Man and Cybernetics 20(2):404–435 (fuzzy logic in control, parts I and II)',
      '[5] Ross 2010, Fuzzy Logic with Engineering Applications, 3rd ed., Wiley',
      '[6] MATLAB Fuzzy Logic Toolbox documentation (Mamdani and Sugeno inference)',
    ],
    exercises: [
      {
        question: 'Triangle (10, 20, 30). Find μ at x = 24.',
        answer: '(30 − 24)/(30 − 20) = 0.6.',
      },
      {
        question: 'μA = 0.4 and μB = 0.7. Find A AND B (min), A OR B (max) and NOT B.',
        answer: 'AND = 0.4, OR = 0.7, NOT B = 0.3.',
      },
      {
        question: 'A complete rule base has 2 inputs with 3 sets each. How many rules?',
        answer: '3² = 9 rules.',
      },
    ],
    vivaQuestions: [
      {
        question: 'How is a fuzzy set different from a crisp set?',
        answer: 'A crisp set has only 0 or 1 membership; a fuzzy set has any degree between 0 and 1.',
      },
      {
        question: 'What is a firing strength?',
        answer: 'The degree to which a rule\'s IF part is true, usually the min of its antecedent memberships.',
      },
      {
        question: 'Why do we need defuzzification?',
        answer: 'A controller needs one crisp number, but the rules produce a fuzzy set.',
      },
      {
        question: 'Is a membership of 0.7 a 70% probability?',
        answer: 'No. It is a degree of belonging, not a chance.',
      },
    ],
  },

  'AI-4': {
    level: 'Intermediate',
    prerequisites: ['MA-5', 'ST-1', 'AI-2'],
    prerequisiteLabel: 'MA-5, ST-1, AI-2',
    unlockLabel: 'AI-5',
    aim: 'To solve the traveling salesperson problem with a genetic algorithm and to see how selection, crossover and mutation drive a population toward shorter tours.',
    learningObjectives: [
      'Describe the cycle of a genetic algorithm: initialise, evaluate, select, cross over, mutate, replace.',
      'Encode a TSP tour as a permutation and compute its length and fitness.',
      'Explain roulette, tournament and elitist selection.',
      'Apply order crossover and swap or inversion mutation by hand.',
      'Explain how population size, mutation rate and crossover rate affect convergence and diversity.',
    ],
    theorySections: [
      {
        title: '1. The idea of a genetic algorithm',
        content: [
          'A genetic algorithm (GA) [1,2] searches by evolving a population of candidate solutions. Each candidate is a chromosome. A fitness function scores it. Better candidates are more likely to be chosen as parents; their offspring are made by crossover (mixing two parents) and mutation (small random change). Repeating this for many generations pushes the population toward better solutions.',
          '1. Create a random population of N chromosomes',
          '2. Evaluate the fitness of each one',
          '3. Select parents (more fit = more likely)',
          '4. Crossover (probability pc) and mutation (probability pm) to make offspring',
          '5. Form the next generation (optionally keep the best: elitism)',
          '6. Stop after G generations or when the best fitness stops improving',
          'A GA is a stochastic, population-based heuristic. It does not guarantee the optimum, but it often finds very good answers to problems that are too large to search completely.',
        ].join('\n\n'),
      },
      {
        title: '2. The traveling salesperson problem',
        content: [
          'The traveling salesperson problem (TSP) asks for the shortest closed tour that visits each of n cities exactly once and returns to the start. It is NP-hard [5]: no known algorithm solves every instance in polynomial time.',
          'Tour length L = Σ d(cityᵢ, cityᵢ₊₁) + d(cityₙ, city₁)',
          'Number of distinct tours (symmetric TSP) = (n − 1)! / 2',
          'n = 5 → 12;   n = 10 → 181,440;   n = 20 → about 6.1 × 10¹⁶',
          'Brute force is impossible beyond small n, which is why heuristics such as the GA are used. (Exact solvers such as Concorde [5] solve very large instances with clever mathematics †.)',
        ].join('\n\n'),
      },
      {
        title: '3. Encoding and fitness',
        content: [
          'A tour is encoded as a permutation of city numbers, for example [3, 1, 4, 2, 5]. Every city must appear exactly once. A common fitness is the inverse of the tour length, so a shorter tour has a higher fitness.',
          'fitness = 1 / L   (shorter tour → larger fitness)',
        ].join('\n\n'),
      },
      {
        title: '4. Selection',
        content: [
          '- **Roulette wheel:** the probability of choosing individual i is fᵢ / Σf.',
          '- **Tournament:** pick k individuals at random and keep the best. A larger k gives stronger selection pressure.',
          '- **Rank selection †:** probability depends on rank, not on raw fitness; it avoids one super-fit individual dominating.',
          '- **Elitism:** copy the best one or a few individuals unchanged into the next generation so the best-so-far tour is never lost.',
        ].join('\n\n'),
      },
      {
        title: '5. Crossover and mutation for permutations',
        content: [
          'Ordinary one-point crossover can create a child with a repeated city and a missing city. Permutation operators keep every city exactly once.',
          '- **Order crossover (OX) [4]:** copy a segment from parent 1 into the child at the same positions; fill the remaining positions with the missing cities in the order they appear in parent 2, starting after the segment.',
          '- **Swap mutation:** exchange two randomly chosen cities.',
          '- **Inversion mutation †:** reverse a random segment of the tour (like a 2-opt move; it changes only 2 edges of a symmetric tour).',
          '- **Typical rates:** crossover 0.6 to 0.9, mutation small (often 0.01 to 0.1 per individual).',
        ].join('\n\n'),
      },
      {
        title: '6. Diversity, convergence and parameters',
        content: [
          '- **Population size:** larger gives more diversity but costs more evaluations per generation.',
          '- **Mutation rate:** too low causes premature convergence (the population becomes alike and gets stuck); too high makes the search almost random.',
          '- **Selection pressure:** too strong loses diversity; too weak is slow.',
          '- The lab plots the best and average fitness. When the two lines meet and stay flat, diversity is gone.',
          '- **Memetic algorithms †** add local search (for example 2-opt) to each offspring and often beat a pure GA on TSP.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- No guarantee of the optimal tour; results vary from run to run because of randomness.',
          '- The result depends on parameter choices (population size, rates, selection) and usually needs experiments to tune.',
          '- Fitness evaluation can be costly on real problems; each generation needs N evaluations.',
          '- Dedicated TSP heuristics (Lin–Kernighan, LKH †) and exact solvers are far stronger on pure TSP; the GA is shown here because it is general and easy to see.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Vehicle routing, delivery and courier planning.',
          '- Circuit-board drilling, chip design and job-shop scheduling.',
          '- Feature selection, neural-architecture search and engineering design optimisation.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Tour length.** Four cities A (0,0), B (0,3), C (4,3), D (4,0). Tour A-B-C-D-A = 3 + 4 + 3 + 4 = 14. Tour A-C-B-D-A = 5 + 4 + 5 + 4 = 18. The first tour is better, so its fitness 1/14 ≈ 0.071 is higher than 1/18 ≈ 0.056.',
          '**Roulette wheel.** Fitness values 1, 2, 3, 4 sum to 10, so the selection probabilities are 0.1, 0.2, 0.3 and 0.4.',
          '**Order crossover.** Parent 1 = [1 2 3 4 5 6 7 8], parent 2 = [3 7 5 1 6 8 2 4]. Take positions 3 to 5 of parent 1 (3 4 5) into the child. Read parent 2 from position 6 onward and wrap round: 8, 2, 4, 3, 7, 5, 1, 6; skip 3, 4 and 5 which are already used: 8, 2, 7, 1, 6. Fill positions 6, 7, 8, 1, 2: child = [1 6 3 4 5 8 2 7]. Every city appears once.',
          '**Swap mutation.** [1 2 3 4 5] with positions 2 and 5 swapped becomes [1 5 3 4 2].',
          'Tip: Theory-only topics marked with † (rank selection, memetic algorithms, 2-opt, Lin–Kernighan and exact solvers) are explained in the theory only.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the AI-4 simulation, set 20 cities, population 100, crossover 0.8 and mutation 0.05.',
      'Run 200 generations and note the best tour length and the shape of the fitness plot.',
      'Set the mutation rate to 0 and repeat; note premature convergence.',
      'Set the mutation rate to 0.5 and repeat; note the noisy search.',
      'Change the selection method (roulette, tournament) and compare.',
      'Write the settings that gave the shortest tour.',
    ],
    observationColumns: ['Population', 'Crossover rate', 'Mutation rate', 'Selection', 'Generations', 'Best tour length'],
    references: [
      '[1] Holland 1975, Adaptation in Natural and Artificial Systems, Univ. of Michigan Press',
      '[2] Goldberg 1989, Genetic Algorithms in Search, Optimization and Machine Learning, Addison-Wesley',
      '[3] Eiben and Smith 2015, Introduction to Evolutionary Computing, 2nd ed., Springer',
      '[4] Oliver, Smith and Holland 1987, Proc. 2nd Int. Conf. on Genetic Algorithms, pp. 224–230 (order crossover and other TSP operators)',
      '[5] Applegate, Bixby, Chvátal and Cook 2006, The Traveling Salesman Problem: A Computational Study, Princeton Univ. Press',
      '[6] Russell and Norvig 2021, Artificial Intelligence: A Modern Approach, 4th ed., Ch. 4 (local search and evolutionary algorithms)',
    ],
    exercises: [
      {
        question: 'How many distinct symmetric tours are there for 10 cities?',
        answer: '9!/2 = 181,440.',
      },
      {
        question: 'Tour lengths 10, 20 and 20 with fitness 1/L. What is the roulette probability of the first tour?',
        answer: 'Fitness = 0.1, 0.05, 0.05, sum 0.2, so p = 0.1/0.2 = 0.5.',
      },
      {
        question: 'A population of 50 keeps 2 elites. How many offspring must be created?',
        answer: '48.',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why use a permutation encoding for TSP?',
        answer: 'Each city must appear exactly once; a permutation guarantees a valid tour.',
      },
      {
        question: 'What is the role of mutation?',
        answer: 'It adds new genetic material and keeps diversity, so the search does not get stuck.',
      },
      {
        question: 'What is elitism and why use it?',
        answer: 'Copying the best individuals unchanged, so the best solution found so far is never lost.',
      },
      {
        question: 'Why can a GA not guarantee the best tour?',
        answer: 'It is a random heuristic search and can stop at a good but not optimal solution.',
      },
    ],
  },

  'AI-5': {
    level: 'Advanced',
    prerequisites: ['ST-5', 'MA-3', 'SC-4', 'AI-1'],
    prerequisiteLabel: 'ST-5, MA-3, SC-4, AI-1',
    unlockLabel: 'Deep reinforcement learning (future extension)',
    aim: 'To train an agent by trial and error with Q-learning in a gridworld and to see how the learning rate, discount, exploration and slip probability shape the learned policy.',
    learningObjectives: [
      'Describe states, actions, rewards, policy, return and the Markov decision process.',
      'Apply the Q-learning update by hand.',
      'Explain exploration versus exploitation and the ε-greedy rule.',
      'Explain how reward information spreads back from the goal over repeated episodes.',
      'Explain the effect of α, γ, ε and slip probability on learning.',
    ],
    theorySections: [
      {
        title: '1. The reinforcement-learning setting',
        content: [
          'In reinforcement learning (RL) an agent interacts with an environment. At each step the agent sees a state s, chooses an action a, receives a reward r and moves to a new state s′. There are no labelled examples; the agent must find good behaviour from rewards alone [1].',
          'Policy π(s) = the action chosen in state s',
          'Return Gₜ = rₜ₊₁ + γ rₜ₊₂ + γ² rₜ₊₃ + …   (0 ≤ γ < 1, the discount factor)',
          'Goal: find a policy that maximises the expected return',
          'The problem is modelled as a Markov decision process (MDP): the next state and reward depend only on the current state and action. In a gridworld the states are cells, the actions are up, down, left and right, and the goal cell gives a reward.',
        ].join('\n\n'),
      },
      {
        title: '2. Value functions and the Bellman equation',
        content: [
          'Q(s, a) = expected return of taking action a in state s and acting well afterwards',
          'Bellman optimality: Q*(s, a) = E[ r + γ · max over a′ of Q*(s′, a′) ]',
          'Best action in state s: π*(s) = argmax over a of Q*(s, a)',
          'A tabular method keeps one number Q(s, a) for every state-action pair. A 5 × 5 grid with 4 actions has 100 table entries.',
        ].join('\n\n'),
      },
      {
        title: '3. The Q-learning update',
        content: [
          'Q-learning [3] is model-free (it does not need to know the transition probabilities) and off-policy (it learns about the greedy policy while it may act in another way).',
          'Q(s, a) ← Q(s, a) + α [ r + γ · max over a′ of Q(s′, a′) − Q(s, a) ]',
          'TD target = r + γ max Q(s′, a′);   TD error δ = target − Q(s, a)',
          'At a terminal state s′ the target is just r (no max term)',
          '- **α (learning rate, 0 < α ≤ 1):** how far Q moves toward the target each update.',
          '- **γ (discount, 0 ≤ γ < 1):** γ near 0 is short-sighted; γ near 1 values far-away rewards.',
          '- **Convergence [2]:** Q reaches Q* if every state-action pair is tried infinitely often and α decreases suitably.',
        ].join('\n\n'),
      },
      {
        title: '4. Exploration and exploitation',
        content: [
          'Exploitation chooses the best-known action. Exploration tries other actions to find something better. The ε-greedy rule balances them.',
          'With probability ε: choose a random action (explore)',
          'With probability 1 − ε: choose argmax Q(s, a) (exploit)',
          'With 4 actions, the greedy action is taken with probability (1 − ε) + ε/4',
          'If ε = 0 from the start, the agent may repeat the first path it finds and never discover a better one. If ε is high, the agent keeps wandering and its average return stays low. Many programs decay ε over time.',
        ].join('\n\n'),
      },
      {
        title: '5. How rewards spread back',
        content: [
          'At first every Q is 0, so the agent wanders. When it first reaches the goal, only the Q-value of the last step before the goal changes. In later episodes the cell before that gets a value, and so on. Reward information travels back about one cell per visit, which is why more episodes give clearer value shading and arrows.',
          'Deterministic grid, reward R at the goal, no step cost: Q*(cell k steps from goal) = R · γ^(k − 1)',
          'R = 10, γ = 0.9: k = 1, 2, 3, 4 → 10, 9, 8.1, 7.29',
        ].join('\n\n'),
      },
      {
        title: '6. Slip probability and stochastic worlds',
        content: [
          'With slip probability p, the chosen action sometimes goes sideways. The agent then needs to learn from noisy outcomes, so more episodes are needed, and the best policy may keep away from dangerous cells. A small α helps average out the noise.',
        ].join('\n\n'),
      },
      {
        title: '7. Beyond the lab †',
        content: [
          '- **SARSA:** an on-policy method that uses the action actually taken next, Q(s′, a′), instead of the max. It is more cautious near risks [1].',
          '- **Deep Q-network (DQN) [4]:** a neural network replaces the table; experience replay and a target network keep training stable. This is the topic of the future deep-RL extension.',
          '- **Policy-gradient and actor-critic** methods learn the policy directly and are used for continuous actions.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- A table only works for small state spaces; the size grows quickly with state variables (the curse of dimensionality).',
          '- Q-learning can be slow when rewards are rare (sparse) because the agent must first reach the goal by chance.',
          '- Results depend on α, γ, ε, rewards and random seeds; two runs can differ.',
          '- Real problems may have partial observation, continuous states and safety limits that the gridworld ignores.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Game-playing agents and robot navigation.',
          '- Resource management: traffic-light timing, data-centre cooling, ad placement.',
          '- The foundation for deep RL systems such as DQN and policy optimisation in robotics and in tuning language models with human feedback †.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**A two-step chain s1 → s2 → goal.** The reward is +10 for entering the goal and 0 otherwise. α = 0.5, γ = 0.9, all Q = 0. The only action is Right.',
          'Update | Calculation | New value',
          '1. At s2, Right to goal (r = 10, terminal) | Q(s2,R) = 0 + 0.5[10 − 0] | 5',
          '2. At s1, Right to s2 (r = 0) | Q(s1,R) = 0 + 0.5[0 + 0.9·5 − 0] | 2.25',
          '3. At s2 again | Q(s2,R) = 5 + 0.5[10 − 5] | 7.5',
          '4. At s1 again | Q(s1,R) = 2.25 + 0.5[0 + 0.9·7.5 − 2.25] | 4.5',
          'The values climb toward Q*(s2,R) = 10 and Q*(s1,R) = 0.9 × 10 = 9. The reward information has moved from s2 back to s1.',
          '**Return.** Rewards 0, 0, 10 with γ = 0.9 give G = 0 + 0.9·0 + 0.81·10 = 8.1.',
          'Tip: Theory-only topics marked with † (SARSA, DQN, policy-gradient methods, decaying ε and continuous state spaces) are explained in the theory only.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the AI-5 simulation with α = 0.1, γ = 0.9, ε = 0.1 and slip = 0.',
      'Train 100 episodes; note the value shading, the arrows and the average-return plot.',
      'Train 500 more and observe how the greedy path settles.',
      'Reset, set ε = 0 and train; note whether the agent finds the goal.',
      'Reset, set γ = 0.5 and compare the value shading.',
      'Reset, set slip = 0.2 and compare the policy and the return curve.',
    ],
    observationColumns: ['α', 'γ', 'ε', 'Slip', 'Episodes', 'Average return', 'Greedy path length'],
    references: [
      '[1] Sutton and Barto 2018, Reinforcement Learning: An Introduction, 2nd ed., MIT Press (free online), Ch. 1, 3, 6',
      '[2] Watkins and Dayan 1992, Machine Learning 8:279–292 (Q-learning convergence)',
      '[3] Watkins 1989, PhD thesis, Cambridge Univ.',
      '[4] Mnih et al. 2015, Nature 518:529–533 (DQN)',
      '[5] Bellman 1957, Dynamic Programming, Princeton Univ. Press',
      '[6] Russell and Norvig 2021, Artificial Intelligence: A Modern Approach, 4th ed., Ch. 17 and 22',
    ],
    exercises: [
      {
        question: 'Q(s,a) = 2, r = 1, γ = 0.9, max Q(s′,·) = 5 and α = 0.1. Find the new Q(s,a).',
        answer: 'Target = 1 + 0.9·5 = 5.5; TD error = 3.5; new Q = 2 + 0.1·3.5 = 2.35.',
      },
      {
        question: 'With ε = 0.2 and 4 actions, what is the probability of choosing the greedy action?',
        answer: '0.8 + 0.2/4 = 0.85.',
      },
      {
        question: 'Goal reward 10, γ = 0.9. What is Q* for a cell 4 steps from the goal?',
        answer: '10 × 0.9³ = 7.29.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is the difference between a reward and a return?',
        answer: 'A reward is the immediate signal after one step; the return is the discounted sum of future rewards.',
      },
      {
        question: 'Why is Q-learning called off-policy?',
        answer: 'It updates toward the greedy action (the max) even if the agent explored with another action.',
      },
      {
        question: 'Why do we need exploration?',
        answer: 'Without it, the agent may never discover better actions or the goal.',
      },
      {
        question: 'What does a discount factor near 0 do?',
        answer: 'The agent cares only about immediate rewards.',
      },
    ],
  },

  'AI-6': {
    level: 'Advanced',
    prerequisites: ['DL-5'],
    prerequisiteLabel: 'DL-5',
    unlockLabel: 'Document understanding (future extension)',
    aim: 'To follow an image of text through cleaning, segmentation and recognition, and to see how blur, noise, skew and thresholds change the recognised text and the character error rate.',
    learningObjectives: [
      'List the stages of an OCR pipeline.',
      'Convert an image to grayscale and binarize it with a threshold; explain Otsu\'s method.',
      'Explain segmentation by projection profiles and why touching characters cause errors.',
      'Explain how a CNN-LSTM-CTC recogniser and a Transformer recogniser read text.',
      'Compute character error rate (CER) and word error rate (WER) from edit distance.',
    ],
    theorySections: [
      {
        title: '1. The OCR pipeline',
        content: [
          'Optical character recognition (OCR) turns an image of text into machine-readable characters. A classical pipeline has five stages.',
          'Image → preprocessing (grayscale, denoise, binarize, deskew) → segmentation (lines, words, characters) → recognition → post-processing (dictionary, language model)',
          'Modern systems [6] split the work differently: a text detector finds text boxes, then a recogniser reads each box. End-to-end Transformer models [5] and recent vision-language models can read a whole page without hand-made segmentation †.',
        ].join('\n\n'),
      },
      {
        title: '2. Preprocessing',
        content: [
          '- **Grayscale:** g = 0.299 R + 0.587 G + 0.114 B gives one intensity (0 to 255) per pixel.',
          '- **Binarization:** with threshold T, a pixel is ink if g ≤ T (dark text on light paper) and background otherwise.',
          '- **Otsu\'s method [2]:** choose T automatically to maximise the between-class variance of ink and background.',
          '- **Adaptive threshold †:** a different T for each local window; it copes with shadows and uneven light.',
          '- **Denoising:** a median filter removes salt-and-pepper specks; Gaussian blur smooths but also softens edges.',
          '- **Deskewing:** estimate the tilt angle of text lines (for example by projection profiles or the Hough transform) and rotate the image back.',
          'Skew drift ≈ line width × tan θ   (500 px wide line at θ = 2° drifts about 17 px)',
        ].join('\n\n'),
      },
      {
        title: '3. Segmentation',
        content: [
          'Segmentation cuts the image into lines, words and characters. A projection profile adds up the ink pixels in each column (for characters) or row (for lines). Columns or rows with zero ink are gaps.',
          'Column profile [0, 3, 4, 0, 0, 5, 2, 0] → gaps at 0, 3, 4, 7 → two characters (columns 1–2 and 5–6)',
          'Connected-component analysis is another way: each blob of ink pixels is a candidate character. Touching or broken characters make cutting unreliable, which is why modern recognisers avoid explicit character cuts.',
        ].join('\n\n'),
      },
      {
        title: '4. Recognition',
        content: [
          '- **Classical:** template matching or hand-made features with a classifier. Fast but fragile.',
          '- **CRNN + CTC [3,4]:** a CNN extracts features along the line, a bidirectional LSTM reads the sequence, and CTC (connectionist temporal classification) aligns the output frames with the text without needing character cuts.',
          '- **Transformer (TrOCR) † [5]:** an image Transformer encodes the picture and a text Transformer decodes characters.',
          '- **Confidence:** the recogniser\'s probability for each character; low confidence marks uncertain characters.',
          'CTC decoding: collapse repeated labels, then remove blanks',
          'Frames H H − E E − L L − L − O O → H − E − L − L − O → HELLO',
        ].join('\n\n'),
      },
      {
        title: '5. Post-processing and metrics',
        content: [
          'A dictionary or language model can fix errors by context (HELL0 → HELLO). Accuracy is measured with the edit (Levenshtein) distance [7]: the smallest number of substitutions (S), deletions (D) and insertions (I) needed to turn the output into the reference.',
          'CER = (S + D + I) / N   (N = number of characters in the reference)',
          'WER = (S + D + I) / N_words   (same idea at word level)',
          'CER can exceed 1 when there are many insertions',
        ].join('\n\n'),
      },
      {
        title: '6. Why OCR fails',
        content: [
          '- **Blur and low resolution:** strokes merge and details vanish (about 300 dpi is the usual scan advice).',
          '- **Noise and bad thresholds:** too low a threshold breaks strokes; too high turns background into ink.',
          '- **Skew and curved lines:** segmentation and recognition expect straight lines.',
          '- Unusual fonts, handwriting, mixed languages, tables and complex layouts.',
          '- **Similar shapes:** O and 0, l and 1, rn and m.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- The lab recogniser is pretrained and fixed; the lab does not train it.',
          '- Results change with image quality; sample images give CER because the true text is known, but uploaded images do not.',
          '- The pipeline in the lab is a teaching view; modern engines use detection plus learned recognition and do not always cut characters.',
          '- OCR errors can look right to a reader (for example 0 for O in a name), so important outputs need checking.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Digitising books, forms, invoices and ID documents.',
          '- Number-plate reading and parcel sorting.',
          '- Reading text in photos for translation and for screen readers (accessibility).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Binarization.** A gray row [30, 200, 120, 250, 90] with T = 128 gives ink for values ≤ 128: [1, 0, 1, 0, 1].',
          '**CER.** Reference HELLO WORLD (11 characters including the space) and output HELL0 W0RLD have 2 substitutions: CER = 2/11 = 0.18 (18%). Reference CAT and output CT have 1 deletion: CER = 1/3 = 0.33.',
          '**WER and CER together.** Reference "the cat sat", output "the cut sat": one word wrong out of 3, so WER = 1/3 = 0.33; one character wrong out of 11, so CER = 1/11 = 0.09.',
          '**Skew.** A 500-pixel line tilted by 2° drifts by 500 × tan 2° ≈ 17.5 pixels from one end to the other.',
          'Tip: Theory-only topics marked with † (adaptive thresholding, Otsu details, Transformer and vision-language recognisers, language-model post-processing and layout analysis) are explained in the theory only.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the AI-6 simulation and choose a sample image.',
      'Note the recognised text and the CER with default settings.',
      'Raise the noise and record the CER.',
      'Raise the blur and record the CER.',
      'Add skew of 3° and record the CER.',
      'Change the threshold from low to high and note the best value.',
    ],
    observationColumns: ['Noise', 'Blur', 'Skew (°)', 'Threshold', 'Recognised text', 'CER'],
    references: [
      '[1] Smith 2007, Proc. 9th Int. Conf. on Document Analysis and Recognition (ICDAR), pp. 629–633 (overview of the Tesseract OCR engine)',
      '[2] Otsu 1979, IEEE Trans. Systems, Man and Cybernetics 9(1):62–66 (threshold selection)',
      '[3] Shi, Bai and Yao 2017, IEEE TPAMI 39(11):2298–2304 (CRNN)',
      '[4] Graves et al. 2006, Proc. ICML, pp. 369–376 (CTC)',
      '[5] Li et al. 2023, AAAI 37(11):13094–13102 (TrOCR)',
      '[6] Du et al. 2020, arXiv:2009.09941 (PP-OCR, PaddleOCR)',
      '[7] Levenshtein 1966, Soviet Physics Doklady 10(8):707–710 (edit distance)',
      '[8] Gonzalez and Woods 2018, Digital Image Processing, 4th ed., Ch. 3 and 10',
    ],
    exercises: [
      {
        question: 'Compute CER: reference "OCR LAB" (7 characters), output "OCR LA8".',
        answer: '2 substitutions: CER = 2/7 ≈ 0.29.',
      },
      {
        question: 'Gray values [10, 140, 100, 220] with T = 128. Which are ink?',
        answer: 'Values ≤ 128 are ink: 10 and 100 → [1, 0, 1, 0].',
      },
      {
        question: 'A column profile is [0, 2, 3, 0, 0, 4, 4, 0]. How many characters?',
        answer: 'Two (columns 1–2 and 4–5).',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why binarize before segmentation?',
        answer: 'A black-and-white image makes ink and background clear, so gaps and blobs are easy to find.',
      },
      {
        question: 'What does CER measure?',
        answer: 'The share of characters that must be changed, inserted or deleted to match the reference text.',
      },
      {
        question: 'Why does skew hurt OCR?',
        answer: 'Lines are no longer horizontal, so segmentation and recognition fail.',
      },
      {
        question: 'Why use CTC?',
        answer: 'It lets the model read a line without knowing where each character begins and ends.',
      },
    ],
  },

  'AI-7': {
    level: 'Advanced',
    prerequisites: ['DL-5'],
    prerequisiteLabel: 'DL-5',
    unlockLabel: 'Gesture and activity recognition (future extension)',
    aim: 'To run a pretrained pose model on an image or webcam, see how keypoints, confidence scores and heat maps become a skeleton, and compute a joint angle.',
    learningObjectives: [
      'Define keypoints, skeleton, confidence score and heat map.',
      'Explain how a bottom-up model such as PoseNet finds keypoints with heat maps and offsets.',
      'Choose a minimum-confidence threshold and explain its effect.',
      'Compute a joint angle from three keypoints.',
      'Name the main limits of 2D pose estimation and the newer models that replace PoseNet.',
    ],
    theorySections: [
      {
        title: '1. What pose estimation does',
        content: [
          'Pose estimation locates the joints of a person in an image or video frame. Each joint is a keypoint with an x position, a y position and a confidence score. Keypoints that belong together are joined by lines to draw a skeleton. PoseNet uses the 17 keypoints of the COCO dataset [5]: nose, left and right eyes, ears, shoulders, elbows, wrists, hips, knees and ankles.',
          'Keypoint = (x, y, score), score between 0 and 1',
          'Skeleton edges: shoulder–elbow, elbow–wrist, hip–knee, knee–ankle, shoulder–shoulder, hip–hip, and so on',
          'Pose score = average of the keypoint scores (single-pose PoseNet)',
          'Single-person models find one pose; multi-person models find all people in the picture.',
        ].join('\n\n'),
      },
      {
        title: '2. How PoseNet finds keypoints',
        content: [
          'PoseNet [1,6] runs a convolutional backbone (MobileNet or ResNet) on the image. For every keypoint type it outputs two things on a coarse grid.',
          '- **Heat map:** for each grid cell, the score that this keypoint is there.',
          '- **Offset vectors:** a small (dx, dy) that moves the keypoint from the cell position to its exact pixel position.',
          '- **For multi-person decoding,** displacement vectors link keypoints into persons (a bottom-up method: find all keypoints first, then group them).',
          'Heat-map size = (input size − 1) / output stride + 1   (257 px input, stride 16 → 17 × 17)',
          'Keypoint position = cell index × stride + offset   (cell column 8, row 5, stride 16, offset (+6, −4) → x = 8·16 + 6 = 134, y = 5·16 − 4 = 76)',
          'A lower stride gives a finer grid and better accuracy, but it is slower.',
        ].join('\n\n'),
      },
      {
        title: '3. Confidence and the threshold',
        content: [
          'Each keypoint has a confidence score. A minimum-confidence threshold hides keypoints below it. A high threshold shows only reliable joints but leaves gaps; a low threshold shows more joints but also wrong ones. Occluded, blurred or unusual joints usually get low scores.',
        ].join('\n\n'),
      },
      {
        title: '4. Joint angles',
        content: [
          'A joint angle is measured from three keypoints: the joint itself (for example the elbow) and its two neighbours (shoulder and wrist). With vectors u from the elbow to the shoulder and v from the elbow to the wrist:',
          'θ = arccos( (u · v) / (|u| |v|) )',
          'Example: elbow (0,0), shoulder (0,−4), wrist (3,0) → u·v = 0 → θ = 90°',
          'A fully straight arm gives θ close to 180°; a fully bent arm is small',
          'Applications include rep counting and posture checks. Angles from a single camera are 2D projections, so they change with the camera view †.',
        ].join('\n\n'),
      },
      {
        title: '5. Measuring accuracy †',
        content: [
          '- **PCK (percentage of correct keypoints):** the share of predicted keypoints within a set distance of the true position. Example: 12 of 17 correct → 70.6%.',
          '- **OKS (object keypoint similarity) [5]:** a score between 0 and 1 that scales each keypoint\'s distance by the person\'s size and a per-keypoint constant. COCO average precision (AP) is computed over OKS thresholds.',
        ].join('\n\n'),
      },
      {
        title: '6. Newer models and limits',
        content: [
          '- PoseNet is an early browser-friendly model. Newer lightweight models include MoveNet (single person, 17 keypoints, very fast) and BlazePose [3] (33 keypoints), now provided through TensorFlow.js pose-detection [6] and MediaPipe [7].',
          '- Strong research models: OpenPose [2] (part affinity fields), HRNet [4] (high-resolution features) and Transformer-based models †.',
          '- Limits: occlusion, crowded scenes, unusual poses, poor light, depth ambiguity (2D only) and bias if the training data lack some body types, clothing or camera views.',
          '- Privacy: pose and body data are personal. In the lab the model runs in the browser; check where images go before using any cloud service.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- PoseNet is an older model; MoveNet and BlazePose are usually faster or more accurate and are named here for comparison.',
          '- Keypoints are 2D image positions. Angles and distances are not true 3D values.',
          '- The lab uses a pretrained model; only inference runs. Accuracy depends on image quality, pose and clothing.',
          '- Confidence is a model score, not a guarantee. A confident keypoint can still be wrong.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Fitness and physiotherapy: rep counting and form feedback.',
          '- Gesture control, games and augmented-reality effects.',
          '- Sports analysis, ergonomics and safety monitoring (with privacy safeguards).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Threshold.** Scores: nose 0.98, left wrist 0.42, right wrist 0.15, left knee 0.67. With a minimum confidence of 0.5 the nose and left knee are drawn; both wrists are hidden. The pose score is (0.98 + 0.42 + 0.15 + 0.67)/4 = 0.555.',
          '**Heat-map position.** Cell column 8 and row 5 with stride 16 is the pixel (128, 80). The offset (+6, −4) moves it to (134, 76).',
          '**Elbow angle.** Elbow (0,0), shoulder (1,0), wrist (1,1): u = (1,0), v = (1,1), u·v = 1, |u| = 1, |v| = √2, so cos θ = 0.707 and θ = 45°.',
          '**Rep counting.** Knee angle by frame: 170, 150, 95, 150, 172. A rule "angle below 100° then back above 160°" counts one squat.',
          'Tip: Theory-only topics marked with † (training a pose model, OKS and AP evaluation, 3D pose, multi-camera setups and Transformer pose models) are explained in the theory only.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the AI-7 simulation and upload a clear photo of one person.',
      'Set the minimum confidence to 0.5 and note which keypoints are drawn.',
      'Lower it to 0.2 and then raise it to 0.8; note the changes.',
      'Pick the right elbow and note its confidence and heat map.',
      'Read the elbow angle; bend and straighten the arm (webcam or two photos) and compare.',
      'Try a photo with the body partly hidden and note the confidence of hidden joints.',
    ],
    observationColumns: ['Image / pose', 'Min confidence', 'Keypoints shown', 'Selected keypoint', 'Confidence', 'Elbow angle (°)'],
    references: [
      '[1] Papandreou et al. 2017, CVPR, pp. 4903–4911 (Towards accurate multi-person pose estimation in the wild; the basis of PoseNet)',
      '[2] Cao et al. 2021, IEEE TPAMI 43(1):172–186 (OpenPose, part affinity fields)',
      '[3] Bazarevsky et al. 2020, arXiv:2006.10204 (BlazePose)',
      '[4] Sun et al. 2019, CVPR, pp. 5693–5703 (HRNet)',
      '[5] Lin et al. 2014, ECCV, pp. 740–755 (Microsoft COCO: keypoint dataset and OKS metric)',
      '[6] TensorFlow.js pose-detection documentation (PoseNet, MoveNet, BlazePose)',
      '[7] Google MediaPipe Pose Landmark documentation',
      '[8] Szeliski 2022, Computer Vision: Algorithms and Applications, 2nd ed., Springer',
    ],
    exercises: [
      {
        question: 'A 513-pixel input and output stride 16. What is the heat-map size?',
        answer: '(513 − 1)/16 + 1 = 33, so 33 × 33.',
      },
      {
        question: 'Elbow (0,0), shoulder (−2,0), wrist (0,2). Find the elbow angle.',
        answer: 'u = (−2,0), v = (0,2), u·v = 0, so 90°.',
      },
      {
        question: '16 of 20 keypoints are within the PCK distance. What is the PCK?',
        answer: '16/20 = 80%.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What are the three values of a keypoint?',
        answer: 'x, y and a confidence score.',
      },
      {
        question: 'Why use a minimum-confidence threshold?',
        answer: 'To hide unreliable joints, at the price of possible gaps.',
      },
      {
        question: 'What do offset vectors do?',
        answer: 'They move the keypoint from a coarse grid cell to its exact pixel position.',
      },
      {
        question: 'Why is a 2D joint angle not the true 3D angle?',
        answer: 'The camera view flattens depth, so the angle depends on the viewing direction.',
      },
    ],
  },
  'AI-8': {
    level: 'Advanced',
    prerequisites: ['DL-5', 'DL-6'],
    prerequisiteLabel: 'DL-5, DL-6',
    unlockLabel: 'Real-time tracking (future extension)',
    aim: 'To see how a single pass of YOLO predicts boxes, object scores and classes on a grid, and how the confidence threshold, IoU and non-maximum suppression decide the final detections.',
    learningObjectives: [
      'Explain the difference between classification and object detection.',
      'Describe the YOLO grid, box predictions, objectness score and class probabilities.',
      'Compute IoU for two boxes.',
      'Apply confidence filtering and non-maximum suppression (NMS) by hand.',
      'Compute precision, recall and explain mAP; know the recent NMS-free YOLO versions.',
    ],
    theorySections: [
      {
        title: '1. From classification to detection',
        content: [
          'Image classification gives one label for a whole image. Object detection finds every object and gives, for each, a bounding box, a class label and a score. Older detectors ran a classifier on thousands of regions (R-CNN family). YOLO [1] treats detection as one regression problem solved in a single forward pass of one network, which is why it is fast enough for video.',
        ].join('\n\n'),
      },
      {
        title: '2. The YOLO grid',
        content: [
          "The image is divided into an S × S grid. The cell that contains an object's centre is responsible for detecting it. Each cell predicts B boxes; each box has 5 numbers (x, y, w, h and an objectness score), and the cell predicts C class probabilities.",
          '```text\nBox confidence = objectness × class probability\nYOLOv1: S = 7, B = 2, C = 20 → output 7 × 7 × (2·5 + 20) = 7 × 7 × 30 = 1,470 numbers\nYOLOv2-style with anchors: 13 × 13 grid, 5 anchors, 80 classes → 13 × 13 × 5 × (5 + 80) = 71,825 numbers (845 raw boxes)\n```',
          'Later versions added anchor boxes [2], predictions at several scales (v3), better backbones and, in recent versions, anchor-free heads. Because the grid produces many boxes, most of them are false or duplicates and must be filtered.',
        ].join('\n\n'),
      },
      {
        title: '3. Intersection over union (IoU)',
        content: [
          'IoU measures how much two boxes overlap. It is used in three places: in training (matching predictions to truth), in NMS (deciding duplicates) and in evaluation (deciding a correct detection).',
          '```text\nIoU = area(A ∩ B) / area(A ∪ B) = area(A ∩ B) / (area(A) + area(B) − area(A ∩ B))\nIoU = 1 for identical boxes, 0 for boxes that do not touch\n```',
          'GIoU, DIoU and CIoU [4] add penalties so that the loss still gives a signal when boxes do not overlap †.',
        ].join('\n\n'),
      },
      {
        title: '4. Confidence filtering and NMS',
        content: [
          'Step 1, confidence filtering: discard boxes whose score is below the confidence threshold. A low threshold gives more detections (higher recall, more false alarms); a high threshold gives fewer, surer detections.',
          'Step 2, non-maximum suppression [3]: several boxes often cover the same object.',
          '```text\n1. Sort the remaining boxes of one class by score\n2. Keep the highest-scoring box\n3. Remove every box whose IoU with it is above the IoU threshold\n4. Repeat with the boxes that remain\n```',
          'A low NMS IoU threshold removes too much and can delete true boxes of nearby objects (crowds). A high threshold lets duplicates through. NMS is normally run for each class separately.',
        ].join('\n\n'),
      },
      {
        title: '5. Evaluating a detector',
        content: [
          '```text\nPrecision = TP / (TP + FP)   Recall = TP / (TP + FN)\nA detection is a true positive (TP) if its class is right and IoU with a true box ≥ a set value (often 0.5)\nAP = area under the precision–recall curve for one class; mAP = mean of AP over classes\nCOCO metric †: mAP@0.5:0.95 = mean over IoU thresholds 0.50, 0.55, …, 0.95 [5]\n```',
        ].join('\n\n'),
      },
      {
        title: '6. The YOLO family and recent changes',
        content: [
          'YOLOv1 (2016) to v3 (2018): Redmon and Farhadi [1,2]. Later versions come from several groups (v4, v7, v9) and from Ultralytics (v5, v8, YOLO11).',
          'YOLOv10 [6] introduced NMS-free training: one-to-one assignment so the network outputs one box per object and the NMS step is not needed at inference †.',
          'YOLO26 [7], released by Ultralytics in January 2026, follows an edge-first, end-to-end design, with NMS-free inference by default and one family covering detection, segmentation, classification, pose and oriented boxes.',
          'DETR [8] and later Transformer detectors also predict a set of boxes directly without NMS †.',
          'The lab teaches the classic pipeline (grid, scores, confidence threshold, IoU and NMS) because these ideas still underlie evaluation and many deployed systems.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Small, crowded or heavily overlapped objects are hard; coarse grids can miss several objects in one cell.',
          '- A detector only knows the classes it was trained on (for example the 80 COCO classes); other objects are missed or mislabelled.',
          '- Thresholds trade precision against recall; the best values depend on the application.',
          '- The lab detections on sample images come from a pretrained YOLO and are precomputed and labelled as such. Only IoU, thresholds and NMS are computed live.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Self-driving and driver-assist systems (pedestrians, vehicles, signs).',
          '- Retail, factory inspection and safety monitoring.',
          '- Wildlife surveys, medical image screening and drones.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**IoU of two boxes.** A = (0,0) to (4,4) and B = (2,2) to (6,6). The overlap is a 2 × 2 square = 4. Area A = 16, area B = 16, union = 16 + 16 − 4 = 28. IoU = 4/28 ≈ 0.14.',
          '**Containing box.** A = (0,0)–(4,4), B = (1,1)–(3,3). The overlap is all of B = 4; union = 16. IoU = 4/16 = 0.25.',
          '| Box | Score | IoU with B1 |\n| --- | --- | --- |\n| B1 | 0.90 | — |\n| B2 | 0.75 | 0.70 |\n| B3 | 0.60 | 0.10 |',
          '**NMS with an IoU threshold of 0.5:** keep B1; B2 overlaps B1 with IoU 0.70 > 0.5, so it is removed; B3 has IoU 0.10, so it stays. Result: B1 and B3. If the confidence threshold had been 0.65, B3 (0.60) would have been dropped first and only B1 would remain.',
          '**Precision and recall.** TP = 8, FP = 2, FN = 4 gives precision = 8/10 = 0.80 and recall = 8/12 = 0.67.',
          'Tip: Theory-only topics marked with † (YOLO training, loss functions, anchor boxes, mAP computation and NMS-free models such as YOLOv10, YOLO26 and DETR) are explained in the theory only.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the AI-8 simulation and choose a sample image.',
      'Look at the grid and the raw boxes before any filtering.',
      'Raise the confidence threshold from 0.1 to 0.7 and note the number of boxes.',
      'Set the IoU threshold to 0.5 and note the boxes after NMS; try 0.1 and 0.9.',
      'Drag the two IoU boxes to get IoU about 0, 0.5 and 1.',
      'Write the thresholds that give the cleanest result for this image.',
    ],
    observationColumns: ['Image', 'Confidence threshold', 'IoU threshold', 'Raw boxes', 'After confidence', 'After NMS'],
    references: [
      '[1] Redmon, Divvala, Girshick and Farhadi 2016, CVPR, pp. 779–788 (You Only Look Once)',
      '[2] Redmon and Farhadi 2017, CVPR, pp. 7263–7271 (YOLO9000) and 2018, arXiv:1804.02767 (YOLOv3)',
      '[3] Neubeck and Van Gool 2006, ICPR, pp. 850–855 (efficient non-maximum suppression)',
      '[4] Rezatofighi et al. 2019, CVPR, pp. 658–666 (generalized IoU)',
      '[5] Lin et al. 2014, ECCV, pp. 740–755 (Microsoft COCO)',
      '[6] Wang et al. 2024, NeurIPS, arXiv:2405.14458 (YOLOv10, NMS-free training)',
      '[7] Jocher et al. 2026, arXiv:2606.03748 (Ultralytics YOLO26) and Ultralytics documentation, docs.ultralytics.com/models/yolo26',
      '[8] Carion et al. 2020, ECCV, pp. 213–229 (DETR)',
      '[9] Everingham et al. 2010, IJCV 88(2):303–338 (PASCAL VOC, average precision)',
    ],
    exercises: [
      {
        question: 'A = (0,0)–(2,2) and B = (1,1)–(3,3). Find the IoU.',
        answer: 'Overlap 1 × 1 = 1; union = 4 + 4 − 1 = 7; IoU = 1/7 ≈ 0.14.',
      },
      {
        question: 'A 13 × 13 grid with 5 anchors per cell. How many raw boxes?',
        answer: '13 × 13 × 5 = 845.',
      },
      {
        question: 'TP = 6, FP = 3, FN = 2. Find precision and recall.',
        answer: 'Precision = 6/9 = 0.67; recall = 6/8 = 0.75.',
      },
    ],
    vivaQuestions: [
      {
        question: "Why is YOLO called 'you only look once'?",
        answer: 'One forward pass of one network predicts all boxes and classes.',
      },
      {
        question: 'What does NMS do?',
        answer: 'It keeps the best box among overlapping boxes of the same object and removes the duplicates.',
      },
      {
        question: 'What happens if the NMS IoU threshold is too low?',
        answer: 'Valid boxes for nearby objects can be removed as if they were duplicates.',
      },
      {
        question: "Which two numbers combine into a box's confidence?",
        answer: 'The objectness score and the class probability.',
      },
    ],
  },
}
