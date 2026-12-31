import type { Level } from '@/lib/experiments'

export interface DlExperimentContent {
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

export const dlExperimentContent: Record<string, DlExperimentContent> = {
  'DL-1': {
    level: 'Intermediate',
    prerequisites: ['SC-4', 'MA-5'],
    prerequisiteLabel: 'SC-4, MA-5',
    unlockLabel: 'DL-4',
    aim: 'To compare SGD, Momentum and Adam on the same network and data and see how learning rate and batch size change speed and stability.',
    learningObjectives: [
      'Explain what the learning rate does and what goes wrong if it is too high or too low.',
      'Describe SGD, Momentum, Nesterov, AdaGrad, RMSProp and Adam in plain words.',
      'Compare the optimizers on speed and stability.',
      'Read training and validation loss curves and choose a sensible learning rate schedule.',
    ],
    theorySections: [
      {
        title: '1. The learning rate and its schedule',
        content: [
          'The learning rate η sets the size of each step downhill. Too high: the loss jumps around or diverges. Too low: progress is painfully slow and may stall on a plateau. With mini-batches the gradient is noisy, so a fixed rate never fully settles; the rate should shrink over time [1].',
          '```text\nSGD converges if  Σ ηₖ = ∞  and  Σ ηₖ² < ∞   (Robbins–Monro conditions [8])\nLinear decay:  ηₖ = (1 − s) η₀ + s η_τ,   s = k / τ,   final rate η_τ ≈ 1% of η₀\n```',
          '__FIGURE_dl1-fig1__',
        ].join('\n\n'),
      },
      {
        title: '2. Stochastic Gradient Descent (SGD)',
        content: [
          'Here SGD means mini-batch SGD (see the naming convention in SC-4). It takes a small random mini-batch, computes the average gradient g and steps against it; with a batch size of 1 it becomes pure stochastic gradient descent.',
          '```text\ng = (1/m) Σ ∇θ L(f(x⁽ⁱ⁾; θ), y⁽ⁱ⁾)\nθ ← θ − η g\n```',
          '- **Good:** cheap per step, low memory, noise can help escape saddle points.',
          '- **Bad:** zig-zags across narrow canyons and uses the same step size for every parameter.',
        ].join('\n\n'),
      },
      {
        title: '3. Momentum',
        content: [
          'Picture a ball rolling downhill. It builds up speed (velocity v) in directions where the gradient keeps pointing the same way, and cross-slope wobbles cancel out.',
          '```text\nv ← μv − η g\nθ ← θ + v\nIf gradients keep agreeing, the step size approaches η‖g‖ / (1 − μ). For μ = 0.9 that is 10× larger.\n```',
          'Typical μ is 0.5, 0.9 or 0.99. A drawback is that it can overshoot a minimum.',
        ].join('\n\n'),
      },
      {
        title: '4. Nesterov accelerated gradient',
        content: [
          'Nesterov momentum "looks ahead": it first moves by the current velocity, measures the gradient at that look-ahead point, and then corrects. It still computes one gradient per step; the gradient is just taken at a better place. This acts like an early brake before overshooting.',
          '```text\nθ̃ = θ + μv\ng = gradient at θ̃\nv ← μv − η g ;  θ ← θ + v\n```',
        ].join('\n\n'),
      },
      {
        title: '5. Adaptive methods: AdaGrad and RMSProp',
        content: [
          'These give each parameter its own step size, based on how big its past gradients were. ε is a tiny constant (about 10⁻⁸) that avoids division by zero.',
          '```text\nAdaGrad:  s ← s + g ⊙ g ;   θ ← θ − η g / (√s + ε)\nRMSProp:  s ← ρs + (1 − ρ) g ⊙ g ;  θ ← θ − η g / (√s + ε)\n```',
          '- **AdaGrad:** good for sparse features, but s only grows, so the step size shrinks towards zero and learning stops early.',
          '- **RMSProp [5]:** uses a moving average (ρ ≈ 0.9) so old gradients fade and learning continues.',
        ].join('\n\n'),
      },
      {
        title: '6. Adam and AdamW',
        content: [
          'Adam [2] combines Momentum (average of gradients, m) with RMSProp (average of squared gradients, v), plus a bias correction because both start at zero.',
          '```text\nm ← β₁m + (1 − β₁) g          v ← β₂v + (1 − β₂) g ⊙ g\nm̂ = m / (1 − β₁ᵗ)             v̂ = v / (1 − β₂ᵗ)\nθ ← θ − η m̂ / (√v̂ + ε)\nDefaults: β₁ = 0.9, β₂ = 0.999, ε = 10⁻⁸\n```',
          'Adam needs little tuning and copes with noisy or sparse gradients. **AdamW [7]** is Adam with weight decay applied directly to the weights (see DL-2), and Adam/AdamW is the usual first choice for Transformers and many deep networks.',
        ].join('\n\n'),
      },
      {
        title: '7. Comparison',
        content: [
          '| Optimizer | Uses | Step size | Strength | Weakness |\n| --- | --- | --- | --- | --- |\n| SGD | Current gradient | Same for all | Simple, low memory | Slow on canyons |\n| Momentum | Velocity | Same, boosted | Smooths zig-zag | May overshoot |\n| Nesterov | Look-ahead gradient | Same, corrected | Brakes early | Does not improve the convergence rate with noisy mini-batch gradients |\n| AdaGrad | Sum of g² | Per parameter | Sparse data | Rate decays to 0 |\n| RMSProp | Average of g² | Per parameter | Stable on changing data | No momentum |\n| Adam / AdamW | Average of g and g² | Per parameter | Fast, little tuning | Sometimes generalises worse than tuned SGD + momentum |',
          '__FIGURE_dl1-fig2__',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- The best optimizer and learning rate depend on the model and data; there is no universal winner.',
          '- Adam is fast but a well-tuned SGD with momentum can generalise better on some vision tasks.',
          '- Nesterov momentum has a faster guaranteed rate only for smooth convex problems with exact gradients; it does not improve the rate with noisy mini-batch gradients.',
          '- Adaptive methods need extra memory (one or two numbers per parameter).',
          '- Comparisons on a small browser network show behaviour, not exact results for large models.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- SGD with momentum: image classification, especially with a tuned schedule.',
          '- RMSProp: recurrent networks and changing (non-stationary) problems.',
          '- Adam / AdamW: default for Transformers and for quick experiments on new problems.',
          '- AdaGrad: linear models and text tasks with many rare features.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Start at θ = 1 with a constant gradient g = 2 and learning rate η = 0.1. Momentum uses μ = 0.9 and starts with v = 0.',
          '| Step | SGD θ | Momentum v → θ | Adam θ |\n| --- | --- | --- | --- |\n| 1 | 1 − 0.1×2 = 0.80 | v = −0.20 → θ = 0.80 | m̂ = 2, v̂ = 4, step = 0.1×2/2 = 0.1 → θ = 0.90 |\n| 2 | 0.60 | v = 0.9(−0.20) − 0.2 = −0.38 → θ = 0.42 | about 0.80 |',
          'Momentum has already moved much further after only two steps, because its steps keep growing. Adam’s first step is about the learning rate itself, no matter how big the gradient is. That is why Adam is so insensitive to the gradient scale.',
          'Tip: Theory-only topics marked with † (Nesterov, AdaGrad, RMSProp and learning-rate schedules) are covered in the theory only. The simulation compares SGD, Momentum and Adam.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the DL-1 simulation and choose a dataset.',
      'Give SGD, Momentum and Adam the same learning rate of 0.05 and run them together.',
      'Note the loss of each optimizer after 100 steps.',
      'Raise the learning rate to 0.5 and note which optimizers become unstable.',
      'Compare batch size 8 with batch size 128 for one optimizer.',
      'Study the optimizer trails on the loss surface and describe the path of each.',
    ],
    references: [
      '[1] Goodfellow et al. 2016, Deep Learning, Ch. 8',
      '[2] Kingma and Ba 2014, arXiv:1412.6980 (Adam)',
      '[3] Zhang et al. 2023, Dive into Deep Learning, Ch. 12',
      '[4] Ruder 2016, arXiv:1609.04747',
      '[5] Hinton, Srivastava and Swersky 2012, Lecture 6.5 (RMSProp), Coursera Neural Networks for Machine Learning',
      '[6] Polyak 1964; Nesterov 1983; Duchi, Hazan and Singer 2011 (AdaGrad)',
      '[7] Loshchilov and Hutter 2017, arXiv:1711.05101 (AdamW)',
      '[8] Robbins and Monro 1951, Annals of Mathematical Statistics 22(3):400–407',
    ],
    exercises: [
      {
        question: 'Start at θ = 1 with g = 2 always, η = 0.1 and μ = 0.9. What is θ after 2 momentum steps?',
        answer: 'v₁ = −0.2, v₂ = −0.38, so θ = 1 − 0.2 − 0.38 = 0.42.',
      },
      {
        question: 'For μ = 0.99, how many times larger than SGD is the terminal momentum step?',
        answer: '1 / (1 − 0.99) = 100 times.',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why does Adam need little tuning?',
        answer: 'Dividing by the root of the squared-gradient average makes its step size about η whatever the gradient scale.',
      },
      {
        question: 'How does Nesterov differ from ordinary momentum?',
        answer: 'It measures the gradient at the look-ahead position, which acts as an early brake.',
      },
      {
        question: 'Why does AdaGrad stop learning?',
        answer: 'Its sum of squared gradients only grows, so the step size shrinks towards zero.',
      },
      {
        question: 'Why decay the learning rate?',
        answer: 'Mini-batch noise never vanishes, so smaller steps are needed to settle near the minimum.',
      },
    ],
  },

  'DL-2': {
    level: 'Intermediate',
    prerequisites: ['ML-4', 'SC-4'],
    prerequisiteLabel: 'ML-4, SC-4',
    unlockLabel: 'DL-3, DL-4',
    aim: 'To observe overfitting and see how dropout, weight decay and early stopping reduce the gap between training and validation loss.',
    learningObjectives: [
      'Tell underfitting from overfitting using training and validation error.',
      'Explain the bias-variance trade-off and why a U-shaped test-error curve often appears.',
      'Explain L1, L2 (weight decay), dropout, early stopping and data augmentation.',
      'Choose the right remedy for a given loss-curve picture.',
    ],
    theorySections: [
      {
        title: '1. Underfitting and overfitting',
        content: [
          'The real aim is to do well on **new** data (generalisation), not only on training data [1]. **Underfitting:** the model is too simple and the training error stays high (a straight line fitted to a curve). **Overfitting:** the model memorises noise; training error is tiny but test error is large (a 9th-degree curve through 10 noisy points).',
          '__FIGURE_dl2-fig1__',
          '| Fit | Training error | Test error | Gap | Cause |\n| --- | --- | --- | --- | --- |\n| Underfitting | High | High | Small | Model too simple or trained too little |\n| Good fit | Low | Low | Small | Capacity matches the task |\n| Overfitting | Very low | High | Large | Too many parameters, too little data, too long training |',
          '**Capacity** is how complex a function the model can fit. Regularization limits the capacity you actually use.',
        ].join('\n\n'),
      },
      {
        title: '2. Bias and variance',
        content: [
          '```text\nExpected error = Bias² + Variance + Irreducible noise\n```',
          '- **Bias:** error from wrong assumptions (too simple), which causes underfitting.',
          '- **Variance:** error from reacting too much to the particular training set, which causes overfitting.',
          '- **Noise:** randomness in the data that no model can remove.',
          'As the model gets bigger, bias falls and variance rises, so test error often forms a U-shape with the best point in the middle. Regularization accepts a little more bias for a lot less variance. (For very large, heavily over-parameterised networks the test error can fall again after the peak, called double descent [5]; the simple U-shape is a guide, not a law.)',
          '__FIGURE_dl2-fig2__',
        ].join('\n\n'),
      },
      {
        title: '3. Causes of overfitting',
        content: [
          '- Too many parameters compared with the number of examples.',
          '- A small training set, so chance patterns look real.',
          '- Noisy labels or irrelevant features.',
          '- Training for too long.',
        ].join('\n\n'),
      },
      {
        title: '4. L2 regularization (weight decay)',
        content: [
          'Add a penalty on the squared size of the weights. Large weights make the model react wildly to small input changes, so keeping them small gives smoother boundaries. λ is the regularization strength.',
          '```text\nJ̃ = J + (λ/2) Σ wᵢ²\nUpdate:  w ← (1 − ηλ) w − η ∇J     each step shrinks w a little first\n```',
          'L2 shrinks weights towards zero but rarely to exactly zero. It matches a Gaussian prior on the weights.',
        ].join('\n\n'),
      },
      {
        title: '5. L1 regularization (Lasso) †',
        content: [
          '```text\nJ̃ = J + λ Σ |wᵢ|     gradient adds λ·sign(wᵢ)\nResult: wᵢ = sign(wᵢ*) · max(|wᵢ*| − λ/Hᵢᵢ, 0)\n```',
          'This closed form assumes the cost is approximately quadratic near its minimum with a diagonal Hessian H (the matrix of second derivatives, so Hᵢᵢ is the curvature along weight i); wᵢ* is the unregularised optimum. L1 pushes with a constant force, so small weights are driven to exactly 0. This gives a **sparse** model and works like automatic feature selection [4]. It matches a Laplace prior.',
          '__FIGURE_dl2-fig3__',
        ].join('\n\n'),
      },
      {
        title: '6. Dropout',
        content: [
          'Convention used in these notes: **q is the drop probability** (the chance that a unit is switched off), so the keep probability is 1 − q. This matches the sliders in the lab. During training, each hidden unit is dropped with probability q [2]. This stops units depending on specific neighbours (co-adaptation) and behaves like training a huge group of thinned networks that share weights.',
          '- **Training:** multiply each unit by a random 0/1 mask (0 with probability q).',
          '- **Testing:** use all units. Either scale outgoing weights by (1 − q), or use "inverted dropout" and divide the kept activations by (1 − q) during training so nothing changes at test time.',
        ].join('\n\n'),
      },
      {
        title: '7. Early stopping',
        content: [
          'Watch the validation loss while training. Training loss keeps falling, but validation loss falls, reaches a minimum and then rises. Stop when it has not improved for a set number of checks (**patience**) and go back to the best saved weights. It costs almost nothing and acts like L2: fewer steps means weights stay closer to their start.',
        ].join('\n\n'),
      },
      {
        title: '8. Data augmentation and noise †',
        content: [
          'More data is the best cure. When you cannot collect more, create new examples by label-preserving changes: flips, crops, rotations and colour shifts for images; added background noise or speed changes for audio; small random noise added to inputs.',
        ].join('\n\n'),
      },
      {
        title: '9. Weight decay and AdamW',
        content: [
          'With plain SGD, L2 and weight decay are the same thing. With Adam they are not: Adam divides the gradient by a running scale, which weakens the penalty on weights with big gradients. **AdamW [3]** applies the decay directly to the weights, separate from the adaptive step: θ ← (1 − ηλ)θ − (adaptive step). Adam/AdamW with decoupled weight decay is the standard choice today.',
        ].join('\n\n'),
      },
      {
        title: '10. Comparing the techniques',
        content: [
          '| Technique | How it works | Sparse? | Cost | Main drawback |\n| --- | --- | --- | --- | --- |\n| L1 | Penalty on absolute weights | Yes | Low | Hard with correlated features |\n| L2 | Penalty on squared weights | No | Low | Needs λ tuned |\n| Dropout | Random units off | No | Low | Needs bigger model and longer training |\n| Early stopping | Stop at best validation loss | No | Very low | Needs a validation set |\n| Augmentation | More varied data | No | Medium | Needs domain-specific changes |\n| AdamW | Decay separate from Adam | No | Low | Two rates to tune |',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Regularization lowers variance but adds some bias; too much causes underfitting.',
          '- Every method has a setting (λ, drop probability q, patience) that must be tuned on validation data, never on test data.',
          '- Dropout and strong regularization slow training and may need a larger network.',
          '- Test error is usually higher than training error, because the model was fitted to the training set. The training error measured with dropout or augmentation switched on can even be higher than the test error, since those methods make training harder.',
          '- The U-shaped curve is not universal: very over-parameterised models can show double descent, where test error falls again after the peak.',
          '- The Universal Approximation Theorem says a network can represent a function, not that training will find it or that it will generalise.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Almost every deep model uses weight decay (or AdamW) and early stopping.',
          '- Dropout in fully connected layers of vision and text models.',
          '- Data augmentation for images, speech and medical scans.',
          '- L1 for selecting useful features in wide tables with many columns.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '```text\nL2:  w = 2.0, η = 0.1, λ = 0.5  →  factor (1 − 0.05) = 0.95  →  w = 1.9 before the gradient step\nL1:  λ/H = 0.5.  If w* = 0.3 → 0 (removed).  If w* = 1.2 → 0.7 (shrunk)\nDropout (q = 0.5, inverted): h = [4, 2, 6, 8], mask [1, 0, 1, 0] → [4, 0, 6, 0] ÷ (1 − 0.5) = [8, 0, 12, 0]\n```',
          '**Early stopping with patience 2.** Validation loss over epochs 1 to 6: 0.90, 0.60, 0.50, 0.52, 0.55, 0.60. The best value is 0.50 at epoch 3. Epochs 4 and 5 do not improve, so training stops after epoch 5 and the weights from epoch 3 are restored.',
          'Tip: Theory-only topics marked with † (L1 regularization and data augmentation) are covered in the theory only; the lab controls dropout rate, weight decay, dataset size and early-stopping patience.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the DL-2 simulation, choose a large model and a small dataset with no regularisation, and train. Note the gap between training and validation loss.',
      'Raise the dropout rate (drop probability q) to 0.3 and train again.',
      'Raise the weight decay and train again.',
      'Set an early-stopping patience of 5 and note the epoch where training stops.',
      'Increase the data size and note how the gap changes.',
      'Compare all runs and decide which setting generalises best.',
    ],
    references: [
      '[1] Goodfellow et al. 2016, Deep Learning, Ch. 5, 7 and 8',
      '[2] Srivastava et al. 2014, JMLR 15(56):1929–1958 (Dropout)',
      '[3] Loshchilov and Hutter 2017, arXiv:1711.05101 (AdamW)',
      '[4] Tibshirani 1996, JRSS B 58(1):267–288 (Lasso)',
      '[5] Belkin et al. 2019, PNAS 116(32):15849–15854 (double descent)',
    ],
    exercises: [
      {
        question: 'With w = 4, η = 0.05 and λ = 0.4, what is the L2 decay factor and the weight before the gradient step?',
        answer: 'Factor = 1 − 0.05 × 0.4 = 0.98, so w = 3.92.',
      },
      {
        question: 'Inverted dropout with q = 0.2: a kept activation of 5 becomes what?',
        answer: '5 ÷ (1 − 0.2) = 6.25.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is the difference between L1 and L2?',
        answer: 'L1 penalises absolute weights and gives sparse models; L2 penalises squared weights and only shrinks them.',
      },
      {
        question: 'Why does dropout reduce overfitting?',
        answer: 'Units cannot rely on specific neighbours, and the network behaves like an ensemble of thinned networks.',
      },
      {
        question: 'Why tune on validation data and not on test data?',
        answer: 'Tuning on the test set leaks information and makes the final estimate too optimistic.',
      },
      {
        question: 'What does "patience" mean in early stopping?',
        answer: 'The number of checks without improvement allowed before training stops.',
      },
    ],
  },

  'DL-3': {
    level: 'Intermediate',
    prerequisites: ['ML-3', 'ML-5', 'SC-4', 'DL-2'],
    prerequisiteLabel: 'ML-3, ML-5, SC-4, DL-2',
    unlockLabel: 'Generative models (future extension)',
    aim: 'To train an autoencoder with a narrow bottleneck, compare its reconstructions with PCA and use reconstruction error to find unusual samples.',
    learningObjectives: [
      'Describe the encoder, bottleneck (code) and decoder of an autoencoder.',
      'Explain reconstruction loss and why the bottleneck forces useful features.',
      'Compare undercomplete, sparse, denoising and variational autoencoders.',
      'Relate a linear autoencoder to PCA and use reconstruction error to find unusual samples.',
    ],
    theorySections: [
      {
        title: '1. What an autoencoder is',
        content: [
          'An autoencoder is a neural network trained to rebuild its own input, without labels. It has two parts joined by a narrow middle: the **encoder** squeezes the input x into a short code h, and the **decoder** rebuilds an output r from h. If it simply copied everything it would learn nothing, so the design limits what can pass through.',
          '```text\nEncoder:  h = s(Wx + b)\nDecoder:  r = s(W′h + b′)\nTied weights (optional):  W′ = Wᵀ  — fewer parameters and a built-in regulariser\n```',
          '__FIGURE_dl3-fig1__',
        ].join('\n\n'),
      },
      {
        title: '2. Latent space and bottleneck',
        content: [
          'The code layer is the **latent space**. If its size d′ is smaller than the input size d, it is a **bottleneck**: the network must keep only the most important information. The code can be seen as coordinates on a low-dimensional surface (manifold) on which the data lies.',
        ].join('\n\n'),
      },
      {
        title: '3. Reconstruction loss',
        content: [
          '| Input type | Loss | Formula |\n| --- | --- | --- |\n| Real numbers | Mean squared error | ‖x − r‖² = Σ (xₖ − rₖ)² |\n| Values in 0 to 1 or bits | Cross-entropy | −Σ [ xₖ log rₖ + (1 − xₖ) log(1 − rₖ) ] |',
          'Training uses ordinary backpropagation and mini-batch gradient descent (SC-4).',
        ].join('\n\n'),
      },
      {
        title: '4. Undercomplete and overcomplete',
        content: [
          '- **Undercomplete (d′ < d):** the bottleneck forces compression. With linear layers and MSE loss it learns the same subspace as PCA. With non-linear layers it becomes a non-linear PCA that can follow curved data.',
          '- **Overcomplete (d′ ≥ d):** the network can just copy the input (identity). It needs a sparsity penalty, noise or another constraint to learn anything useful.',
          'A very powerful undercomplete network can also memorise training examples, so capacity still matters.',
        ].join('\n\n'),
      },
      {
        title: '5. Sparse autoencoder †',
        content: [
          '```text\nLoss = L(x, g(f(x))) + λ Σ |hᵢ|\n```',
          'The penalty keeps most code units near zero for any input, so each unit learns to detect one distinct feature. This lets the code be larger than the input without copying it.',
        ].join('\n\n'),
      },
      {
        title: '6. Denoising autoencoder (DAE)',
        content: [
          'Corrupt the input on purpose [4], then train the network to rebuild the **clean** original. Because input and target differ, copying cannot work.',
          '- **Masking noise:** random inputs set to zero.',
          '- **Gaussian noise:** random values added.',
          '- **Salt-and-pepper:** bits randomly flipped.',
          'The DAE learns to move damaged points back onto the shape of the real data. It is used to clean images and to pre-train deep networks.',
        ].join('\n\n'),
      },
      {
        title: '7. Variational autoencoder (VAE) †',
        content: [
          'A VAE [3] does not output one code but a **distribution** (mean μ and spread σ). A code is sampled from it, and the decoder builds data from that sample. The goal is a smooth latent space, so that new data can be generated.',
          '```text\nSampling (reparameterisation trick):  z = μ + σ ⊙ ε ,   ε ~ N(0, 1)\nELBO (to be maximised) = reconstruction term − KL( q(z|x) ‖ N(0, 1) )\nTraining loss = −ELBO = reconstruction loss + KL   (this is what the optimizer minimises)\nKL term for Gaussians:  −KL = ½ Σ (1 + log σ² − μ² − σ²)\n```',
          '**Why the reparameterisation trick is needed.** A VAE must draw a random code z from the distribution N(μ, σ²) that the encoder outputs and pass it to the decoder. Backpropagation sends the gradient back through each step with the chain rule, and that only works if every step is a function with a derivative. "Draw a random number with mean μ and spread σ" is not such a function: the draw is a chance outcome, so there is no ∂z/∂μ or ∂z/∂σ to pass back. The gradient path from the decoder to the encoder is cut at the sampling step, so the reconstruction loss could not teach the encoder anything.',
          '```text\nWithout the trick:  z ~ N(μ, σ²)  is a random draw → no ∂z/∂μ or ∂z/∂σ, so the gradient stops here\nWith the trick:     ε ~ N(0, 1)  is drawn separately (an input, no gradient needed), z = μ + σ ⊙ ε\nThen   ∂z/∂μ = 1 ,   ∂z/∂σ = ε   → the gradient reaches the encoder through μ and σ\n```',
          'The trick keeps the randomness but moves it into ε, which is treated like an extra input (such as the data). The sampling step then becomes an ordinary differentiable operation, so the gradient can flow back through μ and σ. The sample z has exactly the same distribution as before, N(μ, σ²), so the model is unchanged; only the way the gradient is computed is different. Example: μ = 0.5, σ = 2 and ε = −0.4 give z = 0.5 + 2(−0.4) = −0.3, with ∂z/∂μ = 1 and ∂z/∂σ = ε = −0.4.',
          'The KL term pulls the codes towards a standard bell curve, which fills gaps in the latent space.',
        ].join('\n\n'),
      },
      {
        title: '8. Comparison',
        content: [
          '| Property | Standard AE | Denoising AE | Variational AE |\n| --- | --- | --- | --- |\n| Input | Clean x | Corrupted x̃ | Clean x |\n| Code | One fixed vector | One fixed vector | A distribution (μ, σ) |\n| Loss | Reconstruction | Reconstruct the clean x | Reconstruction + KL |\n| Overcomplete safe? | No | Yes | Yes |\n| Can generate new data? | No (gaps in latent space) | Not designed for it | Yes: sample z, decode |',
        ].join('\n\n'),
      },
      {
        title: '9. Using the code: clusters and anomalies',
        content: [
          '**Clusters.** The code h is a short description of each sample, so grouping codes with K-Means (from ML-4) can reveal classes or structure without labels. The lab does this on the latent plot. A linear autoencoder spans the same subspace as PCA (ML-5), so the lab overlays the PCA reconstruction as a baseline; the non-linear autoencoder can do better on curved data.',
          '**Anomalies.** Train on normal data only. Normal samples are rebuilt with small error; a sample that does not fit the learned pattern is rebuilt badly. A threshold on the reconstruction error (for example the 99th percentile of the normal errors) flags the unusual samples.',
          '__FIGURE_dl3-fig2__',
        ].join('\n\n'),
      },
      {
        title: '10. Training tips',
        content: [
          'Deep autoencoders were once hard to train [2] from random weights (poor local minima, vanishing gradients). The classic fix was layer-by-layer pre-training and then fine-tuning; today good initialisation, ReLU and Adam usually work directly.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Overcomplete plain autoencoders may learn the identity and no useful features.',
          '- A plain autoencoder’s latent space has gaps, so random codes may decode to nonsense.',
          '- VAE outputs are often a little blurry because of the averaging in the loss.',
          '- A model trained on normal data may also rebuild some unusual samples well; the anomaly threshold must be chosen with care.',
          '- The reconstruction depends on the choice of bottleneck size, activation and noise level.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Compression and dimensionality reduction (non-linear alternative to PCA).',
          '- Image denoising and filling in missing parts.',
          '- Anomaly detection: normal samples rebuild well, unusual ones give high error.',
          '- Feature learning and pre-training for later classification.',
          '- Semantic hashing: short binary codes for fast search.',
          '- VAEs: generating new faces, digits and other data.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '```text\nCompression: a 28×28 digit has 784 numbers; a bottleneck of 32 keeps 784 / 32 = 24.5× fewer.\nMSE: x = [0.8, 0.2], r = [0.7, 0.3] → (0.1)² + (0.1)² = 0.02\nAnomaly rule: normal samples give about 0.02; a sample with error 0.50 is 25× larger and is flagged.\nVAE KL: μ = 0, σ = 1 → −KL = ½(1 + 0 − 0 − 1) = 0. μ = 1, σ = 1 → −KL = ½(1 + 0 − 1 − 1) = −0.5, so KL = 0.5 (a penalty for drifting from the bell curve).\n```',
          'Tip: Theory-only topics marked with † (sparse and variational autoencoders) are covered in the theory only. The lab shows bottleneck size, activation and denoising, plus K-Means on the latent space (ML-4) and PCA baseline (ML-5).',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the DL-3 simulation and choose a dataset.',
      'Set the bottleneck size to 2 with linear activation and train. Note the reconstruction error.',
      'Switch on the PCA overlay and compare its reconstruction at the same size.',
      'Switch the activation to ReLU and train again.',
      'Increase the noise level to use denoising mode and compare originals with reconstructions.',
      'Study the latent-space plot and list the samples with the highest reconstruction error.',
    ],
    references: [
      '[1] Goodfellow et al. 2016, Ch. 14',
      '[2] Hinton and Salakhutdinov 2006, Science 313(5786):504–507',
      '[3] Kingma and Welling 2013, arXiv:1312.6114 (VAE)',
      '[4] Vincent et al. 2008, ICML, pp. 1096–1103 (denoising autoencoders)',
    ],
    exercises: [
      {
        question: 'An image of 784 pixels is compressed to a code of 49 numbers. What is the compression factor?',
        answer: '784 / 49 = 16.',
      },
      {
        question: 'For a VAE with μ = 2 and σ = 1, compute −KL = ½(1 + log σ² − μ² − σ²).',
        answer: '½(1 + 0 − 4 − 1) = −2, so KL = 2.',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why must the bottleneck be narrow?',
        answer: 'A wide code can simply copy the input; a narrow one forces the network to keep only the most important information.',
      },
      {
        question: 'How is a linear autoencoder related to PCA?',
        answer: 'With linear layers and squared-error loss it learns the same subspace as PCA.',
      },
      {
        question: 'How does a denoising autoencoder avoid learning the identity?',
        answer: 'Its input is corrupted but its target is the clean original.',
      },
      {
        question: 'How can an autoencoder find anomalies?',
        answer: 'Normal samples are rebuilt well and unusual samples give a large reconstruction error.',
      },
    ],
  },

  'DL-4': {
    level: 'Advanced',
    prerequisites: ['SC-4', 'DL-1', 'DL-2', 'MA-1'],
    prerequisiteLabel: 'SC-4, DL-1, DL-2, MA-1',
    unlockLabel: 'DL-5, DL-7',
    aim: 'To see how a kernel, stride and pooling turn an image into feature maps and what each layer of a CNN detects.',
    learningObjectives: [
      'Explain why CNNs are better than fully connected networks for images.',
      'Compute a convolution, stride, padding and pooling step by hand.',
      'Describe what a feature map is and how it is produced.',
      'State what early, middle and deep layers detect.',
      'Name the main ways of visualising what a CNN has learned and their limits.',
    ],
    theorySections: [
      {
        title: '1. Why CNNs',
        content: [
          'A fully connected layer on a 1024 × 1024 colour image would need billions of weights, ignores which pixels are neighbours, and must relearn a pattern at every position. A CNN uses three ideas instead:',
          '- **Sparse connectivity:** a small kernel looks at a small patch (the receptive field).',
          '- **Parameter sharing:** the same kernel slides over the whole image, so far fewer weights.',
          '- **Translation equivariance:** if the object moves, its feature map moves by the same amount.',
        ].join('\n\n'),
      },
      {
        title: '2. One convolutional block',
        content: [
          'A block has three stages: **convolution** (filters slide over the input), **detector** (ReLU keeps positive responses) and **pooling** (summarise small areas). Several blocks are stacked, then flattened into dense layers and softmax for the final answer.',
          '```text\nZᵢ,ⱼ,ₖ = Σₗ Σₘ Σₙ V[l, (j−1)s + m, (k−1)s + n] · K[i, l, m, n] + bᵢ\nA = max(0, Z)          (ReLU)\nP = max over each pooling window of A\n```',
          'Deep learning libraries actually compute cross-correlation (the kernel is not flipped), but call it convolution.',
          '__FIGURE_dl4-fig1__',
        ].join('\n\n'),
      },
      {
        title: '3. Stride, padding and output size',
        content: [
          '```text\nW_out = floor( (W_in − K + 2P) / s ) + 1\n```',
          '| Mode | Padding P | Output width | Effect |\n| --- | --- | --- | --- |\n| Valid | 0 | W − K + 1 | Map shrinks each layer |\n| Same | (K − 1) / 2 | W | Size kept, allows very deep nets |\n| Full | K − 1 | W + K − 1 | Every pixel is visited K times |',
        ].join('\n\n'),
      },
      {
        title: '4. Feature maps and activation maps',
        content: [
          'A **feature map** is the 2D grid of numbers one filter produces. A layer with d filters gives d feature maps stacked into a 3D block. The linear result is the feature map; after ReLU (and pooling) it is the activation map. A bright spot means "the pattern this filter looks for is here".',
        ].join('\n\n'),
      },
      {
        title: '5. Pooling',
        content: [
          '- **Max pooling:** keeps the largest value in each window.',
          '- **Average pooling:** keeps the mean.',
          '- **Effect:** shrinks the map, saves computation and makes the result tolerant to small shifts (local translation invariance).',
        ].join('\n\n'),
      },
      {
        title: '6. What each layer detects',
        content: [
          '| Depth | Receptive field | Detects | Examples |\n| --- | --- | --- | --- |\n| Early layers | Small | Oriented edges, colour blobs, simple gradients | Gabor-like line filters |\n| Middle layers | Medium | Corners, curves, textures, repeating patterns | Fabric weaves, fences, text-like shapes |\n| Deep layers | Large | Object parts and whole objects | Dog faces, wheels, bird legs |',
          'The first-layer filters of a trained CNN look like the oriented-edge cells found in the mammal visual cortex (area V1), which inspired the design. This feature hierarchy is described here once; DL-5 refers back to it.',
        ].join('\n\n'),
      },
      {
        title: '7. Ways to visualise a CNN',
        content: [
          '| Method | Idea | Shows |\n| --- | --- | --- |\n| Direct feature maps | Display each layer’s maps for one image | Where each filter fires |\n| Deconvnet | Project activations back to pixels using stored max positions (switches), ReLU and transposed filters | Which pixel pattern caused an activation |\n| Activation maximisation † | Change a random image by gradient ascent until a neuron or channel fires strongly | What a unit "wants" to see |\n| Occlusion sensitivity † | Cover parts of the image with a grey square and watch the class probability | Which regions matter for the decision |\n| IFeaLiD (angular distance) | Compare each position’s feature vector with a chosen reference using angle | Where similar features appear |\n| Saliency map [6] † | Gradient of the class score with respect to the input pixels | Which pixels change the score most |\n| Grad-CAM [5] † | Weight each feature map of the last convolutional layer by the average gradient of the class score, add them up and keep the positive part | A coarse heatmap of where the network looked for a class |',
          'Plain activation maximisation gives noisy, checkerboard-like pictures. Researchers add smoothing, random jitter and colour-decorrelated Fourier parameterisation, and ask for diverse results, to make images readable.',
          '**Grad-CAM and saliency maps** are the most common ways to explain a CNN on a real image. A saliency map asks "which pixels, if changed a little, change the class score the most?" and is computed with one backward pass. Grad-CAM asks "which feature maps of the last convolutional layer mattered for this class?", weights those maps by their average gradient and overlays the result on the image as a heat map. Grad-CAM is coarser but usually easier to read, and neither method proves the network reasons like a person.',
        ].join('\n\n'),
      },
      {
        title: '8. Why it helps: diagnosing networks',
        content: [
          'Visualisation turns the black box into something you can inspect. In AlexNet, feature maps showed missing mid-range frequencies and aliasing caused by an 11×11 filter with stride 4. Changing to 7×7 with stride 2 removed the artefacts and lowered the error. In another study, one layer gave the same response to a fence and a trailer’s corrugated side, explaining a possible mix-up.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Single-neuron pictures can mislead because many neurons respond to several ideas (polysemantic) and concepts are spread across neurons.',
          '- Unconstrained optimisation produces high-frequency noise, so the result depends on the regularisers chosen.',
          '- Distances such as L1 and L2 become unreliable in high-dimensional feature spaces, so angle is used instead.',
          '- Most tools show one layer or one reference position at a time, with no complete overview of the network.',
          '- Pretrained-network activations in the lab are precomputed examples, not live training.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Understanding and explaining what a trained CNN has learned.',
          '- Debugging architecture choices (filter size, stride) and finding dead filters.',
          '- Checking whether ImageNet-trained weights suit a new field such as aerial or medical images.',
          '- Finding shortcuts, such as a network that detects background grass instead of the animal.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Edge detection by hand.** A 4×4 image whose left half is 0 and right half is 1 (every row is 0 0 1 1). Kernel [[−1, 1], [−1, 1]], stride 1, no padding.',
          '```text\nOutput size = (4 − 2 + 0) / 1 + 1 = 3 → a 3×3 feature map\nAt the edge position: −0 + 1 − 0 + 1 = 2.  Flat positions give 0 (or −1 + 1 − 1 + 1 = 0).\nFeature map (each row) = [0, 2, 0] → ReLU leaves it unchanged\n2×2 max pooling, stride 1 → [[2, 2], [2, 2]]\n```',
          '__FIGURE_dl4-fig2__',
          'The vertical edge is detected only where the dark-to-bright change occurs. **Size checks:** W = 5, K = 3, P = 1, s = 1 gives 5 (same size); with s = 2 gives (5 − 3 + 2)/2 + 1 = 3. (The pooling above uses stride 1 only to keep the numbers small; most real CNNs use 2×2 pooling with stride 2, which halves each side.)',
          'Tip: Theory-only topics marked with † (padding, occlusion sensitivity, activation maximisation, Grad-CAM and saliency maps) are covered in the theory only.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the DL-4 simulation and pick or draw an input image.',
      'Choose the edge kernel and note where the feature map is bright.',
      'Change the kernel to blur and then to a custom kernel and compare the maps.',
      'Change the stride from 1 to 2 and note the new output size.',
      'Switch pooling on and note how the map shrinks.',
      'Study the precomputed layer activations and describe what early and deep layers respond to.',
    ],
    references: [
      '[1] Goodfellow et al. 2016, Ch. 9',
      '[2] Zeiler and Fergus 2014, ECCV (Deconvnet)',
      '[3] Olah, Mordvintsev and Schubert 2017, Distill 2(11):e7',
      '[4] Zurowietz and Nattkemper 2020, Front. Artif. Intell. 3:49, doi:10.3389/frai.2020.00049 (IFeaLiD)',
      '[5] Selvaraju et al. 2017, arXiv:1610.02391 (Grad-CAM)',
      '[6] Simonyan, Vedaldi and Zisserman 2014, arXiv:1312.6034 (saliency maps)',
    ],
    exercises: [
      {
        question: 'Find the output width for W = 32, K = 5, P = 2, s = 1.',
        answer: '(32 − 5 + 4)/1 + 1 = 32.',
      },
      {
        question: 'Find the output width for W = 7, K = 3, P = 0, s = 2.',
        answer: '(7 − 3)/2 + 1 = 3.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is a feature map?',
        answer: 'The grid of responses produced by one filter, showing where its pattern appears.',
      },
      {
        question: 'Why does a CNN use weight sharing?',
        answer: 'The same kernel is used everywhere, which saves parameters and makes the response shift with the object.',
      },
      {
        question: 'What does pooling give?',
        answer: 'A smaller map and tolerance to small shifts.',
      },
      {
        question: 'What do early and deep layers detect?',
        answer: 'Early layers detect edges and colour blobs; deep layers detect object parts and objects.',
      },
    ],
  },

  'DL-5': {
    level: 'Advanced',
    prerequisites: ['DL-4'],
    prerequisiteLabel: 'DL-4',
    unlockLabel: 'DL-6, AI-6, AI-7, AI-8',
    aim: 'To train a small CNN on handwritten digits and study the learned filters, the accuracy curves and the confusion matrix.',
    learningObjectives: [
      'Explain how a CNN turns an image into class probabilities, from pixels to the final label.',
      'Describe convolution, ReLU, pooling, fully connected layers and softmax in the classification pipeline.',
      'Compute softmax probabilities and cross-entropy loss.',
      'Name the tools used to fight overfitting (dropout, augmentation, weight decay).',
      'Read accuracy, top-5 error and a confusion matrix, and say what a trained network gets wrong.',
    ],
    theorySections: [
      {
        title: '1. Image classification and the role of CNNs',
        content: [
          'Image classification means giving an image one label from a fixed list of C classes. Older systems used hand-made features (SIFT, HOG) plus a classifier such as an SVM, which needed expert design and scaled badly. A CNN learns the features and the classifier together from raw pixels (end-to-end learning).',
          '- **Feature extractor:** repeated convolution, ReLU and pooling. It turns pixels into a small, rich block of features.',
          '- **Classification head:** flatten, fully connected layers and softmax. It turns the features into class probabilities.',
        ].join('\n\n'),
      },
      {
        title: '2. The pipeline step by step',
        content: [
          '```text\nInput 224×224×3  →  Conv + ReLU (edges, colours)  →  Max pool (e.g. 224 → 112)\n→  Stacked Conv + ReLU + Pool (shapes, parts)  →  Feature block (e.g. 7×7×512)\n→  Flatten + Fully connected (4096 numbers)  →  Output logits z (C numbers)\n→  Softmax  →  probabilities p  →  Argmax  →  predicted class\n```',
          '- **Convolution:** learnable filters; sparse connections and shared weights save parameters.',
          '- **ReLU:** max(0, x); trains much faster than tanh or sigmoid (in AlexNet’s CIFAR-10 test, a ReLU network reached the same training error about 6× faster than a tanh network [2]).',
          '- **Pooling:** shrinks the map by s² for stride s and adds tolerance to small shifts.',
          '- **Fully connected layer:** z = Wh + b mixes information from the whole image.',
        ].join('\n\n'),
      },
      {
        title: '3. Hierarchy of features (see DL-4)',
        content: [
          'The feature hierarchy of a CNN (edges, then textures and corners, then object parts, then whole objects) is explained once in DL-4, section 6, and is not repeated here. In a classifier, those object-level features are what the fully connected layers turn into class scores: in the last dense layer, images of similar objects end up close together even when their pixels look very different.',
        ].join('\n\n'),
      },
      {
        title: '4. Softmax and class probabilities',
        content: [
          '```text\nP(Y = c | x) = e^(z_c) / Σⱼ e^(zⱼ)     all probabilities are > 0 and add up to 1\nPredicted class  ĉ = argmax_c P(Y = c | x)\n```',
          'Large benchmarks report **top-1 accuracy** (the single best guess is right) and **top-5** (the true class is among the five best guesses).',
          '__FIGURE_dl5-fig1__',
        ].join('\n\n'),
      },
      {
        title: '5. Cross-entropy loss',
        content: [
          '```text\nL = −Σ y_c log(p_c) = −log(p of the true class)\nBatch loss  J = −(1/N) Σᵢ Σ_c y(i,c) log p(i,c)\n```',
          'If the network gives the true class a low probability the loss is large, so the gradient pushes hard to fix it. Gradients flow back through softmax into every dense and convolutional layer (SC-4).',
          '__FIGURE_dl5-fig2__',
        ].join('\n\n'),
      },
      {
        title: '6. Training and fighting overfitting †',
        content: [
          'CNNs have millions of weights (AlexNet about 60 million, VGG-19 about 144 million). They are trained with mini-batch SGD with momentum (momentum 0.9, batch 128 or 256, learning rate lowered by 10× when validation accuracy stops improving).',
          '- **Dropout:** set hidden outputs to 0 with drop probability q = 0.5 during training (the same convention as DL-2); use all units at test time.',
          '- **Data augmentation:** random crops and flips, colour jitter, scale jitter.',
          '- **Weight decay:** an L2 penalty (for example 5×10⁻⁴).',
          '- **Initialisation:** small random values (zero-mean, std 0.01) or Glorot/He initialisation.',
        ].join('\n\n'),
      },
      {
        title: '7. Measuring performance',
        content: [
          '- **Accuracy / top-1 error:** share of images classified right or wrong.',
          '- **Top-5 error †:** true label not among the five best guesses.',
          '- **Confusion matrix:** a C × C table; row = true class, column = predicted class. The diagonal shows correct answers; big off-diagonal numbers show which classes get mixed up (for example 4 and 9).',
          '- **Per-class accuracy, mAP, mean class recall:** used for uneven classes or multi-label tasks.',
        ].join('\n\n'),
      },
      {
        title: '8. Milestone architectures',
        content: [
          '| Property | LeNet-5 [5] | AlexNet 2012 | VGG-16 / VGG-19 2014 |\n| --- | --- | --- | --- |\n| Weight layers | 5 | 8 (5 conv, 3 FC) | 16 / 19 |\n| Input | 32×32 grey | 224×224 RGB | 224×224 RGB |\n| Filters | 5×5 | 11×11 (stride 4), 5×5, 3×3 | 3×3 only |\n| Activation | Sigmoid / tanh | ReLU | ReLU |\n| Pooling | Average | Overlapping max (3×3, stride 2) | Max 2×2, stride 2 |\n| Parameters | about 60 thousand | about 60 million | about 138 / 144 million |\n| ImageNet top-5 error (single model) | n/a | about 18.2% | about 7.5% |',
          '__FIGURE_dl5-fig3__',
          'With ensembles of several models the top-5 error falls to about 15.3% for AlexNet and about 6.8% for VGG, so only single-model figures are compared in the table.',
          '**VGG idea:** replace a big filter by a stack of small 3×3 filters. Two 3×3 layers see a 5×5 area and three see 7×7, but with more ReLUs and fewer weights (27C² instead of 49C² for 7×7, about 45% fewer).',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Needs large amounts of labelled data, or pre-training plus augmentation, to avoid overfitting.',
          '- Costly in memory and computation; deep models need GPUs.',
          '- Pooling and downsampling lose exact position, which hurts tasks that need pixel-level detail.',
          '- Standard CNNs work on regular grids (images, audio); graphs and point clouds need other designs.',
          '- The live lab network is small and trained on small images, so it shows how the method works, not state-of-the-art accuracy. Top-5 error is an ImageNet (1000-class) measure; for the 10-class lab data use top-1 accuracy and the confusion matrix.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Recognising objects in photos (ImageNet, PASCAL VOC).',
          '- Medical images: scans, skin lesions, pathology slides.',
          '- Reading handwriting, zip codes and bank cheques.',
          '- Transfer learning: reuse a pretrained network’s 4096-number features with a simple classifier on a small dataset.',
          '- Backbone for later tasks: text reading (AI-6), pose estimation (AI-7) and object detection (AI-8).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Softmax and loss. Logits z = [2.0, 1.0, 0.1].',
          '```text\ne^z = [7.389, 2.718, 1.105] ,  sum = 11.212\np = [0.659, 0.242, 0.099]   (adds to 1)  →  predicted class 1\nIf class 1 is correct:  L = −ln(0.659) = 0.417\nIf class 2 is correct:  L = −ln(0.242) = 1.419   (much larger loss)\n```',
          '**Size check.** A 3×3 conv with padding 1 keeps 224×224. A 2×2 max pool with stride 2 makes it 112×112. If 90 of 100 test images are right, top-1 error is 10%.',
          'Tip: Theory-only topics marked with † (dropout, data augmentation and top-5 error) are covered in the theory only; the simulation has no such controls.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the DL-5 simulation and choose the digits dataset.',
      'Set 1 convolution layer with 8 filters, kernel 3×3, pooling on, and press Train.',
      'Watch the loss and accuracy curves and note training and validation accuracy.',
      'Add a second convolution layer and train again.',
      'Open the learned filters and the confusion matrix and note the most confused pair of digits.',
      'Draw a digit on the canvas and read the predicted probabilities.',
    ],
    references: [
      '[1] Goodfellow et al. 2016, Ch. 9',
      '[2] Krizhevsky, Sutskever and Hinton 2012, NIPS 25:1097–1105 (AlexNet)',
      '[3] LeCun, Bengio and Hinton 2015, Nature 521:436–444',
      '[4] Simonyan and Zisserman 2014, arXiv:1409.1556 (VGG)',
      '[5] LeCun, Bottou, Bengio and Haffner 1998, Proc. IEEE 86(11):2278–2324 (LeNet-5)',
    ],
    exercises: [
      {
        question: 'Logits are z = [1, 1, 2]. Find the softmax probabilities and the loss if class 3 is correct.',
        answer: 'e¹ = 2.718 (twice) and e² = 7.389, sum 12.825, so p = [0.212, 0.212, 0.576]. Loss = −ln 0.576 = 0.552.',
      },
      {
        question: 'How many parameters does a 3×3 convolution with 1 input channel and 8 filters have, with biases?',
        answer: '3 × 3 × 1 × 8 + 8 = 80.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What does softmax do?',
        answer: 'It turns raw scores into probabilities that add up to 1.',
      },
      {
        question: 'Why is cross-entropy used?',
        answer: 'It gives a large loss when the true class gets a low probability, so the gradient is strong exactly when it is needed.',
      },
      {
        question: 'What does a confusion matrix show?',
        answer: 'How often each true class is predicted as each class, so it reveals which classes get mixed up.',
      },
      {
        question: 'Why is accuracy on the training set not enough?',
        answer: 'The network can memorise training images; validation accuracy shows how it handles new images.',
      },
    ],
  },

  'DL-6': {
    level: 'Advanced',
    prerequisites: ['DL-5'],
    prerequisiteLabel: 'DL-5',
    unlockLabel: 'AI-8',
    aim: 'To compare plain, residual, Inception and Inception-ResNet blocks and see why skip connections keep gradients alive in deep networks.',
    learningObjectives: [
      'Explain how an Inception module runs several filter sizes side by side.',
      'Explain the degradation problem and how a residual (skip) connection solves it.',
      'Describe how Inception-ResNet combines both ideas, and why residual scaling is used.',
      'Compare Inception, ResNet and Inception-ResNet.',
    ],
    theorySections: [
      {
        title: '1. Two ideas, one network',
        content: [
          '**Inception** (2015) looks at the image at several scales at once while saving computation. **ResNet** (2016) makes very deep networks trainable with skip connections. Inception-ResNet (Szegedy et al., 2016) puts the two together: each Inception block is wrapped in a residual connection. The result trains much faster and reached 3.08% top-5 error on ImageNet with an ensemble of one Inception-v4 and three Inception-ResNet-v2 networks, so that figure is not an Inception-ResNet-only result.',
        ].join('\n\n'),
      },
      {
        title: '2. The Inception module',
        content: [
          'Objects appear at different sizes, so choosing one filter size is hard. An Inception module runs 1×1, 3×3 and 5×5 filters and a pooling path in parallel and joins the results along the channel axis. Doing this naively is very expensive, so **1×1 convolutions** first shrink the number of channels (bottleneck) and also add an extra non-linearity.',
          '- **Branch 1:** 1×1 conv.',
          '- **Branch 2:** 1×1 conv (reduce) → 3×3 conv.',
          '- **Branch 3:** 1×1 conv (reduce) → 5×5 conv (or two 3×3).',
          '- **Branch 4:** 3×3 max pool → 1×1 conv.',
          '- **Output:** all four are concatenated by channel.',
          'GoogLeNet (Inception-v1) has 22 layers, about 1.5 billion multiply-adds per image, and two auxiliary classifiers during training (loss weight 0.3) to help gradients reach the middle layers.',
          '__FIGURE_dl6-fig1__',
        ].join('\n\n'),
      },
      {
        title: '3. The degradation problem',
        content: [
          'Adding layers to a plain network should never hurt, because the extra layers could just copy their input (identity). In practice, deeper plain networks get **higher training error** than shallower ones. This is not overfitting (training error is high) and it is not simply vanishing gradients (batch normalisation keeps them healthy). It is an optimisation difficulty: SGD cannot easily learn an identity through several non-linear layers.',
        ].join('\n\n'),
      },
      {
        title: '4. Residual learning and skip connections',
        content: [
          'Instead of learning the target mapping H(x) directly, the block learns the **residual** F(x) = H(x) − x and adds the input back. If the best action is "do nothing", the block only has to push F towards zero, which is easy.',
          '```text\ny = F(x, {Wᵢ}) + x              identity shortcut (no extra parameters)\ny = F(x, {Wᵢ}) + Wₛ x           projection shortcut (1×1 conv when the size changes)\nGradient:  ∂E/∂x = ∂E/∂y · ( ∂F/∂x + I )\n```',
          'The identity matrix I in the gradient gives the error signal a direct highway to earlier layers, so the gradient cannot vanish through the skip path. ResNet-50 and deeper use a **bottleneck** block: 1×1 (reduce) → 3×3 → 1×1 (restore). Measured layer responses in ResNets are smaller than in plain networks, showing each block makes only a small correction.',
          '__FIGURE_dl6-fig2__',
          '__FIGURE_dl6-fig3__',
        ].join('\n\n'),
      },
      {
        title: '5. Putting them together in a block',
        content: [
          '1. The block receives x.',
          '2. Parallel Inception branches (1×1, factorised 3×3, 1×7 and 7×1) process it.',
          '3. Branch outputs are concatenated.',
          '4. A **linear 1×1 convolution** (no activation) expands the channels to match x.',
          '5. The result is added to x (the shortcut).',
          '6. A ReLU is applied: y = ReLU(x + F(x)).',
          '__FIGURE_dl6-fig4__',
        ].join('\n\n'),
      },
      {
        title: '6. Overall architecture',
        content: [
          'For a 299×299×3 input: Stem (down to 35×35) → Inception-ResNet-A blocks (35×35) → Reduction-A (to 17×17) → Inception-ResNet-B blocks (17×17, with 1×7 and 7×1 filters) → Reduction-B (to 8×8) → Inception-ResNet-C blocks (8×8, with 1×3 and 3×1 filters) → global average pool → dropout (drop probability 0.2) → softmax.',
          '| Item | Inception-ResNet-v1 | Inception-ResNet-v2 |\n| --- | --- | --- |\n| Cost similar to | Inception-v3 | Inception-v4 |\n| Stem output | 35×35×256 | 35×35×384 |\n| Blocks A / B / C | 5 / 10 / 5 | 5 / 10 / 5 |\n| Last feature size | 1792 | 2048 |',
        ].join('\n\n'),
      },
      {
        title: '7. Batch normalisation (BN)',
        content: [
          'Batch normalisation [4] keeps the numbers flowing through a layer in a steady range. For each channel it subtracts the mini-batch mean and divides by the mini-batch standard deviation, then lets the network rescale and shift the result with two learned numbers.',
          '```text\nx̂ = (x − μ_B) / √(σ_B² + ε)       μ_B, σ_B² = mean and variance over the mini-batch\ny = γ x̂ + β                        γ and β are learned\n```',
          'BN makes training more stable, allows larger learning rates and acts as a mild regulariser. At test time it uses running averages collected during training. ResNets apply BN after every convolution; Inception-ResNet applies it to the convolutions but not to the addition nodes, to save GPU memory.',
        ].join('\n\n'),
      },
      {
        title: '8. Activations and training setup',
        content: [
          'All ordinary convolutions use ReLU. The last 1×1 expansion layer is linear. Batch normalisation is used on the convolutions but **not on top of the addition nodes**, because normalising very wide maps (1792 or 2048 channels) needs too much GPU memory. Dropping it there allowed more blocks on one GPU. Training used RMSProp (decay 0.9, ε = 1.0), learning rate 0.045 decayed by 0.94 every two epochs, and averaged parameters for evaluation.',
        ].join('\n\n'),
      },
      {
        title: '9. Residual scaling',
        content: [
          'When blocks have more than about 1000 channels, training can die early: activations fall to zero and never recover, even with a warm-up. The fix is to shrink the residual branch before adding it.',
          '```text\ny = ReLU( x + κ · F(x) ) ,    κ between 0.1 and 0.3\n```',
          'Scaling never hurt accuracy and made training stable. Here κ is a fixed constant, not a learned parameter, and it is not the γ of batch normalisation.',
        ].join('\n\n'),
      },
      {
        title: '10. Results and comparison',
        content: [
          '| Model (single crop, validation) | Top-1 error | Top-5 error |\n| --- | --- | --- |\n| Inception-v3 | 21.2% | 5.6% |\n| Inception-ResNet-v1 | 21.3% | 5.5% |\n| Inception-v4 | 20.0% | 5.0% |\n| Inception-ResNet-v2 | 19.9% | 4.9% |',
          '__FIGURE_dl6-fig5__',
          'The best result in the paper, 3.08% top-5 error on the test set, came from an ensemble of one Inception-v4 and three Inception-ResNet-v2 networks with 144-crop evaluation.',
          '| Property | Inception | ResNet | Inception-ResNet |\n| --- | --- | --- | --- |\n| Main idea | Parallel multi-scale branches | Skip connections | Branches plus skip connections |\n| Combine step | Concatenate | Add | Add |\n| Learns | H(x) | F(x) = H(x) − x | F(x) = H(x) − x |\n| Stability aid | Auxiliary classifiers | Identity shortcuts | Residual scaling |\n| Complexity | High | Low to medium | High |',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Wide feature maps use a lot of GPU memory.',
          '- The paper reports that Inception-v4 was significantly slower per training step in practice, probably because of its larger number of layers. A likely further cause is that wide concatenations of many parallel branches are limited by memory access rather than by arithmetic, so step time depends on depth and layout, not only on FLOPs.',
          '- The design is complicated (stem, two reduction modules, three block types).',
          '- Residual scaling adds a setting (κ) that has to be chosen.',
          '- Pretrained outputs shown in the lab are precomputed examples of a real run, not live training.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Large-scale image classification (ImageNet).',
          '- Backbone for object detection (for example Faster R-CNN) and segmentation.',
          '- Transfer learning †: reuse a pretrained network for a new task.',
          '- General CNN-backbone knowledge that carries over to later detection topics (AI-8).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '```text\nPlain stack, gradient factor 0.5 per layer, 20 layers:  0.5²⁰ ≈ 0.000001  (gone)\nResidual stack, F′ ≈ 0.01 per layer:  (1 + 0.01)²⁰ ≈ 1.22  (still about 1)\nBottleneck saving: a plain 3×3 conv from 256 to 256 channels = 9 × 256 × 256 = 589,824 weights.\nWith 1×1 (256→64), 3×3 (64→64), 1×1 (64→256): 16,384 + 36,864 + 16,384 = 69,632 weights, about 8.5× fewer.\nResidual scaling: x = 1.0, F(x) = 4.0, κ = 0.2 → y = ReLU(1.0 + 0.8) = 1.8 instead of 5.0\n```',
          'Tip: Theory-only topics marked with † (transfer learning) are explained in the theory only. The simulation shows precomputed top-5 outputs and has no transfer-learning demo.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the DL-6 simulation and select the plain deep stack.',
      'Increase the depth and note the gradient size at the first layer.',
      'Switch to the residual stack and repeat.',
      'View the Inception block and the Inception-ResNet block and name each branch.',
      'Open the precomputed top-5 predictions of the pretrained network and note which classes it chooses.',
      'Write down why the residual stack still trains at large depth.',
    ],
    references: [
      '[1] Szegedy, Ioffe, Vanhoucke and Alemi 2016, arXiv:1602.07261',
      '[2] He et al. 2016, arXiv:1512.03385 (ResNet)',
      '[3] Szegedy et al. 2015, arXiv:1409.4842 (GoogLeNet)',
      '[4] Ioffe and Szegedy 2015, arXiv:1502.03167 (Batch Normalization)',
    ],
    exercises: [
      {
        question: 'With x = 2, F(x) = 5 and κ = 0.1, find y = ReLU(x + κF(x)).',
        answer: 'y = ReLU(2 + 0.5) = 2.5.',
      },
      {
        question: 'Compare the weights of a 3×3 convolution from 128 to 128 channels with a bottleneck of 1×1 (128→32), 3×3 (32→32), 1×1 (32→128).',
        answer: '9 × 128 × 128 = 147,456 against 4,096 + 9,216 + 4,096 = 17,408, about 8.5 times fewer.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is a skip connection?',
        answer: 'A path that adds the input of a block to its output.',
      },
      {
        question: 'Why do 1×1 convolutions appear in Inception modules?',
        answer: 'They cut the number of channels before expensive 3×3 and 5×5 filters.',
      },
      {
        question: 'What is the degradation problem?',
        answer: 'Deeper plain networks can have higher training error than shallower ones.',
      },
      {
        question: 'Why is residual scaling used?',
        answer: 'Very wide blocks can die early in training; shrinking the residual branch keeps activations stable.',
      },
    ],
  },

  'DL-7': {
    level: 'Advanced',
    prerequisites: ['MA-1', 'SC-4', 'DL-4'],
    prerequisiteLabel: 'MA-1, SC-4, DL-4',
    unlockLabel: 'Modern language and AI models',
    aim: 'To compute attention weights for a short sentence and see how query, key and value, scaling and heads shape the result.',
    learningObjectives: [
      'Explain why attention was invented and what problem it solves.',
      'Explain queries, keys and values and compute scaled dot-product attention by hand.',
      'Explain why softmax and the √d_k scaling are used.',
      'Describe self-attention, multi-head attention, cross-attention and positional encoding.',
      'Read an attention heatmap, and know why attention weights are not a full explanation.',
    ],
    theorySections: [
      {
        title: '1. Why attention is needed',
        content: [
          'Older sequence models (RNN, LSTM, GRU) read a sentence word by word and squeeze it into **one fixed-length vector**. Long sentences overload that vector, and translation quality drops sharply after about 20 to 30 words. These models are also slow to train because each step waits for the previous one, and early words fade over long distances.',
          '**Attention** lets the model look back at every input position and choose, at each output step, which ones matter. Any two positions are connected in one step (path length O(1)), and all positions can be computed in parallel.',
        ].join('\n\n'),
      },
      {
        title: '2. Basic (additive) attention',
        content: [
          'Bahdanau et al. (2014) used a bidirectional RNN to make a vector hⱼ for each input word, and built a new context vector for each output word as a weighted sum.',
          '```text\neᵢⱼ = vᵀ tanh( W sᵢ₋₁ + U hⱼ )     alignment score\nαᵢⱼ = exp(eᵢⱼ) / Σₖ exp(eᵢₖ)      attention weights, add up to 1\ncᵢ = Σⱼ αᵢⱼ hⱼ                    context vector\n```',
        ].join('\n\n'),
      },
      {
        title: '3. Query, Key and Value',
        content: [
          'Think of a search in a library. The **Query** is what you ask for, each **Key** is a label on a book, and each **Value** is the content of the book. Compare the query with all keys to get scores, turn them into weights, then take a weighted mix of the values.',
          '```text\nQ = X W_Q ,  K = X W_K ,  V = X W_V\nBase Transformer: d_model = 512;  with 8 heads, d_k = d_v = 64\n```',
        ].join('\n\n'),
      },
      {
        title: '4. Scaled dot-product attention',
        content: [
          '```text\nAttention(Q, K, V) = softmax( Q Kᵀ / √d_k ) V\n```',
          '- **Step 1:** scores = Q Kᵀ (each query dotted with each key).',
          '- **Step 2:** divide by √d_k †.',
          '- **Step 3 (optional):** add a mask: future positions get −∞ in a decoder †.',
          '- **Step 4:** softmax on every row, so each row adds to 1.',
          '- **Step 5:** multiply by V to get the weighted mix.',
          '__FIGURE_dl7-fig1__',
          '**Why divide by √d_k?** If query and key entries have mean 0 and variance 1, their dot product has variance d_k, so scores grow with dimension. Big scores push softmax towards 0 and 1, where its gradient is almost zero. Dividing by √d_k brings the variance back to 1. A softmax "temperature" works the same way: low temperature gives sharper, high gives flatter weights.',
          '__FIGURE_dl7-fig2__',
        ].join('\n\n'),
      },
      {
        title: '5. Self-attention',
        content: [
          'In self-attention, Q, K and V all come from the **same** sequence. Each word looks at every other word in its own sentence and builds a context-aware vector. Example: in "The animal didn’t cross the street because it was too tired", the word "it" attends mostly to "animal"; change "tired" to "wide" and it attends to "street".',
        ].join('\n\n'),
      },
      {
        title: '6. Multi-head attention',
        content: [
          '```text\nMultiHead(Q, K, V) = Concat(head₁, …, head_h) W_O\nheadᵢ = Attention(Q Wᵢ_Q, K Wᵢ_K, V Wᵢ_V)\n```',
          'One head would average everything together. Several heads (h = 8) each use a smaller 64-dimensional space and can follow different relations, such as the subject of a verb, a pronoun’s referent or a nearby word. The total cost is about the same as one full-size head.',
        ].join('\n\n'),
      },
      {
        title: '7. Cross-attention †',
        content: [
          'In the decoder, queries come from the target words produced so far, while keys and values come from the encoder output. This is the old translation alignment idea inside a Transformer.',
        ].join('\n\n'),
      },
      {
        title: '8. Positional encoding †',
        content: [
          'Attention has no sense of order: shuffling the words just shuffles the outputs. So a position signal is added to each word embedding.',
          '```text\nPE(pos, 2i)   = sin( pos / 10000^(2i / d_model) )\nPE(pos, 2i+1) = cos( pos / 10000^(2i / d_model) )\nInput = Embedding(word) × √d_model + PE(pos)\n```',
          'Fixed sine waves let the model work out relative distances and cope with longer sentences than it saw in training.',
          '__FIGURE_dl7-fig3__',
        ].join('\n\n'),
      },
      {
        title: '9. The Transformer stack',
        content: [
          '- **Encoder:** 6 identical layers, each with multi-head self-attention and a feed-forward network, FFN(x) = max(0, xW₁ + b₁)W₂ + b₂ (inner size 2048).',
          '- **Decoder:** 6 layers with masked self-attention, cross-attention and a feed-forward network.',
          '- **Every sub-layer:** LayerNorm(x + Sublayer(x)). A residual (skip) connection adds the input of the sub-layer to its output [5], then layer normalisation rescales the sum.',
          '- **Output:** linear layer to the vocabulary, then softmax.',
          '```text\nResidual connection:  y = x + Sublayer(x)\nLayerNorm(v) = γ ⊙ (v − mean(v)) / √(var(v) + ε) + β\n```',
          'A residual connection lets information and gradients bypass a sub-layer (the same idea as DL-6). **Layer normalisation** [6] rescales the d_model numbers of one token to mean 0 and variance 1 and then applies learned γ and β. Unlike batch normalisation (DL-6), it uses the numbers of a single token, not the whole batch, so it works for any batch size and sequence length.',
        ].join('\n\n'),
      },
      {
        title: '10. Reading attention heatmaps',
        content: [
          'An attention matrix is drawn as a heatmap: rows are the words being built, columns are the words looked at, and brighter cells mean larger weights. In translation, a bright diagonal shows word-for-word order and off-diagonal blocks show reordering. Different heads often show different jobs.',
          'Warning: **Attention weights are not explanations.** A bright cell shows where the model looked, not that the model relied on it. Studies report that attention weights often agree only weakly with gradient-based measures of feature importance [7], and different attention patterns can give the same prediction [8]. Treat a heatmap as a hint about where to look, and check any claim with an ablation or attribution method.',
        ].join('\n\n'),
      },
      {
        title: '11. Comparison of attention types',
        content: [
          '| Property | Self-attention | Cross-attention | Multi-head |\n| --- | --- | --- | --- |\n| Query from | Same sequence | Decoder | Projection of the input |\n| Key and value from | Same sequence | Encoder output | Projections of the input |\n| Purpose | Context inside one sequence | Link target to source | Several relations at once |\n| Where | Encoder and decoder | Decoder | Wraps both |',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Cost grows with the square of sequence length (an n × n score matrix), which becomes heavy for very long inputs.',
          '- No built-in order, so positional encoding is required.',
          '- Averaging values can blur fine detail; multiple heads help.',
          '- Attention weights are not explanations of a model’s decisions: high weights do not always match ablation importance.',
          '- The lab uses small embeddings, so it shows how the calculation works, not the behaviour of a large pretrained model.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Machine translation: 28.4 BLEU (English-German) and 41.8 BLEU (English-French) in the original Transformer.',
          '- Language models and chat systems, summarisation, parsing and reading comprehension.',
          '- Vision: attention over image patches to link distant parts of a picture.',
          '- The basis of modern language and AI models.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'One query Q = [1, 0] and three keys K₁ = [1, 0], K₂ = [0, 1], K₃ = [1, 1], with d_k = 2 and values V₁ = [1, 0], V₂ = [0, 1], V₃ = [2, 2].',
          '```text\nScores Q·K = [1, 0, 1]  →  divide by √2 = 1.414  →  [0.707, 0, 0.707]\nexp = [2.028, 1, 2.028] ,  sum = 5.056  →  weights = [0.401, 0.198, 0.401]  (sum = 1)\nOutput = 0.401[1, 0] + 0.198[0, 1] + 0.401[2, 2] = [1.203, 1.000]\n```',
          '__FIGURE_dl7-fig4__',
          'Keys 1 and 3 match the query equally well, so they get the same weight; key 2 gets less. The output is a mix of the values in those proportions.',
          'Tip: Theory-only topics marked with † (positional encoding, masking, √d_k scaling and cross-attention) are covered in the theory only.',
        ].join('\n\n'),
      },
    ],
    procedure: [
      'Open the DL-7 simulation and type a short sentence.',
      'Select a word as the query and read its attention weights over all words.',
      'Open the labelled precomputed example from a pretrained model, change the head and compare the heatmaps.',
      'Change the temperature and note how the weights become sharper or flatter.',
      'Check that every row of the weight matrix adds up to 1.',
      'Write down which words attend strongly to each other.',
    ],
    references: [
      '[1] Vaswani et al. 2017, arXiv:1706.03762',
      '[2] Bahdanau, Cho and Bengio 2014, arXiv:1409.0473',
      '[3] Alammar 2018, The Illustrated Transformer',
      '[4] Rush et al. 2022, The Annotated Transformer (Harvard NLP)',
      '[5] He et al. 2016, arXiv:1512.03385 (residual connections)',
      '[6] Ba, Kiros and Hinton 2016, arXiv:1607.06450 (layer normalisation)',
      '[7] Jain and Wallace 2019, NAACL-HLT, pp. 3543–3556 (Attention is not Explanation)',
      '[8] Serrano and Smith 2019, ACL (Is Attention Interpretable?)',
      '[9] Wiegreffe and Pinter 2019, EMNLP-IJCNLP, pp. 11–20 (Attention is not not Explanation)',
    ],
    exercises: [
      {
        question: 'With d_k = 4, the raw scores are [2, 0]. Find the attention weights after scaling.',
        answer: 'Scaled scores = [2, 0] / √4 = [1, 0]; weights = [e¹, e⁰] / (e¹ + e⁰) = [0.731, 0.269].',
      },
      {
        question: 'With d_model = 512 and 8 heads, what is the size of each head?',
        answer: '512 / 8 = 64.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What are the query, key and value?',
        answer: 'The query asks, the keys are labels that are matched against it, and the values are the content that is mixed by the weights.',
      },
      {
        question: 'Why divide by √d_k?',
        answer: 'Dot products grow with d_k and would push softmax into regions with almost zero gradient.',
      },
      {
        question: 'Why use several heads?',
        answer: 'Each head can follow a different relation, such as subject-verb or pronoun reference.',
      },
      {
        question: 'Why is positional encoding needed?',
        answer: 'Attention has no sense of word order on its own.',
      },
    ],
  },
}
