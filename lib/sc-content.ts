import type { Level } from '@/lib/experiments'

export interface ScExperimentContent {
  level: Level
  prerequisites: string[]
  prerequisiteLabel: string
  unlockLabel: string
  aim: string
  learningObjectives: string[]
  theorySections: { title: string; content: string }[]
  procedure: string[]
  references: string[]
  exercises: { question: string; answer: string }[]
  vivaQuestions: { question: string; answer: string }[]
}

export const scExperimentContent: Record<string, ScExperimentContent> = {
  'SC-1': {
    level: 'Beginner',
    prerequisites: [],
    prerequisiteLabel: 'None',
    unlockLabel: 'SC-3, SC-6',
    aim: 'To understand the McCulloch-Pitts (MP) neuron, the earliest formal model of a neuron, and to build the basic logic gates (AND, OR, NOT, NOR, NAND, XOR, XNOR) from MP neurons, choosing the threshold and the excitatory and inhibitory connections for each.',
    learningObjectives: [
      'State the five axioms of the MP neuron and the role of the threshold θ.',
      'Explain excitatory and inhibitory inputs and why inhibition is absolute in the MP model.',
      'Design single-neuron MP circuits for AND, OR, NOT and NOR, and multi-neuron circuits for NAND, XOR and XNOR.',
      'Prove why no single MP neuron can compute XOR.',
      'Explain functional completeness and how any Boolean function is built in disjunctive normal form (DNF).',
      'Compare the MP neuron with a modern artificial neuron.',
    ],
    theorySections: [
      {
        title: '1. Background',
        content: [
          'An **Artificial Neural Network (ANN)** is a system of connected processing units (artificial neurons) that process information in parallel and map input patterns to outputs through their connections [2]. In 1943 the neurophysiologist Warren McCulloch and the logician Walter Pitts published "A Logical Calculus of the Ideas Immanent in Nervous Activity" [1]. It made three key points:',
          '- Nerve activity follows an **all-or-none** law, so it can be written as binary (true/false) logic.',
          '- Synchronous networks of simple threshold units can compute **any finite Boolean function**.',
          '- Networks with loops can store state, linking them to finite automata and Turing machines.',
        ].join('\n\n'),
      },
      {
        title: '2. The MP neuron',
        content: [
          'The MP neuron is a discrete-time, binary element [2][3]. All signals are 0 or 1 (1 = firing, 0 = silent). Its inputs fall into two groups:',
          '- **Excitatory inputs** push the neuron towards firing. Each active one adds +1.',
          '- **Inhibitory inputs** suppress firing. In the standard model any single active inhibitory input vetoes the output completely.',
          'Each neuron has a fixed positive integer threshold θ. It fires at the next time step only if the number of active excitatory inputs reaches θ and no inhibitory input is active.',
          'Exc(t) = Σ xⱼ(t)   over the excitatory inputs',
          'Inh(t) = Σ zₖ(t)   over the inhibitory inputs',
          'y(t+1) = 1  if  Exc(t) ≥ θ  and  Inh(t) = 0;   otherwise  y(t+1) = 0',
          'Equivalent algebraic form using the step function Θ(u) (1 for u ≥ 0, else 0): `y(t+1) = Θ(Σ xⱼ − θ) · Π (1 − zₖ)`. The product is 1 only when every inhibitory input is 0.',
          'Symbol | Meaning',
          'y(t+1) ∈ {0,1} | Output of the neuron at the next time step',
          'xⱼ(t) ∈ {0,1} | j-th excitatory input; m of them in total',
          'zₖ(t) ∈ {0,1} | k-th inhibitory input; p of them in total',
          'θ ∈ ℤ⁺ | Fixed positive integer threshold',
          'Θ(·) | Heaviside step function',
          'Π(1 − zₖ) | Absolute inhibition: 1 only if all zₖ = 0',
        ].join('\n\n'),
      },
      {
        title: '3. The five axioms',
        content: [
          'No. | Axiom | Meaning',
          '1 | All-or-none firing | Outputs are 0 or 1; there are no graded values.',
          '2 | Fixed positive threshold | θ is a constant positive integer.',
          '3 | Uniform synaptic delay | Every connection delays the signal by exactly one time step.',
          '4 | Absolute inhibition | One active inhibitory input blocks firing, whatever the excitation.',
          '5 | Fixed topology | Connections and thresholds never change, so there is no learning.',
        ].join('\n\n'),
      },
      {
        title: '4. Logic gates with MP neurons',
        content: [
          'Truth tables are given as in the standard form. For NOT and NOR the neuron has a **constant bias input b = 1** (always active) as its excitatory input, so that it fires when nothing inhibits it.',
          'Gate | Neurons | Connections | Threshold | Logic of the circuit',
          'AND | 1 | Excitatory: x₁, x₂ | θ = 2 | Fires only when both inputs are 1',
          'OR | 1 | Excitatory: x₁, x₂ | θ = 1 | Fires when at least one input is 1',
          'NOT | 1 | Excitatory: bias b = 1; inhibitory: x | θ = 1 | Bias fires it; x = 1 vetoes it',
          'NOR | 1 | Excitatory: bias b = 1; inhibitory: x₁, x₂ | θ = 1 | Either input vetoes the bias',
          'NAND | 2 | Layer 1: AND neuron h; layer 2: NOT neuron fed by h | θ₁ = 2, θ₂ = 1 | y = ¬(x₁ ∧ x₂)',
          'XOR | 3 | h₁ = x₁ ∧ ¬x₂, h₂ = ¬x₁ ∧ x₂; output = OR(h₁, h₂) | θ = 1, 1, 1 | y = h₁ ∨ h₂',
          'XNOR | 3 | h₁ = AND(x₁, x₂), h₂ = NOR(x₁, x₂); output = OR(h₁, h₂) | θ = 2, 1, 1 | y = (x₁∧x₂) ∨ (¬x₁∧¬x₂)',
          '**Why NAND needs two neurons.** If x₁ and x₂ were both inhibitory inputs to a biased neuron, the input (1, 0) would be vetoed by x₁ and give 0, but NAND(1, 0) must be 1. Under absolute inhibition, NAND is therefore built as AND followed by NOT.',
        ].join('\n\n'),
      },
      {
        title: '5. XOR cannot be done by one MP neuron',
        content: [
          '**Proof.** XOR must give 1 for (0,1) and (1,0), so with excitatory inputs the sum 1 must reach θ, giving θ ≤ 1. But then (1,1) has sum 2 ≥ θ and the neuron fires, while XOR(1,1) = 0. If one input is made inhibitory instead, then for (0,1) or (1,0) that input vetoes firing, but XOR needs 1 there. So no single MP neuron computes XOR.',
          '**XOR is not linearly separable.** A single MP neuron can only compute linearly separable (threshold) functions; combining neurons in layers removes this restriction.',
        ].join('\n\n'),
      },
      {
        title: '6. Multi-neuron networks and functional completeness',
        content: [
          'Neurons can be connected in layers (a feedforward network), with the outputs of one layer used as inputs to the next. **Any Boolean function f: {0,1}ⁿ → {0,1} can be built in three layers [3]:**',
          '- **Layer 1 (inversion):** NOT neurons produce the negated inputs where needed.',
          '- **Layer 2 (minterms):** one AND neuron (θ = n) for each input combination where f = 1.',
          '- **Layer 3 (output):** one OR neuron (θ = 1) that combines all the minterm neurons.',
          'Because single MP neurons give AND, OR and NOT, and {AND, OR, NOT} is functionally complete, networks of MP neurons can compute every Boolean function. This matches Theorem I (acyclic networks) in [1].',
        ].join('\n\n'),
      },
      {
        title: '7. MP neuron compared with a modern neuron',
        content: [
          'Dimension | MP neuron (1943) | Modern artificial neuron',
          'Inputs | Binary, xⱼ ∈ {0,1} | Real values, xⱼ ∈ ℝ',
          'Weights | Fixed: excitatory = +1, inhibitory = veto | Learnable real weights wⱼ',
          'Bias | External input with fixed integer threshold | Learnable bias b',
          'Inhibition | Absolute veto | Negative weights (relative)',
          'Activation | Hard step | ReLU, sigmoid, tanh, GELU',
          'Output | 0 or 1 | Real value or probability',
          'Learning | None; designed by hand | Gradient descent and backpropagation',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **No learning:** weights and thresholds are fixed and must be chosen by hand.',
          '- **Binary only:** real-valued inputs cannot be handled.',
          '- **Unweighted synapses:** every excitatory input counts as +1, which limits what one neuron can do.',
          '- **Absolute inhibition** is not biologically realistic; real inhibition is graded.',
          '- **Synchronous clock:** the model assumes one global time step, unlike real neurons.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Showed that neural activity can be treated as logical computation, an early basis for theories of mind.',
          '- Influenced Kleene\'s finite automata (1956) and von Neumann\'s 1945 EDVAC report on stored-program computers [4].',
          '- Led to the Perceptron (Rosenblatt, 1958), which added real weights and a learning rule [5], and then to multi-layer networks with differentiable activations and backpropagation.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Check the XOR network for input (1, 0).** Hidden neuron h₁ (excitatory x₁, inhibitory x₂, θ = 1): Exc = 1 ≥ 1 and x₂ = 0, so h₁ = 1. Hidden neuron h₂ (excitatory x₂, inhibitory x₁): x₁ = 1 vetoes, so h₂ = 0. Output neuron (OR, θ = 1): Exc = 1 + 0 = 1 ≥ 1, so y = 1. Correct, since XOR(1, 0) = 1.',
          'x₁ | x₂ | h₁ = x₁ ∧ ¬x₂ | h₂ = ¬x₁ ∧ x₂ | y = h₁ ∨ h₂',
          '0 | 0 | 0 | 0 | 0',
          '0 | 1 | 0 | 1 | 1',
          '1 | 0 | 1 | 0 | 1',
          '1 | 1 | 0 | 0 | 0',
          '**NAND check for (1, 1).** AND neuron: Exc = 2 ≥ 2, so h = 1. NOT neuron: bias = 1 but h = 1 vetoes, so y = 0. For (1, 0): h = 0, no veto, y = 1. Both match NAND.',
          '**XNOR for (0, 0).** h₁ = AND: Exc = 0 < 2, so 0. h₂ = NOR: bias fires and no inhibitory input is active, so 1. Output OR: 0 + 1 = 1 ≥ 1, so y = 1, which matches XNOR(0,0) = 1.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the SC-1 simulation and select a single MP neuron with two excitatory inputs.',
      'Set θ = 2 and run all four input pairs. Record the output (AND).',
      'Change θ to 1 and repeat (OR).',
      'Add the bias input b = 1, make x as inhibitory, set θ = 1 (NOT). Then make x₁ and x₂ both inhibitory (NOR).',
      'Build NAND using an AND neuron followed by a NOT neuron.',
      'Try XOR with one neuron and note that no θ works. Then build it with three neurons and confirm the truth table.',
    ],
    references: [
      '[1] McCulloch, W. S., & Pitts, W. (1943). A logical calculus of the ideas immanent in nervous activity. Bulletin of Mathematical Biophysics, 5(4), 115–133.',
      '[2] Rojas, R. (1996). Neural Networks: A Systematic Introduction. Springer. (Ch. 1–2)',
      '[3] Naskręcki, B. (2026). Chapter 1: The McCulloch-Pitts Neuron (1943).',
      '[4] Kleene, S. C. (1956). Representation of events in nerve nets and finite automata. In Automata Studies (pp. 3–41). Princeton University Press.',
      '[5] Rosenblatt, F. (1958). The perceptron. Psychological Review, 65(6), 386–408.',
    ],
    exercises: [
      {
        question: 'Design an MP neuron for a 3-input AND and a 3-input OR.',
        answer: 'AND: three excitatory inputs, θ = 3. OR: three excitatory inputs, θ = 1.',
      },
      {
        question: 'Which function does an MP neuron with excitatory inputs x₁, x₂, x₃ and θ = 2 compute?',
        answer: 'The majority function: it fires when at least two of the three inputs are 1.',
      },
      {
        question: 'Build x₁ ∧ ¬x₂ with one MP neuron.',
        answer: 'Excitatory input x₁, inhibitory input x₂, θ = 1.',
      },
      {
        question: 'How many neurons does the DNF method need for a 2-input function with exactly two input combinations giving 1?',
        answer: 'Up to two NOT neurons for inversions, two AND neurons (θ = 2) for the minterms, and one OR neuron (θ = 1) for the output.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is the role of the threshold in an MP neuron?',
        answer: 'It is the minimum number of active excitatory inputs needed to fire when no inhibition is present.',
      },
      {
        question: 'Why can a single MP neuron not compute XOR?',
        answer: 'XOR is not linearly separable. No single threshold gives 1 for (0,1) and (1,0) but 0 for (1,1).',
      },
      {
        question: 'What is absolute inhibition?',
        answer: 'A single active inhibitory input forces the output to 0 regardless of the excitatory sum.',
      },
      {
        question: 'Why is the set {AND, OR, NOT} important?',
        answer: 'It is functionally complete, so any Boolean function can be built from these gates, and each is a single MP neuron.',
      },
      {
        question: 'How does the Perceptron improve on the MP neuron?',
        answer: 'It uses real-valued weights and a learning rule, so it can learn from data instead of being hand designed.',
      },
    ],
  },

  'SC-2': {
    level: 'Beginner',
    prerequisites: ['MA-3'],
    prerequisiteLabel: 'MA-3',
    unlockLabel: 'SC-3',
    aim: 'To understand what an activation function does, why a neural network needs non-linear ones, and how the shape and slope of each common function affect training.',
    learningObjectives: [
      'Explain why a network of linear layers collapses to a single linear layer.',
      'Write the formula, derivative and output range of the step, linear, sigmoid, tanh, ReLU, Leaky ReLU, PReLU, ELU, Swish, GELU, Mish, Softplus and Softmax functions.',
      'Explain vanishing gradients, dying ReLU, saturation and zero-centred outputs.',
      'Choose a suitable hidden-layer and output-layer activation for a given task.',
    ],
    theorySections: [
      {
        title: '1. What an activation function does',
        content: [
          'A neuron first forms a weighted sum of its inputs, then passes it through an activation function f to produce its output [1][3]:',
          'z = w₁x₁ + w₂x₂ + … + wₙxₙ + b = wᵀx + b   (pre-activation)',
          'a = f(z)   (output)',
          'The function f decides how strongly the neuron fires and is the main source of **non-linearity** in a network.',
        ].join('\n\n'),
      },
      {
        title: '2. Why non-linearity is needed',
        content: [
          'Two linear layers f₁(x) = W₁x + b₁ and f₂(h) = W₂h + b₂ combine into one linear layer:',
          'f₂(f₁(x)) = W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂)',
          'So depth gives nothing without a non-linear f between the layers, and such a network cannot solve non-linearly separable problems like XOR. With non-linear activations, a network with one hidden layer of enough neurons can approximate any continuous function on a bounded region (universal approximation: Cybenko 1989; Hornik et al. 1989).',
        ].join('\n\n'),
      },
      {
        title: '3. Why the derivative matters',
        content: [
          'Training uses backpropagation, which multiplies by f′(z) at every neuron:',
          '∂J / ∂wᵢ = (∂J / ∂a) · f′(z) · xᵢ',
          'If f′(z) is near zero (the function is **saturated**), the gradient almost vanishes and the earlier layers stop learning.',
        ].join('\n\n'),
      },
      {
        title: '4. The functions',
        content: [
          'Function | Formula f(z) | Derivative f′(z) | Range | Main points',
          'Binary step | 1 if z ≥ 0, else 0 | 0 (z ≠ 0), undefined at 0 | {0, 1} | Used in MP neurons and perceptrons; zero slope blocks backpropagation',
          'Linear | z | 1 | (−∞, ∞) | Regression output; stacked linear layers collapse',
          'Sigmoid | 1 / (1 + e⁻ᶻ) | σ(1 − σ) | (0, 1) | Probability output, RNN gates; saturates, max slope 0.25, not zero-centred',
          'Tanh | (eᶻ − e⁻ᶻ)/(eᶻ + e⁻ᶻ) | 1 − tanh² | (−1, 1) | Zero-centred, max slope 1; still saturates',
          'ReLU | max(0, z) | 1 if z > 0, 0 if z < 0 | [0, ∞) | Fast, no saturation for z > 0, sparse; dying-neuron risk [4]',
          'Leaky ReLU | z if z ≥ 0, else 0.01z | 1 or 0.01 | (−∞, ∞) | Small negative slope keeps neurons alive',
          'PReLU | z if z ≥ 0, else a·z | 1 or a (a is learned) | (−∞, ∞) | Learns the negative slope; may overfit small data',
          'ELU | z if z > 0, else α(eᶻ − 1) | 1 or f(z) + α | (−α, ∞) | Mean closer to zero, noise robust; costs an exponential [7]',
          'Swish / SiLU | z · σ(βz) | σ(βz) + βz·σ(βz)(1 − σ(βz)) | ≈ [−0.278, ∞) | Smooth, non-monotonic; used in EfficientNet [6]',
          'GELU | z · Φ(z) | Φ(z) + z·φ(z) | ≈ [−0.17, ∞) | Default in Transformers (BERT, GPT) [5]',
          'Mish | z · tanh(ln(1 + eᶻ)) | smooth (closed form in [2]) | ≈ [−0.31, ∞) | Self-regularising; used in YOLOv4 [8]',
          'Softplus | ln(1 + eᶻ) | σ(z) | (0, ∞) | Smooth ReLU; usually trains worse than ReLU',
          'Here Φ is the standard normal cumulative distribution and φ its density.',
          '**Derivation of the sigmoid derivative.** With σ(z) = (1 + e⁻ᶻ)⁻¹, σ′(z) = e⁻ᶻ / (1 + e⁻ᶻ)² = σ(z) · (1 − σ(z)). Its largest value is 0.25 at z = 0.',
          '**Derivation of the tanh derivative.** tanh′(z) = [(eᶻ + e⁻ᶻ)² − (eᶻ − e⁻ᶻ)²] / (eᶻ + e⁻ᶻ)² = 1 − tanh²(z). Also tanh(z) = 2σ(2z) − 1.',
          '**Derivation of the Softplus derivative.** d/dz ln(1 + eᶻ) = eᶻ / (1 + eᶻ) = σ(z), so the derivative of Softplus is the sigmoid.',
        ].join('\n\n'),
      },
      {
        title: '5. Output-layer activations',
        content: [
          'Task | Output activation | Loss | Why',
          'Binary classification | Sigmoid | Binary cross-entropy | Gives P(y = 1); the log in the loss cancels the sigmoid\'s exponential and avoids saturation',
          'Multiclass (one label) | Softmax: ŷᵢ = e^(zᵢ) / Σ e^(zⱼ) | Categorical cross-entropy | Probabilities sum to 1; raising one logit lowers the others',
          'Regression | Linear | Mean squared error | Unbounded real output',
          'Softmax is unchanged if the same constant is subtracted from every logit, so subtracting the largest logit prevents overflow.',
        ].join('\n\n'),
      },
      {
        title: '6. Training problems linked to activations',
        content: [
          '- **Vanishing gradient:** with sigmoid the factor per layer is at most 0.25, so after L layers it can fall to 0.25ᴸ. ReLU-type functions keep the factor at 1 for active neurons.',
          '- **Dying ReLU:** if z < 0 for all data, the output and gradient are both 0, so the neuron never recovers. Leaky ReLU, PReLU, ELU and Swish avoid this.',
          '- **Saturation:** flat regions (both ends for sigmoid and tanh; one end for ELU and Softplus) remove slope information.',
          '- **Zero-centred outputs:** strictly positive outputs (sigmoid, ReLU) make all weight gradients of a neuron share one sign, which gives zig-zag updates.',
          '- **Cost and smoothness:** ReLU-type functions need only a comparison. Functions with eᶻ, ln or erf are slower. Corner points (ReLU at 0) are handled with a sub-gradient.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **No single best function:** benchmarks show the best choice depends on the model and the data [2].',
          '- Sigmoid and tanh are weak choices for deep hidden layers because they saturate.',
          '- ReLU can have dead neurons and is not zero-centred.',
          '- Smooth functions (ELU, Swish, GELU, Mish) cost more computation.',
          '- The slope values quoted are best-case bounds; real gradients also depend on weights and inputs.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- **MLPs and CNNs:** ReLU by default; Leaky ReLU, ELU, Swish or Mish for deeper models.',
          '- **RNN, LSTM, GRU:** sigmoid for gates (values between 0 and 1 act as switches) and tanh for the candidate state.',
          '- **Transformers and LLMs:** GELU in the feed-forward layers.',
          '- **Output layers:** sigmoid, softmax or linear depending on the task.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Values at a few points.** sigmoid(0) = 0.5 and its slope is 0.5 × 0.5 = 0.25. At z = 4, sigmoid(4) ≈ 0.982 and the slope is 0.982 × 0.018 ≈ 0.018, about 14 times smaller than at 0, which shows saturation.',
          'z | Sigmoid | Tanh | ReLU | Leaky ReLU (0.01) | Swish (β = 1)',
          '−2 | 0.119 | −0.964 | 0 | −0.020 | −0.238',
          '0 | 0.500 | 0 | 0 | 0 | 0',
          '1 | 0.731 | 0.762 | 1 | 1 | 0.731',
          '3 | 0.953 | 0.995 | 3 | 3 | 2.858',
          '**Gradient over 5 layers (best case).** Sigmoid: 0.25⁵ ≈ 0.001. Tanh: at most 1 (only near z = 0). ReLU with z > 0: 1⁵ = 1.',
          '**Softmax example.** For logits (2, 1, 0): e² = 7.389, e¹ = 2.718, e⁰ = 1, sum = 11.107. Probabilities are 0.665, 0.245 and 0.090, which add to 1.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the SC-2 simulation and select sigmoid.',
      'Move z from −6 to +6 in steps and note the output and the derivative at each point.',
      'Mark the region where the curve goes flat and the derivative is close to 0.',
      'Repeat for tanh, ReLU, Leaky ReLU and the other functions available.',
      'Increase the number of stacked layers and note the gradient reaching the first layer for sigmoid and for ReLU.',
      'State which function keeps the gradient largest and explain why.',
    ],
    references: [
      '[1] Goodfellow, I., Bengio, Y., & Courville, A. (2016). Deep Learning, Ch. 6. MIT Press.',
      '[2] Dubey, S. R., Singh, S. K., & Chaudhuri, B. B. (2022). Activation functions in deep learning: A comprehensive survey and benchmark. Neurocomputing, 503, 92–108.',
      '[3] Apicella, A., Donnarumma, F., Isgrò, F., & Prevete, R. (2021). A survey on modern trainable activation functions. Neural Networks, 138, 14–32.',
      '[4] Glorot, X., Bordes, A., & Bengio, Y. (2011). Deep sparse rectifier neural networks. AISTATS 2011.',
      '[5] Hendrycks, D., & Gimpel, K. (2016). Gaussian error linear units (GELUs). arXiv:1606.08415.',
      '[6] Ramachandran, P., Zoph, B., & Le, Q. V. (2018). Searching for activation functions. ICLR 2018.',
      '[7] Clevert, D.-A., Unterthiner, T., & Hochreiter, S. (2016). Fast and accurate deep network learning by exponential linear units (ELUs). ICLR 2016.',
      '[8] Misra, D. (2019). Mish: A self regularized non-monotonic neural activation function. arXiv:1908.08681.',
    ],
    exercises: [
      {
        question: 'Compute sigmoid(0), tanh(0), ReLU(0) and the sigmoid derivative at 0.',
        answer: '0.5, 0, 0 and 0.25.',
      },
      {
        question: 'What is the largest possible gradient factor after 6 sigmoid layers?',
        answer: '0.25⁶ ≈ 0.00024, so almost no gradient reaches the first layer.',
      },
      {
        question: 'Find tanh(1) and tanh′(1).',
        answer: 'tanh(1) ≈ 0.7616, and tanh′(1) = 1 − 0.7616² ≈ 0.420.',
      },
      {
        question: 'Why is the derivative of Softplus equal to the sigmoid?',
        answer: 'd/dz ln(1 + eᶻ) = eᶻ/(1 + eᶻ) = 1/(1 + e⁻ᶻ) = σ(z).',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why can a network not use only linear activations?',
        answer: 'Linear layers multiply into one linear map, so depth adds nothing and curved boundaries cannot be learned.',
      },
      {
        question: 'What is the vanishing gradient problem?',
        answer: 'On flat parts of an activation the slope is near zero, and multiplying many small slopes through the layers makes the gradient almost vanish.',
      },
      {
        question: 'Why is ReLU so popular?',
        answer: 'It is cheap, its slope is 1 for positive inputs so gradients do not shrink, and its outputs are sparse.',
      },
      {
        question: 'What is the dying ReLU problem and how is it fixed?',
        answer: 'A neuron with negative input for all data has zero gradient and stops learning. Leaky ReLU, PReLU or ELU keep a non-zero slope for negative inputs.',
      },
      {
        question: 'Why subtract the largest logit before softmax?',
        answer: 'The result is unchanged but eᶻ cannot overflow.',
      },
    ],
  },

  'SC-3': {
    level: 'Intermediate',
    prerequisites: ['SC-1', 'SC-2'],
    prerequisiteLabel: 'SC-1, SC-2',
    unlockLabel: 'SC-5, SC-6',
    aim: 'To train two single-neuron classifiers, the Perceptron and the ADALINE, and to see how their learning rules differ: the Perceptron corrects only misclassifications, while ADALINE reduces a continuous squared error.',
    learningObjectives: [
      'Write the Perceptron model, decision boundary and learning rule.',
      'State the Perceptron convergence theorem and its limits.',
      'Derive the LMS (Widrow-Hoff) rule as gradient descent on the mean squared error.',
      'Carry out one update step of each rule by hand.',
      'Explain why neither a single Perceptron nor a single ADALINE can solve XOR, and how MADALINE or polynomial inputs help.',
    ],
    theorySections: [
      {
        title: '1. Supervised learning and the two models',
        content: [
          'In supervised learning the model is given input patterns and desired outputs, and its weights and bias are adjusted so that its outputs match the targets and generalise to new patterns. The **Perceptron** (Rosenblatt, 1958 [1]) and the **ADALINE** (Widrow and Hoff, 1960 [2]) are the two classic single-neuron learners and the base of modern feedforward networks [3][4].',
        ].join('\n\n'),
      },
      {
        title: '2. The Perceptron model',
        content: [
          'The input is augmented with a constant x₀ = +1 so that w₀ acts as the bias. The neuron forms a weighted sum and applies a hard limiter:',
          's = Wᵀ X = Σᵢ₌₀ⁿ wᵢ xᵢ',
          'y = sgn(s) = +1  if s ≥ 0,   −1  if s < 0',
          'The line (or hyperplane) **Wᵀ X = 0** is the decision boundary. In two dimensions it is x₂ = −(w₁/w₂)x₁ − w₀/w₂. A set of patterns is **linearly separable** if some W puts every +1 pattern on one side and every −1 pattern on the other.',
        ].join('\n\n'),
      },
      {
        title: '3. The Perceptron learning rule',
        content: [
          'For each training pair (X, d) with d ∈ {−1, +1}: compute s and y, then the quantizer error ε̃ = d − y, which can only be 0, +2 or −2.',
          'W_new = W + (α/2) · ε̃ · X',
          'If correct (ε̃ = 0):  W unchanged',
          'If d = +1 but y = −1:  W = W + αX',
          'If d = −1 but y = +1:  W = W − αX',
          'With α = 1 this is the fixed-increment rule. Start from W = 0 or small random values and sweep through the patterns (epochs) until no pattern is misclassified.',
          '**Convergence theorem** (Rosenblatt, Novikoff and others): if the patterns are linearly separable, the rule finds a separating W in a finite number of updates, whatever the starting weights. If they are not separable, it never settles and the weights keep changing [3].',
        ].join('\n\n'),
      },
      {
        title: '4. The ADALINE model',
        content: [
          'ADALINE (Adaptive Linear Neuron) uses the same weighted sum, but learning acts on the **continuous linear output s** before the hard limiter. The error is the linear error ε = d − s, so ADALINE sees not only whether a pattern is on the right side but also how far the output is from the target. The limiter y = sgn(s) is used only to give the final class.',
        ].join('\n\n'),
      },
      {
        title: '5. The LMS (Widrow-Hoff) rule',
        content: [
          'ADALINE minimises the mean squared error ξ = E[ε²]. Expanding gives a quadratic bowl in weight space:',
          'ξ = E[d²] − 2 Pᵀ W + Wᵀ R W',
          'P = E[d X]  (cross-correlation),   R = E[X Xᵀ]  (input correlation)',
          'Optimum (Wiener-Hopf): W* = R⁻¹ P',
          'Because R is positive semi-definite, ξ is convex: it has no local minima, and its minimum is unique when R is positive definite (the inputs are not linearly dependent). P and R are not known in online learning, so LMS uses the **instantaneous** squared error as an estimate. Since ε = d − WᵀX, ∂ε/∂W = −X and the gradient estimate is ∇̂ = 2ε(−X) = −2εX. Moving against it gives:',
          'W_new = W + 2μ ε X   (μ-LMS)',
          'W_new = W + α · ε X / |X|²   (α-LMS, normalised)',
          '- **Minimal disturbance principle:** change the weights enough to reduce the error on the current pattern while disturbing earlier patterns as little as possible [3].',
          '- **Stability:** for α-LMS use 0 < α < 2; α = 1 removes the whole error on the current pattern in one step, and 0.1 < α < 1 is typical for noisy data. For μ-LMS the exact limit is 0 < μ < 1 / λ_max(R), where λ_max is the largest eigenvalue of R. Because trace(R) ≥ λ_max, the easily computed bound 0 < μ < 1 / trace(R) is a conservative (safe) choice, not the exact limit.',
        ].join('\n\n'),
      },
      {
        title: '6. Perceptron and ADALINE compared',
        content: [
          'Dimension | Perceptron | ADALINE',
          'Value used in the error | Quantized output y ∈ {−1, +1} | Linear output s ∈ ℝ',
          'Error | ε̃ = d − y ∈ {−2, 0, +2} | ε = d − s ∈ ℝ',
          'Rule | W + (α/2) ε̃ X | W + α ε X / |X|² (or W + 2μ ε X)',
          'When weights change | Only on a misclassification | On every pattern with ε ≠ 0',
          'Objective | Place all patterns on the correct side | Minimise mean squared error',
          'Convergence | Finite steps if and only if the data are linearly separable | Weights converge towards the least-squares solution for any data, if the step size is stable',
          'Boundary | Linear | Linear',
          'Strength | Finite convergence guarantee on separable data | Smooth, noise tolerant, also used in adaptive filtering',
          'Weakness | Never settles on non-separable data | The least-squares line may still misclassify some patterns even on separable data',
        ].join('\n\n'),
      },
      {
        title: '7. The XOR problem',
        content: [
          'With bipolar inputs, XOR needs (−1,−1) → −1, (−1,+1) → +1, (+1,−1) → +1, (+1,+1) → −1. A single boundary would need:',
          'w₀ − w₁ − w₂ < 0     w₀ − w₁ + w₂ ≥ 0',
          'w₀ + w₁ − w₂ ≥ 0     w₀ + w₁ + w₂ < 0',
          'Adding the two "≥" inequalities gives w₀ ≥ 0, and adding the two "<" inequalities gives w₀ < 0, a contradiction. Geometrically the two classes lie on the two diagonals of a square, and no line separates them. The same holds for ADALINE. Two remedies exist [3]: add a polynomial input such as x₁x₂ (s = w₀ + w₁x₁ + w₂x₂ + w₁₂x₁x₂), or use **MADALINE**, several ADALINEs whose outputs are combined by a logic element (AND, OR or majority vote).',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Both models are linear classifiers and need patterns that a line can (nearly) separate.',
          '- The Perceptron guarantee needs linearly separable data; with noise it does not settle.',
          '- ADALINE minimises squared error, not the number of misclassifications, so its boundary can differ from a zero-error boundary.',
          '- The learning rate must be chosen within the stability range, and inputs of very different scales slow learning.',
          '- The bias is handled as a weight on a constant input x₀ = +1.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- **Pattern recognition:** Widrow\'s 1960 ADALINE machine was trained on 4 × 4 pixel letters and kept working with injected noise [2][3].',
          '- **Telecommunications:** LMS is used for adaptive channel equalisation in modems and for echo cancellers on telephone and satellite lines [3].',
          '- **Adaptive filtering and control:** noise cancellers, line enhancers and predictors in radar, sonar and industrial control.',
          '- **Biomedical signals:** early ECG diagnosis with ADALINE-type discriminants [3].',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Same pattern and starting weights for both rules: X = [1, 0.5, −0.2]ᵀ, d = +1, W = [0.1, −0.2, 0.4]ᵀ. Then s = 0.10 − 0.10 − 0.08 = **−0.08**.',
          '**Perceptron (α = 1).** y = sgn(−0.08) = −1, so ε̃ = 1 − (−1) = +2 and W_new = W + X = [1.10, 0.30, 0.20]ᵀ. Check: s = 1.10 + 0.15 − 0.04 = 1.21, so y = +1 and the pattern is now correct.',
          '**ADALINE (α = 0.5).** ε = 1 − (−0.08) = 1.08 and |X|² = 1 + 0.25 + 0.04 = 1.29. The step factor is 0.5 × 1.08 / 1.29 ≈ 0.4186, so W_new = W + 0.4186 X = [0.5186, 0.0093, 0.3163]ᵀ. Check: s = 0.5186 + 0.00465 − 0.06326 ≈ 0.4600, so the new error is 0.540, exactly half of 1.08 as α = 0.5 promises.',
          'Step | Perceptron | ADALINE',
          'Output used | y = −1 | s = −0.08',
          'Error | +2 | +1.08',
          'New weights | [1.10, 0.30, 0.20] | [0.5186, 0.0093, 0.3163]',
          'New s | 1.21 | 0.4600',
          'After the update | Correct class | Error halved (still not zero)',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the SC-3 simulation and generate two well-separated classes.',
      'Train the Perceptron with α = 1 and record the number of epochs to reach zero errors.',
      'Train the ADALINE with α = 0.5 on the same data and record the final mean squared error.',
      'Increase the class overlap so that the data are no longer separable and repeat both runs.',
      'Vary α for ADALINE (for example 0.1, 0.5, 1.0, 2.0) and note the effect on convergence.',
      'Select the XOR data set and observe that neither model can classify it.',
    ],
    references: [
      '[1] Rosenblatt, F. (1958). The Perceptron: A probabilistic model for information storage and organization in the brain. Psychological Review, 65(6), 386–408.',
      '[2] Widrow, B., & Hoff, M. E. (1960). Adaptive switching circuits. IRE WESCON Convention Record, Part 4, 96–104.',
      '[3] Widrow, B., & Lehr, M. A. (1990). 30 years of adaptive neural networks: Perceptron, Madaline, and backpropagation. Proceedings of the IEEE, 78(9), 1415–1442.',
      '[4] Widrow, B., & Lehr, M. A. (1995). Perceptrons, Adalines, and backpropagation. In The Handbook of Brain Theory and Neural Networks (pp. 719–724). MIT Press.',
    ],
    exercises: [
      {
        question: 'A Perceptron has W = [0, 1, 1] and receives X = [1, −1, −1] with d = +1, α = 1. Give the new weights.',
        answer: 's = 0 − 1 − 1 = −2, so y = −1 and ε̃ = +2. W_new = W + X = [1, 0, 0].',
      },
      {
        question: 'For ADALINE with α = 1, show that the error on the current pattern becomes 0 after one update.',
        answer: 'New s = (W + εX/|X|²)ᵀX = s + ε = d, so the new error is d − d = 0.',
      },
      {
        question: 'What range of α keeps α-LMS stable?',
        answer: '0 < α < 2.',
      },
      {
        question: 'Why does the Perceptron not converge on XOR?',
        answer: 'XOR is not linearly separable, so no weight vector classifies all four patterns and the updates never stop.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is the key difference between the Perceptron and ADALINE rules?',
        answer: 'The Perceptron uses the quantized output and updates only on errors. ADALINE uses the continuous linear output and updates on every pattern to reduce squared error.',
      },
      {
        question: 'What does the LMS algorithm estimate?',
        answer: 'It uses the squared error of one pattern as an estimate of the mean squared error, so its gradient −2εX can be computed online.',
      },
      {
        question: 'Why does the MSE surface of ADALINE have no local minima?',
        answer: 'R is positive semi-definite, so the quadratic surface is convex: there are no local minima, and the minimum is unique when R is positive definite.',
      },
      {
        question: 'State the Perceptron convergence theorem.',
        answer: 'For linearly separable patterns the rule reaches a separating weight vector in a finite number of updates.',
      },
      {
        question: 'How can XOR be solved with ADALINE-type units?',
        answer: 'By adding a product input x₁x₂ or by using several ADALINEs in a MADALINE network.',
      },
    ],
  },

  'SC-4': {
    level: 'Intermediate',
    prerequisites: ['MA-3', 'MA-6', 'ML-1'],
    prerequisiteLabel: 'MA-3, MA-6, ML-1',
    unlockLabel: 'SC-5, DL-1, DL-2, DL-3, DL-4, DL-7',
    aim: 'To study two supervised networks: the multilayer perceptron trained by backpropagation and the Radial Basis Function (RBF) network by a clustering step plus linear least squares, and to compare how they learn and generalise.',
    learningObjectives: [
      'Describe the layers, weights, biases and activations of a multilayer feedforward network.',
      'Carry out forward propagation and compute the loss (MSE, cross-entropy).',
      'Derive and apply the backpropagation error signals δ and the weight update rule with momentum.',
      'Describe the three-layer RBF architecture, Gaussian basis functions, centres and spread.',
      'Compute RBF output weights with the pseudo-inverse.',
      'Compare backpropagation and RBF networks on speed, optimisation, locality and scaling.',
    ],
    theorySections: [
      {
        title: 'Part A: Backpropagation — 1. Supervised learning and the MLP',
        content: [
          'Supervised learning finds a mapping ŷ = f(x; θ) from input–output pairs (x, y) so that ŷ is close to y on unseen data. A **multilayer perceptron (MLP)** is a chain of layers f(x) = f⁽ˡ⁾(…f⁽²⁾(f⁽¹⁾(x))), with information flowing forward only [4]. Before backpropagation (Rumelhart, Hinton and Williams, 1986 [1]) there was no efficient way to train hidden layers, and single-layer nets could not learn XOR.',
        ].join('\n\n'),
      },
      {
        title: '2. Architecture',
        content: [
          '- **Input layer:** passes the n features x unchanged.',
          '- **Hidden layer(s):** each unit computes an affine sum and then a non-linear activation. The training data give no target for these layers, hence "hidden".',
          '- **Output layer:** gives ŷ; linear for regression, sigmoid for two classes, softmax for many classes.',
          '- **Weights W⁽ᵏ⁾ and biases b⁽ᵏ⁾:** connection strengths and shifts of layer k.',
          '- **Activations:** sigmoid, tanh, ReLU, softmax (see SC-2).',
        ].join('\n\n'),
      },
      {
        title: '3. Forward propagation',
        content: [
          'h⁽⁰⁾ = x',
          'a⁽ᵏ⁾ = W⁽ᵏ⁾ h⁽ᵏ⁻¹⁾ + b⁽ᵏ⁾   (k = 1, …, l)',
          'h⁽ᵏ⁾ = g⁽ᵏ⁾(a⁽ᵏ⁾)',
          'ŷ = h⁽ˡ⁾',
        ].join('\n\n'),
      },
      {
        title: '4. Error and loss',
        content: [
          'J_MSE = (1 / 2m) Σ_c ‖y⁽ᶜ⁾ − ŷ⁽ᶜ⁾‖²',
          'J_BCE = −(1/m) Σ_c [ y log ŷ + (1 − y) log(1 − ŷ) ]',
          'MSE suits regression. For classification with sigmoid or softmax outputs, cross-entropy is preferred because the log cancels the exponential and avoids saturated, vanishing gradients [3][4].',
        ].join('\n\n'),
      },
      {
        title: '5. The backpropagation algorithm',
        content: [
          'Backpropagation computes the exact gradient of J with respect to every weight using the chain rule, reusing results layer by layer. Define the error signal δ⁽ᵏ⁾ = ∂J/∂a⁽ᵏ⁾.',
          'Output layer: δ⁽ˡ⁾ = ∇_ŷ J ⊙ g′(a⁽ˡ⁾)',
          'Hidden layers: δ⁽ᵏ⁾ = ( W⁽ᵏ⁺¹⁾ᵀ δ⁽ᵏ⁺¹⁾ ) ⊙ g′(a⁽ᵏ⁾)',
          'Gradients: ∂J/∂W⁽ᵏ⁾ = δ⁽ᵏ⁾ ( h⁽ᵏ⁻¹⁾ )ᵀ,   ∂J/∂b⁽ᵏ⁾ = δ⁽ᵏ⁾',
          'Update: ΔW(t) = −η ∂J/∂W + μ ΔW(t−1)',
          'Here ⊙ is element-wise multiplication, η is the learning rate and μ the momentum coefficient (0 ≤ μ < 1). Momentum smooths oscillations and speeds progress along flat valleys [1].',
        ].join('\n\n'),
      },
      {
        title: '6. Training procedure',
        content: [
          '- **Step 1:** Initialise weights with small random numbers (to break symmetry) and biases at zero.',
          '- **Step 2:** Forward pass: compute all a⁽ᵏ⁾, h⁽ᵏ⁾ and the loss.',
          '- **Step 3:** Backward pass: compute δ⁽ˡ⁾, then δ⁽ᵏ⁾ down to layer 1, and the gradients.',
          '- **Step 4:** Update weights and biases.',
          '- **Step 5:** Repeat over epochs until the loss settles or validation error stops improving.',
        ].join('\n\n'),
      },
      {
        title: 'Part B: Radial Basis Function network — 7. Idea and architecture',
        content: [
          'An RBF network treats learning as fitting a surface through data (multivariable interpolation) [2][3]; the idea comes from numerical interpolation theory [8]. Instead of global hyperplanes, each hidden unit responds to a **local region** around a centre. It has exactly three layers:',
          '- **Input layer:** n passive nodes.',
          '- **Hidden layer:** n_o units; unit j has a centre c_j and outputs a function of the distance ‖x − c_j‖.',
          '- **Output layer:** linear units that add up the hidden outputs with weights λ.',
        ].join('\n\n'),
      },
      {
        title: '8. Radial basis functions',
        content: [
          'Gaussian: φⱼ(x) = exp( −‖x − cⱼ‖² / (2σⱼ²) )',
          'Output: s_k(x) = λ₀ₖ + Σⱼ λⱼₖ φⱼ(x)',
          'The **centre c_j** is where the unit responds most strongly (φ = 1). The **spread σ_j** sets how wide the response is: a small σ gives a narrow, local bump and a large σ a broad, smooth one. Other basis functions: multiquadric √(c² + r²), inverse multiquadric 1/√(c² + r²), and thin-plate spline r² ln r.',
        ].join('\n\n'),
      },
      {
        title: '9. Training an RBF network',
        content: [
          'Because the output weights enter linearly, training splits into two stages:',
          '- **Stage 1 (centres and spreads, unsupervised):** use all training points as centres (exact interpolation), or choose n_o < m centres at random or by K-means. A common spread rule is σ = d_max / √(2 n_o), where d_max is the largest distance between centres.',
          '- **Stage 2 (output weights, supervised):** build the m × n_o design matrix A with A_ij = φ(‖x_i − c_j‖) and solve A λ = F for the targets F.',
          'λ = A⁺ F = (AᵀA)⁻¹ Aᵀ F   (when A has full column rank)',
          'A = U S Vᵀ  ⇒  A⁺ = V S⁺ Uᵀ   (computed by SVD)',
          'This is a convex least-squares problem, so it has a single global optimum and needs no iterative backpropagation. For exact interpolation with distinct Gaussian centres the square matrix A is invertible [7].',
        ].join('\n\n'),
      },
      {
        title: '10. Backpropagation network vs RBF network',
        content: [
          'Feature | Backpropagation (MLP) | RBF network',
          'Layers | Input, one or more hidden, output | Exactly input, one hidden, output',
          'Hidden response | Global (sigmoid, tanh, ReLU): active over large regions | Local (Gaussian): active only near its centre',
          'Learning | Supervised end to end; errors flow back through all layers | Two stages: centres and spreads first, then output weights',
          'Optimisation | Non-convex, iterative gradient descent | Convex least squares for the output weights',
          'Training time | Many epochs | Fast; weights found in closed form',
          'Cost | O(N) per example for N connections, repeated for many epochs | O(m·n_o² + n_o³) for the pseudo-inverse',
          'Generalisation | Global, compact, interpolates well | Local interpolation; poor away from the centres',
          'Strengths | High capacity, learns hierarchical features | Guaranteed global optimum for the weights, fast, simple',
          'Weaknesses | Local minima, vanishing or exploding gradients, sensitive to settings | Needs very many centres in high dimensions; sensitive to centres and spreads',
          'Typical uses | Deep learning, vision, language | Interpolation, quick function approximation, chaotic time series',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Universal approximation** means a suitable single-hidden-layer MLP exists [5][6]; it does not say how many units or how to find the weights.',
          '- The MLP error surface is non-convex, with local minima, saddle points and plateaus, so results depend on initialisation, η, μ and network size.',
          '- Sigmoid networks suffer vanishing gradients because σ′ ≤ 0.25; unbounded weights can cause exploding gradients.',
          '- RBF networks need roughly kⁿ centres to cover n dimensions (curse of dimensionality).',
          '- Gaussian RBF outputs fade towards zero far from all centres, so extrapolation is weak.',
          '- The XOR network weights in the worked example are hand picked; a real network must learn them.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- **MLP:** image recognition, speech, text, general pattern classification.',
          '- **RBF:** non-linear classification such as XOR and parity, multivariable function approximation, and prediction of chaotic series such as the quadratic map x_{t+1} = 4x_t(1 − x_t) [2].',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**1. XOR with a 2-2-1 ReLU network [4].** W⁽¹⁾ = [[1,1],[1,1]], c = [0, −1], output weights w = [1, −2], b = 0. The hidden values are:',
          'x₁ | x₂ | a = xW + c | h = ReLU(a) | ŷ = h₁ − 2h₂',
          '0 | 0 | (0, −1) | (0, 0) | 0',
          '0 | 1 | (1, 0) | (1, 0) | 1',
          '1 | 0 | (1, 0) | (1, 0) | 1',
          '1 | 1 | (2, 1) | (2, 1) | 0',
          'All four outputs match XOR, so the mean squared error is 0.',
          '**2. One backpropagation step.** A 1-1-1 network with sigmoid units, x = 1, target d = 1, w₁ = 0.5, w₂ = −0.3, biases 0, J = ½(d − ŷ)², η = 0.5.',
          '- Forward: a₁ = 0.5, h = σ(0.5) = 0.6225, a₂ = −0.1867, ŷ = σ(−0.1867) = 0.4535, J = 0.1494.',
          '- Output error: δ₂ = (ŷ − d)·ŷ(1 − ŷ) = (−0.5465)(0.2478) = −0.1355.',
          '- Hidden error: δ₁ = δ₂ · w₂ · h(1 − h) = (−0.1355)(−0.3)(0.2350) = 0.00955.',
          '- Gradients: ∂J/∂w₂ = δ₂·h = −0.0843, ∂J/∂w₁ = δ₁·x = 0.00955.',
          '- Update: w₂ = −0.3 + 0.5(0.0843) = −0.2578, w₁ = 0.5 − 0.5(0.00955) = 0.4952.',
          '- New forward pass: ŷ = 0.4600 and J = 0.1458, so the loss fell from 0.1494.',
          '**3. RBF solves XOR.** Take two Gaussian units φ = exp(−‖x − c‖²) with centres c₁ = (1,1) and c₂ = (0,0), and a bias. The hidden values are:',
          'x | φ₁ | φ₂ | Target',
          '(0,0) | 0.1353 | 1.0000 | 0',
          '(0,1) | 0.3679 | 0.3679 | 1',
          '(1,0) | 0.3679 | 0.3679 | 1',
          '(1,1) | 1.0000 | 0.1353 | 0',
          'The two XOR-true points coincide in (φ₁, φ₂) space, so the problem is linearly separable. Least squares on [φ₁, φ₂, 1] gives λ ≈ (−2.503, −2.503, 2.841). Check: (0,0) gives −2.503(0.1353) − 2.503(1) + 2.841 = 0.00, and (0,1) gives −2.503(0.7358) + 2.841 = 1.00. The outputs are 0, 1, 1, 0 as required.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the SC-4 simulation and choose the XOR data set with a 2-2-1 network.',
      'Train with η = 0.5 and note the loss after 100, 500 and 1000 epochs.',
      'Change η and add momentum μ = 0.9; record how the number of epochs changes.',
      'Switch to the RBF mode, use 2 centres and σ = 1, and note the fit.',
      'Vary σ (small, medium, large) and the number of centres; record the training error.',
      'Compare training time and behaviour away from the data for the two networks.',
    ],
    references: [
      '[1] Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986). Learning representations by back-propagating errors. Nature, 323(6088), 533–536.',
      '[2] Broomhead, D. S., & Lowe, D. (1988). Multivariable functional interpolation and adaptive networks. Complex Systems, 2(3), 321–355.',
      '[3] Bishop, C. M. (1995). Neural Networks for Pattern Recognition. Oxford University Press. (Ch. 4–5)',
      '[4] Goodfellow, I., Bengio, Y., & Courville, A. (2016). Deep Learning, Ch. 6. MIT Press.',
      '[5] Hornik, K., Stinchcombe, M., & White, H. (1989). Multilayer feedforward networks are universal approximators. Neural Networks, 2(5), 359–366.',
      '[6] Cybenko, G. (1989). Approximation by superpositions of a sigmoidal function. Mathematics of Control, Signals, and Systems, 2(4), 303–314.',
      '[7] Micchelli, C. A. (1986). Interpolation of scattered data: distance matrices and conditionally positive definite functions. Constructive Approximation, 2(1), 11–22.',
      '[8] Powell, M. J. D. (1985). Radial basis functions for multivariable interpolation: a review. IMA Conference on Algorithms for the Approximation of Functions and Data.',
    ],
    exercises: [
      {
        question: 'Why must weights not all start at the same value?',
        answer: 'Units with identical weights get identical gradients and stay identical, so symmetry is never broken.',
      },
      {
        question: 'Give δ at the output of a sigmoid unit with MSE.',
        answer: 'δ = (ŷ − d) · ŷ(1 − ŷ).',
      },
      {
        question: 'What happens to an RBF unit as σ → very large?',
        answer: 'Its response becomes almost constant, so units overlap heavily and lose their local character.',
      },
      {
        question: 'If an RBF network has m = 100 training points and n_o = 10 centres, what is the size of A?',
        answer: '100 × 10, so the system A λ = F is overdetermined and solved by least squares.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What does backpropagation compute?',
        answer: 'The gradient of the loss with respect to every weight and bias, using the chain rule layer by layer.',
      },
      {
        question: 'Why is cross-entropy preferred with sigmoid or softmax outputs?',
        answer: 'Its logarithm cancels the exponential, so gradients do not saturate when a prediction is wrong.',
      },
      {
        question: 'What does momentum do?',
        answer: 'It adds a fraction of the previous update, damping oscillations and speeding up movement along flat directions.',
      },
      {
        question: 'Why is RBF training fast?',
        answer: 'After the centres are fixed, the output weights come from a linear least-squares problem solved in closed form.',
      },
      {
        question: 'What is the main weakness of RBF networks?',
        answer: 'They need a very large number of centres as the input dimension grows, and they extrapolate poorly.',
      },
    ],
  },

  'SC-5': {
    level: 'Intermediate',
    prerequisites: ['SC-3', 'SC-4'],
    prerequisiteLabel: 'SC-3, SC-4',
    unlockLabel: '—',
    aim: 'To understand how a Self-Organizing Map learns without labels, using competition, cooperation and adaptation to produce a two-dimensional map that keeps the neighbourhood structure of the data, and to read the trained map with a U-matrix.',
    learningObjectives: [
      'Distinguish supervised from unsupervised learning.',
      'Describe the SOM architecture: input layer, 2-D output grid, weight (prototype) vectors, and rectangular and hexagonal grids.',
      'Carry out the SOM steps: initialise, find the Best Matching Unit (BMU), apply the neighbourhood, update the weights.',
      'Explain why the learning rate α(t) and neighbourhood radius σ(t) decrease over time.',
      'Compute quantization error and explain the U-matrix.',
      'Compare SOM with K-means.',
    ],
    theorySections: [
      {
        title: '1. Unsupervised learning',
        content: [
          'In supervised learning each input x comes with a target label y. In **unsupervised learning** there are no labels: only a data matrix X of N samples with m features [3]. The goal is to find structure in X, for example:',
          '- **Dimensionality reduction:** map to fewer dimensions while keeping relationships.',
          '- **Clustering:** group samples so that members of a group are similar.',
          '- **Density estimation and abstraction:** summarise the data with a small set of prototype (codebook) vectors [2].',
        ].join('\n\n'),
      },
      {
        title: '2. What is a SOM',
        content: [
          'The Self-Organizing Map, developed by Teuvo Kohonen in the early 1980s, is a neural network that projects m-dimensional data non-linearly onto a low-dimensional (usually 2-D) grid of neurons while **preserving topology** [1]. It needs no error signal from a target. Learning is competitive and cooperative, inspired by the ordered sensory maps of the cortex. Its main uses are non-linear dimensionality reduction, visual exploration of data, and vector quantization (summarising data by prototypes).',
          '**Topology preservation** means that inputs close together in feature space land on the same or neighbouring map units, and distant inputs land on distant units.',
        ].join('\n\n'),
      },
      {
        title: '3. Architecture',
        content: [
          '- **Input layer:** m units that pass the feature vector x = [x₁ … xₘ]ᵀ to every output neuron without change.',
          '- **Output layer (map):** L neurons on a fixed grid. Neuron i has grid position r_i and is joined to all inputs by a weight vector w_i ∈ ℝᵐ.',
          '- **Prototype (codebook) vector:** w_i lives in the same space as the data and represents the data that map near neuron i. All of them together form the codebook matrix W (L × m).',
          '- **Map size:** a common rule is L ≈ 5√N for N training samples [2].',
          '- **Rectangular grid:** 4 nearest neighbours; the diagonal neighbours are at distance √2 ≈ 1.41, which makes distances direction dependent.',
          '- **Hexagonal grid:** 6 neighbours all at distance 1, so it is direction neutral and gives smoother maps; usually preferred for 2-D maps [2].',
        ].join('\n\n'),
      },
      {
        title: '4. The learning algorithm',
        content: [
          'Training repeats the steps below for many sample presentations t = 1, …, t_max [1][3].',
          '- **Step 1, initialise:** give each w_i a small random value in the data range, or place the weights on the plane of the two largest principal components (linear initialisation), which speeds convergence and gives repeatable maps.',
          '- **Step 2, present a sample:** pick x(t) from the training set at random or in order.',
          '- **Step 3, distances:** compute ‖x(t) − w_i(t)‖ for every neuron.',
          '- **Step 4, competition:** the neuron with the smallest distance is the winner, the **Best Matching Unit (BMU)** c.',
          '- **Step 5, cooperation:** neurons near c on the grid get a weight h_ci(t) from a bell-shaped neighbourhood function.',
          '- **Step 6, adaptation:** move the weights of the BMU and its neighbours towards x(t).',
          '- **Step 7, repeat** until the map settles (at least about 500 × L presentations are suggested).',
          'c = argmin_i ‖x(t) − w_i(t)‖',
          'h_ci(t) = exp( −‖r_c − r_i‖² / (2 σ(t)²) )',
          'w_i(t+1) = w_i(t) + α(t) · h_ci(t) · [ x(t) − w_i(t) ]',
          'Symbol | Meaning',
          'x(t) ∈ ℝᵐ | Input sample presented at step t',
          'w_i(t) ∈ ℝᵐ | Weight (prototype) vector of neuron i',
          'c | Index of the BMU',
          'r_c, r_i | Grid positions of the BMU and of neuron i',
          'h_ci(t) ∈ (0, 1] | Neighbourhood weight: near 1 close to the BMU, near 0 far away',
          'α(t) ∈ (0, 1) | Learning rate at step t',
          'σ(t) | Neighbourhood radius at step t',
          '**Why the parameters decrease.** Both α(t) and σ(t) shrink with time, for example linearly, α(t) = α(0)(1 − t/t_max), or exponentially, α(t) = α(0)e^(−t/τ):',
          '- **Early phase (rough ordering):** large α (about 0.5) and wide σ (more than half the map diameter) let the whole map unfold and orient itself without folds.',
          '- **Late phase (fine tuning):** small α (about 0.05 or less) and σ down to about 1 grid unit let each unit settle on a local cluster. If α stayed large, the weights would keep jumping around instead of settling.',
        ].join('\n\n'),
      },
      {
        title: '5. Measuring and reading a trained map',
        content: [
          'Quantization error: Q = (1 / N) Σⱼ ‖xⱼ − w_BMU(xⱼ)‖',
          'Q measures how well the prototypes represent the data; smaller is better. The **U-matrix** (unified distance matrix) shows the distance between the weight vectors of neighbouring units [2][4]. For an r × k map it is drawn on an expanded grid of size (2r − 1) × (2k − 1), where the extra cells between the map units hold these distances [2]. Small distances (valleys) mean a dense cluster inside; large distances (ridges) mean a border between clusters. The colour scale depends on the plotting tool; dark means large distance.',
        ].join('\n\n'),
      },
      {
        title: '6. SOM and K-means',
        content: [
          'Feature | SOM | K-means',
          'Learning | Competitive and cooperative; neighbours are updated too | Hard assignment and centroid update only',
          'Output | Ordered 2-D grid of units | Unordered set of K centroids',
          'Neighbourhood | Present, h_ci(t) | Absent',
          'Visualisation | U-matrix, component planes, 2-D grid | Needs an extra projection such as PCA',
          'Clusters | Elastic net following the data | K hard regions, favours round clusters of similar size',
          'Relation | K-means is the special case with zero neighbourhood width (only the winner updates) | —',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Map size and shape** must be chosen; a poor choice gives underfitting or empty interpolating units.',
          '- **Initialisation** matters: random starts can leave folds that take long to unwind.',
          '- **Feature scaling** is essential, because BMU search uses Euclidean distance; standardise or min-max scale the inputs.',
          '- **Schedules** for α(t) and σ(t) and the number of steps are tuned by trial and error.',
          '- An unsupervised SOM places prototypes to follow the data density; it does not optimise class boundaries. Supervised fine tuning such as Learning Vector Quantization is needed for classification [1].',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- **Two-level clustering:** cluster the SOM prototypes instead of the raw data. In one 4,205-record industrial set this took 19 seconds against 13 hours for direct hierarchical clustering [2].',
          '- **High-dimensional visualisation:** inspecting 75 process variables of paper-mill data on one map [2].',
          '- **Speech:** Kohonen\'s phonetic typewriter maps short-time speech spectra to phoneme regions [1].',
          '- **Digital phenotyping and wearables:** daily smartphone-use patterns and the WESAD sensor data for stress detection [3].',
          '- **Text:** placing documents with similar content near each other on a map [1][2].',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'A 2×2 map in a 2-D input space. Weights: w₁ = (0.2, 0.2) at grid (0,0), w₂ = (0.8, 0.2) at (1,0), w₃ = (0.2, 0.8) at (0,1), w₄ = (0.8, 0.8) at (1,1). Input x = (0.9, 0.7), α = 0.5, σ = 1.',
          'Neuron | Distance to x | Grid distance to BMU | h | New weight',
          '1 | 0.860 | √2 = 1.41 | e⁻¹ = 0.368 | (0.329, 0.292)',
          '2 | 0.510 | 1 | e^(−0.5) = 0.607 | (0.830, 0.352)',
          '3 | 0.707 | 1 | e^(−0.5) = 0.607 | (0.412, 0.770)',
          '4 | 0.141 (BMU) | 0 | 1 | (0.850, 0.750)',
          'For example w₄ = (0.8, 0.8) + 0.5 × 1 × [(0.9, 0.7) − (0.8, 0.8)] = (0.85, 0.75). Every neuron moves towards x. The BMU takes the largest fraction of its gap to x (α·h = 0.5), but because it started closest to x its absolute move is the smallest, about 0.07, against 0.15 to 0.21 for the other three. The neighbours cover smaller fractions of larger gaps (0.5 × 0.607 ≈ 0.30 for neurons 2 and 3, and 0.5 × 0.368 ≈ 0.18 for neuron 1).',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the SC-5 simulation and load the three-cluster data set; scale the features.',
      'Choose a 10 × 10 map with random initialisation and α(0) = 0.5, σ(0) = 5.',
      'Train step by step for a few presentations and watch the BMU and its neighbours move.',
      'Run to completion and record the quantization error and look at the U-matrix.',
      'Repeat with σ(0) = 1 and then with a very high α and compare how well the map unfolds.',
      'Count the clusters seen in the U-matrix and compare with the true number.',
    ],
    references: [
      '[1] Kohonen, T. (1990). The Self-Organizing Map. Proceedings of the IEEE, 78(9), 1464–1480.',
      '[2] Vesanto, J., & Alhoniemi, E. (2000). Clustering of the Self-Organizing Map. IEEE Transactions on Neural Networks, 11(3), 586–600.',
      '[3] Tervonen, J. (2019). Exploring Behaviour Patterns with Self-Organizing Map for Personalised Mental Stress Detection (Master\'s thesis). University of Oulu.',
      '[4] Ultsch, A., & Siemon, H. P. (1990). Kohonen\'s self organizing feature maps for exploratory data analysis. Proc. INNC-90.',
    ],
    exercises: [
      {
        question: 'How many map units does the rule L ≈ 5√N suggest for N = 400 samples?',
        answer: '5 × 20 = 100 units, for example a 10 × 10 map.',
      },
      {
        question: 'What is the neighbourhood value h for a unit at grid distance 2 from the BMU with σ = 1?',
        answer: 'h = exp(−4/2) = e⁻² ≈ 0.135.',
      },
      {
        question: 'Why must input features be scaled before training?',
        answer: 'The BMU is found by Euclidean distance, so a feature with a large range would dominate the distance.',
      },
      {
        question: 'What happens to the SOM update if σ is so small that only the BMU has h > 0?',
        answer: 'It becomes K-means-like: only the winner moves, so no ordering across the grid is learned.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is topology preservation?',
        answer: 'Samples that are close in the input space are mapped to the same or neighbouring units on the grid.',
      },
      {
        question: 'Name the three mechanisms of SOM learning.',
        answer: 'Competition (find the BMU), cooperation (neighbourhood function) and adaptation (weight update).',
      },
      {
        question: 'Why do α(t) and σ(t) decrease?',
        answer: 'Large values first order the whole map; small values later fine tune the units and let the weights settle.',
      },
      {
        question: 'What does a U-matrix show?',
        answer: 'Distances between neighbouring prototypes: small distances inside clusters and large distances at cluster borders.',
      },
      {
        question: 'How is SOM different from K-means?',
        answer: 'SOM keeps an ordered grid and updates neighbours, so it gives a visual, topology-preserving map; K-means gives only unordered centroids.',
      },
    ],
  },

  'SC-6': {
    level: 'Intermediate',
    prerequisites: ['SC-1', 'SC-3'],
    prerequisiteLabel: 'SC-1, SC-3',
    unlockLabel: '—',
    aim: 'To understand associative (content-addressable) memory and to store and recall patterns with the Discrete Hopfield Network (auto-associative) and the Bidirectional Associative Memory (hetero-associative), using Hebbian weights and energy functions.',
    learningObjectives: [
      'Explain associative memory, content-addressable memory, and auto- versus hetero-association.',
      'Build the DHN weight matrix with the Hebbian outer-product rule and recall patterns by asynchronous updates.',
      'Explain the DHN energy function and why it never increases.',
      'Build the BAM correlation matrix and perform forward and backward recall.',
      'State the capacity limits and the spurious states of DHN and BAM.',
      'Compare DHN and BAM.',
    ],
    theorySections: [
      {
        title: '1. Associative memory',
        content: [
          'Ordinary computer memory is **location addressed**: you need the exact address. Human memory is **associative**: a face, a voice or a smell brings back related names and events. An associative memory stores patterns so that a complete, partial or noisy input retrieves the stored pattern. It is also called **content-addressable memory (CAM)**: the content, not an address, finds the data [3].',
          'Type | Idea | Example',
          'Auto-associative | Input and stored output are the same pattern (y = u); cleans up or completes a corrupted pattern | Discrete Hopfield Network',
          'Hetero-associative | Input u maps to a different output y (a pair); recall in one or both directions | Bidirectional Associative Memory',
          'DHN and BAM are **accretive** memories: a noisy input converges to the exact stored pattern. Advantages over a lookup table are fault tolerance (works with noise or damaged nodes), pattern completion, and parallel distributed processing.',
        ].join('\n\n'),
      },
      {
        title: '2. Discrete Hopfield Network (DHN)',
        content: [
          'Introduced by John Hopfield in 1982 [1], the DHN is a single layer of N fully connected threshold neurons. Weights are **symmetric** (w_ij = w_ji) and there are **no self-connections** (w_ii = 0). States are bipolar, x_i ∈ {−1, +1}, which is preferred, or binary {0, 1}.',
          '**Storage (Hebbian outer-product rule).** For K bipolar patterns X⁽ᵏ⁾:',
          'W = Σₖ X⁽ᵏ⁾ (X⁽ᵏ⁾)ᵀ − K·I',
          'w_ij = Σₖ xᵢ⁽ᵏ⁾ xⱼ⁽ᵏ⁾  for i ≠ j,   w_ii = 0',
          '**Recall.** A noisy pattern X(0) is applied and neurons are updated with a threshold rule:',
          'aᵢ(k) = Σⱼ w_ij xⱼ(k) + θᵢ',
          'xᵢ(k+1) = +1  if aᵢ > 0;   xᵢ(k)  if aᵢ = 0;   −1  if aᵢ < 0',
          '- **Asynchronous update** (one neuron at a time, random or fixed order) always lowers the energy and settles to a stable state.',
          '- **Synchronous update** (all at once) is faster but can swing between two states forever (a cycle of period 2).',
          '**Energy function.** Hopfield defined an energy that acts as a Lyapunov function:',
          'E(X) = −½ Σᵢ Σⱼ w_ij xᵢ xⱼ − Σᵢ θᵢ xᵢ',
          'If only neuron p changes:  ΔE = −Δx_p · a_p ≤ 0',
          'If a_p > 0 the neuron goes to +1 so Δx_p ≥ 0; if a_p < 0 it goes to −1 so Δx_p ≤ 0. Either way ΔE ≤ 0, and ΔE = 0 when nothing changes. E is bounded below, so the network reaches a stable **attractor** in a finite number of steps. Stored patterns are valleys of the energy landscape; recall is sliding down into the nearest valley.',
          '**Capacity and spurious states.**',
          '- **Capacity:** about 0.14 N random patterns can be stored before recall errors become significant (about 0.15 N in Hopfield\'s simulations [1], and 0.138 N in the statistical analysis of Amit, Gutfreund and Sompolinsky, 1985 [4]). Storing more overloads the weights.',
          '- **Reversed patterns:** if X is stored, −X is also an attractor, because the energy is symmetric.',
          '- **Mixture states:** combinations of an odd number of stored patterns can be stable.',
          '- **Spin-glass minima:** extra valleys caused by cross-talk when stored patterns are not orthogonal.',
        ].join('\n\n'),
      },
      {
        title: '3. Bidirectional Associative Memory (BAM)',
        content: [
          'Introduced by Bart Kosko in 1988 [2], the BAM is a two-layer hetero-associative network that stores pairs (A_k, B_k). Layer F_A has n neurons and layer F_B has p neurons, joined by an n × p matrix M. Signals go forward through M and backward through Mᵀ. There are **no connections within a layer**.',
          'M = Σₖ A_kᵀ B_k   (n × p; A_k ∈ {−1,+1}ⁿ, B_k ∈ {−1,+1}ᵖ)',
          'Forward recall:   B(k+1) = sign( A(k) · M )',
          'Backward recall:  A(k+1) = sign( B(k+1) · Mᵀ )',
          'sign(u) = +1 if u > 0;  unchanged if u = 0;  −1 if u < 0',
          'The two layers pass signals back and forth until the pair (A, B) no longer changes. Kosko proved that every real matrix M is **bidirectionally stable**, because the joint energy cannot increase:',
          'E(A, B) = − A M Bᵀ = − Σᵢ Σⱼ aᵢ bⱼ m_ij',
          'Change in F_A:  ΔE = −Δa · (M Bᵀ) ≤ 0',
          'Change in F_B:  ΔE = −Δb · (A M) ≤ 0',
          '**Capacity.** As a rule of thumb the number of stored pairs should satisfy m < min(n, p). Correlated or non-orthogonal pairs, or too many pairs, create cross-talk and retrieval fails.',
        ].join('\n\n'),
      },
      {
        title: '4. DHN and BAM compared',
        content: [
          'Feature | DHN | BAM',
          'Layers | One layer of N neurons | Two layers F_A (n) and F_B (p)',
          'Memory type | Auto-associative | Hetero-associative',
          'Connections | All to all, symmetric, w_ii = 0 | Between layers only (M and Mᵀ); none inside a layer',
          'Learning rule | Hebbian outer product | Hebbian outer product (correlation matrix M)',
          'Recall | Auto-retrieval of one pattern | Both directions: A → B and B → A',
          'Energy | E = −½ Σ w_ij x_i x_j − Σ θ_i x_i | E = −A M Bᵀ',
          'Capacity | ≈ 0.14 N patterns | m < min(n, p) pairs (rule of thumb)',
          'Uses | Noise clean-up, pattern completion | Mapping pairs such as image to label',
          'Main limit | Spurious states, low capacity | Capacity set by the smaller layer',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Patterns are assumed bipolar (±1) and, for good recall, roughly uncorrelated.',
          '- Capacity is small: about 14% of N for DHN, and fewer than min(n, p) pairs for BAM.',
          '- Recall may stop in a spurious state, including the reversed pattern, rather than the intended memory.',
          '- Convergence to a stable state is guaranteed (energy argument) but not convergence to the *nearest* stored pattern.',
          '- Synchronous updating of a DHN can oscillate; asynchronous updating is needed for the guarantee.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- **Pattern recognition:** BAM maps visual patterns to class codes or labels.',
          '- **Image restoration:** a DHN removes flipped pixels from a corrupted binary image.',
          '- **Error correction:** noisy codewords are pulled back to the nearest valid codeword.',
          '- **Content-based retrieval:** a fragment of a record recovers the full record.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**1. DHN, one stored pattern.** X = (+1, −1, +1, −1). Then W = X Xᵀ − I:',
          'W = [  0 −1  1 −1 ]\n    [ −1  0 −1  1 ]\n    [  1 −1  0 −1 ]\n    [ −1  1 −1  0 ]',
          'Noisy input X(0) = (+1, −1, −1, −1): bit 3 is wrong. With θ = 0, update neurons in order:',
          'Neuron | Net input a | New state | Comment',
          '1 | 0 + 1 − 1 + 1 = +1 | +1 | unchanged',
          '2 | −1 + 0 + 1 − 1 = −1 | −1 | unchanged',
          '3 | 1 + 1 + 0 + 1 = +3 | +1 | corrected',
          '4 | −1 − 1 − 1 + 0 = −3 | −1 | unchanged',
          'The result (+1, −1, +1, −1) is the stored pattern. Energy: E(X(0)) = −½(0) = 0 and E(X(1)) = −½(12) = **−6**, a drop that confirms convergence to the minimum.',
          '**2. BAM, one stored pair.** A = (+1, −1, +1, −1), B = (+1, +1, −1). Then M = AᵀB is the 4 × 3 matrix with rows (1, 1, −1), (−1, −1, 1), (1, 1, −1), (−1, −1, 1).',
          'Forward recall from the noisy A_in = (+1, −1, +1, +1): net_B = (2, 2, −2), so B_out = (+1, +1, −1), which is B.',
          'Backward recall from the noisy B_in = (+1, −1, −1): net_A = (1, −1, 1, −1), so A_out = (+1, −1, +1, −1), which is A.',
          'The stable energy is E(A, B) = −A M Bᵀ = −(4 + 4 + 4) = **−12**.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the SC-6 simulation, choose DHN and store one 5 × 5 pattern.',
      'Flip 3 pixels, run asynchronous recall and record the number of updates and the final energy.',
      'Store a second and a third pattern; test recall with 3 and 6 flipped pixels.',
      'Add patterns beyond 0.14 N and note when recall fails or a reversed or spurious pattern appears.',
      'Switch to BAM, store the pairs, and test forward recall (A → B) and backward recall (B → A) with noisy inputs.',
      'Record the energy at the start and end of each recall.',
    ],
    references: [
      '[1] Hopfield, J. J. (1982). Neural networks and physical systems with emergent collective computational abilities. PNAS, 79(8), 2554–2558.',
      '[2] Kosko, B. (1988). Bidirectional associative memories. IEEE Transactions on Systems, Man, and Cybernetics, 18(1), 49–60.',
      '[3] Halici, U. Chapter III: Neural Networks as Associative Memory. Lecture notes, EE 543, Middle East Technical University.',
      '[4] Amit, D. J., Gutfreund, H., & Sompolinsky, H. (1985). Storing infinite numbers of patterns in a spin-glass model of neural networks. Physical Review Letters, 55(14), 1530–1533.',
    ],
    exercises: [
      {
        question: 'Why is w_ii set to 0 in the DHN?',
        answer: 'It removes self-feedback so that a neuron\'s update depends only on the others, which the energy proof requires.',
      },
      {
        question: 'About how many random patterns can a DHN with 100 neurons store?',
        answer: 'About 0.14 × 100 ≈ 14 patterns.',
      },
      {
        question: 'A BAM has n = 6 and p = 4. How many pairs can be stored reliably, as a rule of thumb?',
        answer: 'Fewer than min(6, 4) = 4, so at most 3.',
      },
      {
        question: 'If X is a stored pattern in a DHN, which other pattern is also stable?',
        answer: 'The reversed pattern −X, because the energy is unchanged by flipping every state.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is the difference between auto-associative and hetero-associative memory?',
        answer: 'Auto-associative recalls the same pattern from a noisy version; hetero-associative recalls a different, paired pattern.',
      },
      {
        question: 'Why does a DHN converge?',
        answer: 'Each asynchronous update has ΔE ≤ 0 and E is bounded below, so the state reaches a local minimum in a finite number of steps.',
      },
      {
        question: 'What are spurious states?',
        answer: 'Stable states that are not stored patterns, such as reversed patterns, mixtures of patterns and spin-glass minima.',
      },
      {
        question: 'How does BAM recall work?',
        answer: 'The input goes forward through M to the other layer, the result goes back through Mᵀ, and this repeats until the pair is stable.',
      },
      {
        question: 'How is the BAM related to the Hopfield network?',
        answer: 'It extends the single-layer auto-associative idea to two layers that store pairs, with a joint energy that also cannot increase.',
      },
    ],
  },
}
