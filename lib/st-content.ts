import type { TheoryOnlyExperimentContent } from '@/lib/ma-content'

const stRefs: Record<number, string> = {
  1: '[1] Leemis, L. M., and McQueston, J. T. (2008). Univariate distribution relationships. The American Statistician, 62(1), 45–53. doi:10.1198/000313008X270448.',
  2: '[2] Fischer, H. (2011). A History of the Central Limit Theorem. Springer. (Book.)',
  3: '[3] Cohen, J. (1992). A power primer. Psychological Bulletin, 112(1), 155–159. doi:10.1037/0033-2909.112.1.155.',
  4: '[4] Wasserstein, R. L., and Lazar, N. A. (2016). The ASA\'s statement on p-values: context, process, and purpose. The American Statistician, 70(2), 129–133. doi:10.1080/00031305.2016.1154108.',
  5: '[5] Efron, B. (1979). Bootstrap methods: another look at the jackknife. The Annals of Statistics, 7(1), 1–26. doi:10.1214/aos/1176344552.',
  6: '[6] Ernst, M. D. (2004). Permutation methods: a basis for exact inference. Statistical Science, 19(4), 676–685. doi:10.1214/088342304000000396.',
  7: '[7] Phipson, B., and Smyth, G. K. (2010). Permutation p-values should never be zero: calculating exact p-values when permutations are randomly drawn. Statistical Applications in Genetics and Molecular Biology, 9(1); arXiv:1603.05766.',
  8: '[8] Kruschke, J. K., and Liddell, T. M. (2018). Bayesian data analysis for newcomers. Psychonomic Bulletin and Review, 25, 155–177. doi:10.3758/s13423-017-1272-1.',
  9: '[9] Gelman, A., Carlin, J. B., Stern, H. S., Dunson, D. B., Vehtari, A., and Rubin, D. B. Bayesian Data Analysis. Chapman and Hall/CRC. (Textbook.)',
  10: '[10] Shewhart, W. A. (1931). Economic Control of Quality of Manufactured Product. D. Van Nostrand. (Classical source.)',
  11: '[11] Woodall, W. H. (2000). Controversies and contradictions in statistical process control. Journal of Quality Technology, 32(4).',
  12: '[12] Fisher, R. A. (1935). The Design of Experiments. Oliver and Boyd, Edinburgh. (Classical source.)',
  13: '[13] Czitrom, V. (1999). One-factor-at-a-time versus designed experiments. The American Statistician, 53(2), 126–131.',
  14: '[14] Dickey, D. A., and Fuller, W. A. (1979). Distribution of the estimators for autoregressive time series with a unit root. Journal of the American Statistical Association, 74(366), 427–431. doi:10.1080/01621459.1979.10482531.',
  15: '[15] Makridakis, S., Spiliotis, E., and Assimakopoulos, V. (2020). The M4 Competition: 100,000 time series and 61 forecasting methods. International Journal of Forecasting, 36(1), 54–74.',
  16: '[16] Hyndman, R. J., and Athanasopoulos, G. Forecasting: Principles and Practice (3rd ed.). OTexts. (Textbook; free online at otexts.com/fpp3.)',
  17: '[17] Box, G. E. P., Jenkins, G. M., Reinsel, G. C., and Ljung, G. M. Time Series Analysis: Forecasting and Control. Wiley. (Textbook.)',
  18: '[18] Montgomery, D. C. Introduction to Statistical Quality Control. Wiley. (Textbook.)',
  19: '[19] Montgomery, D. C. Design and Analysis of Experiments. Wiley. (Textbook.)',
  20: '[20] Hochreiter, S., and Schmidhuber, J. (1997). Long short-term memory. Neural Computation, 9(8), 1735–1780. (Classical source.)',
  21: '[21] Johnson, N. L., Kotz, S., and Balakrishnan, N. (1994–1995). Continuous Univariate Distributions (2 vols.). Wiley. (Textbook.)',
}

const pickStRefs = (ids: number[]) => ids.map((id) => stRefs[id])

export const stExperimentContent: Record<string, TheoryOnlyExperimentContent> = {
  'ST-1': {
    level: 'Beginner',
    prerequisiteLabel: 'MA-3',
    unlockLabel: 'ST-2, ST-5',
    aim: 'Distinguish discrete PMFs from continuous PDFs and CDFs, and explore how Normal, Binomial, Poisson and Exponential distributions model counting, measurement and waiting-time processes.',
    learningObjectives: [
      'Distinguish a PMF (discrete) from a PDF (continuous) and relate both to the CDF.',
      'State the parameters of the normal, binomial, Poisson and exponential distributions and what each controls.',
      'Compute the probability of an interval from the CDF.',
      'Explain how the four distributions are related to each other.',
    ],
    theorySections: [
      {
        title: '1. Random variables and distributions',
        content: [
          'A random variable X assigns a number to the outcome of a random process. Its distribution tells how likely each value or range of values is. For a discrete variable the **PMF** gives P(X = k). For a continuous variable the **PDF** f(x) gives probability as area, so the probability of an interval is the area under the curve. The **CDF** accumulates probability from the left.',
          'F(x) = P(X ≤ x)',
          'P(a < X ≤ b) = F(b) − F(a)',
          'continuous:  P(a < X ≤ b) = ∫ f(x) dx  from a to b',
          '__FIGURE_st1-fig3__',
        ].join('\n\n'),
      },
      {
        title: '2. The four distributions',
        content: [
          'Distribution | Formula | Parameters | Mean and variance',
          'Normal | f(x) = 1/(σ√(2π)) · exp(−(x−μ)²/(2σ²)) | μ (centre), σ (spread) | μ ;  σ²',
          'Binomial | P(X=k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ | n (trials), p (success chance) | np ;  np(1−p)',
          'Poisson | P(X=k) = e⁻λ λᵏ / k! | λ (average count) | λ ;  λ',
          'Exponential | f(x) = λe⁻λˣ,   F(x) = 1 − e⁻λˣ | λ (rate) | 1/λ ;  1/λ²',
          '- **Normal:** symmetric bell shape. About 68.3%, 95.4% and 99.7% of the probability lies within 1, 2 and 3 standard deviations of the mean. The standardised value Z = (X − μ)/σ has mean 0 and standard deviation 1.',
          '- **Binomial:** the number of successes in n independent trials with the same success chance p.',
          '- **Poisson:** the number of events in a fixed interval when events occur independently at a constant average rate.',
          '- **Exponential:** the waiting time between such events. It is memoryless: P(X > s + t | X > s) = P(X > t).',
          '__FIGURE_st1-fig4__',
        ].join('\n\n'),
      },
      {
        title: '3. Relationships between distributions',
        content: [
          'Leemis and McQueston [1] show that common distributions are connected by special cases, transformations and limits. Three links matter here: a binomial with large n and small p (np = λ) is close to a Poisson; a binomial with large n is close to a normal (a common rule of thumb is np and n(1−p) both at least 10); and if events are Poisson with rate λ, the waiting times between them are exponential with rate λ.',
          '__FIGURE_st1-fig5__',
        ].join('\n\n'),
      },
      {
        title: '4. Random draws and histograms',
        content: [
          'A histogram of random draws approaches the PDF or PMF as the number of draws grows (the law of large numbers). With few draws it looks rough, which is expected and not an error.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Binomial: trials are independent and p is constant. Poisson: events are independent and the rate is constant. Real data often breaks these (for example, events that cluster).',
          '- The normal distribution allows any real value, so it is only an approximation for quantities that cannot be negative.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Modelling measurement error (normal), pass/fail counts (binomial), arrivals and defects (Poisson) and lifetimes or waiting times (exponential).',
          '- Foundation for sampling (ST-2), Bayesian inference (ST-5) and fuzzy membership design (AI-3).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Normal(0, 1): P(−1 < Z < 1) = F(1) − F(−1) = 0.6827. Binomial(n = 10, p = 0.5): P(X = 5) = 252 × 0.5¹⁰ = 0.2461. Poisson(λ = 3): P(X = 2) = e⁻³ × 3²/2 = 0.2240. Exponential(λ = 0.5): P(X > 2) = e⁻¹ = 0.3679, and the mean waiting time is 1/λ = 2.',
          'Common mistake: Reading the height of a PDF as a probability. For a continuous variable only areas are probabilities; the height can even exceed 1.',
          'Tip: Set the number of draws to a small and then a large value to see the histogram settle onto the curve.',
          'Key takeaway: Each distribution answers a different counting or timing question, and its parameters control its centre and spread.',
        ].join('\n\n'),
      },
    ],
    references: pickStRefs([1, 21]),
  },

  'ST-2': {
    level: 'Beginner',
    prerequisiteLabel: 'ST-1',
    unlockLabel: 'ST-3, ST-4, ST-6, ST-8',
    aim: 'Explore how sample means behave as sample size n grows: why they centre on μ, shrink by σ/√n, and approach a normal distribution under the Central Limit Theorem.',
    learningObjectives: [
      'Explain the difference between a population distribution and a sampling distribution.',
      'State the Central Limit Theorem and the standard error formula.',
      'Predict how the sampling distribution changes with sample size.',
      'Recognise when the theorem works poorly.',
    ],
    theorySections: [
      {
        title: '1. Population, sample and statistic',
        content: [
          'A population has a mean μ and standard deviation σ. A sample of size n gives a sample mean X̄. If we repeat the sampling many times, the values of X̄ form the **sampling distribution of the mean**. It describes how much a statistic varies from sample to sample, which is the basis of all inference in later experiments.',
        ].join('\n\n'),
      },
      {
        title: '2. Mean and standard error',
        content: [
          'E[ X̄ ] = μ',
          'SE = SD( X̄ ) = σ / √n',
          'The sample mean is centred on the population mean, and its spread shrinks with the square root of n. To halve the standard error you need four times as much data.',
          '__FIGURE_st2-fig8__',
        ].join('\n\n'),
      },
      {
        title: '3. The Central Limit Theorem',
        content: [
          'Z = ( X̄ − μ ) / ( σ / √n )  →  Normal(0, 1)   as n → ∞',
          'For independent observations from any population with finite variance, the distribution of the sample mean becomes approximately normal as n grows, whatever the shape of the population. Fischer [2] gives the history of the theorem. How fast the approximation improves depends on the population: the skewness of X̄ equals the population skewness divided by √n, so a skewed population needs larger samples than a symmetric one. The common advice of n ≥ 30 is only a rule of thumb.',
          '__FIGURE_st2-fig9__',
        ].join('\n\n'),
      },
      {
        title: '4. Law of large numbers versus CLT',
        content: [
          'The law of large numbers says X̄ gets close to μ. The CLT describes the shape and spread of the remaining error around μ. They answer different questions.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Observations are independent and identically distributed with finite variance. For heavy-tailed populations (for example the Cauchy distribution, which has no finite mean) the theorem does not apply.',
          '- Dependence between observations (for example in time series, ST-8) changes the standard error.',
          '- The theorem is about means. Other statistics such as the maximum need other results.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Confidence intervals and z-tests (ST-3).',
          '- Why surveys and A/B tests can use normal-based methods with large samples.',
          '- Control-chart limits for subgroup means (ST-6).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Take an exponential population with μ = 1 and σ = 1 (strongly skewed, skewness 2). With n = 30: SE = 1/√30 = 0.1826 and the skewness of X̄ is 2/√30 = 0.365, much closer to the symmetric normal. With n = 120 the SE halves to 0.0913. In the simulation, the standard deviation of the many sample means should match σ/√n to within random variation.',
          'Common mistake: Thinking that a larger sample changes the shape of the population. It only narrows the sampling distribution of the mean.',
          'Tip: Compare n = 2, 10 and 50 on the skewed population and watch the histogram of means become symmetric.',
          'Key takeaway: Averages are more predictable than single values: they centre on μ, spread by σ/√n, and look normal for large enough n.',
        ].join('\n\n'),
      },
    ],
    references: pickStRefs([1, 2]),
  },

  'ST-3': {
    level: 'Intermediate',
    prerequisiteLabel: 'ST-2',
    unlockLabel: 'ST-4, ST-6, ST-7, ML-3',
    aim: 'Balance Type I error α, Type II error β, effect size d, and sample size n in hypothesis testing, and compute statistical power for a two-sample test.',
    learningObjectives: [
      'State the null and alternative hypotheses and define Type I error, Type II error and power.',
      'Compute power for a two-sample z-test from effect size, sample size and α.',
      'Find the sample size needed for 80% power.',
      'Interpret a p-value correctly and explain why low power is a problem.',
    ],
    theorySections: [
      {
        title: '1. Hypotheses and decision errors',
        content: [
          'A hypothesis test compares two claims. The null hypothesis H₀ says there is no difference (the group means are equal). The alternative H₁ says there is. We reject H₀ when the data are too unlikely under it.',
          'Decision | H₀ is true | H₀ is false',
          'Reject H₀ | Type I error (probability α) | Correct (probability = power = 1 − β)',
          'Do not reject H₀ | Correct | Type II error (probability β)',
        ].join('\n\n'),
      },
      {
        title: '2. The two-sample z-test',
        content: [
          'For two groups of size n with known standard deviation σ, define the standardised effect size d and the test statistic:',
          'd = ( μ₁ − μ₂ ) / σ',
          'Z = ( X̄₁ − X̄₂ ) / ( σ √(2/n) )',
          'under H₀:  Z ~ Normal(0, 1)       under H₁:  Z ~ Normal(δ, 1),   δ = d · √(n/2)',
          'The test rejects H₀ when |Z| is larger than the critical value z_{1−α/2} (1.96 for α = 0.05, two-sided).',
          '__FIGURE_st3-fig11__',
        ].join('\n\n'),
      },
      {
        title: '3. Power and sample size',
        content: [
          'Power = Φ( δ − z_{1−α/2} ) + Φ( −δ − z_{1−α/2} )',
          'n per group = 2 ( z_{1−α/2} + z_{1−β} )² / d²       (z_{0.8} = 0.8416 for 80% power)',
          'Four quantities are tied together: α, sample size, effect size and power. Fixing any three determines the fourth [3]. Power rises with larger effect size, larger n and larger α. Lowering α reduces Type I errors but raises β. Cohen [3] tabulates the sample sizes needed for 80% power for conventional small, medium and large effects (d about 0.2, 0.5 and 0.8).',
          '__FIGURE_st3-fig12__',
        ].join('\n\n'),
      },
      {
        title: '4. What a p-value means',
        content: [
          'The p-value is the probability, if H₀ and the model assumptions were true, of a result at least as extreme as the one observed. The American Statistical Association statement [4] stresses that it does not measure the probability that the hypothesis is true or the size or importance of an effect, and that conclusions should not rest only on whether p crosses a threshold such as 0.05.',
        ].join('\n\n'),
      },
      {
        title: '5. Empirical versus theoretical power',
        content: [
          'Repeating the experiment 1000 times with real random samples and counting how often H₀ is rejected estimates the theoretical power, with a standard error of √(p(1−p)/1000), about 0.013 when power is 0.8. Differences of two or three percentage points are therefore normal.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Normal data with known and equal σ (a z-test). With estimated σ a t-test is used and needs slightly larger n; Cohen\'s tables are based on the t-test.',
          '- Independent observations and equal group sizes.',
          '- Check whether the test is two-sided or one-sided, because the formula changes.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Planning studies: choosing n before collecting data.',
          '- Understanding why many studies miss real effects when power is low.',
          '- Evaluating A/B tests and model comparisons (ML-3).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Let d = 0.5, n = 64 per group and α = 0.05 (two-sided). Then δ = 0.5 × √32 = 2.828 and power = Φ(2.828 − 1.96) + Φ(−2.828 − 1.96) = Φ(0.868) + a negligible term = 0.807. The sample size for 80% power is n = 2 (1.96 + 0.8416)² / 0.25 = 62.8, so 63 per group. For small effects (d = 0.2) the same formula needs 393 per group, and for large effects (d = 0.8) about 25.',
          'Common mistake: Reading "not significant" as "no effect". With low power, real effects are often missed.',
          'Tip: Hold effect size fixed and raise n until power passes 80%, then lower α and watch power drop.',
          'Key takeaway: Power depends on effect size, sample size and α together, and a p-value is a measure of incompatibility with H₀, not the chance that H₀ is true.',
        ].join('\n\n'),
      },
    ],
    references: pickStRefs([3, 4]),
  },

  'ST-4': {
    level: 'Intermediate',
    prerequisiteLabel: 'ST-2, ST-3',
    unlockLabel: 'ML-1',
    aim: 'Use computational resampling instead of closed-form formulas: estimate confidence intervals with the bootstrap and test group differences with permutation shuffling.',
    learningObjectives: [
      'Explain resampling with replacement and build a bootstrap distribution.',
      'Compute a percentile confidence interval.',
      'Explain how a permutation test builds a null distribution and computes a p-value.',
      'Choose between the two methods.',
    ],
    theorySections: [
      {
        title: '1. The bootstrap idea',
        content: [
          'The bootstrap [5] estimates how a statistic would vary across samples using only the one sample we have. We treat the observed data as a stand-in for the population, draw new samples of the same size n **with replacement**, compute the statistic on each, and study the spread of those values. Efron also showed that the jackknife is a linear approximation to the bootstrap.',
          'for b = 1 … B:   draw x*₁ … x*ₙ with replacement from the data;   T*_b = statistic(x*)',
          '95% percentile interval = [ 2.5th percentile of T* , 97.5th percentile of T* ]',
          'bootstrap standard error = standard deviation of T*',
        ].join('\n\n'),
      },
      {
        title: '2. The permutation test',
        content: [
          'A permutation test checks whether a difference could be due to chance. If H₀ says the group labels make no difference, then the labels can be shuffled freely. We repeatedly shuffle the labels, recompute the statistic, and see how often the shuffled result is as extreme as the observed one. Fisher introduced the idea in 1935, and Ernst [6] describes how computing power has made such exact inference practical.',
          'p = ( number of shuffles with |T| ≥ |T_obs| ) / ( total shuffles )',
          'if m random shuffles are used:   p = ( b + 1 ) / ( m + 1 )',
          'all possible splits:  C( n₁ + n₂ , n₁ )',
          'When shuffles are drawn at random, counting the original arrangement (the "+1") keeps the p-value valid and avoids reporting p = 0 [7].',
        ].join('\n\n'),
      },
      {
        title: '3. Which one to use',
        content: [
          'Property | Bootstrap | Permutation test',
          'Question | How uncertain is my estimate? | Is the observed difference compatible with no difference?',
          'Output | Confidence interval, standard error | p-value',
          'Resamples | With replacement, from each group | Shuffle labels, without replacement',
          'Key assumption | Sample represents the population | Groups exchangeable under H₀',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Observations are independent. Dependent data (such as time series) needs special resampling.',
          '- The bootstrap works poorly for very small samples and for statistics driven by extremes (such as the maximum).',
          '- More resamples reduce simulation noise but not the uncertainty from the original data.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Confidence intervals for medians, ratios and other statistics with no simple formula.',
          '- Comparing groups without assuming normality.',
          '- Assessing stability of model performance (ML-3) and imputation (ML-1).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Group A = 12, 15, 14, 10, 13 (mean 12.8) and Group B = 16, 18, 15, 17, 19 (mean 17.0), so the observed difference is 4.2. There are C(10, 5) = 252 ways to split the ten values into two groups of five. Exactly 4 of them give a difference of at least 4.2 in size, so the exact two-sided p-value is 4/252 = 0.016. A bootstrap with 10,000 resamples gives a 95% percentile interval for the difference of about 2.4 to 6.2 (it varies slightly between runs). The interval excludes 0, which agrees with the small p-value.',
          '__FIGURE_st4-fig15__',
          'Common mistake: Using the bootstrap to test whether groups differ without shuffling, or treating a permutation p-value as an interval. They answer different questions.',
          'Tip: Run 100, 1000 and 10000 resamples and watch the percentile interval stabilise.',
          'Key takeaway: Resampling replaces formulas with computing: the bootstrap measures uncertainty, and the permutation test measures compatibility with no difference.',
        ].join('\n\n'),
      },
    ],
    references: pickStRefs([5, 6, 7]),
  },

  'ST-5': {
    level: 'Intermediate',
    prerequisiteLabel: 'ST-1',
    unlockLabel: 'ML-6, AI-5',
    aim: 'Update prior beliefs into posterior distributions using Bayes\' rule and the conjugate Beta-Binomial model, and compare weak vs. strong priors as data accumulate.',
    learningObjectives: [
      'Explain prior, likelihood and posterior in words and in a formula.',
      'Update a Beta prior with coin-flip data.',
      'Interpret a credible interval.',
      'Explain how prior strength and data amount trade off.',
    ],
    theorySections: [
      {
        title: '1. Bayes\' rule',
        content: [
          'P( p | data ) ∝ P( data | p ) × P( p )',
          'posterior ∝ likelihood × prior',
          'The prior describes belief about an unknown parameter before seeing data. The likelihood says how well each parameter value explains the data. Bayes\' rule combines them into the posterior. Kruschke and Liddell [8] explain these ideas with minimal mathematics and describe the prior as an asset, because it states what is assumed.',
        ].join('\n\n'),
      },
      {
        title: '2. The Beta-Binomial model',
        content: [
          'For coin flips with unknown heads probability p, the Beta distribution is a convenient prior. If the prior is Beta(α, β) and we observe k heads and n − k tails, the posterior is again a Beta distribution:',
          'prior:  p ~ Beta( α , β )',
          'posterior:  p | data ~ Beta( α + k , β + n − k )',
          'posterior mean = ( α + k ) / ( α + β + n )',
          'The numbers α and β act like pseudo-counts of earlier heads and tails, so α + β measures the strength of the prior. Beta(1, 1) is flat (no preference). Updating one flip at a time or all at once gives the same posterior.',
        ].join('\n\n'),
      },
      {
        title: '3. Credible intervals',
        content: [
          'A 95% credible interval is a range that contains the central 95% of the posterior. It can be read directly: given the model and the prior, there is a 95% probability that p lies in it [8]. This is different from the frequentist confidence interval, whose 95% refers to the long-run behaviour of the method.',
        ].join('\n\n'),
      },
      {
        title: '4. Strong and weak priors',
        content: [
          'With little data, a strong prior dominates the posterior. As data accumulate, the likelihood takes over and different priors converge towards similar posteriors.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Flips are independent with a fixed p, and the prior is chosen before seeing the data.',
          '- Results depend on the prior, so the prior should be stated and tested with other choices (sensitivity analysis).',
          '- The Beta-Binomial model is a conjugate case with a closed form. Most real models need computer sampling methods.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Conversion-rate and A/B testing, medical diagnosis, spam filtering.',
          '- Learning from sequential evidence, the idea behind reasoning about uncertain rewards in reinforcement learning (AI-5).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Start with the flat prior Beta(1, 1) and observe 7 heads and 3 tails. The posterior is Beta(8, 4): mean 8/12 = 0.667 and 95% credible interval about 0.39 to 0.89. Now start with a strong prior Beta(20, 20), centred on 0.5, and see the same data: the posterior is Beta(27, 23) with mean 0.54 and a narrower interval of about 0.40 to 0.67. The strong prior pulls the estimate towards 0.5.',
          '__FIGURE_st5-fig19__',
          'Common mistake: Reading a credible interval as a frequentist confidence interval, or believing the prior is "cheating". The prior is an explicit assumption and can be varied.',
          'Tip: Add data one flip at a time and then in bulk to confirm that the posterior is the same.',
          'Key takeaway: Bayesian updating adds evidence to prior belief: more data narrows the posterior and weakens the influence of the prior.',
        ].join('\n\n'),
      },
    ],
    references: pickStRefs([8, 9]),
  },

  'ST-6': {
    level: 'Intermediate',
    prerequisiteLabel: 'ST-2, ST-3',
    unlockLabel: 'ML-7',
    aim: 'Monitor process stability with X-bar and R control charts, distinguish common causes from special causes, and compute in-control and out-of-control Average Run Lengths (ARL).',
    learningObjectives: [
      'Distinguish common-cause from special-cause variation.',
      'Compute X-bar and R chart limits.',
      'Explain average run length for false alarms and for detection.',
      'Describe the trade-off in choosing control limits.',
    ],
    theorySections: [
      {
        title: '1. Common and special causes',
        content: [
          'Every process varies. Shewhart [10] introduced the control chart to separate routine variation (**common causes**), which is predictable, from assignable changes (**special causes**), which need action. Woodall [11] discusses controversies and misunderstandings in the use of control charts, which is a good reason to understand their assumptions.',
        ].join('\n\n'),
      },
      {
        title: '2. X-bar and R charts',
        content: [
          'Samples (subgroups) of size n are taken regularly. The X-bar chart tracks subgroup means and the R chart tracks subgroup ranges, which show the spread.',
          'X-bar chart:   centre = μ₀ ,   limits = μ₀ ± 3σ / √n',
          'R chart:   UCL = D₄ · R̄ ,   LCL = D₃ · R̄ ,   σ̂ = R̄ / d₂',
          'for n = 5:   d₂ = 2.326 ,   D₃ = 0 ,   D₄ = 2.114',
          '__FIGURE_st6-fig21__',
          'Limits at three standard errors come from the sampling theory of ST-2: if only common-cause variation is present, about 99.73% of subgroup means fall inside. A point outside the limits is a signal.',
        ].join('\n\n'),
      },
      {
        title: '3. Average run length (ARL)',
        content: [
          'The ARL is the average number of subgroups plotted before a signal. In control it measures false alarms; after a shift it measures how quickly the change is detected.',
          'in control:   ARL₀ = 1 / α = 1 / 0.0027 ≈ 370',
          'after a shift of δ (in σ units):   p = P( Z > 3 − δ√n ) + P( Z < −3 − δ√n )',
          'ARL₁ = 1 / p',
          'Wider limits give fewer false alarms but slower detection, and narrower limits do the opposite.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Observations are independent and approximately normal, and the limits are based on a stable in-control period.',
          '- If σ must be estimated, the limits come from Phase I data and are themselves uncertain.',
          '- Charts with only the 3σ rule are slow to detect small shifts. Extra run rules or other charts can help, but also raise false alarms.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Manufacturing, laboratories and service processes.',
          '- Monitoring data or model quality over time, which links to anomaly detection (ML-7).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Let μ₀ = 50, σ = 2 and n = 5. The standard error is 2/√5 = 0.894, so the limits are 50 ± 2.683, that is LCL = 47.32 and UCL = 52.68. If the mean shifts by one standard deviation (δ = 1), the shift in standard-error units is √5 = 2.236, so p = P(Z > 0.764) = 0.222 and ARL₁ = 1/0.222 = 4.5 subgroups. The in-control ARL₀ is about 370.',
          'Common mistake: Reacting to every point inside the limits, or assuming a signal proves the cause. A signal says the process changed, not why.',
          'Tip: Try a shift of 0.5σ and 2σ and compare the detection delay.',
          'Key takeaway: A control chart is a running hypothesis test: limits are chosen to keep false alarms rare while still catching real shifts quickly.',
        ].join('\n\n'),
      },
    ],
    references: pickStRefs([10, 11, 18]),
  },

  'ST-7': {
    level: 'Advanced',
    prerequisiteLabel: 'ST-3',
    unlockLabel: 'ML-1, DL-3',
    aim: 'Design factorial experiments that vary factors simultaneously to measure main effects, uncover interactions, and test significance with ANOVA.',
    learningObjectives: [
      'Define factors, levels, main effects and interactions.',
      'Compute effects in a 2² factorial design.',
      'Explain why designed experiments beat one-factor-at-a-time testing.',
      'Read an ANOVA table.',
    ],
    theorySections: [
      {
        title: '1. Why design an experiment',
        content: [
          'Fisher [12] developed the ideas of randomisation, replication and the factorial layout to learn about several causes at once. Czitrom [13] contrasts designed experiments with one-factor-at-a-time (OFAT) testing and notes that designed experiments need fewer resources for the information gained and give more precise estimates of each factor\'s effect.',
        ].join('\n\n'),
      },
      {
        title: '2. Factorial design and effects',
        content: [
          'In a 2ᵏ design each of k factors is run at a low (−1) and high (+1) level, in all combinations. The model for two factors is:',
          'y = β₀ + β_A x_A + β_B x_B + β_AB x_A x_B + ε',
          'main effect of A = ( mean response at A high ) − ( mean response at A low )',
          'interaction AB = half the difference between the effect of A at B high and at B low',
          'number of runs = 2ᵏ   (8 runs for 3 factors, 16 for 4)',
          'An interaction means the effect of one factor depends on the level of another. OFAT testing cannot detect interactions.',
          '__FIGURE_st7-fig24__',
        ].join('\n\n'),
      },
      {
        title: '3. ANOVA',
        content: [
          'Analysis of variance splits the total variation in the response into parts due to each factor and a part due to random error. Each effect is tested with an F ratio:',
          'SS_effect = ( contrast )² / ( 2ᵏ · r )     (r = replicates per run)',
          'F = MS_effect / MS_error     (df_effect = 1 for each 2-level effect)',
          'A large F, with a small p-value, means the effect is larger than the noise would explain. Without replication there is no direct estimate of error.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- Randomised run order, independent errors with constant variance, and approximately normal errors.',
          '- The full factorial grows quickly (2ᵏ runs). Fractional factorial designs reduce runs but mix up (alias) some effects.',
          '- Two levels can only detect straight-line trends between the levels.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Process optimisation in industry, product design, agricultural and clinical trials.',
          '- Choosing hyperparameters for machine-learning models in a structured way (DL-3).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'A 2² design with one run per cell gives responses (1) = 20, a = 30, b = 25 and ab = 45. Effect of A = (30 + 45 − 20 − 25)/2 = 15. Effect of B = (25 + 45 − 20 − 30)/2 = 10. Interaction AB = (45 + 20 − 30 − 25)/2 = 5. The effect of A is 10 when B is low (30 − 20) but 20 when B is high (45 − 25), which is why the interaction is non-zero. The sum of squares for A is 30² / 4 = 225.',
          'Common mistake: Varying one factor at a time and concluding that effects add up. Interactions can reverse or amplify an effect.',
          'Tip: Set a large interaction and confirm that the lines in the interaction plot are not parallel.',
          'Key takeaway: Changing all factors together in a planned pattern gives more information per run and is the only way to see interactions.',
        ].join('\n\n'),
      },
    ],
    references: pickStRefs([12, 13, 19]),
  },

  'ST-8': {
    level: 'Advanced',
    prerequisiteLabel: 'ST-2, MA-3',
    unlockLabel: 'DL-6 (LSTM comparison revisited after Stage 4)',
    aim: 'Decompose time series into trend, seasonality and remainder, test for stationarity and differencing, and identify AR/MA/ARIMA orders from ACF and PACF plots.',
    learningObjectives: [
      'Decompose a series into trend, seasonality and remainder.',
      'Explain stationarity and how differencing achieves it.',
      'Read ACF and PACF plots to choose AR and MA orders.',
      'Forecast with ARIMA and interpret prediction intervals.',
      'Describe what is and is not known about statistical versus deep-learning forecasts.',
    ],
    theorySections: [
      {
        title: '1. Components of a time series',
        content: [
          'additive:   yₜ = Tₜ + Sₜ + Rₜ       multiplicative:   yₜ = Tₜ × Sₜ × Rₜ',
          'T = trend,   S = seasonal pattern,   R = remainder (noise)',
          'Observations in a time series are ordered and usually dependent, so the independence assumption of earlier experiments no longer holds.',
        ].join('\n\n'),
      },
      {
        title: '2. Stationarity and differencing',
        content: [
          'A series is (weakly) stationary if its mean and variance are constant and its autocovariance depends only on the lag. Trends and seasonality break stationarity. Differencing, ∇yₜ = yₜ − yₜ₋₁, often removes a trend. A random walk yₜ = yₜ₋₁ + εₜ is non-stationary, but its first difference is just the noise. The Dickey–Fuller test [14] tests the null hypothesis that a unit root (non-stationarity of this type) is present; a small p-value is evidence of stationarity. Its test statistic has a non-standard distribution, so ordinary t-tables are not used.',
        ].join('\n\n'),
      },
      {
        title: '3. Autocorrelation and ARIMA',
        content: [
          'ACF:  r_k = Σ ( yₜ − ȳ )( yₜ₊ₖ − ȳ ) / Σ ( yₜ − ȳ )²',
          'PACF = correlation at lag k after removing lags 1 … k−1',
          'AR(p):   yₜ = c + φ₁yₜ₋₁ + … + φ_p yₜ₋ₚ + εₜ',
          'MA(q):   yₜ = c + εₜ + θ₁εₜ₋₁ + … + θ_q εₜ₋q',
          'ARIMA(p, d, q):  an ARMA model for the series differenced d times',
          'Model | ACF | PACF',
          'AR(p) | Tails off gradually | Cuts off after lag p',
          'MA(q) | Cuts off after lag q | Tails off gradually',
          'Non-stationary series | Decays very slowly | Large at lag 1',
          'These patterns guide the choice of p and q [17], [16]. Forecast intervals widen as the horizon grows because uncertainty accumulates.',
          '__FIGURE_st8-fig29__',
        ].join('\n\n'),
      },
      {
        title: '4. Statistical versus deep-learning forecasting',
        content: [
          'The M4 forecasting competition [15] compared 61 methods on 100,000 series. Reports on its results found that combinations of methods ranked near the top and that pure machine-learning methods generally did not beat a benchmark combination of simple statistical methods, although the best two entries mixed statistical and machine-learning ideas. This is one competition on its own data sets, so it does not prove that one family is always better. The LSTM [20] comparison in the experiment is a labelled backend run and should be read in the same cautious spirit.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- ARIMA assumes a stable linear structure after differencing and cannot predict structural breaks.',
          '- ACF and PACF reading is approximate; model orders should also be compared with information criteria and residual checks.',
          '- Seasonality needs a seasonal term (SARIMA) or prior removal.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Demand, sales, energy and weather forecasting; finance and monitoring (ST-6).',
          '- Sequence models in deep learning (DL-6).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'For an AR(1) process yₜ = 0.8 yₜ₋₁ + εₜ the ACF at lags 1, 2, 3 is 0.8, 0.64 and 0.512 (it decays geometrically), while the PACF is 0.8 at lag 1 and close to 0 afterwards. If the last value is y_T = 10, the forecast h steps ahead is 0.8ʰ × 10, giving 8, 6.4 and 5.12, drifting towards the mean of 0.',
          'Common mistake: Fitting a model to a trending series without differencing and trusting the high correlations, which can be spurious.',
          'Tip: Switch the trend on and off and watch the ACF and the stationarity test change.',
          'Key takeaway: Time series data are dependent, so we first remove trend and seasonality, then model what remains and forecast with honest, widening intervals.',
        ].join('\n\n'),
      },
    ],
    references: pickStRefs([14, 15, 16, 17, 20]),
  },
  'ST-9': {
    level: 'Intermediate',
    prerequisiteLabel: 'MA-1, ST-3',
    unlockLabel: 'ML-8, ML-9',
    aim: 'To fit simple and multiple linear regression models by ordinary least squares (OLS), interpret coefficients, evaluate R² and Adjusted R², and diagnose model assumptions using residual plots.',
    learningObjectives: [
      'Formulate simple and multiple linear regression models and explain the meaning of the intercept and partial slope coefficients.',
      'Compute OLS estimates using summary statistics in 1D and the normal equations β̂ = (XᵀX)⁻¹Xᵀy in multiple dimensions.',
      'Decompose total variance (SST = SSR + SSE) and compute R², Adjusted R², and RMSE.',
      'Use residual plots to check linearity, homoscedasticity, and influential outliers.',
      'Explain multicollinearity (VIF) and why correlation does not imply causation.',
    ],
    theorySections: [
      {
        title: '1. Simple linear regression and Ordinary Least Squares (OLS)',
        content: [
          'Simple linear regression models a continuous response y as a linear function of one predictor x plus random noise ε: yᵢ = β₀ + β₁xᵢ + εᵢ.',
          'OLS chooses β̂₀ and β̂₁ to minimise the sum of squared vertical residuals SSE = Σ (yᵢ − ŷᵢ)²:',
          '```text\nβ̂₁ = Σ (xᵢ − x̄)(yᵢ − ȳ) / Σ (xᵢ − x̄)²  =  r · (s_y / s_x)\nβ̂₀ = ȳ − β̂₁ x̄\n```',
          'The fitted line always passes through the centroid (x̄, ȳ), and the residuals eᵢ = yᵢ − ŷᵢ always sum to zero when an intercept is included.',
          '__FIGURE_st9-fig1__',
        ].join('\n\n'),
      },
      {
        title: '2. Multiple linear regression and the normal equations',
        content: [
          'With p predictors, y = Xβ + ε, where X is the n × (p + 1) design matrix (first column all 1s for the intercept). Each coefficient βⱼ represents the expected change in y for a one-unit increase in xⱼ **holding all other predictors constant**.',
          '```text\nNormal equations:  (XᵀX) β̂ = Xᵀy\nClosed-form OLS:   β̂ = (XᵀX)⁻¹ Xᵀy    (when XᵀX is invertible)\n```',
          'If two predictors are nearly collinear (high correlation between x₁ and x₂), XᵀX becomes ill-conditioned and individual coefficient estimates have huge standard errors (high Variance Inflation Factor, VIF).',
        ].join('\n\n'),
      },
      {
        title: '3. Goodness of fit: R², Adjusted R², and RMSE',
        content: [
          'Total variation around the mean splits into explained variation and residual variation: **SST = SSR + SSE**.',
          '| Metric | Formula | Interpretation |\n| --- | --- | --- |\n| R² (Coefficient of determination) | 1 − SSE / SST | Fraction of variance in y explained by the model (0 to 1) |\n| Adjusted R² | 1 − [(1 − R²)(n − 1) / (n − p − 1)] | Penalises adding unhelpful predictors; can decrease if a useless variable is added |\n| RMSE | √(SSE / n) or √(SSE / (n − p − 1)) | Typical prediction error in the units of y |',
        ].join('\n\n'),
      },
      {
        title: '4. Residual diagnostics and assumptions',
        content: [
          'OLS inference relies on four core assumptions (LINE): **L**inearity, **I**ndependence of errors, **N**ormality of errors (for t/F-tests and intervals), and **E**qual variance (homoscedasticity).',
          'Plotting residuals eᵢ against fitted values ŷᵢ reveals violations immediately: random scatter around 0 supports the model; a U-shape indicates non-linearity; a widening funnel indicates heteroscedasticity.',
          '__FIGURE_st9-fig2__',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- OLS is sensitive to high-leverage outliers because squaring residuals amplifies large errors.',
          '- Adding more predictors always increases R² on training data, even for pure noise; use Adjusted R² or cross-validation (ML-1).',
          '- Extrapolating far outside the observed predictor range is unreliable.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- House-price, salary, and demand modelling from multiple numerical features.',
          '- Estimating treatment and covariate effects in economics, medicine, and A/B experiments (ST-7).',
          '- Baseline benchmark before regularised regression or logistic regression (ML-8).',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          'Data: (x, y) = {(1, 3), (2, 5), (3, 7), (4, 9)}. Means: x̄ = 2.5, ȳ = 6.0.',
          'Σ(xᵢ − x̄)(yᵢ − ȳ) = (−1.5)(−3) + (−0.5)(−1) + (0.5)(1) + (1.5)(3) = 10.0. Σ(xᵢ − x̄)² = 2.25 + 0.25 + 0.25 + 2.25 = 5.0.',
          'Therefore β̂₁ = 10.0 / 5.0 = **2.0** and β̂₀ = 6.0 − 2.0(2.5) = **1.0**, giving ŷ = 1 + 2x with SSE = 0 and R² = **1.00**.',
          'If we instead observe y = [3, 5, 6, 10], then β̂₁ = 11.0 / 5.0 = 2.2, β̂₀ = 6.0 − 2.2(2.5) = 0.5, ŷ = [2.7, 4.9, 7.1, 9.3], SSE = 0.09 + 0.01 + 1.21 + 0.49 = 1.80, SST = 26.0, and **R² = 1 − 1.80 / 26.0 = 0.931**.',
        ].join('\n\n'),
      },
    ],
    references: pickStRefs([1, 2, 3, 20]),
  },
}
