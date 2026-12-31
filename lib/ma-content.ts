import type { Level } from '@/lib/experiments'

export interface TheoryOnlyExperimentContent {
  level: Level
  prerequisiteLabel: string
  unlockLabel: string
  aim: string
  learningObjectives: string[]
  theorySections: { title: string; content: string }[]
  references: string[]
}

const maRefs: Record<number, string> = {
  1: '[1] Strang, G. (1993). The Fundamental Theorem of Linear Algebra. The American Mathematical Monthly, 100(9), 848–855.',
  2: '[2] Ypma, T. J. (1995). Historical development of the Newton–Raphson method. SIAM Review, 37(4), 531–551. doi:10.1137/1037125.',
  3: '[3] Cauchy, A.-L. (1847). Méthode générale pour la résolution des systèmes d\'équations simultanées. Comptes Rendus de l\'Académie des Sciences, 25, 536–538. (Classical source.)',
  4: '[4] Ruder, S. (2016). An overview of gradient descent optimization algorithms. arXiv:1609.04747.',
  5: '[5] Sutskever, I., Martens, J., Dahl, G., and Hinton, G. (2013). On the importance of initialization and momentum in deep learning. Proceedings of the 30th International Conference on Machine Learning, PMLR 28(3), 1139–1147.',
  6: '[6] Polyak, B. T. (1964). Some methods of speeding up the convergence of iteration methods. USSR Computational Mathematics and Mathematical Physics, 4(5), 1–17. (Classical source.)',
  7: '[7] Jolliffe, I. T., and Cadima, J. (2016). Principal component analysis: a review and recent developments. Philosophical Transactions of the Royal Society A, 374(2065), 20150202.',
  8: '[8] Brin, S., and Page, L. (1998). The anatomy of a large-scale hypertextual Web search engine. Computer Networks and ISDN Systems, 30(1–7), 107–117.',
  9: '[9] Dauphin, Y. N., Pascanu, R., Gulcehre, C., Cho, K., Ganguli, S., and Bengio, Y. (2014). Identifying and attacking the saddle point problem in high-dimensional non-convex optimization. Advances in Neural Information Processing Systems 27; arXiv:1406.2572.',
  10: '[10] Kingma, D. P., and Ba, J. (2015). Adam: A method for stochastic optimization. International Conference on Learning Representations (ICLR); arXiv:1412.6980.',
  11: '[11] Li, H., Xu, Z., Taylor, G., Studer, C., and Goldstein, T. (2018). Visualizing the loss landscape of neural nets. Advances in Neural Information Processing Systems 31; arXiv:1712.09913.',
  12: '[12] Boyd, S., and Vandenberghe, L. (2004). Convex Optimization. Cambridge University Press. (Textbook.)',
  13: '[13] Burden, R. L., and Faires, J. D. Numerical Analysis. Cengage Learning. (Textbook.)',
  14: '[14] Strang, G. Introduction to Linear Algebra. Wellesley-Cambridge Press. (Textbook.)',
  15: '[15] Rumelhart, D. E., Hinton, G. E., and Williams, R. J. (1986). Learning representations by back-propagating errors. Nature, 323(6088), 533–536.',
}

const pickMaRefs = (ids: number[]) => ids.map((id) => maRefs[id])

export const maExperimentContent: Record<string, TheoryOnlyExperimentContent> = {
  'MA-1': {
    level: 'Beginner',
    prerequisiteLabel: 'None',
    unlockLabel: 'MA-4, ML-5, DL-5, DL-6',
    aim: 'A matrix is an instruction for stretching, turning and squeezing a sheet of graph paper. Watch the two basis arrows — (1, 0) and (0, 1) — whose landing spots form the two columns of the matrix.',
    learningObjectives: [
      'Describe a data point as a vector and a data set as a matrix.',
      'Explain a 2×2 matrix as a transformation of the plane, using what it does to the basis vectors.',
      'Compute and interpret the determinant and trace.',
      'Predict the effect of composing two matrices and explain why the order matters.',
    ],
    theorySections: [
      {
        title: '1. Vectors and matrices',
        content: [
          'A **vector** in the plane is an ordered pair v = (x, y). It can be read as a point, or as an arrow from the origin. In machine learning a data point with n features is a vector in n dimensions, and a data set of m points is an m × n matrix.',
          '__FIGURE_ma1-fig1__',
          'In plain words: A vector is just a list of numbers. Two numbers locate a spot on a page; ten numbers locate a spot in "ten-dimensional space". A matrix is a spreadsheet: each row is one item (a person, an image) and each column is one measurement (height, weight, a pixel).',
        ].join('\n\n'),
      },
      {
        title: '2. A matrix is a transformation',
        content: [
          'A 2×2 matrix A transforms every vector v into a new vector T(v) = Av. The transformation is **linear**: it satisfies T(u + v) = T(u) + T(v) and T(cv) = cT(v). The key idea is that **the columns of A are where the basis vectors land**.',
          'A = [ a  b ;  c  d ]',
          'e₁ = (1, 0) → Ae₁ = (a, c)       e₂ = (0, 1) → Ae₂ = (b, d)',
          'Av = x·(first column) + y·(second column)',
          'Because the grid is carried along with the basis vectors, a linear transformation keeps the origin fixed, maps straight lines to straight lines, and keeps parallel lines parallel and evenly spaced.',
          '__FIGURE_ma1-fig2__',
          'In plain words: To find Av, take x copies of column 1 plus y copies of column 2. For A = [2 1; 0 1] and v = (3, 2): 3·(2, 0) + 2·(1, 1) = (8, 2). The grid lines are simply dragged along with those two arrows.',
        ].join('\n\n'),
      },
      {
        title: '3. Standard transformations',
        content: [
          'Transformation | Matrix | Effect on the unit square',
          'Scaling | [ sx  0 ;  0  sy ] | Stretches by sx horizontally and sy vertically',
          'Rotation by θ | [ cos θ  −sin θ ;  sin θ  cos θ ] | Rotates about the origin; area unchanged',
          'Shear | [ 1  k ;  0  1 ] | Slants the square into a parallelogram; area unchanged',
          'Reflection (x-axis) | [ 1  0 ;  0  −1 ] | Flips the square; orientation reverses',
          '__FIGURE_ma1-fig3__',
          'In plain words: Scaling is a zoom (different in x and y). Rotation is turning the page. Shear is pushing the top of a deck of cards sideways. Reflection is a mirror: notice the F comes out back-to-front.',
        ].join('\n\n'),
      },
      {
        title: '4. Determinant and trace',
        content: [
          'det A = ad − bc       tr A = a + d',
          '- **Determinant:** the signed factor by which areas change. |det A| = 2 means the unit square becomes a parallelogram of area 2. A negative sign means orientation is flipped. If det A = 0 the plane collapses onto a line (or a point) and A has no inverse.',
          '- **Trace:** the sum of the diagonal entries. Together, det A and tr A summarise the matrix: they equal the product and the sum of its eigenvalues, which is the link to MA-4.',
          '__FIGURE_ma1-fig4__',
          'In plain words: The determinant answers one question: "by what factor does this matrix multiply areas?" 2 means twice as big, 0.5 half as big, a minus sign means the picture is mirrored, and 0 means the whole plane is squashed flat, so nothing can be undone.',
          '__FIGURE_ma1-fig5__',
        ].join('\n\n'),
      },
      {
        title: '5. Composition and inverse',
        content: [
          'Applying B first and then A gives the single matrix AB. Matrix multiplication is not commutative in general, so AB and BA usually describe different transformations. Determinants multiply: det(AB) = det(A)·det(B). The **inverse** undoes a transformation and exists only if det A ≠ 0.',
          'A⁻¹ = (1 / (ad − bc)) · [ d  −b ;  −c  a ]',
          '__FIGURE_ma1-fig6__',
          'In plain words: Putting on socks and then shoes is not the same as shoes and then socks. Matrices are the same: AB means "do B first, then A", so you read the product from right to left.',
          'Strang [1] presents the same ideas through four fundamental subspaces (column space, row space, null space, left null space). For a singular 2×2 matrix, the column space is only a line, which is the collapsed grid drawn when det A = 0.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Only linear maps are shown. A translation (shift) is not linear because it moves the origin; neural network layers use Wx + b, which adds such a shift.',
          '- The experiment is limited to 2×2 real matrices so that the whole transformation can be drawn. The same rules hold in higher dimensions.',
          '__FIGURE_ma1-fig7__',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Computer graphics: rotation, scaling and shearing of images and 3D models.',
          '- Machine learning: data matrices, PCA (ML-5), and the weight matrices of neural network layers (DL-2, DL-5, DL-6).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Let A = [2 1; 0 1]. Then Ae₁ = (2, 0) and Ae₂ = (1, 1). The unit square becomes a parallelogram with area 2. This agrees with det A = 2·1 − 1·0 = 2, and tr A = 3. (This is the matrix drawn in Figure 1.2.)',
          'Order matters. Take the shear A = [1 1; 0 1] and the 90° rotation B = [0 −1; 1 0]. Then AB = [1 −1; 1 0] but BA = [0 −1; 1 1]. The two products differ, so "shear then rotate" is not the same as "rotate then shear". (Compare Figure 1.6.)',
          'Common mistake: Assuming AB = BA. Use the composition view to test it with a shear and a rotation.',
          'Tip: Read a matrix column by column. Each column answers the question "where does this basis vector go?"',
          'Key takeaway: A matrix is a recipe for deforming space. The determinant measures the area change, and composition is multiplication in a fixed order.',
        ].join('\n\n'),
      },
    ],
    references: pickMaRefs([1, 14]),
  },

  'MA-2': {
    level: 'Beginner',
    prerequisiteLabel: 'None',
    unlockLabel: 'MA-3',
    aim: 'Play "hot or cold" with equations that cannot be rearranged algebraically: Bisection halves the bracket with certainty, while Newton-Raphson slides down the tangent for quadratic speed.',
    learningObjectives: [
      'State the root-finding problem f(x) = 0 and explain what an iteration is.',
      'Carry out bisection and Newton-Raphson steps by hand.',
      'Compare the two methods on speed, cost and reliability.',
      'Recognise failure cases such as a zero derivative and cycling.',
    ],
    theorySections: [
      {
        title: '1. Iteration and error',
        content: [
          'Many equations cannot be solved with a formula. A numerical method instead builds a sequence x₀, x₁, x₂, … that approaches a root r, where f(r) = 0. The error after n steps is eₙ = |xₙ − r|. The method stops when the step or the residual is below a tolerance: |xₙ₊₁ − xₙ| < tol or |f(xₙ)| < tol.',
          'In plain words: Root = the x where the curve touches zero. Iteration = one round of "guess, check, improve". Error = how far the guess is from the true answer. Tolerance = how small an error you are happy with.',
        ].join('\n\n'),
      },
      {
        title: '2. Bisection',
        content: [
          'Bisection needs a continuous function and an interval [a, b] with f(a)·f(b) < 0. By the Intermediate Value Theorem a root lies inside. Each step takes the midpoint and keeps the half in which the sign still changes.',
          'c = (a + b) / 2',
          'if f(a)·f(c) < 0  then  b ← c,  otherwise  a ← c',
          'interval length after n steps = (b − a) / 2ⁿ',
          'steps needed for tolerance ε:  n ≥ log₂((b − a) / ε)',
          'Bisection is slow but certain: the error bound halves every step (linear convergence), and it cannot fail once a valid bracket is given.',
          '__FIGURE_ma2-fig1__',
        ].join('\n\n'),
      },
      {
        title: '3. Newton-Raphson',
        content: [
          'Newton-Raphson replaces the curve by its tangent line at the current point and jumps to where that line crosses the x-axis. The tangent at xₙ is y = f(xₙ) + f′(xₙ)(x − xₙ). Setting y = 0 gives the update:',
          'xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)',
          'near a simple root r:   eₙ₊₁ ≈ ( f″(r) / (2 f′(r)) ) · eₙ²',
          'The squared error means **quadratic convergence**: close to the root, the number of correct digits roughly doubles each step. Ypma [2] traces how the method developed through Newton, Raphson and Simpson, and shows that Simpson gave the first general form that applies to non-polynomial equations, which is why the name varies between books.',
          '__FIGURE_ma2-fig2__',
          'In plain words: A tangent is a straight-line stand-in for the curve. We cannot solve the curve, but we can solve the straight line: where the line hits zero becomes our next guess. Closer to the root, the line is a better stand-in, so each jump is more accurate than the last.',
        ].join('\n\n'),
      },
      {
        title: '4. Comparison',
        content: [
          'Property | Bisection | Newton-Raphson',
          'Needs | Bracket with a sign change | Derivative f′ and a start point',
          'Convergence | Linear (error halves) | Quadratic near a simple root',
          'Guaranteed? | Yes, for continuous f with a valid bracket | No; depends on the start point',
          'Cost per step | One function evaluation | One f and one f′ evaluation',
          'Typical failure | Bracket without a sign change | f′ = 0, cycling, divergence',
          '__FIGURE_ma2-fig4__',
        ].join('\n\n'),
      },
      {
        title: '5. Failure cases for Newton-Raphson',
        content: [
          '- **Zero derivative:** if f′(xₙ) = 0 the tangent is horizontal and the update divides by zero.',
          '- **Cycling:** for f(x) = x³ − 2x + 2 starting at x₀ = 0, the iterates alternate 0, 1, 0, 1, … and never converge.',
          '- **Divergence or a distant root:** a start point near a flat region sends the iterate far away.',
          '- **Repeated roots:** if f′(r) = 0 at the root itself, convergence slows to linear.',
          '__FIGURE_ma2-fig6__',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Bisection requires continuity and a sign change; it finds one root in the bracket and cannot detect roots where the curve touches zero without crossing.',
          '- Computers use finite precision. A tolerance below about 2×10⁻¹⁶ (double precision) cannot be reached, so the error curve flattens at that level (Figure 2.4).',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Calculating square roots and other functions in software and hardware.',
          '- Engineering design equations that have no closed form.',
          '- Optimization: applying Newton\'s method to f′ finds stationary points, which leads to the second-order methods mentioned in MA-5.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Solve x² − 2 = 0 (root √2 ≈ 1.414214).',
          'Step | Newton-Raphson from x₀ = 1 | Bisection on [1, 2]',
          '1 | x₁ = 1.500000 | midpoint 1.5, f > 0, keep [1, 1.5]',
          '2 | x₂ = 1.416667 | midpoint 1.25, f < 0, keep [1.25, 1.5]',
          '3 | x₃ = 1.414216 | midpoint 1.375, f < 0, keep [1.375, 1.5]',
          '4 | x₄ = 1.414214 | midpoint 1.4375, f > 0, keep [1.375, 1.4375]',
          'After four steps Newton-Raphson matches √2 to six decimal places, while the bisection interval has width 0.0625. This is the same gap that the log-scale error plot shows (Figure 2.4); the steps themselves are drawn in Figures 2.1 and 2.2.',
          'Common mistake: Assuming Newton-Raphson is always faster. It is faster near the root, but a poor start can make it fail where bisection still succeeds.',
          'Tip: The log scale turns "error halves each step" into a straight line, so you can compare the two methods by the steepness of their curves.',
          'Key takeaway: Bisection trades speed for certainty; Newton-Raphson trades certainty for speed. Practical solvers combine both.',
        ].join('\n\n'),
      },
    ],
    references: pickMaRefs([2, 13]),
  },

  'MA-3': {
    level: 'Beginner',
    prerequisiteLabel: 'MA-2',
    unlockLabel: 'MA-5, ST-1, DL-1, DL-2',
    aim: 'Find the bottom of a valley in thick fog by feeling the slope under your feet: understand learning rate η, momentum β, stability 2/L, and how the starting basin decides which minimum you reach.',
    learningObjectives: [
      'Interpret the derivative as slope and the gradient as the direction of steepest increase.',
      'Apply the gradient descent update and explain the role of the learning rate.',
      'Explain how momentum changes the path.',
      'Classify a run as converged, diverged or stalled in a local minimum.',
    ],
    theorySections: [
      {
        title: '1. Derivative and gradient',
        content: [
          'f′(x) = lim (h→0) [ f(x + h) − f(x) ] / h',
          '∇f = ( ∂f/∂x₁, …, ∂f/∂xₙ )',
          'The derivative is the slope of the curve. A positive slope means f rises as x increases. For several variables the gradient ∇f points in the direction of steepest increase, so −∇f is the direction of steepest decrease. Points where f′(x) = 0 are critical points; the sign of f″(x) tells a minimum (f″ > 0) from a maximum (f″ < 0).',
          'In plain words: Slope positive (uphill to the right) → walk left. Slope negative (downhill to the right) → walk right. Slope zero → you are on flat ground: a valley floor, a hilltop, or a pass. The sign of f″ (the curvature) tells which one: valley bends up (+), hilltop bends down (−).',
        ].join('\n\n'),
      },
      {
        title: '2. Gradient descent',
        content: [
          'Gradient descent repeatedly steps downhill. The idea goes back to Cauchy [3]; Ruder [4] gives a modern overview of its variants and their use in training neural networks.',
          'xₖ₊₁ = xₖ − η · f′(xₖ)',
          'η = learning rate (step size),   k = iteration number',
          'In plain words: new position = old position − (stride length) × (slope). Steep ground gives a long step, flat ground a tiny step, so the walk slows down by itself as it nears the bottom. The minus sign is what makes it go down instead of up.',
          '__FIGURE_ma3-fig1__',
        ].join('\n\n'),
      },
      {
        title: '3. Momentum',
        content: [
          'Momentum, introduced by Polyak [6], keeps a velocity v that accumulates past gradients. A common form is:',
          'vₖ₊₁ = β · vₖ − η · f′(xₖ)',
          'xₖ₊₁ = xₖ + vₖ₊₁',
          'β ∈ [0, 1) = momentum coefficient;   β = 0 gives plain gradient descent',
          'Where gradients keep pointing the same way, velocity builds up and progress speeds up; where gradients alternate in sign, the terms partly cancel and oscillation is damped. The cost is overshoot. Sutskever et al. [5] show that carefully chosen momentum, together with good initialization, is crucial for training deep networks.',
          'Tip: Books write momentum in slightly different but equivalent ways. Check the experiment\'s code if you need its exact convention.',
          'In plain words: Think of a heavy ball rolling down the hill instead of a walker who stops at every step. The ball can roll through a small dip and over a small hill. The price: it may overshoot the bottom and swing back and forth before it settles.',
        ].join('\n\n'),
      },
      {
        title: '4. The experiment\'s function',
        content: [
          'The simulation uses f(x) = x⁴/4 − x² + 0.3x, so the gradient is f′(x) = x³ − 2x + 0.3 and the curvature is f″(x) = 3x² − 2. Setting f′(x) = 0 gives three critical points:',
          'Critical point x | f(x) | f″(x) | Type',
          '−1.484 | −1.435 | 4.61 | Global minimum',
          '0.152 | 0.023 | −1.93 | Local maximum (hill between the valleys)',
          '1.332 | −0.588 | 3.32 | Local minimum (trap)',
          '__FIGURE_ma3-fig3__',
        ].join('\n\n'),
      },
      {
        title: '5. Learning rate and stability',
        content: [
          'Near a minimum the function looks like a parabola with curvature L = f″. Gradient descent is stable only if η < 2/L. At the global minimum L ≈ 4.61, so η < 0.43; at the local minimum L ≈ 3.32, so η < 0.60. Because f″ grows with x², a large η can also make the iterates grow without bound. Too small an η converges very slowly.',
          'Learning rate η | What happens | Typical outcome',
          'Too small (e.g. 0.01) | Correct direction, but needs hundreds of steps | Very slow; may run out of steps',
          'Moderate (e.g. 0.2) | Fast, smooth approach to the minimum | Converged',
          'Above 2/L (e.g. 0.5) | Jumps from side to side of the valley and never settles | Oscillates and does not settle',
          'Far too large (with a far-away start) | Each step lands higher than the last; x blows up | Diverged',
          '__FIGURE_ma3-fig4__',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- The function is smooth, so f′ exists everywhere.',
          '- Gradient descent finds a nearby critical point, not necessarily the global minimum. Where the run ends depends on the starting point and the learning rate.',
          '- With a small η, a start to the right of the hill at x ≈ 0.152 leads to the local minimum, and a start to the left leads to the global minimum. A large η or momentum can carry the iterate across the hill.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Training machine-learning models by minimizing a loss function (DL-2).',
          '- Fitting curves and regression models; tuning parameters in engineering design.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Start at x₀ = 1 with η = 0.1 and no momentum. Then f′(1) = 1 − 2 + 0.3 = −0.7, so x₁ = 1 + 0.07 = 1.07. Next f′(1.07) ≈ −0.615, so x₂ ≈ 1.1315. The path moves right towards the local minimum at 1.332, so this run stalls in the local minimum rather than reaching the global one. Starting at x₀ = −0.5 with the same η ends at −1.484, the global minimum.',
          'Common mistake: Assuming that a gradient near zero means the global minimum has been found. It only means a critical point has been reached.',
          'Tip: Run the same start point at three learning rates (small, moderate, large) and compare the paths.',
          'Key takeaway: Gradient descent follows the slope downhill. The learning rate controls stability, momentum controls inertia, and the start point decides which minimum you reach.',
        ].join('\n\n'),
      },
    ],
    references: pickMaRefs([3, 4, 5, 6]),
  },

  'MA-4': {
    level: 'Intermediate',
    prerequisiteLabel: 'MA-1',
    unlockLabel: 'ML-5',
    aim: 'Find the special directions a matrix only stretches or shrinks without turning — its eigenvectors — and their stretch factors (eigenvalues), connecting them directly to PCA.',
    learningObjectives: [
      'Define an eigenvector and an eigenvalue and recognise them geometrically.',
      'Find eigenvalues of a 2×2 matrix from the characteristic equation.',
      'Explain why symmetric matrices have perpendicular eigenvectors.',
      'Connect eigen-decomposition to the principal axes used by PCA.',
    ],
    theorySections: [
      {
        title: '1. Definition',
        content: [
          'A v = λ v,    v ≠ 0',
          'v = eigenvector (direction),   λ = eigenvalue (stretch factor)',
          'Most vectors change direction when a matrix acts on them. An eigenvector is a special direction that is only stretched or flipped, not turned. The eigenvalue tells how much. If λ > 1 the vector is stretched, if 0 < λ < 1 it is shrunk, if λ < 0 it is flipped, and if λ = 0 it is collapsed to the origin.',
          '__FIGURE_ma4-fig1__',
          'In plain words: The eigenvalue is the answer to "by what number did this arrow get multiplied?". It is a plain number, so it can only stretch (>1), shrink (between 0 and 1), flip (negative) or kill the arrow (0).',
        ].join('\n\n'),
      },
      {
        title: '2. Finding eigenvalues',
        content: [
          'A nonzero solution of (A − λI)v = 0 exists only when det(A − λI) = 0. For a 2×2 matrix this is the characteristic equation, which uses the trace and determinant from MA-1:',
          'λ² − (tr A)·λ + det A = 0',
          'λ = [ tr A ± √( (tr A)² − 4·det A ) ] / 2',
          'λ₁ + λ₂ = tr A,     λ₁ · λ₂ = det A',
          'Once λ is known, the eigenvector comes from solving (A − λI)v = 0.',
          'In plain words: For a 2×2 matrix you only need two numbers, the trace and the determinant, to build a quadratic equation. Its two solutions are the eigenvalues. A quick sanity check: they must add up to the trace and multiply to the determinant.',
        ].join('\n\n'),
      },
      {
        title: '3. Special cases',
        content: [
          '- **Rotation matrices** (except 0° and 180°) have complex eigenvalues. No real direction stays fixed, so the test vector never lines up.',
          '- **A shear** such as [1 1; 0 1] has the repeated eigenvalue 1 and only one eigenvector direction.',
          '- **Symmetric matrices** (A = Aᵀ) always have real eigenvalues and perpendicular eigenvectors. They can be written A = QΛQᵀ, with the eigenvectors in the columns of Q and the eigenvalues on the diagonal of Λ (the spectral theorem).',
          '__FIGURE_ma4-fig5__',
        ].join('\n\n'),
      },
      {
        title: '4. Why this matters for PCA',
        content: [
          'The covariance matrix of a data set is symmetric. Its eigenvectors are the principal component directions and its eigenvalues are the variances along them. Jolliffe and Cadima [7] state that finding the principal components reduces to an eigenvalue and eigenvector problem. The share of variance explained by the first component is λ₁ / (λ₁ + λ₂).',
          'Σ v = λ v        explained variance ratio of PC1 = λ₁ / (λ₁ + λ₂)',
          'In plain words: PCA asks: "in which direction is my data most spread out?". The answer is the top eigenvector of the covariance matrix, and the eigenvalue says how much spread it holds. Keeping only PC1 squeezes 2D data to 1D while keeping 75% of the information.',
        ].join('\n\n'),
      },
      {
        title: '5. Finding the dominant eigenvector by repeated multiplication',
        content: [
          'Multiplying any starting vector again and again by A (and rescaling it) turns it towards the eigenvector with the largest |λ|. This power iteration idea is used in link analysis: Brin and Page [8] describe PageRank as corresponding to the principal eigenvector of the normalized link matrix of the web.',
          '__FIGURE_ma4-fig7__',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- The experiment uses real 2×2 matrices. Complex eigenvalues are only reported, not drawn as directions.',
          '- Eigenvectors are defined up to scale and sign, so (1, 1) and (−2, −2) describe the same direction.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- PCA and dimensionality reduction (ML-5).',
          '- Ranking web pages and networks (PageRank).',
          '- Stability analysis of systems and understanding of how repeated matrix multiplication behaves, which matters for deep networks (DL-5, DL-6).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Let A = [2 1; 1 2]. Then tr A = 4 and det A = 3, so λ² − 4λ + 3 = 0 and λ = 3 or λ = 1. For λ = 3 the eigenvector is (1, 1), because A(1, 1) = (3, 3). For λ = 1 the eigenvector is (1, −1), because A(1, −1) = (1, −1). The matrix is symmetric, and the two eigenvectors are perpendicular. Rotating the test vector to 45° makes its image line up with it and the ratio |Av| / |v| reads 3. (See Figures 4.1 and 4.5.)',
          'Common mistake: Expecting every matrix to have real eigenvectors. A pure rotation has none, so no alignment will be found.',
          'Tip: Use the check tr A = λ₁ + λ₂ and det A = λ₁λ₂ to confirm eigenvalues you have found.',
          'Key takeaway: Eigenvectors are the directions a matrix leaves unturned; eigenvalues are the stretch along them. For covariance matrices, they give the axes and the spread that PCA uses.',
        ].join('\n\n'),
      },
    ],
    references: pickMaRefs([7, 8, 14]),
  },

  'MA-5': {
    level: 'Advanced',
    prerequisiteLabel: 'MA-3',
    unlockLabel: 'DL-3, AI-4',
    aim: 'Compare convex bowls with non-convex landscapes that have saddles, narrow canyons and multiple minima, and see how gradient descent, momentum and Adam behave across them.',
    learningObjectives: [
      'Define convexity and explain why convex problems are easier.',
      'Classify a critical point as minimum, maximum or saddle using the Hessian.',
      'Explain why narrow valleys and saddle points slow down gradient descent.',
      'Compare gradient descent, momentum and Adam on different surfaces.',
    ],
    theorySections: [
      {
        title: '1. Convex functions',
        content: [
          'A function is convex if the straight line between any two points on its graph stays on or above the graph [12].',
          'f( θx + (1 − θ)y ) ≤ θ f(x) + (1 − θ) f(y),    0 ≤ θ ≤ 1',
          'twice differentiable:  convex  ⇔  Hessian H is positive semidefinite everywhere',
          'For a convex function every local minimum is a global minimum, and a strictly convex function has exactly one. This is why gradient descent is reliable on a convex "bowl", and why logistic regression and linear regression are well behaved.',
          '__FIGURE_ma5-fig1__',
        ].join('\n\n'),
      },
      {
        title: '2. Classifying critical points with the Hessian',
        content: [
          'At a critical point (∇f = 0), look at the eigenvalues of the Hessian H, the matrix of second derivatives. This uses the eigenvalue theory from MA-4.',
          'Eigenvalues of H | Point type | Example',
          'All positive | Local minimum | Bowl: f = x² + y²',
          'All negative | Local maximum | Hill: f = −x² − y²',
          'Mixed signs | Saddle point | Saddle: f = x² − y²',
          'In plain words: The eigenvalues of the Hessian say whether the surface curves up or down in each main direction. Up in all directions: a valley floor. Down in all: a hilltop. Up in some and down in others: a saddle, where you can still go downhill. A saddle looks flat (gradient near 0) but is not a minimum.',
        ].join('\n\n'),
      },
      {
        title: '3. Conditioning and narrow valleys',
        content: [
          'The condition number κ = λ_max / λ_min of the Hessian measures how stretched the contours are. For a quadratic with the best fixed step, gradient descent shrinks the error by about (κ − 1)/(κ + 1) per step, so large κ means slow zig-zag progress. The Rosenbrock function f(x, y) = (1 − x)² + 100(y − x²)² has a global minimum at (1, 1) inside a narrow curved valley; at the minimum its Hessian is [802 −400; −400 200] with eigenvalues of about 1001.6 and 0.40, so κ ≈ 2500.',
          '__FIGURE_ma5-fig5__',
          'In plain words: Imagine walking down a long, narrow canyon whose walls are steep but whose floor slopes very gently. The steep walls push you from side to side, so you zig-zag and crawl along the floor. κ is the ratio "steepness of the walls ÷ steepness of the floor".',
        ].join('\n\n'),
      },
      {
        title: '4. Non-convex landscapes and saddle points',
        content: [
          'Functions with many minima (for example the Rastrigin function) have many traps, and the end point depends on the start. In high dimensions, Dauphin et al. [9] argue that saddle points, not local minima, are the main obstacle to rapid optimization, because they are surrounded by plateaus that slow learning and can look like a minimum. Li et al. [11] use visualization to show how architecture and training choices change the shape of neural loss surfaces and the minimizers found.',
        ].join('\n\n'),
      },
      {
        title: '5. Optimizers compared',
        content: [
          'Gradient descent:   θ ← θ − η g',
          'Momentum:   v ← βv − ηg ;   θ ← θ + v',
          'Adam:   m ← β₁m + (1 − β₁)g ;   s ← β₂s + (1 − β₂)g²',
          '        m̂ = m/(1 − β₁ᵗ) ;   ŝ = s/(1 − β₂ᵗ) ;   θ ← θ − α m̂ / (√ŝ + ε)',
          'g = gradient at the current point,  t = step number',
          'Adam [10] keeps running estimates of the gradient (first moment) and its square (second moment) and gives each parameter its own step size. Its authors report default values α = 0.001, β₁ = 0.9, β₂ = 0.999, ε = 10⁻⁸. Ruder [4] explains the motivation for momentum and adaptive methods. Their convergence guarantee is given for convex problems, so on non-convex surfaces none of the optimizers is guaranteed to reach the global minimum.',
          'In plain words: Gradient descent: walk straight downhill. Momentum: a rolling ball that keeps its speed, so it glides along the canyon floor. Adam: a walker who adjusts the stride for each direction separately, taking longer steps along gentle directions and shorter ones along steep directions.',
          'Surface | Gradient descent | Momentum / Adam',
          'Bowl (convex) | Reaches the single minimum | Reach it too; may overshoot slightly',
          'Saddle | Slows near the saddle; may pass through if the start has a downhill component | Often escape sooner because velocity or per-parameter steps build up',
          'Rosenbrock | Zig-zags in the valley, very slow | Usually faster along the valley',
          'Many minima | Ends in the nearest basin | Can cross shallow basins, but no guarantee',
          'Tip: The last table gives typical behaviour. The exact paths in the simulation depend on the step size and the start point, so use it to test each statement.',
          '__FIGURE_ma5-fig7__',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- The experiment works on 2D functions so the paths can be drawn on contour plots. Real neural-network landscapes have millions of dimensions.',
          '- Starting from several points shows basins of attraction but does not prove that the global minimum was found.',
          '- Optimizer settings are chosen for display, not tuned for best performance.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Training neural networks (DL-3, DL-4) and choosing optimizers and learning rates.',
          '- Global search methods such as the genetic algorithm (AI-4) that do not use gradients and are used when the landscape is rugged.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'For f(x, y) = x² − y², the gradient is (2x, −2y), so the only critical point is the origin. The Hessian is diag(2, −2), with mixed signs, so the origin is a saddle. Starting exactly on the x-axis, gradient descent slides to the origin and stays; starting with any y ≠ 0, the iterate moves away along the y-direction. On the bowl f = x² + y² every start converges to the origin.',
          'Common mistake: Believing that the most advanced optimizer always wins. On some surfaces plain gradient descent with a good step size is just as effective, and none guarantees the global minimum on non-convex problems.',
          'Tip: Run the same function from five different starting points before judging an optimizer.',
          'Key takeaway: Convexity guarantees that a local minimum is global. Without it, the start point, the shape of the surface and the optimizer all decide where you end up.',
        ].join('\n\n'),
      },
    ],
    references: pickMaRefs([4, 9, 10, 11, 12]),
  },
  'MA-6': {
    level: 'Intermediate',
    prerequisiteLabel: 'MA-3',
    unlockLabel: 'DL-2, DL-3, SC-4',
    aim: 'To understand how backpropagation uses the multivariable chain rule on a computational graph to compute exact parameter gradients in one forward pass and one backward pass.',
    learningObjectives: [
      'Represent a composite mathematical expression or neural layer as a directed computational graph.',
      'Execute a forward pass to compute intermediate node values and the scalar loss.',
      'Compute local derivatives for addition, multiplication, and squaring/activation gates.',
      'Propagate upstream gradients backward using the chain rule (downstream = upstream × local).',
      'Explain why reverse-mode automatic differentiation is much faster than finite differences for many parameters.',
    ],
    theorySections: [
      {
        title: '1. Computational graphs: breaking functions into simple gates',
        content: [
          'A neural network loss is a deeply nested composition of simple operations. A computational graph turns that nested formula into a directed acyclic graph (DAG) where each node performs one elementary operation: addition (+), multiplication (×), squaring (·²), or an activation function.',
          'Consider a single linear neuron with squared error loss: u = w · x, z = u + b, e = z − y, and L = e². Instead of differentiating L(w, b) = (w·x + b − y)² all at once in our heads, we evaluate it one gate at a time.',
          '__FIGURE_ma6-fig1__',
        ].join('\n\n'),
      },
      {
        title: '2. Forward pass and backward pass (local × upstream)',
        content: [
          'Training requires two sweeps across the graph:',
          '- **Forward pass (left → right):** Starting from inputs (x, w, b, y), compute each node’s value and store it in memory. We need these intermediate values later to evaluate local derivatives.',
          '- **Backward pass (right → left):** Start at the scalar loss L with ∂L/∂L = 1. At every gate, multiply the incoming **upstream gradient** (∂L/∂out) by the gate’s **local derivative** (∂out/∂in) to get the **downstream gradient** (∂L/∂in).',
          '```text\nDownstream gradient  =  Upstream gradient  ×  Local derivative\n      ∂L / ∂in       =       ∂L / ∂out     ×     ∂out / ∂in\n```',
          '__FIGURE_ma6-fig2__',
        ].join('\n\n'),
      },
      {
        title: '3. Common gate rules and branching',
        content: [
          'Every elementary gate has a simple gradient routing rule:',
          '| Gate | Forward | Local derivative(s) | Gradient intuition |\n| --- | --- | --- | --- |\n| Addition (z = a + b) | Sum | ∂z/∂a = 1, ∂z/∂b = 1 | Distributes upstream gradient equally to both branches |\n| Multiplication (z = a · b) | Product | ∂z/∂a = b, ∂z/∂b = a | Swaps the other input as the local multiplier |\n| Square (L = e²) | e² | ∂L/∂e = 2e | Scales upstream gradient by 2e |\n| ReLU (a = max(0, z)) | Ramp | 1 if z > 0 else 0 | Passes gradient if active; blocks if z ≤ 0 |',
          'If a variable feeds into **multiple branches** in the forward pass, the multivariable chain rule says its total gradient in the backward pass is the **sum** of the gradients arriving from each branch.',
        ].join('\n\n'),
      },
      {
        title: '4. Why reverse-mode beats numerical differentiation',
        content: [
          'Approximating ∂L/∂wᵢ by finite differences (L(w + h) − L(w)) / h requires one full forward pass **per parameter**. For a network with 1 million weights, that takes 1 million forward passes.',
          'Backpropagation (reverse-mode automatic differentiation) computes ∂L/∂wᵢ for **all** weights simultaneously in a single forward pass plus a single backward pass (roughly 2× the cost of one forward pass).',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Every gate must be differentiable (or have a useful subgradient such as ReLU at 0) so local derivatives exist.',
          '- Storing intermediate forward activations consumes memory proportional to network depth and batch size.',
          '- Very deep chains of small local derivatives (< 1) can cause **vanishing gradients**, while large multipliers (> 1) can cause **exploding gradients**.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Training multilayer perceptrons, CNNs, and Transformers (DL-2, DL-3, SC-4).',
          '- Automatic differentiation frameworks such as PyTorch autograd and TensorFlow GradientTape.',
          '- Sensitivity analysis and physics-informed optimization.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Let x = 2, w = 1.5, b = 0.5, and target y = 5.',
          '**Forward pass:** u = w·x = 1.5 × 2 = 3.0; z = u + b = 3.0 + 0.5 = 3.5; e = z − y = 3.5 − 5 = −1.5; L = e² = (−1.5)² = 2.25.',
          '**Backward pass:** Start with ∂L/∂L = 1. Then ∂L/∂e = 2e = 2(−1.5) = −3.0. Since e = z − y, ∂e/∂z = 1, so ∂L/∂z = −3.0 × 1 = −3.0. Since z = u + b, ∂L/∂u = −3.0 and ∂L/∂b = −3.0. Finally, since u = w·x, ∂u/∂w = x = 2, so **∂L/∂w = −3.0 × 2 = −6.0**.',
          '**Gradient step (η = 0.1):** w_new = 1.5 − 0.1(−6.0) = 2.1; b_new = 0.5 − 0.1(−3.0) = 0.8. New prediction z_new = 2.1(2) + 0.8 = 5.0, reducing loss from 2.25 to **0.00**!',
        ].join('\n\n'),
      },
    ],
    references: pickMaRefs([4, 12, 14, 15]),
  },
}
