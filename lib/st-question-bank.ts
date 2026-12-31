import type { ExperimentQuizBank } from '@/lib/question-bank'

export const stQuestionBanks: Record<string, ExperimentQuizBank> = {
  'ST-1': {
    pre: [
      {
        question: 'A random variable is',
        options: [
          'a number assigned to the outcome of a random process',
          'a variable whose value is chosen by the experimenter',
          'the average value of a sample that was collected',
          'a fixed constant that describes a whole population',
        ],
        answer: 0,
        explanation: 'Its value is decided by chance. Correct: a number assigned to the outcome of a random process.',
      },
      {
        question: 'The probability of any event always lies between',
        options: ['1 and 10', '0 and 1', '−1 and 1', '0 and 100'],
        answer: 1,
        explanation: '0 means impossible and 1 means certain. Correct: 0 and 1.',
      },
      {
        question: 'Which of these is a discrete quantity?',
        options: [
          'Height of a student in centimetres',
          'Temperature of a room',
          'Number of calls received in an hour',
          'Waiting time for the next bus',
        ],
        answer: 2,
        explanation: 'Counts can be listed one by one. Correct: Number of calls received in an hour.',
      },
      {
        question: 'The mean of the data 2, 4 and 9 is',
        options: ['15', '5', '4', '9'],
        answer: 1,
        explanation: '15 divided by 3. Correct: 5.',
      },
      {
        question: 'The normal distribution has which shape?',
        options: [
          'Two separate peaks',
          'Steadily decreasing curve',
          'Symmetric bell shape',
          'Flat rectangular shape',
        ],
        answer: 2,
        explanation: 'It is symmetric about its mean. Correct: Symmetric bell shape.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'For a discrete random variable, P(X = k) is given by the',
        options: [
          'cumulative distribution function',
          'probability density function',
          'probability mass function',
          'sampling distribution function',
        ],
        answer: 2,
        explanation: 'The PMF gives the probability of each exact value. Correct: probability mass function.',
      },
      {
        question: 'The CDF F(x) is defined as',
        options: ['P(X ≥ x)', 'P(X > x)', 'P(X = x)', 'P(X ≤ x)'],
        answer: 3,
        explanation: 'It accumulates probability from the left. Correct: P(X ≤ x).',
      },
      {
        question: 'For a continuous variable, the probability of an interval is the',
        options: [
          'height of the PDF at the midpoint',
          'area under the PDF over the interval',
          'sum of the PDF heights at the two ends',
          'width of the interval times its midpoint',
        ],
        answer: 1,
        explanation: 'Only areas are probabilities. Correct: area under the PDF over the interval.',
      },
      {
        question: 'The two parameters of the normal distribution are',
        options: [
          'mean μ and standard deviation σ',
          'median and range of the data',
          'rate λ and waiting time t',
          'number of trials n and probability p',
        ],
        answer: 0,
        explanation: 'μ sets the centre and σ the spread. Correct: mean μ and standard deviation σ.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'About what share of a normal distribution lies within 2 standard deviations of the mean?',
        options: ['99.7%', '50.0%', '95.4%', '68.3%'],
        answer: 2,
        explanation: 'This is part of the 68.3, 95.4, 99.7 rule. Correct: 95.4%.',
      },
      {
        question: 'The memoryless property of the exponential distribution states that',
        options: [
          'P(X = s + t) = P(X = s) × P(X = t)',
          'P(X > s + t) = P(X > s) + P(X > t)',
          'P(X > s + t | X > s) = P(X > t)',
          'P(X > t | X > s) = P(X > s)',
        ],
        answer: 2,
        explanation: 'Time already waited does not change the remaining wait. Correct: P(X > s + t | X > s) = P(X > t).',
      },
      {
        question: 'A binomial with large n and small p is well approximated by a',
        options: [
          'Poisson with λ = n/p',
          'Poisson with λ = np',
          'Exponential with rate np',
          'Normal with mean p and variance n',
        ],
        answer: 1,
        explanation: 'This is the limit with np held at λ. Correct: Poisson with λ = np.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'P(X = 3) for Binomial(6, 0.5) is',
        options: ['0.2344', '0.1563', '0.3125', '0.5000'],
        answer: 2,
        explanation: 'C(6, 3) × 0.5⁶ = 20/64. Correct: 0.3125.',
      },
      {
        question: 'P(X = 0) for Poisson(λ = 2) is about',
        options: ['0.135', '0.500', '0.271', '0.368'],
        answer: 0,
        explanation: 'The value is e⁻². Correct: 0.135.',
      },
      {
        question: 'For Exponential(λ = 0.25), P(X > 4) is about',
        options: ['0.632', '0.135', '0.368', '0.250'],
        answer: 2,
        explanation: 'e^(−0.25 × 4) = e⁻¹. Correct: 0.368.',
      },
    ],
  },

  'ST-2': {
    pre: [
      {
        question: 'A sample is',
        options: [
          'the part of the population actually measured',
          'every item that we want to learn about',
          'the fixed true value of the population',
          'the theoretical curve of all outcomes',
        ],
        answer: 0,
        explanation: 'It is a subset of the population. Correct: the part of the population actually measured.',
      },
      {
        question: 'A number that describes the whole population is called a',
        options: ['sample', 'parameter', 'residual', 'statistic'],
        answer: 1,
        explanation: 'A statistic describes a sample. Correct: parameter.',
      },
      {
        question: 'The sample mean is denoted by',
        options: ['μ', 'σ', 'λ', 'X̄'],
        answer: 3,
        explanation: 'μ is the population mean. Correct: X̄.',
      },
      {
        question: 'The square root of 36 is used in σ/√n when',
        options: ['n = 6', 'n = 36', 'n = 18', 'n = 1296'],
        answer: 1,
        explanation: '√36 = 6 where n is the sample size. Correct: n = 36.',
      },
      {
        question: 'Standard deviation measures the',
        options: [
          'number of values in the data',
          'middle value of the sorted data',
          'spread of values around the mean',
          'most frequent value in the data',
        ],
        answer: 2,
        explanation: 'It is a measure of spread. Correct: spread of values around the mean.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'The sampling distribution of the mean is the distribution of',
        options: [
          'population means over many years',
          'individual values in the population',
          'sample means over repeated samples',
          'values inside one single sample',
        ],
        answer: 2,
        explanation: 'Each repeated sample contributes one mean. Correct: sample means over repeated samples.',
      },
      {
        question: 'The standard error of the mean is',
        options: ['σ/n', 'σ²/√n', 'σ/√n', 'σ × √n'],
        answer: 2,
        explanation: 'It is the standard deviation of X̄. Correct: σ/√n.',
      },
      {
        question: 'E[X̄] is equal to',
        options: ['μ/√n', 'μ/n', 'nμ', 'μ'],
        answer: 3,
        explanation: 'The sample mean is centred on the population mean. Correct: μ.',
      },
      {
        question: 'According to the CLT, the sample mean becomes approximately',
        options: ['uniform', 'Poisson', 'exponential', 'normal'],
        answer: 3,
        explanation: 'This holds for large n with finite variance. Correct: normal.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'The skewness of X̄ equals the population skewness divided by',
        options: ['n', '√n', 'σ', 'n²'],
        answer: 1,
        explanation: 'Skewness fades as 1/√n. Correct: √n.',
      },
      {
        question: 'A larger sample size changes the',
        options: [
          'true value of the population mean',
          'shape of the population itself',
          'spread of the sampling distribution',
          'variance of the population',
        ],
        answer: 2,
        explanation: 'The population does not change. Correct: spread of the sampling distribution.',
      },
      {
        question: 'Why does a skewed population need larger n than a symmetric one?',
        options: [
          'The CLT applies to symmetric data only',
          'Skewness of X̄ starts high and fades slowly',
          'Its mean cannot be estimated from samples',
          'Its variance grows as the sample grows',
        ],
        answer: 1,
        explanation: 'Skewness of X̄ is the population skewness over √n. Correct: Skewness of X̄ starts high and fades slowly.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'For σ = 1 and n = 30, the standard error is about',
        options: ['0.183', '0.548', '0.091', '0.033'],
        answer: 0,
        explanation: '1/√30. Correct: 0.183.',
      },
      {
        question: 'σ = 12 and n = 64. The standard error is',
        options: ['0.19', '3.00', '12.00', '1.50'],
        answer: 3,
        explanation: '12/8. Correct: 1.50.',
      },
      {
        question: 'The population skewness is 2 and n = 100. The skewness of X̄ is',
        options: ['0.20', '0.02', '1.41', '2.00'],
        answer: 0,
        explanation: '2/√100. Correct: 0.20.',
      },
    ],
  },

  'ST-3': {
    pre: [
      {
        question: 'A hypothesis in statistics is',
        options: [
          'a method used to collect random samples',
          'a claim about a population that data can test',
          'a number calculated from one single sample',
          'a graph showing how the data is spread',
        ],
        answer: 1,
        explanation: 'Data can support or contradict it. Correct: a claim about a population that data can test.',
      },
      {
        question: 'The null hypothesis usually states that',
        options: [
          'there is no effect or difference',
          'the sample is larger than needed',
          'the effect is large and important',
          'the alternative has been proven',
        ],
        answer: 0,
        explanation: 'It is the nothing-is-going-on claim. Correct: there is no effect or difference.',
      },
      {
        question: 'A probability of 0.05 means about',
        options: ['1 time in 20', '1 time in 50', '1 time in 5', '1 time in 2'],
        answer: 0,
        explanation: '0.05 = 1/20. Correct: 1 time in 20.',
      },
      {
        question: 'The difference between two group means is zero when the',
        options: [
          'groups are normal',
          'variances are small',
          'means are equal',
          'samples are large',
        ],
        answer: 2,
        explanation: 'Zero difference means equal means. Correct: means are equal.',
      },
      {
        question: 'Before testing a claim we usually',
        options: [
          'measure the whole population',
          'decide the result we want',
          'collect a sample of data',
          'delete the unusual values',
        ],
        answer: 2,
        explanation: 'Inference uses samples. Correct: collect a sample of data.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'A Type I error is',
        options: [
          'rejecting H₀ when it is false',
          'accepting H₁ when it is true',
          'rejecting H₀ when it is true',
          'keeping H₀ when it is false',
        ],
        answer: 2,
        explanation: 'It is a false alarm. Correct: rejecting H₀ when it is true.',
      },
      {
        question: 'A Type II error is',
        options: [
          'not rejecting H₀ when it is true',
          'not rejecting H₀ when it is false',
          'rejecting H₀ when it is true',
          'rejecting H₁ when it is false',
        ],
        answer: 1,
        explanation: 'It is a missed effect. Correct: not rejecting H₀ when it is false.',
      },
      {
        question: 'The probability of a Type I error is denoted by',
        options: ['α', 'σ', 'β', 'δ'],
        answer: 0,
        explanation: 'α is the significance level. Correct: α.',
      },
      {
        question: 'Power equals',
        options: ['1 − α', 'α + β', 'β/α', '1 − β'],
        answer: 3,
        explanation: 'It is the chance of detecting a real effect. Correct: 1 − β.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'A p-value is the',
        options: [
          'chance that H₁ is true given the data',
          'size of the effect found in the study',
          'chance that H₀ is true given the data',
          'chance of data this extreme if H₀ is true',
        ],
        answer: 3,
        explanation: 'It assumes H₀ and the model. Correct: chance of data this extreme if H₀ is true.',
      },
      {
        question: 'Keeping other things fixed, lowering α',
        options: [
          'decreases β and raises power',
          'increases the effect size',
          'increases β and reduces power',
          'leaves both β and power unchanged',
        ],
        answer: 2,
        explanation: 'A stricter cut-off is harder to cross. Correct: increases β and reduces power.',
      },
      {
        question: 'Which change increases power?',
        options: [
          'Smaller true effect size',
          'Larger variability σ',
          'Larger sample size per group',
          'Smaller significance level',
        ],
        answer: 2,
        explanation: 'Larger n narrows the curves. Correct: Larger sample size per group.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'For d = 0.5 and n = 64 per group, δ = d√(n/2) is',
        options: ['4.000', '2.828', '5.657', '1.414'],
        answer: 1,
        explanation: '0.5 × √32. Correct: 2.828.',
      },
      {
        question: 'For d = 0.5, n = 64 and two-sided α = 0.05, the power is about',
        options: ['0.81', '0.19', '0.95', '0.50'],
        answer: 0,
        explanation: 'Φ(2.828 − 1.96) is about 0.807. Correct: 0.81.',
      },
      {
        question: 'The sample size per group for 80% power with d = 0.5 is',
        options: ['128', '25', '63', '32'],
        answer: 2,
        explanation: '62.8 rounded up. Correct: 63.',
      },
    ],
  },

  'ST-4': {
    pre: [
      {
        question: 'Resampling means',
        options: [
          'collecting a fresh sample from the field',
          'reusing the observed data many times',
          'removing outliers from the sample',
          'measuring the entire population once',
        ],
        answer: 1,
        explanation: 'The computer reuses the data we have. Correct: reusing the observed data many times.',
      },
      {
        question: 'Sampling with replacement means a drawn item',
        options: [
          'must be drawn twice',
          'is removed for ever',
          'cannot be drawn again',
          'can be drawn again',
        ],
        answer: 3,
        explanation: 'It goes back before the next draw. Correct: can be drawn again.',
      },
      {
        question: 'The median is the',
        options: [
          'gap between largest and smallest',
          'sum of values divided by count',
          'most repeated value in the data',
          'middle value of the sorted data',
        ],
        answer: 3,
        explanation: 'Half lie below and half above. Correct: middle value of the sorted data.',
      },
      {
        question: 'A confidence interval gives',
        options: [
          'the chance that the data are wrong',
          'the number of samples that are needed',
          'a range of plausible parameter values',
          'the single exact value of a parameter',
        ],
        answer: 2,
        explanation: 'It expresses uncertainty. Correct: a range of plausible parameter values.',
      },
      {
        question: 'The 2.5th and 97.5th percentiles enclose the central',
        options: ['97.5% of values', '90% of values', '95% of values', '2.5% of values'],
        answer: 2,
        explanation: '2.5% is cut from each tail. Correct: 95% of values.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'The bootstrap draws new samples',
        options: [
          'with replacement from the observed data',
          'without replacement from the data',
          'from a fitted normal curve only',
          'directly from the whole population',
        ],
        answer: 0,
        explanation: 'The data stand in for the population. Correct: with replacement from the observed data.',
      },
      {
        question: 'The permutation test works by shuffling the',
        options: [
          'sample size',
          'group labels',
          'data values\' units',
          'significance level',
        ],
        answer: 1,
        explanation: 'Labels are exchangeable under H₀. Correct: group labels.',
      },
      {
        question: 'The bootstrap method was introduced by',
        options: ['Cohen', 'Efron', 'Fisher', 'Shewhart'],
        answer: 1,
        explanation: 'Efron 1979. Correct: Efron.',
      },
      {
        question: 'The main output of the bootstrap is a',
        options: [
          'posterior distribution of belief',
          'p-value for no group difference',
          'confidence interval or standard error',
          'control limit for a process',
        ],
        answer: 2,
        explanation: 'It measures uncertainty. Correct: confidence interval or standard error.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'Why is (b + 1)/(m + 1) used with random shuffles?',
        options: [
          'It avoids reporting a p-value of zero',
          'It removes the need to shuffle labels',
          'It makes the p-value as small as possible',
          'It turns the p-value into an interval',
        ],
        answer: 0,
        explanation: 'The observed arrangement is counted too. Correct: It avoids reporting a p-value of zero.',
      },
      {
        question: 'For which statistic does the bootstrap work poorly?',
        options: [
          'Difference of means',
          'Sample mean',
          'Sample median of a large sample',
          'Sample maximum',
        ],
        answer: 3,
        explanation: 'It is driven by extremes. Correct: Sample maximum.',
      },
      {
        question: 'Increasing the number of resamples B',
        options: [
          'removes sampling uncertainty',
          'reduces simulation noise only',
          'makes the data normal',
          'adds new information to the data',
        ],
        answer: 1,
        explanation: 'Uncertainty from the original data remains. Correct: reduces simulation noise only.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'The number of ways to split 10 values into two groups of 5 is',
        options: ['3628800', '252', '120', '25'],
        answer: 1,
        explanation: 'C(10, 5). Correct: 252.',
      },
      {
        question: '4 of 252 splits are as extreme as observed. The exact p-value is about',
        options: ['0.040', '0.016', '0.063', '0.004'],
        answer: 1,
        explanation: '4/252. Correct: 0.016.',
      },
      {
        question: 'Group A is 12, 15, 14, 10, 13 and group B is 16, 18, 15, 17, 19. The difference of means (B − A) is',
        options: ['5.0', '4.2', '3.8', '21.0'],
        answer: 1,
        explanation: '17.0 − 12.8. Correct: 4.2.',
      },
    ],
  },

  'ST-5': {
    pre: [
      {
        question: 'The prior represents',
        options: [
          'the error in the measurements',
          'belief after seeing the new data',
          'the data that were just observed',
          'belief before seeing the new data',
        ],
        answer: 3,
        explanation: 'It is stated before the data. Correct: belief before seeing the new data.',
      },
      {
        question: 'A coin\'s probability of heads must lie between',
        options: ['1 and 100', '0 and 2', '−1 and 1', '0 and 1'],
        answer: 3,
        explanation: 'It is a probability. Correct: 0 and 1.',
      },
      {
        question: 'The posterior represents',
        options: [
          'updated belief after combining prior and data',
          'belief that ignores all of the observed data',
          'the fixed true value of the parameter',
          'the number of flips that were carried out',
        ],
        answer: 0,
        explanation: 'It merges prior and evidence. Correct: updated belief after combining prior and data.',
      },
      {
        question: 'In 10 flips with 7 heads, the sample proportion of heads is',
        options: ['0.5', '0.3', '0.7', '7.0'],
        answer: 2,
        explanation: '7/10. Correct: 0.7.',
      },
      {
        question: 'A fair coin has probability of heads equal to',
        options: ['0.5', '0.25', '0', '1'],
        answer: 0,
        explanation: 'Both outcomes are equally likely. Correct: 0.5.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'Bayes\' rule says the posterior is proportional to',
        options: [
          'likelihood × prior',
          'likelihood + prior',
          'likelihood ÷ prior',
          'prior − likelihood',
        ],
        answer: 0,
        explanation: 'posterior ∝ likelihood × prior. Correct: likelihood × prior.',
      },
      {
        question: 'The likelihood describes',
        options: [
          'how well each parameter value explains the data',
          'the chance that the chosen prior is correct',
          'the range that holds the central 95%',
          'what was believed before any data were seen',
        ],
        answer: 0,
        explanation: 'It links parameter values to data. Correct: how well each parameter value explains the data.',
      },
      {
        question: 'The distribution commonly used as a prior for a probability is',
        options: ['Exponential', 'Binomial', 'Beta', 'Poisson'],
        answer: 2,
        explanation: 'It lives on 0 to 1. Correct: Beta.',
      },
      {
        question: 'Beta(1, 1) is',
        options: [
          'skewed towards 0',
          'peaked at 0.5',
          'peaked at 1',
          'flat over 0 to 1',
        ],
        answer: 3,
        explanation: 'All values are equally believable. Correct: flat over 0 to 1.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'How does a credible interval differ from a confidence interval?',
        options: [
          'It describes only the long-run method behaviour',
          'It is a probability statement about the parameter',
          'It does not depend on any prior assumption',
          'It is always wider for the same data set',
        ],
        answer: 1,
        explanation: 'A confidence interval refers to the method. Correct: It is a probability statement about the parameter.',
      },
      {
        question: 'With little data, a strong prior',
        options: [
          'has no effect at all',
          'dominates the posterior',
          'makes the posterior flat',
          'is replaced by the likelihood',
        ],
        answer: 1,
        explanation: 'The data cannot yet outweigh it. Correct: dominates the posterior.',
      },
      {
        question: 'As data accumulate, posteriors from different priors',
        options: [
          'move further apart',
          'stay exactly as they were',
          'become similar',
          'become flat',
        ],
        answer: 2,
        explanation: 'The likelihood takes over. Correct: become similar.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'Prior Beta(1, 1), 7 heads and 3 tails. The posterior is',
        options: ['Beta(8, 4)', 'Beta(8, 11)', 'Beta(7, 3)', 'Beta(4, 8)'],
        answer: 0,
        explanation: '(1 + 7, 1 + 3). Correct: Beta(8, 4).',
      },
      {
        question: 'The mean of a Beta(8, 4) posterior is about',
        options: ['0.500', '0.667', '0.333', '0.700'],
        answer: 1,
        explanation: '8/12. Correct: 0.667.',
      },
      {
        question: 'Prior Beta(20, 20), 7 heads and 3 tails. The posterior is',
        options: ['Beta(27, 30)', 'Beta(23, 27)', 'Beta(27, 23)', 'Beta(140, 60)'],
        answer: 2,
        explanation: '(20 + 7, 20 + 3). Correct: Beta(27, 23).',
      },
    ],
  },

  'ST-6': {
    pre: [
      {
        question: 'Every process shows',
        options: [
          'only rising values',
          'zero variation',
          'only special causes',
          'some variation',
        ],
        answer: 3,
        explanation: 'No process is perfectly constant. Correct: some variation.',
      },
      {
        question: 'The range of the values 49, 50 and 53 is',
        options: ['4', '53', '50.7', '3'],
        answer: 0,
        explanation: '53 − 49. Correct: 4.',
      },
      {
        question: 'A control chart plots a statistic against',
        options: ['the p-value', 'population size', 'time order', 'its own square'],
        answer: 2,
        explanation: 'It monitors a process over time. Correct: time order.',
      },
      {
        question: 'A subgroup is',
        options: [
          'a single extreme value that was removed',
          'the list of all the control limits used',
          'a small batch of items measured together',
          'the whole output of a factory in a year',
        ],
        answer: 2,
        explanation: 'One chart point summarises it. Correct: a small batch of items measured together.',
      },
      {
        question: 'UCL stands for',
        options: [
          'uniform chart line',
          'upper control limit',
          'unit count level',
          'upper centre length',
        ],
        answer: 1,
        explanation: 'It is the upper boundary. Correct: upper control limit.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'Common-cause variation is',
        options: [
          'a sudden tool breakage',
          'a specific fixable fault',
          'ordinary and ever present',
          'an error in the chart',
        ],
        answer: 2,
        explanation: 'It is routine and predictable. Correct: ordinary and ever present.',
      },
      {
        question: 'A special cause is',
        options: [
          'the centre line drawn on the control chart',
          'the number of items in each subgroup',
          'a specific disturbance that can be found',
          'the normal background noise of a process',
        ],
        answer: 2,
        explanation: 'It needs action. Correct: a specific disturbance that can be found.',
      },
      {
        question: 'The X-bar chart tracks',
        options: [
          'individual defects',
          'subgroup means',
          'subgroup ranges',
          'standard errors',
        ],
        answer: 1,
        explanation: 'It monitors the level. Correct: subgroup means.',
      },
      {
        question: 'The R chart tracks',
        options: [
          'centre lines',
          'subgroup ranges',
          'run lengths',
          'subgroup means',
        ],
        answer: 1,
        explanation: 'It monitors spread. Correct: subgroup ranges.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'In Phase I we',
        options: [
          'change the process mean on purpose',
          'set limits from stable past data',
          'remove every subgroup over the mean',
          'monitor new data against limits',
        ],
        answer: 1,
        explanation: 'Phase II does the monitoring. Correct: set limits from stable past data.',
      },
      {
        question: 'Widening the control limits gives',
        options: [
          'fewer false alarms and faster detection',
          'more false alarms and faster detection',
          'more false alarms and slower detection',
          'fewer false alarms and slower detection',
        ],
        answer: 3,
        explanation: 'It is a trade-off: fewer false alarms and slower detection.',
      },
      {
        question: 'A larger subgroup size n',
        options: [
          'hides every special cause',
          'raises the standard error',
          'widens the X-bar limits',
          'detects mean shifts faster',
        ],
        answer: 3,
        explanation: 'σ/√n becomes smaller. Correct: detects mean shifts faster.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'μ₀ = 50, σ = 2, n = 5. The limits are about',
        options: [
          '47.32 and 52.68',
          '48.21 and 51.79',
          '49.11 and 50.89',
          '44.00 and 56.00',
        ],
        answer: 0,
        explanation: '50 ± 3 × 0.894. Correct: 47.32 and 52.68.',
      },
      {
        question: 'μ₀ = 100, σ = 6, n = 9. The limits are',
        options: ['96 and 104', '82 and 118', '98 and 102', '94 and 106'],
        answer: 3,
        explanation: 'SE = 2. Correct: 94 and 106.',
      },
      {
        question: 'R̄ = 4 and n = 5, D₄ = 2.114. The R chart UCL is about',
        options: ['9.31', '1.89', '8.46', '6.11'],
        answer: 2,
        explanation: '2.114 × 4. Correct: 8.46.',
      },
    ],
  },

  'ST-7': {
    pre: [
      {
        question: 'In an experiment, a factor is',
        options: [
          'the random noise in a result',
          'the measured outcome of a run',
          'something deliberately varied',
          'the number of repeated runs',
        ],
        answer: 2,
        explanation: 'For example, temperature. Correct: something deliberately varied.',
      },
      {
        question: 'The settings tried for a factor are called its',
        options: ['responses', 'levels', 'residuals', 'effects'],
        answer: 1,
        explanation: 'For example, low and high. Correct: levels.',
      },
      {
        question: 'The response is',
        options: [
          'the setting that is chosen',
          'the name of the factor',
          'the outcome that is measured',
          'the order of the runs',
        ],
        answer: 2,
        explanation: 'For example, cake height. Correct: the outcome that is measured.',
      },
      {
        question: 'Randomisation means',
        options: [
          'choosing the order that gives best results',
          'running all the low levels before the high',
          'repeating one run until the result is stable',
          'using chance to assign treatments or order',
        ],
        answer: 3,
        explanation: 'It guards against hidden bias. Correct: using chance to assign treatments or order.',
      },
      {
        question: 'The mean of 30 and 45 is',
        options: ['37.5', '35.0', '15.0', '75.0'],
        answer: 0,
        explanation: '75/2. Correct: 37.5.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'A 2² factorial design has how many level combinations?',
        options: ['4', '2', '8', '16'],
        answer: 0,
        explanation: '2 × 2. Correct: 4.',
      },
      {
        question: 'The ideas of randomisation, replication and factorial layout were developed by',
        options: ['Efron', 'Shewhart', 'Fisher', 'Cohen'],
        answer: 2,
        explanation: 'Fisher 1935. Correct: Fisher.',
      },
      {
        question: 'In a 2ᵏ design the low and high levels are coded as',
        options: ['−1 and +1', '1 and 2', '0 and 100', '−2 and +2'],
        answer: 0,
        explanation: 'This is the standard coding. Correct: −1 and +1.',
      },
      {
        question: 'OFAT stands for',
        options: [
          'only factorial trials',
          'one final average test',
          'one factor at a time',
          'outcome of all tests',
        ],
        answer: 2,
        explanation: 'Factors are varied singly. Correct: one factor at a time.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'Why does OFAT fail to detect interactions?',
        options: [
          'It measures several responses at once',
          'It never runs some combinations of levels',
          'It randomises the order of every run',
          'It always uses too many runs per factor',
        ],
        answer: 1,
        explanation: 'For example, both factors high. Correct: It never runs some combinations of levels.',
      },
      {
        question: 'Compared with OFAT, designed experiments give',
        options: [
          'less information from the same number of runs',
          'results only when there is just one factor',
          'the same information but with many more runs',
          'more precise effects for the resources used',
        ],
        answer: 3,
        explanation: 'Czitrom makes this point. Correct: more precise effects for the resources used.',
      },
      {
        question: 'Parallel lines on an interaction plot indicate',
        options: [
          'a strong interaction',
          'a failed design',
          'no main effects',
          'no interaction',
        ],
        answer: 3,
        explanation: 'The effect of A is the same at each B. Correct: no interaction.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'A half-fraction of a 2⁵ design needs',
        options: ['10 runs', '16 runs', '32 runs', '8 runs'],
        answer: 1,
        explanation: '2⁴. Correct: 16 runs.',
      },
      {
        question: '(1) = 20, a = 30, b = 25, ab = 45. The main effect of A is',
        options: ['15', '5', '10', '30'],
        answer: 0,
        explanation: '(30 + 45 − 20 − 25)/2. Correct: 15.',
      },
      {
        question: '(1) = 20, a = 30, b = 25, ab = 45. The main effect of B is',
        options: ['5', '15', '10', '20'],
        answer: 2,
        explanation: '(25 + 45 − 20 − 30)/2. Correct: 10.',
      },
    ],
  },

  'ST-8': {
    pre: [
      {
        question: 'A time series is',
        options: [
          'observations ordered in time',
          'a random sample with no order',
          'a set of shuffled group labels',
          'a list of population parameters',
        ],
        answer: 0,
        explanation: 'Order matters. Correct: observations ordered in time.',
      },
      {
        question: 'A long-term upward movement in a series is called',
        options: ['lag', 'remainder', 'seasonality', 'trend'],
        answer: 3,
        explanation: 'It is the T component. Correct: trend.',
      },
      {
        question: 'A pattern that repeats every 12 months is',
        options: ['random noise', 'an interaction', 'seasonal', 'a trend'],
        answer: 2,
        explanation: 'It has a fixed period. Correct: seasonal.',
      },
      {
        question: 'A forecast is',
        options: [
          'the average of all errors',
          'an estimate of a future value',
          'a record of a past value',
          'the range of the data',
        ],
        answer: 1,
        explanation: 'It looks ahead. Correct: an estimate of a future value.',
      },
      {
        question: 'In a time series, neighbouring observations are usually',
        options: ['unrelated to time', 'identical', 'independent', 'dependent'],
        answer: 3,
        explanation: 'This breaks the earlier assumption. Correct: dependent.',
      },
    ],
    post: [
      // 4 Easy (Section A: 1–4)
      {
        question: 'The additive decomposition model is',
        options: [
          'yₜ = (Tₜ + Sₜ) × Rₜ',
          'yₜ = Tₜ × Sₜ × Rₜ',
          'yₜ = Tₜ − Sₜ ÷ Rₜ',
          'yₜ = Tₜ + Sₜ + Rₜ',
        ],
        answer: 3,
        explanation: 'Components are added. Correct: yₜ = Tₜ + Sₜ + Rₜ.',
      },
      {
        question: 'In the decomposition, Rₜ is the',
        options: [
          'rate of the trend',
          'remainder or noise',
          'range of the season',
          'rank of the value',
        ],
        answer: 1,
        explanation: 'It is what is left over. Correct: remainder or noise.',
      },
      {
        question: 'First differencing is defined as',
        options: ['yₜ + yₜ₋₁', 'yₜ / yₜ₋₁', 'yₜ − ȳ', 'yₜ − yₜ₋₁'],
        answer: 3,
        explanation: 'It takes successive changes. Correct: yₜ − yₜ₋₁.',
      },
      {
        question: 'A weakly stationary series has',
        options: [
          'constant mean and variance',
          'a steadily rising mean',
          'a fixed seasonal trend',
          'a growing variance',
        ],
        answer: 0,
        explanation: 'Autocovariance depends only on lag. Correct: constant mean and variance.',
      },
      // 3 Medium (Section B: 11–13)
      {
        question: 'A very slowly decaying ACF suggests',
        options: [
          'a non-stationary series',
          'pure random noise',
          'an MA(1) process',
          'a stationary constant',
        ],
        answer: 0,
        explanation: 'Differencing is likely needed. Correct: a non-stationary series.',
      },
      {
        question: 'The Dickey-Fuller null hypothesis is that',
        options: [
          'a unit root is present',
          'the series is stationary',
          'there is no noise term',
          'the season is constant',
        ],
        answer: 0,
        explanation: 'A small p-value supports stationarity. Correct: a unit root is present.',
      },
      {
        question: 'A random walk yₜ = yₜ₋₁ + εₜ is',
        options: [
          'stationary with non-stationary differences',
          'non-stationary with stationary differences',
          'stationary both before and after differencing',
          'non-stationary however often it is differenced',
        ],
        answer: 1,
        explanation: 'The first difference is the noise. Correct: non-stationary with stationary differences.',
      },
      // 3 Difficult (Section C: 21–23)
      {
        question: 'AR(1) with φ = 0.8, y_T = 10. The 3-step forecast is',
        options: ['5.12', '4.10', '6.40', '2.40'],
        answer: 0,
        explanation: '0.8³ × 10. Correct: 5.12.',
      },
      {
        question: 'AR(1) with φ = 0.6, y_T = 20. The 2-step forecast is',
        options: ['4.32', '7.2', '24.0', '12.0'],
        answer: 1,
        explanation: '0.6² × 20. Correct: 7.2.',
      },
      {
        question: 'For the series 5, 8, 12, 17, the first differences are',
        options: ['5, 8, 12', '1.6, 1.5, 1.4', '13, 20, 29', '3, 4, 5'],
        answer: 3,
        explanation: 'Subtract successive values. Correct: 3, 4, 5.',
      },
    ],
  },

  'ST-9': {
    pre: [
      {
        question: 'What does Ordinary Least Squares (OLS) minimise?',
        options: [
          'The sum of absolute residuals',
          'The sum of squared vertical residuals',
          'The maximum residual',
          'The number of predictors',
        ],
        answer: 1,
        explanation: 'OLS minimises SSE = Σ (yᵢ − ŷᵢ)².',
      },
      {
        question: 'In ŷ = β₀ + β₁x, what is β₀?',
        options: ['The slope', 'The intercept when x = 0', 'The correlation r', 'The residual'],
        answer: 1,
        explanation: 'β₀ is the predicted value of y when x = 0.',
      },
      {
        question: 'A residual eᵢ is defined as',
        options: ['ŷᵢ − yᵢ', 'yᵢ − ŷᵢ', 'yᵢ / ŷᵢ', 'xᵢ − x̄'],
        answer: 1,
        explanation: 'Residual = observed minus predicted: eᵢ = yᵢ − ŷᵢ.',
      },
      {
        question: 'What range of values can R² take on training data with an intercept?',
        options: ['−1 to 1', '0 to 1', '0 to ∞', '−∞ to 0'],
        answer: 1,
        explanation: 'R² = 1 − SSE/SST lies between 0 and 1.',
      },
      {
        question: 'Every OLS regression line with an intercept passes through which point?',
        options: ['(0, 0)', '(1, 1)', '(x̄, ȳ)', '(max x, max y)'],
        answer: 2,
        explanation: 'Because β̂₀ = ȳ − β̂₁x̄, the line passes through (x̄, ȳ).',
      },
    ],
    post: [
      // 4 Easy (Q1–Q4)
      {
        question: 'Which matrix formula gives the OLS estimate in multiple linear regression?',
        options: [
          '(XᵀX)⁻¹ Xᵀy',
          '(Xᵀy)⁻¹ XᵀX',
          'XᵀX y',
          '(XXᵀ)⁻¹ y',
        ],
        answer: 0,
        explanation: 'Solving the normal equations (XᵀX)β̂ = Xᵀy gives β̂ = (XᵀX)⁻¹Xᵀy.',
      },
      {
        question: 'In multiple regression y = β₀ + β₁x₁ + β₂x₂, β₁ measures the change in y per unit change in x₁ when',
        options: [
          'x₂ also increases by 1',
          'x₂ is held constant',
          'x₂ is set to 0',
          'noise is infinite',
        ],
        answer: 1,
        explanation: 'Partial regression coefficients measure the effect of one predictor holding the others fixed.',
      },
      {
        question: 'Total variation SST decomposes into',
        options: ['SSR × SSE', 'SSR − SSE', 'SSR + SSE', 'SSE / SSR'],
        answer: 2,
        explanation: 'SST = SSR + SSE (explained sum of squares plus residual sum of squares).',
      },
      {
        question: 'A random scatter around 0 in a residual-vs-fitted plot supports',
        options: [
          'linearity and constant variance',
          'severe non-linearity',
          'strong multicollinearity',
          'a missing intercept',
        ],
        answer: 0,
        explanation: 'No pattern and even spread around 0 indicate linearity and homoscedasticity.',
      },
      // 3 Medium (Q11–Q13)
      {
        question: 'Why is Adjusted R² preferred over R² when comparing models with different numbers of predictors?',
        options: [
          'R² always decreases when predictors are added',
          'Adjusted R² penalises adding predictors that do not improve fit enough',
          'Adjusted R² ignores SSE',
          'R² can exceed 1',
        ],
        answer: 1,
        explanation: 'Ordinary R² never decreases when adding variables; Adjusted R² adjusts for degrees of freedom n − p − 1.',
      },
      {
        question: 'A widening funnel shape in a residual-vs-fitted plot indicates',
        options: ['homoscedasticity', 'heteroscedasticity', 'zero correlation', 'perfect fit'],
        answer: 1,
        explanation: 'Variance of residuals growing with fitted values is heteroscedasticity.',
      },
      {
        question: 'High multicollinearity between x₁ and x₂ causes',
        options: [
          'R² to become negative',
          'large standard errors and unstable coefficient estimates',
          'residuals to no longer sum to zero',
          'OLS to require no matrix inverse',
        ],
        answer: 1,
        explanation: 'Near-collinear predictors make XᵀX ill-conditioned, inflating VIF and coefficient variance.',
      },
      // 3 Difficult (Q21–Q23)
      {
        question: 'Given x̄ = 2.5, ȳ = 6.0, Σ(xᵢ − x̄)(yᵢ − ȳ) = 11.0, and Σ(xᵢ − x̄)² = 5.0, what is the OLS line?',
        options: [
          'ŷ = 0.5 + 2.2x',
          'ŷ = 1.0 + 2.0x',
          'ŷ = 2.2 + 0.5x',
          'ŷ = 0.5 + 1.8x',
        ],
        answer: 0,
        explanation: 'β̂₁ = 11.0 / 5.0 = 2.2; β̂₀ = 6.0 − 2.2(2.5) = 0.5.',
      },
      {
        question: 'If SST = 26.0 and SSE = 1.80, what is R²?',
        options: ['0.069', '0.850', '0.931', '0.960'],
        answer: 2,
        explanation: 'R² = 1 − 1.80 / 26.0 = 0.9308 ≈ 0.931.',
      },
      {
        question: 'If two predictors have correlation ρ = 0.90, what is the Variance Inflation Factor VIF = 1 / (1 − ρ²)?',
        options: ['1.11', '2.50', '5.26', '10.00'],
        answer: 2,
        explanation: '1 / (1 − 0.81) = 1 / 0.19 ≈ 5.26.',
      },
    ],
  },
}
