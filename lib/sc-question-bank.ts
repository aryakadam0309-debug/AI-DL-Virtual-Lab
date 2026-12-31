import type { ExperimentQuizBank } from '@/lib/question-bank'

export const scQuestionBanks: Record<string, ExperimentQuizBank> = {
  'SC-1': {
    pre: [
      {
        question: 'What type of signal values does a McCulloch-Pitts neuron use?',
        options: [
          'Only negative integers',
          'Continuous values between −1 and 1',
          'Binary values 0 and 1',
          'Any real number',
        ],
        answer: 2,
        explanation: 'All MP signals are all-or-none binary values. Correct: Binary values 0 and 1.',
      },
      {
        question: 'A single MP neuron with two excitatory inputs and threshold θ = 2 realises which gate?',
        options: ['XOR', 'NOT', 'OR', 'AND'],
        answer: 3,
        explanation: 'It fires only when both inputs are 1. Correct: AND.',
      },
      {
        question: 'What does an active inhibitory input do to an MP neuron?',
        options: [
          'Forces the output to 0',
          'Halves the threshold for that time step',
          'Adds 2 to the excitatory sum before the threshold test',
          'Has no effect when the excitatory sum is large',
        ],
        answer: 0,
        explanation: 'Inhibition is an absolute veto. Correct: Forces the output to 0.',
      },
      {
        question: 'Who proposed the MP neuron model in 1943?',
        options: [
          'Hopfield and Kosko',
          'McCulloch and Pitts',
          'Rosenblatt and Widrow',
          'Minsky and Papert',
        ],
        answer: 1,
        explanation: 'The paper "A Logical Calculus of the Ideas Immanent in Nervous Activity" is by McCulloch and Pitts. Correct: McCulloch and Pitts.',
      },
      {
        question: 'Can an MP neuron learn its weights from data?',
        options: [
          'Yes, by the Hebbian rule applied after each pattern',
          'No, its connections and threshold are fixed',
          'Yes, by backpropagation through its single layer',
          'Yes, by gradient descent on the weights and threshold',
        ],
        answer: 1,
        explanation: 'Axiom 5: the topology and thresholds are fixed, so there is no learning. Correct: No, its connections and threshold are fixed.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'The threshold θ of an MP neuron is a',
        options: [
          'learnable real number',
          'negative number',
          'random value at every step',
          'fixed positive integer',
        ],
        answer: 3,
        explanation: 'Axiom 2. Correct: fixed positive integer.',
      },
      {
        question: 'Which threshold makes a two-input excitatory MP neuron an OR gate?',
        options: ['θ = 1', 'θ = 0', 'θ = 3', 'θ = 2'],
        answer: 0,
        explanation: 'One active input is enough to reach θ = 1. Correct: θ = 1.',
      },
      {
        question: 'Each active excitatory input adds how much to the neuron\'s sum?',
        options: ['+0.5', '+2', '+1', '−1'],
        answer: 2,
        explanation: 'Excitatory inputs are unweighted and count as +1. Correct: +1.',
      },
      {
        question: 'How long is the synaptic delay in the MP model?',
        options: [
          'It is random',
          'One discrete time step',
          'Zero time',
          'Two time steps',
        ],
        answer: 1,
        explanation: 'Axiom 3: uniform delay of one step. Correct: One discrete time step.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'An MP neuron has three excitatory inputs and θ = 2. Which function does it compute?',
        options: [
          'Majority (at least two inputs are 1)',
          'AND (all three inputs must be 1)',
          'XOR (exactly an odd number of the inputs are 1)',
          'OR (at least one input must be 1)',
        ],
        answer: 0,
        explanation: 'It fires when the sum is ≥ 2. Correct: Majority (at least two inputs are 1).',
      },
      {
        question: 'What is the minimum number of MP neurons needed for NAND under absolute inhibition?',
        options: ['1', '3', '4', '2'],
        answer: 3,
        explanation: 'AND followed by NOT. Correct: 2.',
      },
      {
        question: 'Why can one MP neuron not compute XOR?',
        options: [
          'XOR needs three inputs',
          'MP neurons cannot add',
          'XOR is not linearly separable',
          'The threshold must be negative',
        ],
        answer: 2,
        explanation: 'No threshold gives 1 for (0,1),(1,0) and 0 for (1,1). Correct: XOR is not linearly separable.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'A neuron has 4 excitatory inputs and θ = 3, no inhibition. For how many of the 16 input combinations does it fire?',
        options: ['11', '8', '4', '5'],
        answer: 3,
        explanation: 'C(4,3) + C(4,4) = 4 + 1 = 5. Correct: 5.',
      },
      {
        question: 'Which single MP neuron computes x₁ ∧ ¬x₂ ∧ x₃?',
        options: [
          'Excitatory x₁, x₃; inhibitory x₂; θ = 2',
          'Excitatory x₁, x₂, x₃; θ = 3',
          'Excitatory x₁, x₂; inhibitory x₃; θ = 2',
          'Excitatory x₁, x₃; inhibitory x₂; θ = 1',
        ],
        answer: 0,
        explanation: 'Both x₁ and x₃ must be active (θ = 2) and x₂ must be 0. Correct: Excitatory x₁, x₃; inhibitory x₂; θ = 2.',
      },
      {
        question: 'In the strict 3-layer DNF construction for XOR (explicit NOT neurons, AND minterms, one OR), how many neurons are used?',
        options: ['7', '3', '5', '2'],
        answer: 2,
        explanation: 'Two NOT neurons, two AND minterm neurons and one OR output neuron. Correct: 5.',
      },
    ],
  },

  'SC-2': {
    pre: [
      {
        question: 'Why do neural networks use non-linear activation functions?',
        options: [
          'To reduce the number of weights that must be stored',
          'To make each epoch of training slower on purpose',
          'To let the network learn non-linear relationships',
          'To avoid using bias terms in every neuron',
        ],
        answer: 2,
        explanation: 'Without them depth collapses into one linear map. Correct: To let the network learn non-linear relationships.',
      },
      {
        question: 'The output range of the sigmoid function is',
        options: ['(0, 1)', '(−1, 1)', '[0, ∞)', '(−∞, ∞)'],
        answer: 0,
        explanation: 'Sigmoid squashes to the open interval (0, 1). Correct: (0, 1).',
      },
      {
        question: 'ReLU is defined as',
        options: ['tanh(z)', 'max(0, z)', '1/(1 + e⁻ᶻ)', 'z²'],
        answer: 1,
        explanation: 'It passes positive values and zeros out negative ones. Correct: max(0, z).',
      },
      {
        question: 'Which activation is used in the output layer for multiclass classification?',
        options: ['Binary step', 'Leaky ReLU', 'ReLU', 'Softmax'],
        answer: 3,
        explanation: 'Softmax gives a probability distribution over classes. Correct: Softmax.',
      },
      {
        question: 'The output range of tanh is',
        options: ['[0, ∞)', '{0, 1}', '(0, 1)', '(−1, 1)'],
        answer: 3,
        explanation: 'Tanh is a zero-centred S-curve. Correct: (−1, 1).',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'The value of sigmoid(0) is',
        options: ['0.25', '1', '0.5', '0'],
        answer: 2,
        explanation: '1/(1 + e⁰) = 0.5. Correct: 0.5.',
      },
      {
        question: 'ReLU(−3) equals',
        options: ['−0.03', '0', '3', '−3'],
        answer: 1,
        explanation: 'Negative inputs are set to zero. Correct: 0.',
      },
      {
        question: 'Which output activation is suitable for regression?',
        options: ['Linear', 'Sigmoid', 'Softmax', 'Binary step'],
        answer: 0,
        explanation: 'The output must be an unbounded real number. Correct: Linear.',
      },
      {
        question: 'tanh(0) equals',
        options: ['0.5', '0', '−1', '1'],
        answer: 1,
        explanation: 'Tanh is zero-centred. Correct: 0.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'The maximum value of the sigmoid derivative is',
        options: ['0.5', '1', '0.25', '2'],
        answer: 2,
        explanation: 'σ′(z) = σ(1 − σ) is largest at z = 0, giving 0.25. Correct: 0.25.',
      },
      {
        question: 'The derivative of tanh(z) is',
        options: [
          'tanh(z)(1 − tanh(z))',
          '1 − tanh²(z)',
          'sech(z) + 1',
          '1 + tanh²(z)',
        ],
        answer: 1,
        explanation: 'It reaches its maximum of 1 at z = 0. Correct: 1 − tanh²(z).',
      },
      {
        question: 'A deep network with only linear activations is equivalent to',
        options: [
          'a single linear model',
          'a decision tree',
          'a deep non-linear model',
          'a radial basis network',
        ],
        answer: 0,
        explanation: 'Products of matrices are one matrix. Correct: a single linear model.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'For logits (2, 1, 0), the softmax probability of the first class is about',
        options: ['0.500', '0.844', '0.333', '0.665'],
        answer: 3,
        explanation: 'e²/(e² + e¹ + e⁰) = 7.389/11.107. Correct: 0.665.',
      },
      {
        question: 'tanh′(1) is about',
        options: ['0.42', '0.58', '0.24', '0.76'],
        answer: 0,
        explanation: '1 − tanh²(1) = 1 − 0.7616² ≈ 0.42. Correct: 0.42.',
      },
      {
        question: 'Swish(1) with β = 1 is about',
        options: ['0.269', '1.000', '0.731', '0.500'],
        answer: 2,
        explanation: '1 × σ(1) = 0.731. Correct: 0.731.',
      },
    ],
  },

  'SC-3': {
    pre: [
      {
        question: 'Who introduced the Perceptron in 1958?',
        options: [
          'Bernard Widrow',
          'Frank Rosenblatt',
          'John Hopfield',
          'Teuvo Kohonen',
        ],
        answer: 1,
        explanation: 'Rosenblatt, Cornell Aeronautical Laboratory. Correct: Frank Rosenblatt.',
      },
      {
        question: 'ADALINE was developed by',
        options: [
          'Kosko and Hopfield',
          'Rumelhart and Hinton',
          'Widrow and Hoff',
          'Rosenblatt and Novikoff',
        ],
        answer: 2,
        explanation: 'Introduced in 1960. Correct: Widrow and Hoff.',
      },
      {
        question: 'The learning rule of ADALINE is called',
        options: [
          'LMS (Widrow-Hoff delta rule)',
          'The Perceptron fixed-increment rule',
          'The Hebbian outer-product rule',
          'Kohonen\'s competitive rule',
        ],
        answer: 0,
        explanation: 'Least Mean Square. Correct: LMS (Widrow-Hoff delta rule).',
      },
      {
        question: 'The Perceptron output after training is produced by',
        options: [
          'a Gaussian function',
          'a softmax layer',
          'a linear identity only',
          'a hard-limiting threshold',
        ],
        answer: 3,
        explanation: 'y = sgn(s). Correct: a hard-limiting threshold.',
      },
      {
        question: 'Can a single Perceptron solve XOR?',
        options: [
          'Only when XOR has three inputs',
          'Yes, if the learning rate is made large enough',
          'Yes, always, because it has a bias',
          'No, XOR is not linearly separable',
        ],
        answer: 3,
        explanation: 'No single line separates XOR. Correct: No, XOR is not linearly separable.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'The decision boundary of a single Perceptron with 2 inputs is',
        options: ['a circle', 'a parabola', 'a straight line', 'a point'],
        answer: 2,
        explanation: 'It is the set where WᵀX = 0. Correct: a straight line.',
      },
      {
        question: 'The bias is handled by',
        options: [
          'a constant input x₀ = +1 with weight w₀',
          'a fixed threshold of 5 applied to every neuron',
          'an extra output neuron connected to all inputs',
          'removing it from the model entirely',
        ],
        answer: 0,
        explanation: 'Augmented input vector. Correct: a constant input x₀ = +1 with weight w₀.',
      },
      {
        question: 'The Perceptron quantizer error ε̃ = d − y can take the values',
        options: [
          '−1, 0, +1',
          '−2, 0, +2',
          'any real number',
          '0 and 1 only',
        ],
        answer: 1,
        explanation: 'With d, y ∈ {−1, +1}. Correct: −2, 0, +2.',
      },
      {
        question: 'The Perceptron updates its weights',
        options: [
          'only at the end of each full training run',
          'only when a pattern is misclassified',
          'on every pattern, whether correct or not',
          'never, because its weights are fixed',
        ],
        answer: 1,
        explanation: 'Correct patterns cause no change. Correct: only when a pattern is misclassified.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'The MSE surface of a linear combiner is',
        options: [
          'a surface with many local minima and flat plateaus',
          'a flat plane with no preferred weights',
          'a convex quadratic bowl with no local minima',
          'a step function of the weights',
        ],
        answer: 2,
        explanation: 'R is positive semi-definite, so the surface is convex (the minimum is unique when R is positive definite). Correct: a convex quadratic bowl with no local minima.',
      },
      {
        question: 'The Wiener-Hopf optimal weight vector is',
        options: ['W* = P − R', 'W* = R⁻¹P', 'W* = Pᵀ', 'W* = RP'],
        answer: 1,
        explanation: 'R is the input correlation matrix and P the cross-correlation vector. Correct: W* = R⁻¹P.',
      },
      {
        question: 'The instantaneous LMS gradient estimate is',
        options: ['−εW', '2εX²', 'ε/X', '−2εX'],
        answer: 3,
        explanation: 'From ∂ε²/∂W with ε = d − WᵀX. Correct: −2εX.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'A Perceptron has W = [0, 1, 1], input X = [1, −1, −1], d = +1, α = 1. The new weights are',
        options: ['[−1, 2, 2]', '[0, 1, 1]', '[1, 0, 0]', '[1, 2, 2]'],
        answer: 2,
        explanation: 's = −2, y = −1, so W ← W + X. Correct: [1, 0, 0].',
      },
      {
        question: 'ADALINE (α = 1) has W = [0.1, 0.1, 0.1], X = [1, 2, 1], d = 1. The new weights are',
        options: [
          '[0.1, 0.1, 0.1]',
          '[0.6, 1.1, 0.6]',
          '[0.7, 1.3, 0.7]',
          '[0.2, 0.3, 0.2]',
        ],
        answer: 3,
        explanation: 'ε = 0.6, |X|² = 6, step 0.1·X added. Correct: [0.2, 0.3, 0.2].',
      },
      {
        question: 'Starting error ε = 2 and α = 0.25 in α-LMS. The error on the same pattern after the update is',
        options: ['1.75', '1.5', '0.5', '2'],
        answer: 1,
        explanation: 'New error = (1 − α)ε. Correct: 1.5.',
      },
    ],
  },

  'SC-4': {
    pre: [
      {
        question: 'Backpropagation is used to',
        options: [
          'store patterns in a content-addressable memory for later recall',
          'generate random numbers for initial weights',
          'compute gradients of the loss for training the weights',
          'cluster unlabelled data into groups',
        ],
        answer: 2,
        explanation: 'It applies the chain rule layer by layer. Correct: compute gradients of the loss for training the weights.',
      },
      {
        question: 'An RBF network typically uses which hidden-unit function?',
        options: ['Binary step', 'Softmax', 'Identity', 'Gaussian'],
        answer: 3,
        explanation: 'A localised bump around a centre. Correct: Gaussian.',
      },
      {
        question: 'How many layers does a standard RBF network have?',
        options: ['Five', 'Three', 'One', 'Ten'],
        answer: 1,
        explanation: 'Input, one hidden layer, output. Correct: Three.',
      },
      {
        question: 'Hidden layers in an MLP are called "hidden" because',
        options: [
          'their target values are not given in the training data',
          'they have no weights because they are not connected to the inputs',
          'they use no activation function, only a sum',
          'they are invisible on the screen during training',
        ],
        answer: 0,
        explanation: 'Only the output targets are supplied. Correct: their target values are not given in the training data.',
      },
      {
        question: 'Which algorithm minimises the loss by moving weights against the gradient?',
        options: [
          'Sorting',
          'Hebbian storage',
          'Gradient descent',
          'Clustering',
        ],
        answer: 2,
        explanation: 'W ← W − η∇J. Correct: Gradient descent.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'Backpropagation is an application of',
        options: [
          'the chain rule of calculus',
          'Bayes\' rule',
          'Fourier analysis',
          'the central limit theorem',
        ],
        answer: 0,
        explanation: 'Errors are passed backward through layers. Correct: the chain rule of calculus.',
      },
      {
        question: 'Network weights are normally initialised',
        options: [
          'all to the same value',
          'with small random values',
          'all to zero',
          'to very large values',
        ],
        answer: 1,
        explanation: 'This breaks symmetry. Correct: with small random values.',
      },
      {
        question: 'The learning rate η controls',
        options: [
          'the number of inputs',
          'the activation function',
          'the number of layers',
          'the step size of weight updates',
        ],
        answer: 3,
        explanation: 'Too large can diverge; too small is slow. Correct: the step size of weight updates.',
      },
      {
        question: 'The MSE loss for m patterns is',
        options: ['Σ y·ŷ', '(1/2m) Σ‖y − ŷ‖²', 'max|y − ŷ|', '(1/m) Σ ŷ'],
        answer: 1,
        explanation: 'Half the average squared error. Correct: (1/2m) Σ‖y − ŷ‖².',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'The output-layer error signal in backpropagation is',
        options: [
          'δ = g(a)',
          'δ = W·h',
          'δ⁽ˡ⁾ = ∇_ŷ J ⊙ g′(a⁽ˡ⁾)',
          'δ = y + ŷ',
        ],
        answer: 2,
        explanation: 'Cost sensitivity times the activation derivative. Correct: δ⁽ˡ⁾ = ∇_ŷ J ⊙ g′(a⁽ˡ⁾).',
      },
      {
        question: 'Cross-entropy is preferred with sigmoid or softmax outputs because',
        options: [
          'it is always numerically smaller than the MSE loss',
          'it needs fewer weights than the mean squared error does',
          'the log cancels the exponential, avoiding vanishing gradients',
          'it does not need any target values for the training patterns at all',
        ],
        answer: 2,
        explanation: 'Gradients stay strong when wrong. Correct: the log cancels the exponential, avoiding vanishing gradients.',
      },
      {
        question: 'The MLP error surface is, in general,',
        options: [
          'non-convex with local minima',
          'linear',
          'a single bowl',
          'completely flat',
        ],
        answer: 0,
        explanation: 'Training depends on initialisation and settings. Correct: non-convex with local minima.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'A Gaussian RBF with σ = 1 and distance r = 1 from the centre gives φ =',
        options: ['0.607', '0.135', '0.368', '1.000'],
        answer: 0,
        explanation: 'exp(−r²/2σ²) = e^(−0.5). Correct: 0.607.',
      },
      {
        question: 'A Gaussian RBF with σ = 1 and distance r = 2 gives φ =',
        options: ['0.368', '0.018', '0.607', '0.135'],
        answer: 3,
        explanation: 'e^(−4/2) = e⁻². Correct: 0.135.',
      },
      {
        question: 'In a 1-1-1 sigmoid network trained with MSE, the output is ŷ = 0.4535 and the target is d = 1. The output-layer δ is about',
        options: ['0.135', '−0.135', '−0.546', '0.2478'],
        answer: 1,
        explanation: '(ŷ − d)·ŷ(1 − ŷ) = (−0.5465)(0.2478). Correct: −0.135.',
      },
    ],
  },

  'SC-5': {
    pre: [
      {
        question: 'A Self-Organizing Map learns',
        options: [
          'by solving linear equations',
          'by backpropagating errors',
          'without target labels',
          'from target labels only',
        ],
        answer: 2,
        explanation: 'It is an unsupervised network. Correct: without target labels.',
      },
      {
        question: 'Who developed the SOM?',
        options: [
          'Teuvo Kohonen',
          'Bart Kosko',
          'Bernard Widrow',
          'Frank Rosenblatt',
        ],
        answer: 0,
        explanation: 'Kohonen, early 1980s. Correct: Teuvo Kohonen.',
      },
      {
        question: 'The output layer of a SOM is usually',
        options: [
          'a single neuron',
          'a tree',
          'a softmax layer',
          'a 2-D grid of neurons',
        ],
        answer: 3,
        explanation: 'This allows easy visualisation. Correct: a 2-D grid of neurons.',
      },
      {
        question: 'The Best Matching Unit (BMU) is',
        options: [
          'the neuron with the largest weight vector length in the map',
          'the neuron whose weight vector is closest to the input',
          'the neuron farthest from the input vector in feature space',
          'a randomly chosen neuron at each step',
        ],
        answer: 1,
        explanation: 'It wins the competition. Correct: the neuron whose weight vector is closest to the input.',
      },
      {
        question: 'Topology preservation means',
        options: [
          'all inputs map to one unit',
          'similar inputs map to neighbouring map units',
          'weights never change',
          'the map has no neighbours',
        ],
        answer: 1,
        explanation: 'Neighbourhood relations of the data are kept on the grid. Correct: similar inputs map to neighbouring map units.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'The input layer of a SOM',
        options: [
          'passes the input vector to every output neuron',
          'computes the weight vectors of all of the output neurons',
          'stores the class labels of the training data',
          'selects the winning neuron by competition',
        ],
        answer: 0,
        explanation: 'It performs no transformation. Correct: passes the input vector to every output neuron.',
      },
      {
        question: 'Each SOM neuron has a weight vector with',
        options: [
          'one element only',
          'dimension equal to the grid size',
          'twice the input dimension',
          'the same dimension as the input',
        ],
        answer: 3,
        explanation: 'So it can be compared with x. Correct: the same dimension as the input.',
      },
      {
        question: 'The BMU is found using',
        options: [
          'cross-entropy',
          'Hamming distance only',
          'Euclidean distance',
          'dot product with labels',
        ],
        answer: 2,
        explanation: 'c = argmin‖x − w_i‖. Correct: Euclidean distance.',
      },
      {
        question: 'During training the learning rate α(t)',
        options: [
          'is random',
          'stays at 1',
          'decreases with time',
          'increases with time',
        ],
        answer: 2,
        explanation: 'Large first, small later. Correct: decreases with time.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'For N = 400 samples, the heuristic L ≈ 5√N suggests about how many map units?',
        options: ['400', '100', '20', '2000'],
        answer: 1,
        explanation: '5 × 20 = 100. Correct: 100.',
      },
      {
        question: 'The Gaussian neighbourhood h_ci(t) depends on',
        options: [
          'the label of the sample',
          'the grid distance between the BMU and neuron i',
          'the input dimension only',
          'the number of epochs only',
        ],
        answer: 1,
        explanation: 'h = exp(−‖r_c − r_i‖²/2σ²). Correct: the grid distance between the BMU and neuron i.',
      },
      {
        question: 'Input features should be scaled before SOM training because',
        options: [
          'SOM requires integer inputs, so the data must be rescaled to integers first',
          'scaling removes the need for a grid in the output layer',
          'Euclidean distance would otherwise be dominated by large-range features',
          'class labels must be in the range [0, 1] before training',
        ],
        answer: 2,
        explanation: 'BMU choice depends on distances. Correct: Euclidean distance would otherwise be dominated by large-range features.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: '2×2 map, w₁ = (0.2, 0.2), w₂ = (0.8, 0.2), w₃ = (0.2, 0.8), w₄ = (0.8, 0.8); input x = (0.9, 0.7). The BMU is',
        options: ['neuron 4', 'neuron 2', 'neuron 3', 'neuron 1'],
        answer: 0,
        explanation: 'Distance 0.141 is the smallest. Correct: neuron 4.',
      },
      {
        question: 'A neuron at grid distance √2 from the BMU with σ = 1 has h =',
        options: ['0.607', '1.000', '0.368', '0.135'],
        answer: 2,
        explanation: 'exp(−2/2) = e⁻¹. Correct: 0.368.',
      },
      {
        question: 'In the same example (α = 0.5, σ = 1), the new first coordinate of w₂ is about',
        options: ['0.900', '0.850', '0.800', '0.830'],
        answer: 3,
        explanation: '0.8 + 0.5(0.607)(0.9 − 0.8). Correct: 0.830.',
      },
    ],
  },

  'SC-6': {
    pre: [
      {
        question: 'The Discrete Hopfield Network is a(n)',
        options: [
          'auto-associative memory',
          'supervised classifier',
          'hetero-associative memory',
          'clustering network',
        ],
        answer: 0,
        explanation: 'It recalls a pattern from a noisy version of itself. Correct: auto-associative memory.',
      },
      {
        question: 'A BAM stores',
        options: [
          'only images',
          'pairs of patterns',
          'single patterns only',
          'real-valued functions',
        ],
        answer: 1,
        explanation: 'It is hetero-associative. Correct: pairs of patterns.',
      },
      {
        question: 'Content-addressable memory retrieves data by',
        options: [
          'its memory address',
          'its file name',
          'its size',
          'its content',
        ],
        answer: 3,
        explanation: 'A partial pattern recovers the whole pattern. Correct: its content.',
      },
      {
        question: 'Weights of a Hopfield network are',
        options: [
          'random at every step',
          'all zero',
          'symmetric',
          'always positive',
        ],
        answer: 2,
        explanation: 'w_ij = w_ji. Correct: symmetric.',
      },
      {
        question: 'A BAM has how many layers?',
        options: ['One', 'Three', 'Four', 'Two'],
        answer: 3,
        explanation: 'Layers F_A and F_B. Correct: Two.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'In a DHN, the self-connection weight w_ii is',
        options: ['−1', '0', '1', 'K'],
        answer: 1,
        explanation: 'No self feedback. Correct: 0.',
      },
      {
        question: 'The preferred state values in a DHN are',
        options: ['−1 and +1', 'any real number', '0 and 2', '0 only'],
        answer: 0,
        explanation: 'Bipolar states. Correct: −1 and +1.',
      },
      {
        question: 'In a BAM, neurons within the same layer',
        options: [
          'are fully connected',
          'are connected randomly',
          'have no connections',
          'are connected in a ring',
        ],
        answer: 2,
        explanation: 'Only inter-layer connections. Correct: have no connections.',
      },
      {
        question: 'Both DHN and BAM store patterns using',
        options: [
          'gradient descent',
          'the delta rule',
          'the Hebbian outer-product rule',
          'K-means',
        ],
        answer: 2,
        explanation: 'Weights come from correlations. Correct: the Hebbian outer-product rule.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'The DHN weight matrix for K bipolar patterns is',
        options: [
          'W = Σ X Xᵀ − K·I',
          'W = Σ X + K',
          'W = X Σ',
          'W = X Xᵀ + K·I',
        ],
        answer: 0,
        explanation: 'Subtracting K·I zeroes the diagonal. Correct: W = Σ X Xᵀ − K·I.',
      },
      {
        question: 'For n = 4 and p = 3, the BAM matrix M has size',
        options: ['3 × 4', '4 × 3', '4 × 4', '3 × 3'],
        answer: 1,
        explanation: 'M = AᵀB is n × p. Correct: 4 × 3.',
      },
      {
        question: 'The DHN energy is',
        options: [
          'E = −Σ x_i, the negative sum of the states',
          'E = Σ Σ w_ij, the sum of all weights, with no state terms',
          'E = −½ Σ Σ w_ij x_i x_j − Σ θ_i x_i',
          'E = ½ Σ x_i, half the sum of the states',
        ],
        answer: 2,
        explanation: 'A Lyapunov function. Correct: E = −½ Σ Σ w_ij x_i x_j − Σ θ_i x_i.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'DHN with the stored pattern X = (+1, −1, +1, −1) and the input (+1, −1, −1, −1). The net input of neuron 3 (using the updated or current states) is',
        options: ['−3', '+1', '0', '+3'],
        answer: 3,
        explanation: '1 + 1 + 0 + 1 = 3. Correct: +3.',
      },
      {
        question: 'The energy of the stored state in that example is',
        options: ['0', '−12', '−6', '+6'],
        answer: 2,
        explanation: '−½ XᵀWX = −½(12). Correct: −6.',
      },
      {
        question: 'BAM with A = (1, −1, 1, −1), B = (1, 1, −1). The forward net input for A_in = (1, −1, 1, 1) is',
        options: ['(−2, −2, 2)', '(2, 2, −2)', '(4, 4, −4)', '(0, 0, 0)'],
        answer: 1,
        explanation: 'Component-wise sums with the columns of M. Correct: (2, 2, −2).',
      },
    ],
  },
}
