import type { ExperimentQuizBank } from '@/lib/question-bank'

export const maQuestionBanks: Record<string, ExperimentQuizBank> = {
  'MA-1': {
    pre: [
      {
        question: 'How is a data set of m points with n features represented as a matrix?',
        options: [
          'An m × n matrix where each row is one data point',
          'An n × m matrix where each row is one feature',
          'A single vector of length m + n',
          'A diagonal matrix of size m × m',
        ],
        answer: 0,
        explanation: 'Each row is one data point (vector) and each column is one feature.',
      },
      {
        question: 'Which two standard basis vectors determine the columns of a 2×2 matrix A?',
        options: ['(1, 1) and (1, −1)', '(1, 0) and (0, 1)', '(2, 0) and (0, 2)', '(0, 0) and (1, 1)'],
        answer: 1,
        explanation: 'The columns of A are where e₁ = (1, 0) and e₂ = (0, 1) land.',
      },
      {
        question: 'What does a linear transformation always keep fixed?',
        options: [
          'Every point on the x-axis',
          'The origin (0, 0)',
          'The unit circle area',
          'All distances between points',
        ],
        answer: 1,
        explanation: 'Linear transformations always satisfy T(0) = 0, keeping the origin fixed.',
      },
      {
        question: 'What is the determinant of a 2×2 matrix A = [a b; c d]?',
        options: ['a + d', 'ad + bc', 'ad − bc', 'ab − cd'],
        answer: 2,
        explanation: 'The determinant is det A = ad − bc.',
      },
      {
        question: 'What is the trace of a 2×2 matrix A = [a b; c d]?',
        options: ['a + d', 'b + c', 'ad − bc', 'a · d'],
        answer: 0,
        explanation: 'The trace is the sum of the diagonal entries, tr A = a + d.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'In machine learning, a vector v = (x, y) can be pictured as:',
        options: [
          'Only a curved path',
          'An arrow from the origin or a point in the plane',
          'A 2×2 matrix',
          'A determinant',
        ],
        answer: 1,
        explanation: 'A vector can be read as an arrow from the origin or as a point.',
      },
      {
        question: 'Which property holds for any linear transformation T?',
        options: [
          'T(u + v) = T(u) + T(v) and T(cv) = cT(v)',
          'T(0) = (1, 1)',
          'T(u + v) = T(u) · T(v)',
          'T bends straight lines into curves',
        ],
        answer: 0,
        explanation: 'Linearity means additivity and homogeneity.',
      },
      {
        question: 'Where does a 2×2 matrix A send the basis vector e₁ = (1, 0)?',
        options: [
          'To the first row of A',
          'To the first column of A',
          'To the origin',
          'To the diagonal of A',
        ],
        answer: 1,
        explanation: 'Ae₁ = (a, c), the first column of A.',
      },
      {
        question: 'Where does a 2×2 matrix A send the basis vector e₂ = (0, 1)?',
        options: [
          'To the second column of A',
          'To the second row of A',
          'To (0, 0)',
          'To the sum of columns',
        ],
        answer: 0,
        explanation: 'Ae₂ = (b, d), the second column of A.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'For A = [2 1; 0 1] and v = (3, 2), what is Av?',
        options: ['(8, 2)', '(6, 2)', '(7, 3)', '(5, 3)'],
        answer: 0,
        explanation: '3·(2, 0) + 2·(1, 1) = (6 + 2, 0 + 2) = (8, 2).',
      },
      {
        question: 'Which of the following is NOT a linear transformation?',
        options: [
          'Rotation by 45°',
          'Scaling by 2',
          'Translation (shift) by (3, 1)',
          'Reflection across the x-axis',
        ],
        answer: 2,
        explanation: 'A translation moves the origin, so it is not linear.',
      },
      {
        question: 'What does a negative determinant (det A < 0) indicate?',
        options: [
          'The matrix has no columns',
          'Orientation is flipped (mirrored)',
          'The origin moved',
          'Area becomes zero',
        ],
        answer: 1,
        explanation: 'A negative sign in the determinant means orientation is reversed.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'Let A = [1 1; 0 1] (shear) and B = [0 −1; 1 0] (90° rotation). What is AB?',
        options: ['[1 −1; 1 0]', '[0 −1; 1 1]', '[1 0; 0 1]', '[−1 1; 0 1]'],
        answer: 0,
        explanation: 'AB = [1 1; 0 1][0 −1; 1 0] = [1 −1; 1 0] (rotate first, then shear).',
      },
      {
        question: 'With the same A = [1 1; 0 1] and B = [0 −1; 1 0], what is BA?',
        options: ['[1 −1; 1 0]', '[0 −1; 1 1]', '[1 1; −1 0]', '[0 1; −1 1]'],
        answer: 1,
        explanation: 'BA = [0 −1; 1 0][1 1; 0 1] = [0 −1; 1 1] (shear first, then rotate).',
      },
      {
        question: 'Find the inverse of A = [2 1; 0 1].',
        options: ['[0.5 −0.5; 0 1]', '[1 −1; 0 2]', '[0.5 0.5; 0 1]', '[2 −1; 0 1]'],
        answer: 0,
        explanation: 'det A = 2; A⁻¹ = (1/2)[1 −1; 0 2] = [0.5 −0.5; 0 1].',
      },
    ],
  },

  'MA-2': {
    pre: [
      {
        question: 'What is a root of a function f(x)?',
        options: [
          'A value r where f(r) = 0',
          'The maximum value of f(x)',
          'The slope of f(x) at x = 0',
          'The area under f(x)',
        ],
        answer: 0,
        explanation: 'A root is an x where the curve crosses or touches zero: f(r) = 0.',
      },
      {
        question: 'Which theorem guarantees a root in [a, b] when f is continuous and f(a)·f(b) < 0?',
        options: [
          'Pythagorean Theorem',
          'Intermediate Value Theorem',
          'Central Limit Theorem',
          'Spectral Theorem',
        ],
        answer: 1,
        explanation: 'By the Intermediate Value Theorem, a continuous function that changes sign must cross zero.',
      },
      {
        question: 'In root finding, what is the error after n iterations if the true root is r?',
        options: ['eₙ = |xₙ − r|', 'eₙ = xₙ + r', 'eₙ = f′(xₙ)', 'eₙ = (b − a)'],
        answer: 0,
        explanation: 'The error is the distance between the current guess and the true root.',
      },
      {
        question: 'Which method cuts the bracketing interval in half at every step?',
        options: ['Newton-Raphson', 'Bisection', 'Gradient Descent', 'Power Iteration'],
        answer: 1,
        explanation: 'Bisection repeatedly halves the interval [a, b].',
      },
      {
        question: 'Which method uses the tangent line at the current point to find the next guess?',
        options: ['Bisection', 'Newton-Raphson', 'K-Means', 'PCA'],
        answer: 1,
        explanation: 'Newton-Raphson jumps to the x-intercept of the tangent line at xₙ.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'What are numerical methods primarily designed to do?',
        options: [
          'Provide exact symbolic formulas for polynomials of degree 5 or higher.',
          'Formulate complex mathematical problems into sequences of basic arithmetic operations (+, −, *, /) when exact solutions are unavailable or impractical.',
          'Solve linear equations exclusively using matrix inversion.',
          'Calculate derivatives analytically without approximations.',
        ],
        answer: 1,
        explanation: 'Numerical methods approximate solutions via iterative arithmetic steps.',
      },
      {
        question: 'What is the fundamental goal of root finding (finding the zeroes of a function)?',
        options: [
          'To find the maximum value of f(x).',
          'To determine the value(s) of an independent variable for which f(x) = 0.',
          'To calculate the slope of the tangent line at any point.',
          'To integrate continuous functions over an interval [a, b].',
        ],
        answer: 1,
        explanation: 'Root finding solves f(x) = 0.',
      },
      {
        question: 'According to the Intermediate Value Theorem (Bolzano\'s Theorem), what condition guarantees at least one real root in (a, b) for continuous f(x)?',
        options: ['f(a)·f(b) < 0', 'f(a)·f(b) ≥ 0', 'f(a) = f(b) = 0', 'f′(x) = 0'],
        answer: 0,
        explanation: 'Opposite signs at the endpoints guarantee a crossing.',
      },
      {
        question: 'What is the midpoint formula used at iteration k in the Bisection Method?',
        options: [
          'cₖ = (bₖ − aₖ) / 2',
          'cₖ = (aₖ + bₖ) / 2',
          'cₖ = aₖ − f(aₖ)/f′(aₖ)',
          'cₖ = √(aₖbₖ)',
        ],
        answer: 1,
        explanation: 'The midpoint averages aₖ and bₖ.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'Why do computers rely heavily on iterative methods rather than direct closed-form formulas for most non-linear equations?',
        options: [
          'Computers have infinite memory storage for symbolic algebra.',
          'Most non-linear equations cannot be solved in a single step using exact formulas, and computers excel at rapidly executing repetitive arithmetic loops.',
          'Iterative methods never accumulate floating-point rounding errors.',
          'Closed-form formulas require calculus derivatives which computers cannot compute.',
        ],
        answer: 1,
        explanation: 'Closed-form solutions rarely exist for general non-linear equations.',
      },
      {
        question: 'What does f(a)·f(b) ≥ 0 indicate in the Bisection Method?',
        options: [
          'It guarantees exactly two roots exist in [a, b].',
          'It guarantees no roots exist anywhere near the interval.',
          'It does not guarantee the absence of roots; roots may still exist if the function touches the axis or crosses it an even number of times.',
          'The Bisection algorithm will immediately converge in one step.',
        ],
        answer: 2,
        explanation: 'Even-multiplicity roots or two crossings can give the same sign at a and b.',
      },
      {
        question: 'After k iterations of Bisection starting from [a₀, b₀], what is the upper bound for the absolute error Eₖ = |x* − cₖ|?',
        options: [
          'Eₖ ≤ (b₀ − a₀) / 2ᵏ',
          'Eₖ ≤ (b₀ − a₀) · 2ᵏ',
          'Eₖ ≤ (b₀ − a₀) / k',
          'Eₖ ≤ ε / 2ᵏ',
        ],
        answer: 0,
        explanation: 'Each step halves the interval width.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'What is the exact formula for the minimum number of iterations k required in Bisection to guarantee error < ε starting from [a₀, b₀]?',
        options: [
          'k ≥ log₂((b₀ − a₀)/ε)',
          'k ≥ (b₀ − a₀)/(2ε)',
          'k ≥ log₁₀(ε/(b₀ − a₀))',
          'k ≥ √(b₀ − a₀)/ε',
        ],
        answer: 0,
        explanation: 'Solving (b₀ − a₀)/2ᵏ ≤ ε gives k ≥ log₂((b₀ − a₀)/ε).',
      },
      {
        question: 'How is the Newton-Raphson iteration formula derived analytically using a Taylor series?',
        options: [
          'By expanding f(x) around xₙ to linear terms, setting f(x*) = 0, and solving for xₙ₊₁.',
          'By integrating f(x) from a₀ to b₀ and dividing by the interval length.',
          'By applying the Intermediate Value Theorem to second-order derivatives.',
          'By taking the inverse of the matrix representation of f(x).',
        ],
        answer: 0,
        explanation: '0 ≈ f(xₙ) + f′(xₙ)(xₙ₊₁ − xₙ) ⇒ xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ).',
      },
      {
        question: 'How does hardware floating-point representation dictate the choice of tolerance ε?',
        options: [
          'Tolerance has no relation to hardware precision limits.',
          '32-bit single precision has a 23-bit mantissa (limit ≈ 10⁻⁷), so setting ε below this causes infinite loops or failure as step differences fall below machine epsilon.',
          '64-bit double precision limits tolerance to exactly 10⁻⁴.',
          'Hardware precision automatically adjusts tolerance based on iteration count.',
        ],
        answer: 1,
        explanation: 'Tolerance cannot be meaningfully set below machine epsilon.',
      },
    ],
  },

  'MA-3': {
    pre: [
      {
        question: 'What does a positive derivative f′(x) > 0 tell you about f(x)?',
        options: [
          'f is rising as x increases',
          'f is falling as x increases',
          'f is constant',
          'f is at a local minimum',
        ],
        answer: 0,
        explanation: 'Positive slope means the curve goes uphill to the right.',
      },
      {
        question: 'In which direction does gradient descent step?',
        options: [
          'In the direction of +∇f',
          'In the direction of −∇f (downhill)',
          'Perpendicular to ∇f',
          'In a random direction',
        ],
        answer: 1,
        explanation: '−∇f is the direction of steepest local decrease.',
      },
      {
        question: 'In the update xₖ₊₁ = xₖ − η f′(xₖ), what is η?',
        options: [
          'The derivative',
          'The learning rate (step size)',
          'The momentum',
          'The true minimum',
        ],
        answer: 1,
        explanation: 'η controls how big each step is.',
      },
      {
        question: 'What is momentum in gradient descent analogous to?',
        options: [
          'A heavy ball rolling downhill that keeps some of its speed',
          'Cutting an interval in half',
          'A mirror reflection',
          'A flat horizontal line',
        ],
        answer: 0,
        explanation: 'Momentum keeps a velocity v that accumulates past gradients.',
      },
      {
        question: 'What is a point where f′(x) = 0 called?',
        options: ['A critical point', 'A root of f', 'An asymptote', 'A discontinuity'],
        answer: 0,
        explanation: 'Points with zero derivative are critical points (min, max, or saddle/inflection).',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'What does the derivative f′(x) represent geometrically at a point x?',
        options: [
          'The area under the curve',
          'The slope of the tangent line to the curve at x',
          'The y-intercept',
          'The length of the curve',
        ],
        answer: 1,
        explanation: 'f′(x) is the limit of secant slopes, giving the tangent slope.',
      },
      {
        question: 'What is the derivative of f(x) = x³?',
        options: ['x²', '3x', '3x²', 'x⁴/4'],
        answer: 2,
        explanation: 'By the power rule, d/dx(x³) = 3x².',
      },
      {
        question: 'What is the derivative of a constant function f(x) = 7?',
        options: ['0', '7', '1', '7x'],
        answer: 0,
        explanation: 'A constant never changes, so its slope is 0.',
      },
      {
        question: 'What is the main goal of Gradient Descent?',
        options: [
          'To find the determinant of a matrix',
          'To maximize a function',
          'To compute exact integrals',
          'To minimize a function (e.g., a loss) by repeatedly stepping opposite to the gradient',
        ],
        answer: 3,
        explanation: 'Stepping along −∇f lowers the function value step after step.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'Find d/dx(3x² + 5x − 4).',
        options: ['3x + 5', '6x + 5', '6x − 4', '6x² + 5'],
        answer: 1,
        explanation: 'Sum rule and power rule give 6x + 5.',
      },
      {
        question: 'Find d/dx((2x + 1)³).',
        options: ['3(2x + 1)²', '2(2x + 1)²', '6(2x + 1)', '6(2x + 1)²'],
        answer: 3,
        explanation: 'Chain rule: 3(2x + 1)² · 2 = 6(2x + 1)².',
      },
      {
        question: 'One Gradient Descent step on f(x) = x² with x₀ = 4 and η = 0.1 gives what x₁?',
        options: ['3.2', '3.6', '4.8', '2.0'],
        answer: 0,
        explanation: 'f′(4) = 8, so x₁ = 4 − 0.1(8) = 3.2.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'Minimize f(x) = (x − 3)² using Gradient Descent with x₀ = 0 and η = 0.25. What is x₂?',
        options: ['1.50', '2.00', '2.25', '2.75'],
        answer: 2,
        explanation: 'x₁ = 0 − 0.25(−6) = 1.5; x₂ = 1.5 − 0.25(−3) = 2.25.',
      },
      {
        question: 'For f(x) = x², Gradient Descent gives xₙ₊₁ = (1 − 2η)xₙ. For which η does it converge to 0?',
        options: ['0 < η < 0.5', '0 < η < 1', '0 < η < 2', 'η > 1'],
        answer: 1,
        explanation: '|1 − 2η| < 1 ⇔ 0 < η < 1.',
      },
      {
        question: 'Gradient Descent on f(x) = x² uses η = 1 and x₀ = 3. What happens?',
        options: [
          'It converges to 0 in one step',
          'It diverges to ∞',
          'It stays at 3',
          'It oscillates between +3 and −3 forever',
        ],
        answer: 3,
        explanation: '1 − 2(1) = −1, so x alternates +3, −3, +3, …',
      },
    ],
  },

  'MA-4': {
    pre: [
      {
        question: 'If Av = λv with v ≠ 0, what is λ called?',
        options: ['An eigenvector', 'An eigenvalue', 'The determinant', 'The trace'],
        answer: 1,
        explanation: 'λ is the eigenvalue (stretch factor) and v is the eigenvector.',
      },
      {
        question: 'Can the zero vector (0, 0) be an eigenvector?',
        options: [
          'Yes, for every matrix',
          'No, by definition v ≠ 0',
          'Only when det A = 0',
          'Only for symmetric matrices',
        ],
        answer: 1,
        explanation: 'The zero vector satisfies A0 = λ0 trivially and carries no direction.',
      },
      {
        question: 'What does λ > 1 mean for the action of A on its eigenvector v?',
        options: [
          'v is shrunk',
          'v is stretched',
          'v is flipped',
          'v is collapsed to 0',
        ],
        answer: 1,
        explanation: 'λ > 1 stretches the eigenvector without changing its direction.',
      },
      {
        question: 'For a 2×2 matrix, the sum of eigenvalues equals which quantity?',
        options: ['det A', 'tr A', '0', '1'],
        answer: 1,
        explanation: 'λ₁ + λ₂ = tr A.',
      },
      {
        question: 'In machine learning, eigenvalues and eigenvectors are directly used in:',
        options: [
          'PCA (Principal Component Analysis)',
          'Bisection root finding',
          'Binary step activation',
          'Bubble sort',
        ],
        answer: 0,
        explanation: 'PCA finds the eigenvectors and eigenvalues of the covariance matrix.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'Which equation defines an eigenvector v and an eigenvalue λ of a square matrix A?',
        options: [
          'A + λ = v',
          'Av = λv, with v ≠ 0',
          'Av = λ + v',
          'Av = 0 for every vector v',
        ],
        answer: 1,
        explanation: 'Av = λv with v ≠ 0 is the defining equation.',
      },
      {
        question: 'Geometrically, what is an eigenvector of a matrix A?',
        options: [
          'The vector that A maps to the zero vector',
          'A direction that A only stretches, shrinks or flips, without turning it',
          'The longest vector in the plane',
          'A direction that A always rotates by 90°',
        ],
        answer: 1,
        explanation: 'Av stays on the same line through the origin as v.',
      },
      {
        question: 'A matrix has eigenvalue λ = −1.5. What does A do to its eigenvector v?',
        options: [
          'Shrinks it and keeps its direction',
          'Stretches it but keeps its direction',
          'Collapses it to the origin',
          'Stretches it to 1.5 times its length and flips it to the opposite direction',
        ],
        answer: 3,
        explanation: '|λ| = 1.5 stretches; negative sign flips direction.',
      },
      {
        question: 'What happens to an eigenvector whose eigenvalue is λ = 0?',
        options: [
          'It is collapsed to the zero vector (the origin)',
          'It is stretched to twice its length',
          'It is left unchanged',
          'It is flipped to the opposite direction',
        ],
        answer: 0,
        explanation: 'Av = 0·v = 0.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'Find the eigenvalues of A = [4 1; 2 3].',
        options: ['2 and 5', '3 and 4', '1 and 6', '−2 and −5'],
        answer: 0,
        explanation: 'tr = 7, det = 10 ⇒ λ² − 7λ + 10 = 0 ⇒ λ = 2, 5.',
      },
      {
        question: 'For A = [4 1; 2 3], which vector is an eigenvector for λ = 5?',
        options: ['(1, −2)', '(1, −1)', '(1, 1)', '(1, 2)'],
        answer: 2,
        explanation: '(A − 5I)v = 0 gives −x + y = 0 ⇒ v = (1, 1).',
      },
      {
        question: 'What are the eigenvalues of the upper triangular matrix [3 1 4; 0 −2 5; 0 0 6]?',
        options: ['3, −2 and 6', '0, 0 and 0', '1, 4 and 5', '−3, 2 and −6'],
        answer: 0,
        explanation: 'For triangular matrices, eigenvalues are the diagonal entries.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'Let A = [2 1; 1 2] and v₀ = (1, 0). What is A²v₀ (no rescaling)?',
        options: ['(2, 1)', '(3, 3)', '(5, 4)', '(4, 5)'],
        answer: 2,
        explanation: 'Av₀ = (2, 1), A(2, 1) = (5, 4).',
      },
      {
        question: 'In power iteration on A = [2 1; 1 2] (eigenvalues 3 and 1), by what factor does the unwanted component shrink relative to the dominant one each step?',
        options: ['3', '1/3', '1/2', '1/9'],
        answer: 1,
        explanation: 'Shrink ratio is |λ₂/λ₁| = 1/3.',
      },
      {
        question: 'The symmetric matrix A = [2 1; 1 2] has eigenvalues 3 and 1. What is tr(A³)?',
        options: ['28', '27', '16', '8'],
        answer: 0,
        explanation: 'Eigenvalues of A³ are 27 and 1; trace = 27 + 1 = 28.',
      },
    ],
  },

  'MA-5': {
    pre: [
      {
        question: 'Geometrically, a convex function looks like:',
        options: [
          'A single bowl',
          'A mountain range with many valleys',
          'A saddle',
          'A vertical wall',
        ],
        answer: 0,
        explanation: 'A convex function has a single bowl shape where every local minimum is global.',
      },
      {
        question: 'What matrix contains the second partial derivatives of f(x, y)?',
        options: [
          'The Jacobian',
          'The Hessian H',
          'The covariance matrix',
          'The identity matrix',
        ],
        answer: 1,
        explanation: 'The Hessian H holds the second derivatives used to classify critical points.',
      },
      {
        question: 'What is a point that curves up in some directions and down in others?',
        options: [
          'A local minimum',
          'A local maximum',
          'A saddle point',
          'A global minimum',
        ],
        answer: 2,
        explanation: 'A saddle point has positive and negative Hessian eigenvalues.',
      },
      {
        question: 'Which optimizer adapts the step size for each parameter using running averages of the gradient and its square?',
        options: ['Plain Gradient Descent', 'Adam', 'Bisection', 'Newton-Raphson'],
        answer: 1,
        explanation: 'Adam tracks first and second moments of the gradient.',
      },
      {
        question: 'On a non-convex loss surface, what determines where gradient descent ends up?',
        options: [
          'It always finds the global minimum',
          'The starting point, surface shape, and optimizer settings',
          'Only the number of dimensions',
          'Only the matrix trace',
        ],
        answer: 1,
        explanation: 'Without convexity, outcomes depend on start point and optimizer.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'Which statement defines a convex function f?',
        options: [
          'It has at least two local minima',
          'The chord between any two points on its graph stays on or below the graph',
          'Its gradient is zero at every point',
          'The straight line (chord) between any two points on its graph stays on or above the graph',
        ],
        answer: 3,
        explanation: 'f(θx + (1−θ)y) ≤ θf(x) + (1−θ)f(y).',
      },
      {
        question: 'What does convexity guarantee about the minima of a function?',
        options: [
          'Gradient descent reaches the minimum in a single step',
          'Every local minimum is a global minimum',
          'The function always has exactly one minimizer, even if not strictly convex',
          'The minimum value is always zero',
        ],
        answer: 1,
        explanation: 'Every local minimum of a convex function is global.',
      },
      {
        question: 'A twice differentiable function f is convex if and only if its Hessian H is:',
        options: [
          'Negative semidefinite at every point',
          'Positive semidefinite at every point',
          'Equal to the identity matrix',
          'Diagonal at every point',
        ],
        answer: 1,
        explanation: 'All eigenvalues of H must be ≥ 0 everywhere.',
      },
      {
        question: 'At a critical point (∇f = 0), all eigenvalues of H are positive. What type of point is it?',
        options: [
          'A local minimum',
          'A saddle point',
          'An inflection point',
          'A local maximum',
        ],
        answer: 0,
        explanation: 'Upward curvature in every direction gives a local minimum.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'Which of these functions is convex on the whole real line?',
        options: ['f(x) = x³', 'f(x) = −x²', 'f(x) = eˣ', 'f(x) = sin x'],
        answer: 2,
        explanation: 'f″(x) = eˣ > 0 everywhere.',
      },
      {
        question: 'What can you say about f(x, y) = (x − y)²?',
        options: [
          'Convex but not strictly convex; every point on x = y is a global minimizer',
          'Non-convex because one eigenvalue is zero',
          'Strictly convex with a unique minimizer at (0, 0)',
          'Concave',
        ],
        answer: 0,
        explanation: 'H = [2 −2; −2 2] has eigenvalues 4 and 0 (PSD).',
      },
      {
        question: 'Take f(x) = x², x = 0, y = 4, θ = 0.5. Check f(θx + (1−θ)y) ≤ θf(x) + (1−θ)f(y).',
        options: [
          'Left side 16, right side 8 (violated)',
          'Left side 4, right side 8 (holds)',
          'Left side 4, right side 4 (equality)',
          'Left side 8, right side 4 (violated)',
        ],
        answer: 1,
        explanation: 'f(2) = 4 ≤ 0.5(0) + 0.5(16) = 8.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'At the Rosenbrock minimum, H = [802 −400; −400 200] (κ ≈ 2500). By about how much does GD shrink the error per step?',
        options: ['≈ 0.9', '≈ 0.9992', '≈ 0.5', '≈ 0.99'],
        answer: 1,
        explanation: '(2500 − 1)/(2500 + 1) ≈ 0.9992.',
      },
      {
        question: 'Adam (α = 0.001, β₁ = 0.9, β₂ = 0.999, ε = 10⁻⁸) makes its first step (t = 1) with g = 4. How much does θ change?',
        options: [
          'Decreases by ≈ 0.004',
          'Decreases by ≈ 0.016',
          'Decreases by ≈ 0.001',
          'Decreases by ≈ 0.0004',
        ],
        answer: 2,
        explanation: 'm̂ = 4, √ŝ = 4 ⇒ step ≈ 0.001 · 4/4 = 0.001.',
      },
      {
        question: 'Minimize f(x, y) = 2x² + xy + 1.5y² − x − 2y. Which point is the global minimizer?',
        options: ['(1/4, 2/3)', '(1, 2)', '(1/11, 7/11)', '(7/11, 1/11)'],
        answer: 2,
        explanation: 'Solving 4x + y = 1 and x + 3y = 2 gives (1/11, 7/11).',
      },
    ],
  },

  'MA-6': {
    pre: [
      {
        question: 'Which calculus rule allows backpropagation to compute gradients across composed layers?',
        options: ['Product rule only', 'Chain rule', 'L’Hôpital’s rule', 'Integration by parts'],
        answer: 1,
        explanation: 'Backpropagation applies the multivariable chain rule gate by gate.',
      },
      {
        question: 'In a computational graph, what does the forward pass compute?',
        options: [
          'Parameter updates',
          'Only the gradients',
          'Intermediate node values and the scalar loss',
          'The Hessian matrix',
        ],
        answer: 2,
        explanation: 'The forward pass evaluates each gate left-to-right and stores values needed for the backward pass.',
      },
      {
        question: 'In what direction do gradients flow during backpropagation?',
        options: [
          'From inputs to loss',
          'From loss back toward inputs and parameters',
          'Randomly across nodes',
          'Only between adjacent inputs',
        ],
        answer: 1,
        explanation: 'Reverse-mode differentiation starts at ∂L/∂L = 1 and propagates backward to every parameter.',
      },
      {
        question: 'If z = a + b and upstream gradient ∂L/∂z = 4, what is ∂L/∂a?',
        options: ['1', '2', '4', '0'],
        answer: 2,
        explanation: 'An addition gate has local derivative ∂z/∂a = 1, so ∂L/∂a = 4 × 1 = 4.',
      },
      {
        question: 'If L = e² and e = −3, what is ∂L/∂e?',
        options: ['9', '−6', '6', '−3'],
        answer: 1,
        explanation: '∂(e²)/∂e = 2e = 2(−3) = −6.',
      },
    ],
    post: [
      {
        question: 'At any gate with output out = f(in), how is the downstream gradient computed?',
        options: [
          'Upstream gradient + local derivative',
          'Upstream gradient × local derivative',
          'Upstream gradient ÷ local derivative',
          'Local derivative − upstream gradient',
        ],
        answer: 1,
        explanation: 'By the chain rule, ∂L/∂in = (∂L/∂out) · (∂out/∂in).',
      },
      {
        question: 'For a multiplication gate u = w · x, what is the local derivative ∂u/∂w?',
        options: ['w', '1', 'x', 'w + x'],
        answer: 2,
        explanation: 'Differentiating w·x with respect to w leaves the other factor x.',
      },
      {
        question: 'Let x = 2, w = 1.5, b = 0.5, y = 5, and L = (w·x + b − y)². What is L?',
        options: ['1.5', '2.25', '3.5', '−1.5'],
        answer: 1,
        explanation: 'z = 1.5(2) + 0.5 = 3.5, e = 3.5 − 5 = −1.5, L = (−1.5)² = 2.25.',
      },
      {
        question: 'In the same example (x = 2, w = 1.5, b = 0.5, y = 5), what is ∂L/∂b?',
        options: ['−3.0', '−6.0', '3.0', '1.0'],
        answer: 0,
        explanation: '∂L/∂e = 2(−1.5) = −3.0, and ∂e/∂z = ∂z/∂b = 1, so ∂L/∂b = −3.0.',
      },
      {
        question: 'In the same example (x = 2, w = 1.5, b = 0.5, y = 5), what is ∂L/∂w?',
        options: ['−3.0', '−6.0', '6.0', '−1.5'],
        answer: 1,
        explanation: '∂L/∂w = (∂L/∂u) · (∂u/∂w) = (−3.0) · x = (−3.0) · 2 = −6.0.',
      },
      {
        question: 'What happens to gradients when a variable branches to two downstream nodes in the forward pass?',
        options: [
          'Only the larger gradient is kept',
          'The incoming gradients are multiplied together',
          'The incoming gradients from both branches are summed',
          'The gradient becomes zero',
        ],
        answer: 2,
        explanation: 'By the multivariable chain rule, gradients from multiple paths add at a fan-out node.',
      },
      {
        question: 'For a ReLU gate a = max(0, z) with z = −2 and upstream gradient ∂L/∂a = 5, what is ∂L/∂z?',
        options: ['5', '−2', '0', '1'],
        answer: 2,
        explanation: 'Since z ≤ 0, the local derivative of ReLU is 0, so the gradient is blocked.',
      },
      {
        question: 'Why is reverse-mode backpropagation preferred over finite differences for a 1-million-parameter network?',
        options: [
          'It needs 1 million forward passes',
          'It computes all 1 million gradients in one forward + one backward pass',
          'It avoids storing any intermediate values',
          'It guarantees global convexity',
        ],
        answer: 1,
        explanation: 'Reverse-mode AD computes exact gradients for all weights in O(1) forward+backward sweeps.',
      },
      {
        question: 'If x = 3, w = 2, b = 1, y = 4, L = (w·x + b − y)², and learning rate η = 0.1, what is w_new after one step?',
        options: ['w_new = 0.2', 'w_new = 3.8', 'w_new = 1.4', 'w_new = 2.6'],
        answer: 0,
        explanation: 'z = 7, e = 3, ∂L/∂e = 6, ∂L/∂w = 6 × 3 = 18; w_new = 2 − 0.1(18) = 0.2.',
      },
      {
        question: 'Why can very deep chains of gates with local derivatives < 1 cause vanishing gradients?',
        options: [
          'Because additions increase exponentially',
          'Because multiplying many numbers < 1 shrinks the gradient exponentially toward 0',
          'Because the forward pass stops early',
          'Because the learning rate becomes negative',
        ],
        answer: 1,
        explanation: 'Repeatedly multiplying local derivatives smaller than 1 causes the product to decay exponentially.',
      },
    ],
  },
}
