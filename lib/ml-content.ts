import type { Level } from '@/lib/experiments'

export interface MlExperimentContent {
  level: Level
  levelLabel: string
  prerequisiteLabel: string
  unlockLabel: string
  aim: string
  learningObjectives: string[]
  theorySections: { title: string; content: string }[]
  references: string[]
  exercises: { question: string; answer: string }[]
  vivaQuestions: { question: string; answer: string }[]
}

const refs: Record<number, string> = {
  1: '[1] Breiman, L., Friedman, J. H., Olshen, R. A., and Stone, C. J. (1984). Classification and Regression Trees. Wadsworth. (Book.)',
  2: '[2] Quinlan, J. R. (1986). Induction of decision trees. Machine Learning, 1(1), 81–106.',
  3: '[3] Quinlan, J. R. (1993). C4.5: Programs for Machine Learning. Morgan Kaufmann. (Book.)',
  4: '[4] Esposito, F., Malerba, D., and Semeraro, G. (1997). A comparative analysis of methods for pruning decision trees. IEEE Transactions on Pattern Analysis and Machine Intelligence, 19(5), 476–491.',
  5: '[5] Wang, T., Qin, Z., Jin, Z., and Zhang, S. (2010). Handling over-fitting in test cost-sensitive decision tree learning by feature selection, smoothing and pruning. Journal of Systems and Software, 83(7), 1137–1147. doi:10.1016/j.jss.2010.01.002.',
  6: '[6] Fix, E., and Hodges, J. L. (1951). Discriminatory analysis. Nonparametric discrimination: consistency properties. Technical report, USAF School of Aviation Medicine, Randolph Field, Texas. (Classical source.)',
  7: '[7] Cover, T. M., and Hart, P. E. (1967). Nearest neighbor pattern classification. IEEE Transactions on Information Theory, 13(1), 21–27.',
  8: '[8] Dasarathy, B. V. (1991). Nearest Neighbor (NN) Norms: NN Pattern Classification Techniques. IEEE Computer Society Press. (Book.)',
  9: '[9] Altman, N. S. (1992). An introduction to kernel and nearest-neighbor nonparametric regression. The American Statistician, 46(3), 175–185.',
  10: '[10] Hastie, T., Tibshirani, R., and Friedman, J. (2009). The Elements of Statistical Learning (2nd ed.). Springer. (Textbook.)',
  11: '[11] MacQueen, J. (1967). Some methods for classification and analysis of multivariate observations. Proceedings of the Fifth Berkeley Symposium on Mathematical Statistics and Probability, 1, 281–297. (Classical source.)',
  12: '[12] Lloyd, S. P. (1982). Least squares quantization in PCM. IEEE Transactions on Information Theory, 28(2), 129–137. (Classical source.)',
  13: '[13] Steinley, D. (2006). K-means clustering: a half-century synthesis. British Journal of Mathematical and Statistical Psychology, 59(1), 1–34.',
  14: '[14] Arthur, D., and Vassilvitskii, S. (2007). k-means++: the advantages of careful seeding. Proceedings of the 18th ACM-SIAM Symposium on Discrete Algorithms, 1027–1035.',
  15: '[15] Ikotun, A. M., Ezugwu, A. E., Abualigah, L., Abuhaija, B., and Heming, J. (2023). K-means clustering algorithms: a comprehensive review, variants analysis, and advances in the era of big data. Information Sciences, 622, 178–210. doi:10.1016/j.ins.2022.11.139.',
  16: '[16] Stone, M. (1974). Cross-validatory choice and assessment of statistical predictions. Journal of the Royal Statistical Society, Series B, 36(2), 111–147.',
  17: '[17] Geisser, S. (1975). The predictive sample reuse method with applications. Journal of the American Statistical Association, 70(350), 320–328.',
  18: '[18] Kohavi, R. (1995). A study of cross-validation and bootstrap for accuracy estimation and model selection. Proceedings of the 14th International Joint Conference on Artificial Intelligence, 1137–1143.',
  19: '[19] Dietterich, T. G. (1998). Approximate statistical tests for comparing supervised classification learning algorithms. Neural Computation, 10(7), 1895–1923.',
  20: '[20] Varma, S., and Simon, R. (2006). Bias in error estimation when using cross-validation for model selection. BMC Bioinformatics, 7, 91.',
  21: '[21] Cawley, G. C., and Talbot, N. L. C. (2010). On over-fitting in model selection and subsequent selection bias in performance evaluation. Journal of Machine Learning Research, 11, 2079–2107.',
  22: '[22] Pearson, K. (1901). On lines and planes of closest fit to systems of points in space. Philosophical Magazine, Series 6, 2(11), 559–572. (Classical source.)',
  23: '[23] Hotelling, H. (1933). Analysis of a complex of statistical variables into principal components. Journal of Educational Psychology, 24(6), 417–441. (Classical source.)',
  24: '[24] Jolliffe, I. T. (2002). Principal Component Analysis (2nd ed.). Springer. (Textbook.)',
  25: '[25] Rubin, D. B. (1976). Inference and missing data. Biometrika, 63(3), 581–592.',
  26: '[26] Little, R. J. A., and Rubin, D. B. (2019). Statistical Analysis with Missing Data (3rd ed.). Wiley. (Textbook.)',
  27: '[27] van Buuren, S., and Groothuis-Oudshoorn, K. (2011). mice: multivariate imputation by chained equations in R. Journal of Statistical Software, 45(3), 1–67.',
  28: '[28] Schölkopf, B., Platt, J. C., Shawe-Taylor, J., Smola, A. J., and Williamson, R. C. (2001). Estimating the support of a high-dimensional distribution. Neural Computation, 13(7), 1443–1471.',
  29: '[29] Liu, F. T., Ting, K. M., and Zhou, Z.-H. (2008). Isolation forest. Proceedings of the 8th IEEE International Conference on Data Mining, 413–422.',
  30: '[30] Chandola, V., Banerjee, A., and Kumar, V. (2009). Anomaly detection: a survey. ACM Computing Surveys, 41(3), Article 15.',
  31: '[31] Cox, D. R. (1958). The regression analysis of binary sequences. Journal of the Royal Statistical Society, Series B, 20(2), 215–242. (Classical source.)',
  32: '[32] Hosmer, D. W., and Lemeshow, S. (2000). Applied Logistic Regression (2nd ed.). Wiley. (Textbook.)',
  33: '[33] Cramer, J. S. (2002). The origins of logistic regression. Tinbergen Institute Discussion Paper TI 2002-119/4.',
  34: '[34] Boser, B. E., Guyon, I. M., and Vapnik, V. N. (1992). A training algorithm for optimal margin classifiers. Proceedings of the Fifth Annual ACM Workshop on Computational Learning Theory, 144–152.',
  35: '[35] Cortes, C., and Vapnik, V. (1995). Support-vector networks. Machine Learning, 20(3), 273–297.',
  36: '[36] Schölkopf, B., and Smola, A. J. (2002). Learning with Kernels. MIT Press. (Textbook.)',
  37: '[37] Ho, T. K. (1995). Random decision forests. Proceedings of the 3rd International Conference on Document Analysis and Recognition, 278–282.',
  38: '[38] Breiman, L. (2001). Random forests. Machine Learning, 45(1), 5–32.',
  39: '[39] Schapire, R. E. (1990). The strength of weak learnability. Machine Learning, 5(2), 197–227.',
  40: '[40] Wolpert, D. H. (1992). Stacked generalization. Neural Networks, 5(2), 241–259.',
  41: '[41] Freund, Y., and Schapire, R. E. (1997). A decision-theoretic generalization of on-line learning and an application to boosting. Journal of Computer and System Sciences, 55(1), 119–139.',
  42: '[42] Friedman, J. H. (2001). Greedy function approximation: a gradient boosting machine. The Annals of Statistics, 29(5), 1189–1232.',
  43: '[43] Zhou, Z.-H. (2012). Ensemble Methods: Foundations and Algorithms. Chapman and Hall/CRC. (Textbook.)',
  44: '[44] Breiman, L. (1996). Bagging predictors. Machine Learning, 24(2), 123–140.',
  45: '[45] Friedman, J., Hastie, T., and Tibshirani, R. (2000). Additive logistic regression: a statistical view of boosting. The Annals of Statistics, 28(2), 337–407.',
  46: '[46] Friedman, J. H. (2002). Stochastic gradient boosting. Computational Statistics and Data Analysis, 38(4), 367–378.',
  47: '[47] Chen, T., and Guestrin, C. (2016). XGBoost: a scalable tree boosting system. Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining, 785–794.',
  48: '[48] Ke, G., Meng, Q., Finley, T., Wang, T., Chen, W., Ma, W., Ye, Q., and Liu, T.-Y. (2017). LightGBM: a highly efficient gradient boosting decision tree. Advances in Neural Information Processing Systems, 30, 3146–3154.',
  49: '[49] Tax, D. M. J., and Duin, R. P. W. (2004). Support vector data description. Machine Learning, 54(1), 45–66.',
  50: '[50] Platt, J. C. (1999). Probabilistic outputs for support vector machines and comparisons to regularized likelihood methods. In Advances in Large Margin Classifiers, MIT Press, 61–74.',
  51: '[51] Breunig, M. M., Kriegel, H.-P., Ng, R. T., and Sander, J. (2000). LOF: identifying density-based local outliers. Proceedings of the ACM SIGMOD International Conference on Management of Data, 93–104.',
  52: '[52] Ester, M., Kriegel, H.-P., Sander, J., and Xu, X. (1996). A density-based algorithm for discovering clusters in large spatial databases with noise. Proceedings of the Second International Conference on Knowledge Discovery and Data Mining, 226–231.',
  53: '[53] Mahalanobis, P. C. (1936). On the generalized distance in statistics. Proceedings of the National Institute of Sciences of India, 2(1), 49–55. (Classical source.)',
  54: '[54] Rousseeuw, P. J. (1987). Silhouettes: a graphical aid to the interpretation and validation of cluster analysis. Journal of Computational and Applied Mathematics, 20, 53–65.',
  55: '[55] Sculley, D. (2010). Web-scale k-means clustering. Proceedings of the 19th International Conference on World Wide Web, 1177–1178.',
  56: '[56] Saito, T., and Rehmsmeier, M. (2015). The precision-recall plot is more informative than the ROC plot when evaluating binary classifiers on imbalanced datasets. PLoS ONE, 10(3), e0118432.',
  57: '[57] Fawcett, T. (2006). An introduction to ROC analysis. Pattern Recognition Letters, 27(8), 861–874.',
  58: '[58] Roberts, D. R., et al. (2017). Cross-validation strategies for data with temporal, spatial, hierarchical, or phylogenetic structure. Ecography, 40(8), 913–929.',
  59: '[59] Dempster, A. P., Laird, N. M., and Rubin, D. B. (1977). Maximum likelihood from incomplete data via the EM algorithm. Journal of the Royal Statistical Society, Series B, 39(1), 1–38.',
  60: '[60] Rubin, D. B. (1987). Multiple Imputation for Nonresponse in Surveys. Wiley. (Book.)',
  61: '[61] Barnard, J., and Rubin, D. B. (1999). Small-sample degrees of freedom with multiple imputation. Biometrika, 86(4), 948–955.',
  62: '[62] White, I. R., Royston, P., and Wood, A. M. (2011). Multiple imputation using chained equations: issues and guidance for practice. Statistics in Medicine, 30(4), 377–399.',
  63: '[63] Nelder, J. A., and Wedderburn, R. W. M. (1972). Generalized linear models. Journal of the Royal Statistical Society, Series A, 135(3), 370–384.',
  64: '[64] McCullagh, P., and Nelder, J. A. (1989). Generalized Linear Models (2nd ed.). Chapman and Hall. (Textbook.)',
  65: '[65] Goldberger, J., Roweis, S., Hinton, G., and Salakhutdinov, R. (2005). Neighbourhood components analysis. Advances in Neural Information Processing Systems, 17, 513–520.',
  66: '[66] Weinberger, K. Q., and Saul, L. K. (2009). Distance metric learning for large margin nearest neighbor classification. Journal of Machine Learning Research, 10, 207–244.',
  67: '[67] Beyer, K., Goldstein, J., Ramakrishnan, R., and Shaft, U. (1999). When is "nearest neighbor" meaningful? Proceedings of the 7th International Conference on Database Theory (ICDT), 217–235.',
  68: '[68] van Buuren, S. (2018). Flexible Imputation of Missing Data (2nd ed.). Chapman and Hall/CRC. (Book.)',
  69: '[69] Cro, S., Morris, T. P., Kenward, M. G., and Carpenter, J. R. (2020). Sensitivity analysis for clinical trials with missing continuous outcome data using controlled multiple imputation: a practical guide. Statistics in Medicine, 39(21), 2815–2842.',
  70: '[70] Ambroise, C., and McLachlan, G. J. (2002). Selection bias in gene extraction on the basis of microarray gene-expression data. Proceedings of the National Academy of Sciences of the United States of America, 99(10), 6562–6566.',
  71: '[71] Rosasco, L., De Vito, E., Caponnetto, A., Piana, M., and Verri, A. (2004). Are loss functions all the same? Neural Computation, 16(5), 1063–1076.',
}

const pickRefs = (ids: number[]) => ids.map((id) => refs[id])

export const mlExperimentContent: Record<string, MlExperimentContent> = {
  'ML-2': {
    level: 'Intermediate',
    levelLabel: 'Intermediate',
    prerequisiteLabel: 'ML-1 (evaluation: stratified cross-validation, resubstitution error); ST-3 (error rates); supervised learning basics',
    unlockLabel: 'ML-10 (Random Forests), ML-11 (Gradient Boosting), cost-sensitive learning',
    aim: 'Understand how decision trees recursively partition feature space using impurity criteria, why unpruned trees overfit noisy data, and how pre-pruning and cost-complexity post-pruning control generalization error.',
    learningObjectives: [
      'Explain how top-down recursive partitioning constructs interpretable tree-structured rules.',
      'State mathematical formulations for node impurity metrics (Entropy, Information Gain, Gain Ratio, Gini impurity) and cost-complexity post-pruning.',
      'Predict how tree depth and leaf capacity govern model variance and generalization bounds.',
      'Recognise overfitting risks when unpruned decision trees act as perfect memorizers on noisy training datasets.',
      'Distinguish pre-pruning from post-pruning, and classification trees from regression trees.',
    ],
    theorySections: [
      {
        title: '1. Top-Down Recursive Partitioning',
        content: [
          'In plain words: a decision tree asks a chain of simple questions about the features, one question per node, until it reaches a leaf that gives the answer.',
          'Tree-structured classifiers [1, 2, 3] map instance spaces X = V × Y into hyper-rectangular decision regions by recursively applying attribute selection tests at non-terminal nodes. Each test splits the instance space, routing samples to descendant leaf nodes that assign class labels. For regression trees [1] a leaf predicts the mean target value of its samples, and a split is chosen to reduce the sum of squared errors instead of an impurity.',
        ].join('\n\n'),
      },
      {
        title: '2. Node Impurity and Splitting Criteria',
        content: [
          'Attribute selection at each node maximizes impurity reduction across class label distributions. Below, M is the number of classes and pᵢ is the share of class i in node D.',
          '- **Information Gain (Entropy-based) [2]:**',
          'Entropy(D) = − Σᵢ₌₁ᴹ pᵢ log₂(pᵢ)',
          'Gain(D, A) = Entropy(D) − Σᵥ∈Values(A) (|Dᵥ| / |D|) Entropy(Dᵥ)',
          '- **Gain Ratio [3]:** information gain favours attributes with many values (an ID column would split the data into pure single-case nodes). Gain ratio divides the gain by the split information to correct this:',
          'GainRatio(D, A) = Gain(D, A) / SplitInfo(D, A)',
          'SplitInfo(D, A) = − Σᵥ∈Values(A) (|Dᵥ| / |D|) log₂(|Dᵥ| / |D|)',
          '- **Gini Impurity Index [1]:**',
          'Gini(D) = 1 − Σᵢ₌₁ᴹ pᵢ²',
        ].join('\n\n'),
      },
      {
        title: '3. Cost-Complexity Post-Pruning and Pre-Pruning',
        content: [
          'Unpruned trees continue splitting until all leaf nodes are pure, capturing random noise and achieving zero resubstitution error. Cost-complexity post-pruning [1] clips subtrees to minimize an objective function balancing resubstitution error R(T) against tree size |T| (the number of leaves):',
          'Rα(T) = R(T) + α|T|',
          'where α ≥ 0 is a complexity parameter tuned via cross-validation to locate the right-sized tree. Pre-pruning instead stops growth early (maximum depth, minimum samples per leaf, minimum impurity decrease); it is cheap, but it can stop before a split that only pays off lower in the tree. Esposito et al. [4] compare several post-pruning methods, and Wang et al. [5] study feature selection, smoothing and pruning when tests carry costs.',
        ].join('\n\n'),
      },
      {
        title: '4. Overfitting vs. Generalization',
        content: [
          'Full tree induction yields 100% resubstitution accuracy (acc_resub = 100%) as long as no identical inputs carry different labels, but exhibits high estimation variance and degrades generalization performance on unseen test data. A single tree is therefore pruned or depth-limited; in a random forest (ML-10) the trees are deliberately grown deep and averaging controls the variance instead.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Axis-Aligned Partitioning:** Split decisions are orthogonal to feature axes, making diagonal or nonlinear decision boundaries inefficient to capture without extensive depth.',
          '- **Greedy Heuristic Search:** Local split selection at each node does not guarantee a globally optimal tree topology.',
          '- **Structural Instability:** Small variations in training sample distributions can drastically alter top-level node splits without pruning constraints.',
          '- **Zero Training Error Needs Distinct Inputs:** if identical feature vectors carry different labels, even a fully grown tree cannot reach 100% resubstitution accuracy.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Medical diagnostic screening and clinical prognosis profiling.',
          '- Mass spectra classification, rule extraction, and automated decision support systems.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Tree pruning and generalization (illustrative numbers).** Inducing an unpruned decision tree on a noise-contaminated dataset yields a 100% resubstitution training accuracy (acc_resub = 100%). However, testing on independent holdout data shows an error rate of 35%. Applying cost-complexity post-pruning with 10-fold cross-validation evaluates tree size penalty α. Selecting optimal α collapses overfitted leaf nodes, reducing tree leaf count from 45 to 8 and improving generalization test accuracy from 65% to 84%.',
          '**Gain ratio by hand.** A node has 10 samples (6 Yes, 4 No). The attribute Outlook splits them into Sunny (1 Yes, 3 No), Overcast (3 Yes, 0 No) and Rain (2 Yes, 1 No). Entropy of the node = 0.971. Weighted child entropy = 0.4(0.811) + 0.3(0) + 0.3(0.918) = 0.600, so Gain = 0.371. SplitInfo = −(0.4 log₂0.4 + 0.3 log₂0.3 + 0.3 log₂0.3) = 1.571, so GainRatio = 0.371 / 1.571 = 0.236.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Max Tree Depth / Min Samples Leaf | Pre-pruning: bounds recursive partitioning depth to constrain tree complexity.',
          'Splitting Metric (Gini / Entropy / Gain Ratio) | Measures node impurity reduction for optimal attribute selection.',
          'Cost-Complexity Alpha (α) | Trades off tree size against training error to identify right-sized trees.',
          'Stratified 10-Fold CV Evaluation | Estimates generalisation error for each candidate tree size, avoiding the optimism of resubstitution; report final performance on data not used for tuning (ML-1).',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([1, 2, 3, 4, 5]),
    exercises: [
      {
        question: 'A node holds 10 samples (5 Yes, 5 No). What are its Entropy and Gini impurity?',
        answer: 'Entropy = −(0.5 log₂0.5 + 0.5 log₂0.5) = 1.0. Gini = 1 − (0.5² + 0.5²) = 0.5.',
      },
      {
        question: 'Compare two subtrees under Rα(T) = R(T) + α|T|: Tree 1 has R = 0.08, |T| = 12 and Tree 2 has R = 0.14, |T| = 5. At what value of α do they tie?',
        answer: '0.08 + 12α = 0.14 + 5α ⇒ 7α = 0.06 ⇒ α ≈ 0.0086. For α > 0.0086, the smaller Tree 2 is preferred.',
      },
      {
        question: 'Why does Information Gain favour a unique ID column, and how does Gain Ratio fix it?',
        answer: 'An ID column splits every row into pure 1-sample leaves, maximizing Information Gain. Gain Ratio divides Gain by SplitInfo, which is very large for many-valued splits, penalizing the ID attribute.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is the difference between pre-pruning and post-pruning?',
        answer: 'Pre-pruning stops tree growth early (e.g., max depth or min leaf samples), which is cheap but can miss splits that pay off later. Post-pruning grows a full tree and then clips subtrees using cost-complexity pruning guided by cross-validation.',
      },
      {
        question: 'Why can an unpruned tree still fail to reach 100% training accuracy?',
        answer: 'If identical feature vectors carry different class labels (conflicting duplicates), no axis-aligned split can separate them.',
      },
      {
        question: 'How does a regression tree differ from a classification tree?',
        answer: 'A classification tree minimizes impurity (Gini or Entropy) and predicts class labels; a regression tree reduces sum of squared errors and predicts the mean target value in each leaf.',
      },
      {
        question: 'Why should cross-validation rather than resubstitution error choose α?',
        answer: 'Resubstitution error always favors deeper, larger trees and measures memorization rather than generalization on unseen data.',
      },
    ],
  },

  'ML-3': {
    level: 'Beginner',
    levelLabel: 'Beginner / Intermediate',
    prerequisiteLabel: 'ML-1 (cross-validation and the .632 bootstrap); ST-1 (distributions); vector spaces and proximity metrics',
    unlockLabel: 'Kernel regression, nonparametric density estimation',
    aim: 'Classify points by their nearest examples and explore how distance metrics, neighbor count k, feature scaling, and high-dimensional noise shape predictions and generalization.',
    learningObjectives: [
      'Explain nonparametric memory-based classification without explicit training phases.',
      'State mathematical formulations for distance metrics and neighbor voting functions.',
      'Predict how neighbor choice k governs decision boundary smoothness and bias-variance trade-offs.',
      'Recognise training set memorization traps and storage complexities in lazy learning algorithms.',
      'Explain the curse of dimensionality and how ties and categorical features are handled.',
    ],
    theorySections: [
      {
        title: '1. Nonparametric Instance Mapping',
        content: [
          'In plain words: to classify a new case, find the k most similar stored cases and let them vote.',
          'The algorithm [6] maps an unlabelled instance v ∈ V to a target class label y ∈ Y by storing the complete training dataset D = {(v₁, y₁), (v₂, y₂), …, (vₙ, yₙ)} directly without estimating fixed parametric model weights.',
        ].join('\n\n'),
      },
      {
        title: '2. Distance Function, Voting and Ties',
        content: [
          'Proximity across continuous feature space is evaluated using vector norm functions, such as Euclidean distance (Manhattan and Minkowski distances are common alternatives):',
          'd(vᵢ, vⱼ) = √( Σₘ₌₁ᵖ (vᵢ,ₘ − vⱼ,ₘ)² )',
          'Given query vector v, the classifier identifies the set of k nearest training instances Nₖ(v) and predicts class label ŷ via majority voting:',
          'ŷ = argmax_{y∈Y} Σ_{i∈Nₖ(v)} δ(yᵢ, y)',
          'where δ(a, b) = 1 if a = b and 0 otherwise. For categorical attributes a mismatch (Hamming) distance counts the attributes that differ; for mixed data a combined measure such as Gower distance is used. In a two-class problem an odd k avoids tied votes; with more classes, ties can be broken by the nearest neighbour or by weighting each vote by 1/d.',
        ].join('\n\n'),
      },
      {
        title: '3. Asymptotic Error Bounds',
        content: [
          'As training sample size n → ∞, the 1-nearest neighbor error rate R₁ₙₙ is asymptotically bounded relative to the Bayes error rate R* (Cover and Hart [7]), where M is the number of classes:',
          'R* ≤ R₁ₙₙ ≤ R* (2 − (M / (M − 1)) R*) ≤ 2R*',
        ].join('\n\n'),
      },
      {
        title: '4. Neighborhood Parameter k Dynamics',
        content: [
          'Setting k = 1 transforms the model into a perfect memorizer (acc_resub = 100%, provided no identical inputs carry different labels), leading to complex decision boundaries sensitive to local noise. Increasing k averages predictions over larger neighborhoods, smoothing boundaries while increasing potential estimation bias if k becomes too large relative to sample size. Altman [9] connects k-NN to kernel smoothing and regression.',
        ].join('\n\n'),
      },
      {
        title: '5. Search Cost and Speed-Ups',
        content: [
          'Brute-force search computes the distance from the query to all n stored points, each costing p operations, so one query costs O(np). For low-dimensional data, kd-trees and ball trees [8] reduce the search cost, but they lose their advantage as the dimension p grows.',
        ].join('\n\n'),
      },
      {
        title: '6. Curse of Dimensionality',
        content: [
          'In high dimensions with many uninformative features, the distances from a query to its nearest and farthest points become almost equal (their ratio tends to 1 for random data), so "nearest" loses meaning and accuracy drops [10, 67]. The remedies below all work the same way: they remove or down-weight uninformative directions before distances are computed.',
          '**How to reduce the damage.** Apply every step below inside the cross-validation folds (see the leakage warning in ML-1).',
          '- **Feature selection:** drop features that carry no information about the class (univariate filters, or a wrapper chosen by cross-validation) so that they no longer contribute to the distance.',
          '- **Dimensionality reduction before KNN (PCA + KNN):** project onto the first few principal components (ML-5) and run KNN in that space. This works when the class signal lies in high-variance directions. PCA is unsupervised and can discard low-variance directions that matter for the classes, so choose the number of components by cross-validation.',
          '- **Supervised projection and metric learning:** learn the distance from the labels, for example Neighbourhood Components Analysis (NCA) [65], Large Margin Nearest Neighbour (LMNN) [66] or an LDA projection. These learn a matrix L and use d(v, v′) = ‖L(v − v′)‖, which stretches class-relevant directions and shrinks irrelevant ones.',
          '- **Distance-weighted voting (1/d):** limits the influence of far neighbours and breaks ties, but it does not cure distance concentration on its own; combine it with one of the steps above.',
          '- **Other distances:** L1 (Manhattan) or cosine distance are often less affected than Euclidean distance on sparse, high-dimensional data, but this should be checked by validation.',
          '- **Standardisation is a different fix:** it puts features on a common scale so that large-range features do not dominate; it does not remove irrelevant features and so does not cure the curse of dimensionality.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Storage and Query Complexity:** Requires retaining all training instances in memory and computing pairwise distances during inference (O(np) brute-force search per query).',
          '- **Sensitivity to Feature Scaling:** Features with larger numerical ranges dominate distance calculations unless features are standardized.',
          '- **Memorization Trap in Evaluation:** 1-NN yields zero training error (acc_resub = 100%, for inputs without conflicting duplicates), causing standard resubstitution and simple bootstrap estimators to severely overestimate real-world accuracy.',
          '- **Dimensionality:** many irrelevant features make distances uninformative.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Nonparametric pattern classification and multi-attribute instance recognition.',
          '- Medical diagnostic mapping and localized continuous regression modeling.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Bootstrap optimism trap in 1-NN.** Evaluating a 1-NN classifier on a random noise dataset with two equiprobable classes yields a 100% resubstitution training accuracy (acc_resub = 100%). However, the true predictive accuracy is 50%. Using the .632 bootstrap formula (acc_oob is the out-of-bag accuracy):',
          'acc_boot = 0.632 · acc_oob + 0.368 · acc_resub',
          'Plugging in values gives acc_boot = 0.632(50%) + 0.368(100%) = 68.4%, overestimating true performance due to 1-NN memorization. Stratified cross-validation correctly estimates the true 50% performance.',
          '**Voting by hand (illustrative).** Training points: P1 (3, 2) class 0; P2 (4, 4) class 1; P3 (5, 3) class 1; P4 (1, 1) class 0; P5 (2, 1) class 0. Query (3, 3). The Euclidean distances are 1.000, 1.414, 2.000, 2.828 and 2.236, so the neighbours in order are P1, P2, P3, P5, P4. With k = 1 the prediction is class 0; with k = 3 the votes are 0, 1, 1 and the prediction is class 1; with k = 5 the votes are 0, 1, 1, 0, 0 and the prediction is class 0. The answer depends on k, so k must be chosen by validation.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Number of Neighbors (k) | Balances local noise sensitivity (k = 1) against global neighborhood smoothing.',
          'Distance Metric (Euclidean / Minkowski / Hamming) | Defines spatial proximity calculations across continuous or categorical features.',
          'Distance Weighting (1/d) | Scales neighbor vote contributions inversely with spatial distance.',
          'Search Structure (brute force / kd-tree / ball tree) | Controls the cost of finding the neighbours.',
          'Stratified k-Fold CV Protocol | Evaluates true predictive accuracy without memorization optimism.',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([6, 7, 8, 9, 10, 65, 66, 67]),
    exercises: [
      {
        question: 'Find the Euclidean distance between A(2, 3) and B(5, 7).',
        answer: '√((5 − 2)² + (7 − 3)²) = √(9 + 16) = 5.',
      },
      {
        question: 'For a 1-NN classifier on random noise with acc_oob = 50% and acc_resub = 100%, what does the .632 bootstrap give?',
        answer: 'acc_boot = 0.632(50%) + 0.368(100%) = 68.4%, which overestimates the true 50% accuracy.',
      },
      {
        question: 'If the Bayes error rate is R* = 0.10 for a 2-class problem (M = 2), what is the Cover–Hart asymptotic upper bound on 1-NN error?',
        answer: 'R*(2 − 2R*) = 0.10 × (2 − 0.20) = 0.18 (and always ≤ 2R* = 0.20).',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why is KNN called a lazy or nonparametric learner?',
        answer: 'It has no explicit training phase that learns fixed weights; it stores the training set and computes distances only at prediction time.',
      },
      {
        question: 'Does standardizing features cure the curse of dimensionality?',
        answer: 'No. Standardization stops large-range features from dominating distances, but it does not remove irrelevant features that cause distance concentration.',
      },
      {
        question: 'How does k control the bias–variance trade-off in KNN?',
        answer: 'Small k (e.g., k = 1) gives low bias and high variance (jagged boundaries memorizing noise). Large k smooths the boundary, reducing variance but increasing bias.',
      },
      {
        question: 'How can ties be broken in KNN voting?',
        answer: 'For binary problems choose odd k; for multiple classes use 1/d distance-weighted voting or assign the label of the single nearest neighbour.',
      },
    ],
  },

  'ML-4': {
    level: 'Intermediate',
    levelLabel: 'Intermediate',
    prerequisiteLabel: 'ST-2 (means and variances); linear algebra, vector geometry and optimization',
    unlockLabel: 'Gaussian Mixture Models, Hierarchical Vector Quantization',
    aim: 'Step through centroid assignment and updates in K-Means, compare random vs. k-means++ initialization, and choose K using elbow and silhouette diagnostics while inspecting non-spherical and outlier limitations.',
    learningObjectives: [
      'Explain unsupervised dataset partitioning via objective centroid optimization.',
      'State mathematical formulations for within-cluster variance minimization and iterative cluster updates.',
      'Predict how initial centroid seed placement governs convergence rate and cluster quality.',
      'Recognise structural limitations regarding non-spherical cluster geometries and local minima traps.',
      'Choose the number of clusters K with the elbow and silhouette methods, and handle empty clusters and outliers.',
    ],
    theorySections: [
      {
        title: '1. Unsupervised Objective Minimization',
        content: [
          'In plain words: K-means places K centres, assigns every point to its nearest centre, moves each centre to the middle of its points, and repeats until nothing changes.',
          'Given an unlabelled dataset of n observations v₁, v₂, …, vₙ ∈ ℝᵖ, the algorithm [11] partitions instances into K disjoint clusters S = {S₁, S₂, …, Sₖ} to minimize total within-cluster sum of squares (quantization error / inertia):',
          'J = Σₖ₌₁ᴷ Σ_{vᵢ∈Sₖ} ‖vᵢ − μₖ‖²',
          'where μₖ represents the mean vector (centroid) of cluster Sₖ:',
          'μₖ = (1 / |Sₖ|) Σ_{vᵢ∈Sₖ} vᵢ',
        ].join('\n\n'),
      },
      {
        title: '2. Lloyd\'s Assignment-Update Algorithm',
        content: [
          'The optimization process of Lloyd [12] alternates between two sequential steps until centroid positions stabilize. This loop is often called "hard EM": it resembles the E and M steps of the Expectation-Maximization algorithm for a mixture of spherical Gaussians with equal variances when each point is assigned wholly to one cluster, but it is not EM itself. (MacQueen\'s original version [11] updates a centroid after each single assignment.)',
          '- **Assignment Step:** Assign each observation vector to its closest cluster centroid via Euclidean distance:',
          'Sₖ⁽ᵗ⁾ = { vᵢ : ‖vᵢ − μₖ⁽ᵗ⁾‖² ≤ ‖vᵢ − μⱼ⁽ᵗ⁾‖²  ∀j, 1 ≤ j ≤ K }',
          '- **Update Step:** Recalculate cluster centroids based on the mean of newly assigned instances:',
          'μₖ⁽ᵗ⁺¹⁾ = (1 / |Sₖ⁽ᵗ⁾|) Σ_{vᵢ∈Sₖ⁽ᵗ⁾} vᵢ',
        ].join('\n\n'),
      },
      {
        title: '3. Centroid Seeding Dynamics',
        content: [
          'Standard uniform random initialization is vulnerable to trapping in poor local optima [13]. The k-means++ method [14] chooses the first centre uniformly at random, then each next centre with probability proportional to the squared distance D(v)² from the nearest centre already chosen. This spaces the initial centres out and gives an expected quality guarantee, E[J] ≤ 8(ln K + 2) J_opt (an O(log K) approximation). It improves the expected solution; it does not guarantee the global minimum, so several restarts are still advised.',
        ].join('\n\n'),
      },
      {
        title: '4. Monotonic Convergence',
        content: [
          'The objective function J never increases at any iteration, and there are only finitely many partitions, so the algorithm converges in a finite number of iterations to a stationary local minimum, which need not be the global minimum.',
        ].join('\n\n'),
      },
      {
        title: '5. Choosing K, Empty Clusters and Outliers',
        content: [
          'Inertia J always falls as K grows (it is 0 when K = n), so J alone cannot choose K. Two common aids are the elbow plot (J against K, looking for the bend) and the silhouette score [54], s(i) = (b(i) − a(i)) / max(a(i), b(i)), where a(i) is the mean distance to the own cluster and b(i) the mean distance to the nearest other cluster. A cluster can become empty; a common fix is to re-seed its centroid at the point farthest from its centroid. Because centroids are means, outliers pull them away from the bulk of the points; scale features before clustering. For very large data, Mini-Batch K-means [55] uses small random batches (see also the survey [15]).',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Pre-specified Cluster Count K:** Requires defining the target cluster count K prior to running partitioning.',
          '- **Spherical Geometry Assumption:** Euclidean distance metrics implicitly assume isotropic, hyperspherical clusters of similar variance and density.',
          '- **Sensitivity to Initial Conditions:** Poor initial seed placement can trap execution in suboptimal local minima.',
          '- **Sensitivity to Outliers and Scale:** means are pulled by extreme points, and large-range features dominate the distance.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Signal processing, image compression, and least-squares vector quantization.',
          '- Exploratory data synthesis, customer profiling, and automated pattern grouping.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Centroid initialization and local minima (illustrative numbers).** Clustering a synthetic dataset with K = 3 using standard random seed initialization places two initial centroids within a single dense cluster. The iterative update converges to a local minimum with high total quantization error J = 412.5. Applying k-means++ seeding spaces out initial centers across the three data concentrations, and the algorithm converges in 6 iterations to a better solution with lower total inertia J = 184.2. Seeding improves the expected outcome; it does not prove that this solution is the global minimum.',
          '**One-dimensional run by hand.** Data 1, 2, 4, 11, 12, 15 with K = 2 and initial centres 1 and 2. Iteration 1: cluster 1 = {1}, cluster 2 = {2, 4, 11, 12, 15}; the new centres are 1 and 44/5 = 8.8. Iteration 2: cluster 1 = {1, 2, 4}, cluster 2 = {11, 12, 15}; the new centres are 2.333 and 12.667, with J = 4.667 + 8.667 = 13.333. Iteration 3: no point moves, so the algorithm stops.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Number of Clusters (K) | Defines target partition count across multivariate feature space.',
          'Seeding Strategy (k-means++) | Controls initial seed selection to improve the expected solution and avoid poor local minima.',
          'Number of Restarts | Repeats the run from different seeds and keeps the lowest J.',
          'Max Iterations / Tolerance | Defines numerical convergence thresholds for centroid stability.',
          'Inertia Metric (J) | Measures total within-cluster sum-of-squared deviation.',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([11, 12, 13, 14, 15, 54, 55]),
    exercises: [
      {
        question: 'One cluster contains points {1, 2, 4}. What is its centroid μ and its contribution to inertia J?',
        answer: 'μ = (1 + 2 + 4)/3 ≈ 2.333. Contribution to J = (1 − 2.333)² + (2 − 2.333)² + (4 − 2.333)² = 1.778 + 0.111 + 2.778 = 4.667.',
      },
      {
        question: 'A point has mean distance a(i) = 1.2 to its own cluster and b(i) = 4.0 to the nearest other cluster. What is its silhouette score?',
        answer: 's(i) = (4.0 − 1.2) / max(1.2, 4.0) = 2.8 / 4.0 = 0.70 (well-clustered).',
      },
      {
        question: 'What is the inertia J when K equals the number of distinct data points n?',
        answer: 'J = 0, because each point is its own centroid.',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why can inertia J alone not be used to choose K?',
        answer: 'J strictly decreases as K grows and hits 0 when K = n; instead we look for an elbow bend and combine it with the silhouette score.',
      },
      {
        question: 'How does k-means++ improve upon random initialization?',
        answer: 'It picks subsequent centres with probability proportional to D(v)² from the nearest chosen centre, spacing them out and achieving an O(log K) expected bound.',
      },
      {
        question: 'Why does K-Means struggle with moons, rings, or outliers?',
        answer: 'Euclidean centroids assume isotropic, spherical clusters of similar size, and means are strongly pulled by extreme outliers.',
      },
      {
        question: 'How do you handle an empty cluster during K-Means updates?',
        answer: 'Re-seed its centroid at the point farthest from its current centroid (or use multiple restarts with k-means++).',
      },
    ],
  },

  'ML-1': {
    level: 'Intermediate',
    levelLabel: 'Intermediate / Advanced',
    prerequisiteLabel: 'ST-1 (distributions); ST-2 (sampling); ST-3 (error rates); ST-4 (bootstrap)',
    unlockLabel: 'Nested Cross-Validation, Unbiased Hyperparameter Selection; recommended before ML-2 and ML-3',
    aim: 'Evaluate models rigorously using holdout splits, stratified/grouped/repeated k-fold CV, nested CV, and the .632 bootstrap, while diagnosing leakage, selection bias, and imbalanced-class metrics.',
    learningObjectives: [
      'Explain operational differences between holdout, k-fold cross-validation, leave-one-out, and bootstrap estimators.',
      'State mathematical formulations for stratified k-fold cross-validation and the .632 bootstrap estimator.',
      'Predict how algorithm stability, sample size, and fold count k impact estimator bias and variance.',
      'Recognise estimation failure modes including leave-one-out instability and selection bias in model selection.',
      'Choose suitable metrics for imbalanced data and keep preprocessing inside the folds to avoid leakage.',
    ],
    theorySections: [
      {
        title: '1. Classifier Accuracy, Loss and Other Metrics',
        content: [
          'In plain words: to know how a model will behave on new data, test it on data it has not seen, and do that in a way that does not quietly reuse the same data twice.',
          'Under a 0/1 loss function, classifier accuracy acc across instance space X = V × Y is defined as:',
          'acc = Pr(C(v) = y)',
          'For a holdout test partition Dₕ of size h, the holdout accuracy estimator accₕ is:',
          'accₕ = (1 / h) Σ_{(vᵢ, yᵢ)∈Dₕ} δ(I(Dₜ, vᵢ), yᵢ)',
          'where Dₜ = D \\ Dₕ is the training set. Accuracy can mislead when classes are imbalanced: with 99% negatives, a classifier that always says "negative" scores 99%. Better summaries are precision = TP/(TP + FP), recall = TP/(TP + FN), the F1 score = 2PR/(P + R), and the area under the ROC curve [57] or, for rare positives, the precision-recall curve [56].',
        ].join('\n\n'),
      },
      {
        title: '2. Stratified, Repeated and Grouped k-Fold Cross-Validation',
        content: [
          'Dataset D of size n is randomly split into k mutually exclusive, equal-sized folds D₁, D₂, …, Dₖ preserving class label proportions [16, 17, 18]. The cross-validation estimate acc_cv is:',
          'acc_cv = (1 / n) Σ_{(vᵢ, yᵢ)∈D} δ(I(D \\ D_(i), vᵢ), yᵢ)',
          'where D_(i) denotes the fold containing instance xᵢ = (vᵢ, yᵢ). If the learning algorithm is stable under fold deletions, estimator variance is approximated by:',
          'Var(acc_cv) ≈ acc_cv(1 − acc_cv) / n',
          'Repeating k-fold CV with different random splits reduces the variance caused by one particular split. When rows are dependent (several rows per patient, site or time block), use grouped folds so that all rows of a group stay in the same fold [58]; for time series, test only on data later than the training data. To avoid leakage, every data-dependent step (scaling, imputation, feature selection) must be fitted on the training folds only and then applied to the test fold.',
          'Data leakage warning: Every step that learns something from the data (scaling, imputation, feature selection, PCA, resampling, target encoding) must be fitted on the training folds only. If it is fitted on the whole data set before cross-validation, information from the test folds shapes the model and the score becomes optimistic, sometimes wildly so.',
          '```python\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.feature_selection import SelectKBest, f_classif\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.model_selection import cross_val_score\n\n# WRONG: the scaler and the selector see every row (and every label) before CV\nX_s = StandardScaler().fit_transform(X)\nX_s = SelectKBest(f_classif, k=20).fit_transform(X_s, y)\nscores = cross_val_score(LogisticRegression(), X_s, y, cv=5)\n\n# RIGHT: refit every step on the training folds only, inside each split\npipe = make_pipeline(StandardScaler(),\n                     SelectKBest(f_classif, k=20),\n                     LogisticRegression())\nscores = cross_val_score(pipe, X, y, cv=5)\n```',
          'Scaling alone leaks only a little; steps that use the labels, such as feature selection, leak badly [70].',
        ].join('\n\n'),
      },
      {
        title: '3. The .632 Bootstrap Estimator',
        content: [
          'Sampling n instances uniformly with replacement yields a probability of (1 − 1/n)ⁿ ≈ e⁻¹ ≈ 0.368 that an instance is omitted from a training sample, leaving an expected fraction of 0.632n distinct instances. Over b bootstrap samples, the .632 bootstrap estimator is:',
          'acc_boot = (1 / b) Σᵢ₌₁ᵇ (0.632 · acc_oob,i + 0.368 · acc_resub)',
          'where acc_oob,i is accuracy on the unselected (out-of-bag) test instances of sample i and acc_resub is resubstitution training accuracy.',
        ].join('\n\n'),
      },
      {
        title: '4. Instability, Selection Bias and Nested Cross-Validation',
        content: [
          'Leave-one-out (k = n) is almost unbiased but suffers high variance and catastrophic failure on unstable majority classifiers. Reusing validation folds for both hyperparameter optimization and performance evaluation introduces optimistic selection bias [20, 21]. Nested cross-validation removes it: an inner loop tunes the hyperparameters on each outer training set, and the outer folds measure performance; the cost is K_outer × K_inner × (number of settings) model fits. When two algorithms are compared, a plain paired t-test over CV folds has an inflated Type I error because the training sets overlap; the 5×2 cv test [19] is one remedy.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Independent and Identically Distributed (i.i.d.) Data:** Assumes sample instances are independently sampled from an identical distribution; grouped or time-ordered data need grouped or forward-chaining folds.',
          '- **Instability Breakdown:** Leave-one-out cross-validation can yield 0% estimated accuracy on balanced random datasets using majority predictors.',
          '- **Selection Bias:** Evaluating model selection choices on validation splits without nested outer loops leads to optimistically biased error estimates.',
          '- **Leakage:** fitting scalers, imputer or feature selectors on all data before splitting makes the estimate optimistic.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Model selection, algorithm comparison, and predictive performance validation.',
          '- Hyperparameter tuning and risk assessment across machine learning workflows.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Leave-one-out failure vs. stratified 10-fold CV.** Evaluating a majority prediction algorithm on a 3-class dataset (50 samples per class, 150 total) using leave-one-out cross-validation (k = n) removes 1 test instance. The remaining training set contains 49 instances of the test class and 50 instances of the other two classes. The majority algorithm predicts one of the 50-instance classes, failing on every test instance and yielding an estimated accuracy of 0% with zero variance. Applying stratified 10-fold cross-validation retains equal class proportions in every fold, correctly estimating the true baseline accuracy of 33.3%.',
          '**Cost of nested CV and the value of F1 (illustrative).** With 5 outer folds, 3 inner folds and 10 settings, the inner loops fit 5 × 3 × 10 = 150 models. On a dataset with 1% positives, a model that never predicts "positive" has 99% accuracy but recall 0 and F1 = 0.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Fold Count (k = 10) | A good compromise between the pessimistic bias of small k and the variance and cost of k = n.',
          'Stratification Flag | Preserves class label proportions across folds to minimize variance.',
          'Repeats / Group Labels | Repeated splits reduce split-to-split variance; group labels keep dependent rows together.',
          'Metric (accuracy / precision / recall / F1 / AUC) | Chooses what is measured; accuracy alone misleads on imbalanced data.',
          'Bootstrap Iterations (b) | Sets uniform sampling iterations for the .632 bootstrap estimator.',
          'Nested Cross-Validation Split | Eliminates selection bias during hyperparameter tuning.',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([16, 17, 18, 19, 20, 21, 56, 57, 58, 70]),
    exercises: [
      {
        question: 'In a dataset with 1% positives, a classifier always predicts negative. What are its accuracy, recall, and F1 score?',
        answer: 'Accuracy = 99%, Recall = 0, and F1 = 0 — showing why accuracy misleads on imbalanced data.',
      },
      {
        question: 'How many inner-loop model fits does nested CV perform with 5 outer folds, 3 inner folds, and 10 hyperparameter settings?',
        answer: '5 × 3 × 10 = 150 inner-loop model fits.',
      },
      {
        question: 'With TP = 8, FP = 2, FN = 4, compute precision, recall, and F1.',
        answer: 'Precision = 8/10 = 0.80, Recall = 8/12 = 0.667, F1 = 2(0.80)(0.667)/(0.80 + 0.667) ≈ 0.727.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is data leakage in cross-validation?',
        answer: 'Fitting any data-dependent preprocessing step (scaling, imputation, PCA, feature selection) on the entire dataset before splitting, letting test-fold information influence training.',
      },
      {
        question: 'Why does nested cross-validation eliminate selection bias?',
        answer: 'It separates hyperparameter tuning (inner loop) from final performance evaluation (outer loop), so the outer test folds are never used to select settings.',
      },
      {
        question: 'Why can leave-one-out CV give 0% accuracy on a balanced majority classifier?',
        answer: 'Removing one instance makes its class a minority in the remaining training fold, so the majority predictor always predicts a different class and fails on every test point.',
      },
      {
        question: 'When should you use grouped or temporal splits instead of standard k-fold CV?',
        answer: 'When rows are dependent (multiple rows per patient/site) use grouped folds; for time series, always test on future data later than the training window.',
      },
    ],
  },

  'ML-5': {
    level: 'Intermediate',
    levelLabel: 'Intermediate',
    prerequisiteLabel: 'ST-2 (variance and covariance); linear algebra (eigenvalues, SVD) and covariance matrices',
    unlockLabel: 'Factor Analysis, Manifold Learning, High-Dimensional Feature Extraction; helps ML-3 in high dimensions',
    aim: 'Compute principal directions from a centered data matrix via eigen-decomposition or SVD, choose k using explained variance ratio, and inspect scaling sensitivity and reconstruction error.',
    learningObjectives: [
      'Explain variance-maximizing linear transformations for feature dimension reduction.',
      'State mathematical formulations for covariance matrix eigen-decomposition and Singular Value Decomposition (SVD).',
      'Predict how cumulative variance ratio guides subspace dimension selection.',
      'Recognise limitations regarding linear subspace assumptions and feature scale sensitivity.',
      'Reconstruct data from k components, choose k, and explain why PCA maximises variance rather than class separation.',
    ],
    theorySections: [
      {
        title: '1. Variance Maximization and Dimensionality Reduction',
        content: [
          'In plain words: PCA rotates the axes so that the first axis points along the direction in which the data vary most, the second along the next most, and so on; keeping only the first few axes compresses the data.',
          'The algorithm [22, 23] transforms an n × p centered data matrix X into an orthogonal set of uncorrelated variables (principal components) ordered by the magnitude of variance retained. The first direction solves max wᵀΣw subject to wᵀw = 1. Writing the Lagrangian wᵀΣw − λ(wᵀw − 1) and setting its derivative to zero gives Σw = λw, so the best direction is the eigenvector with the largest eigenvalue, and the variance it captures is that eigenvalue. Equivalently, PCA minimises the total squared reconstruction error of projecting the data onto k directions. PCA maximises variance, not class separation: a direction with large variance need not separate the classes (supervised methods such as LDA address that).',
        ].join('\n\n'),
      },
      {
        title: '2. Covariance Matrix Eigen-Decomposition',
        content: [
          'Computes the sample covariance matrix Σ and solves the characteristic eigenvalue-eigenvector equation:',
          'Σ = (1 / (n − 1)) XᵀX',
          'Σwⱼ = λⱼwⱼ',
          'where λ₁ ≥ λ₂ ≥ … ≥ λₚ ≥ 0 are the sorted eigenvalues and wⱼ are the orthonormal eigenvector loadings satisfying wⱼᵀwₖ = δⱼₖ.',
        ].join('\n\n'),
      },
      {
        title: '3. Singular Value Decomposition (SVD), Projection and Reconstruction',
        content: [
          'For high-dimensional datasets, SVD directly decomposes the centered data matrix X:',
          'X = USVᵀ',
          'where the right singular vectors V correspond to principal directions wⱼ, and singular values sⱼ relate to eigenvalues by λⱼ = sⱼ² / (n − 1). The low-dimensional projection onto k components, and the reconstruction from it, are:',
          'Zₖ = XVₖ',
          'X̂ₖ = ZₖVₖᵀ',
          'The total squared reconstruction error equals the discarded part of the spectrum, Σ_{j>k} sⱼ² = (n − 1) Σ_{j>k} λⱼ.',
        ].join('\n\n'),
      },
      {
        title: '4. Explained Variance Ratio and Choosing k',
        content: [
          'The fraction of total variance captured by the first k principal components is evaluated by:',
          'EVRₖ = (Σⱼ₌₁ᵏ λⱼ) / (Σⱼ₌₁ᵖ λⱼ)',
          'Common rules for choosing k: take the smallest k whose cumulative EVR reaches a target such as 90% or 95%; look for the elbow of the scree plot (eigenvalues against index); or choose the k that gives the best cross-validated performance of the downstream model.',
        ].join('\n\n'),
      },
      {
        title: '5. Sign and Rotation Ambiguity',
        content: [
          'Each direction wⱼ is defined only up to sign: −wⱼ is equally valid, so the signs of loadings should not be interpreted across runs or software. If two eigenvalues are equal, any rotation within their plane is equally valid.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Linearity Constraint:** Assumes dataset structure is adequately captured by linear combinations of original attributes.',
          '- **Scale Sensitivity:** Variables with larger numerical variances dominate principal directions unless data is standardized.',
          '- **Orthonormal Subspace:** Enforces orthogonal coordinate axes, which may fail to capture non-orthogonal underlying factors.',
          '- **Variance Is Not Relevance:** the top components may carry variance that is unrelated to the target.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- High-dimensional visual exploratory analysis and noise reduction.',
          '- Data compression, image processing, and signal feature extraction.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Cumulative variance subspace projection (illustrative numbers).** A dataset with p = 10 features has a total variance sum Σλᵢ = 50.0. Evaluating the top 3 eigenvalues yields λ₁ = 28.0, λ₂ = 12.0, and λ₃ = 5.0. Calculating cumulative explained variance:',
          'EVR₃ = (28.0 + 12.0 + 5.0) / 50.0 = 45.0 / 50.0 = 0.90 (90%)',
          'Projecting raw features onto the top 3 principal components reduces dimensionality from 10 dimensions to 3 while preserving 90% of total dataset variation.',
          '**Projection and reconstruction by hand.** Centered data with covariance matrix Σ = [[1, 0.5], [0.5, 1]] has eigenvalues 1.5 and 0.5, with eigenvectors (1, 1)/√2 and (1, −1)/√2, so EVR₁ = 1.5/2 = 0.75. The point (2, 0) has score z₁ = (2 + 0)/√2 = 1.414 on the first component; its reconstruction from k = 1 is z₁(1, 1)/√2 = (1, 1), with squared error (2 − 1)² + (0 − 1)² = 2, which equals its discarded score z₂² = ((2 − 0)/√2)² = 2.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Component Count (k) | Sets target subspace dimension to retain desired cumulative variance.',
          'Centering and Scaling | Centering is always required; scaling to unit variance is needed when features have different units or ranges.',
          'SVD Solver Selection | Chooses full, randomized, or truncated SVD for computational efficiency.',
          'Explained Variance Ratio | Measures retained signal fraction for dimensionality selection.',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([22, 23, 24]),
    exercises: [
      {
        question: 'Eigenvalues of a covariance matrix are [28, 12, 5, 3, 2] (sum = 50). What is EVR₃?',
        answer: '(28 + 12 + 5) / 50 = 45 / 50 = 0.90 (90% variance retained).',
      },
      {
        question: 'With w₁ = (1, 1)/√2, project centered point (2, 0) onto PC1 and compute its squared reconstruction error.',
        answer: 'z₁ = 2/√2 = 1.414, reconstruction x̂₁ = (1, 1), squared error = (2 − 1)² + (0 − 1)² = 2.',
      },
      {
        question: 'If Σ has n = 101 samples and the top singular value of centered X is s₁ = 20, what is eigenvalue λ₁?',
        answer: 'λ₁ = s₁² / (n − 1) = 400 / 100 = 4.0.',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why must data always be centered before PCA, and when should you also scale?',
        answer: 'Centering ensures principal components pass through the data mean. Scale to unit variance when features have different units or ranges; keep raw covariance if all features share meaningful units.',
      },
      {
        question: 'Does the direction of maximum variance always separate classes best?',
        answer: 'No. PCA is unsupervised and ignores class labels; high-variance directions can be orthogonal to class separation.',
      },
      {
        question: 'What does sign ambiguity in PCA loadings mean?',
        answer: 'If wⱼ is an eigenvector then −wⱼ is equally valid, so flipping the sign of a component does not change the subspace.',
      },
      {
        question: 'How is total squared reconstruction error related to discarded eigenvalues?',
        answer: 'It equals (n − 1) times the sum of the discarded eigenvalues Σ_{j>k} λⱼ.',
      },
    ],
  },

  'ML-6': {
    level: 'Intermediate',
    levelLabel: 'Intermediate',
    prerequisiteLabel: 'ST-1 (distributions); ST-5 (Bayesian inference); ML-8 (regression models)',
    unlockLabel: 'Multivariate Imputation, Robust Pattern Analysis',
    aim: 'Compare missingness mechanisms (MCAR, MAR, MNAR) and imputation strategies (deletion, mean, regression, EM, MICE), pool uncertainty with Rubin\'s rules, and probe MNAR sensitivity via delta adjustment.',
    learningObjectives: [
      'Explain missing data mechanisms (MCAR, MAR, MNAR) and their impact on analytical bias.',
      'State mathematical formulations for single imputation, Expectation-Maximization (EM), and Multiple Imputation by Chained Equations (MICE).',
      'Predict how variance estimates change between single deterministic imputation and multiple stochastic imputation.',
      'Recognise when listwise deletion or mean imputation distorts sampling distributions.',
      'Choose the number of imputations m, use pooled degrees of freedom, and run a simple MNAR sensitivity analysis.',
    ],
    theorySections: [
      {
        title: '1. Missing Data Taxonomy',
        content: [
          'In plain words: missing values are not just gaps; why they are missing decides whether simple fixes are safe, and a good method must also show how unsure the filled-in values make us.',
          'Define observed data Y_obs, missing data Y_mis, and missingness indicator matrix R [25, 26].',
          '- **Missing Completely at Random (MCAR):** P(R | Y_obs, Y_mis) = P(R).',
          '- **Missing at Random (MAR):** P(R | Y_obs, Y_mis) = P(R | Y_obs).',
          '- **Missing Not at Random (MNAR):** P(R | Y_obs, Y_mis) depends directly on unobserved values Y_mis.',
        ].join('\n\n'),
      },
      {
        title: '2. Simple Fixes and Why They Distort',
        content: [
          '- **Listwise deletion** keeps only complete cases. It is unbiased under MCAR but wastes data, and it is generally biased under MAR because the complete cases are a non-random subset.',
          '- **Mean imputation** replaces each gap by the observed mean. The mean is preserved, but the variance is shrunk (the filled-in values add no spread) and correlations with other variables are weakened.',
          '- **Deterministic regression imputation** predicts each gap from other variables. It makes the filled-in values lie exactly on the regression line, which understates variability and inflates correlations; **stochastic regression imputation** adds a random residual to restore the spread.',
        ].join('\n\n'),
      },
      {
        title: '3. Expectation-Maximization (EM)',
        content: [
          'EM [59] estimates parameters θ of the data model by iterating two steps until the estimates stop changing: the E-step computes the expected complete-data sufficient statistics given Y_obs and the current θ; the M-step re-estimates θ by maximum likelihood from those statistics. It gives a point estimate of θ, not a measure of imputation uncertainty by itself.',
        ].join('\n\n'),
      },
      {
        title: '4. Multiple Imputation by Chained Equations (MICE)',
        content: [
          'MICE [27] specifies univariate conditional distributions P(Yⱼ | Y₋ⱼ, θⱼ) for each incomplete variable and cycles through them, drawing imputations in a Gibbs-like procedure (fully conditional specification) to create m parallel datasets. Because each conditional is specified separately, the set of conditionals may not be compatible with any joint distribution; in practice this is usually harmless, but it should be checked.',
        ].join('\n\n'),
      },
      {
        title: '5. Pooling Rules for Parameter Estimation',
        content: [
          'For m multiply imputed datasets, parameter point estimates Q̂ₗ and variance estimates Uₗ combine into a single estimate (Rubin\'s rules [60]):',
          'Q̄ = (1 / m) Σₗ₌₁ᵐ Q̂ₗ',
          'Total variance T combines within-imputation variance Ū and between-imputation variance B:',
          'Ū = (1 / m) Σₗ₌₁ᵐ Uₗ,   B = (1 / (m − 1)) Σₗ₌₁ᵐ (Q̂ₗ − Q̄)²',
          'T = Ū + (1 + 1/m) B',
        ].join('\n\n'),
      },
      {
        title: '6. Number of Imputations, Degrees of Freedom and MNAR Sensitivity',
        content: [
          'Three to five imputations often suffice for a point estimate, but more are needed for stable standard errors and p-values; a common rule of thumb [62] is m at least equal to the percentage of incomplete cases (and often 20 or more). For tests and intervals use Q̄ with a t distribution on ν degrees of freedom; the classical value is ν = (m − 1)(1 + 1/r)², which is close to (m − 1)/r² only when r is small, where r = (1 + 1/m)B/Ū is the relative increase in variance [60], and a small-sample correction exists [61]. Standard MICE assumes MAR; section 7 gives a step-by-step delta-adjustment procedure for probing departures from it [68, 69].',
        ].join('\n\n'),
      },
      {
        title: '7. MNAR Sensitivity Analysis by Delta Adjustment',
        content: [
          'Whether data are MAR or MNAR cannot be decided from the observed data, so the useful question is not "is it MNAR?" but "how far from MAR would the missing values have to be before my conclusion changes?". Delta adjustment (also called controlled or tipping-point multiple imputation [68, 69]) answers it: impute under MAR as usual, then shift the imputed values, and only those, by a chosen amount δ.',
          '- **Step 1. Fix the primary analysis.** Run MICE under MAR with enough imputations (section 6), pool with Rubin\'s rules, and write down the conclusion to be tested, for example "the pooled mean is above 0" or "the 95% interval for the odds ratio excludes 1".',
          '- **Step 2. Define the departure from MAR.** Decide which variable and which cases are shifted (all missing cases, only dropouts, or only one treatment arm) and in which direction. δ is in the units of the shifted variable.',
          '- **Step 3. Choose a grid of δ values.** Cover clinically plausible values (for example 0, ±0.25, ±0.5 and ±1 standard deviation of the observed variable) and extend the grid until the conclusion changes or the shift is clearly implausible.',
          '- **Step 4. Impute, shift, analyse and pool for every δ.** Add δ to the imputed entries only (observed values are never altered), analyse each completed data set and pool with Rubin\'s rules.',
          '- **Step 5. Plot and find the tipping point.** Plot the pooled estimate and its interval against δ. The tipping point δ* is the shift at which the conclusion is lost.',
          '- **Step 6. Judge whether δ* is plausible.** Compare |δ*| with the spread of the observed data, known effect sizes and expert opinion, and report the whole curve rather than one number.',
          '```python\n# DELTA ADJUSTMENT LOOP (NumPy)\nfor delta in deltas:\n    Q, U = [], []\n    for l in range(m):\n        y_imp = impute(y, x, miss, seed=l)    # one stochastic MAR draw\n        y_imp[miss] += delta                  # shift the imputed entries only\n        Q.append(y_imp.mean())\n        U.append(y_imp.var(ddof=1) / n)\n    Qbar, Ubar = np.mean(Q), np.mean(U)\n    B = np.var(Q, ddof=1)\n    T = Ubar + (1 + 1/m) * B                  # Eq. (29)\n    r = (1 + 1/m) * B / Ubar\n    nu = (m - 1) * (1 + 1/r) ** 2             # classical degrees of freedom\n```',
          '- **Reading the result:** only the imputed entries move, so a shift of δ changes the overall mean by about (share missing) × δ.',
          '- **Limits:** a single δ is a simple model of MNAR. Pattern-mixture, selection-model and reference-based approaches [26, 69] allow richer departures, but they all rest on assumptions the data cannot check.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **MAR Assumption:** Standard multiple imputation algorithms assume missingness depends only on observed data variables.',
          '- **Model Compatibility:** Imputation models must include all variables and interaction terms present in the subsequent analysis model.',
          '- **MNAR Bias:** If missingness depends on unseen missing values, standard MAR imputation yields biased parameter estimates unless non-ignorable modeling is applied.',
          '- **Mechanism Cannot Be Proven From the Data:** MAR versus MNAR depends on the unobserved values, so it cannot be fully verified from the observed data alone.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Clinical trial analysis, healthcare records processing, and epidemiology.',
          '- Survey non-response reconciliation and financial panel data completion.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Multiple imputation pooling and variance inflation (illustrative numbers).** A clinical dataset with 20% missing values in a predictor variable undergoes m = 5 multiple imputations. Analyzing the 5 completed datasets yields regression coefficient estimates Q̂ = [2.1, 2.3, 1.9, 2.2, 2.0] with average within-imputation variance Ū = 0.040. The pooled estimate is Q̄ = 2.10. Calculating between-imputation variance yields B = 0.025. Total variance is:',
          'T = 0.040 + (1 + 1/5)(0.025) = 0.040 + 0.030 = 0.070',
          'Incorporating between-imputation variance prevents artificially low standard error estimates. The relative increase in variance is r = 0.030/0.040 = 0.75, giving ν = 4(1 + 1/0.75)² = 21.8 degrees of freedom. The between-imputation part of the total variance is 0.030/0.070 = r/(1 + r) ≈ 0.43. The usual estimate of the fraction of missing information adds a small degrees-of-freedom correction, λ̂ = (r + 2/(ν + 3))/(r + 1) = (0.75 + 0.081)/1.75 ≈ 0.47.',
          '**Mean imputation shrinks variance.** Observed values 2, 4, 6, 8 have mean 5 and sample variance (9 + 1 + 1 + 9)/3 = 6.67. After adding two missing cases filled with the mean 5, the variance becomes (9 + 1 + 1 + 9 + 0 + 0)/5 = 4.0.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Imputation Count (m) | Controls the number of parallel stochastic datasets generated.',
          'Conditioning Predictors | Sets predictor variable combinations for univariate predictive distributions.',
          'Convergence Iterations | Defines the number of chained-equation cycles for stabilization.',
          'Pooled Variance Diagnostic | Measures total estimation uncertainty combining within- and between-imputation components.',
          'MNAR Shift (δ) | Sensitivity analysis: how conclusions change if missing values differ systematically.',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([25, 26, 27, 59, 60, 61, 62, 68, 69]),
    exercises: [
      {
        question: 'With m = 5 imputations, Ū = 0.040, and B = 0.025, compute total pooled variance T under Rubin\'s rules.',
        answer: 'T = 0.040 + (1 + 1/5)(0.025) = 0.040 + 0.030 = 0.070.',
      },
      {
        question: 'Observed values {2, 4, 6, 8} have mean 5 and sample variance 6.67. If two missing values are filled with 5, what is the new sample variance?',
        answer: '(9 + 1 + 1 + 9 + 0 + 0) / 5 = 4.0 — showing variance shrinkage.',
      },
      {
        question: 'If 30% of outcome values are missing and only imputed entries are shifted by δ = −4.0, approximately how much does the overall mean move?',
        answer: 'Approximately 0.30 × (−4.0) = −1.20.',
      },
    ],
    vivaQuestions: [
      {
        question: 'Distinguish MCAR, MAR, and MNAR.',
        answer: 'MCAR depends on nothing; MAR depends only on observed data Y_obs; MNAR depends directly on the unobserved missing values Y_mis.',
      },
      {
        question: 'Why does single mean imputation distort analysis?',
        answer: 'It preserves the mean but adds zero spread, artificially shrinking variance and weakening correlations with other variables.',
      },
      {
        question: 'Why do we pool m datasets instead of averaging the imputed values into one dataset?',
        answer: 'Pooling with Rubin\'s rules adds between-imputation variance B to within-imputation variance Ū so standard errors honestly reflect missing-data uncertainty.',
      },
      {
        question: 'Can you prove from observed data whether missingness is MAR or MNAR?',
        answer: 'No, because distinguishing them depends on unobserved values; delta-adjustment sensitivity analysis tests how robust conclusions are to MNAR shifts.',
      },
    ],
  },

  'ML-7': {
    level: 'Intermediate',
    levelLabel: 'Intermediate / Advanced',
    prerequisiteLabel: 'ST-1 (distributions); ML-2 (trees); ML-9 (SVM, for One-Class SVM); nonparametric statistics and density estimation',
    unlockLabel: 'Industrial Monitoring, Fraud Detection, Cyber-Security Intrusion Systems',
    aim: 'Detect rare anomalies using Isolation Forest path lengths, One-Class SVM/SVDD, Mahalanobis distance, LOF, and DBSCAN, and evaluate detectors properly with precision-recall metrics.',
    learningObjectives: [
      'Explain unsupervised anomaly identification via boundary estimation and space isolation.',
      'State mathematical formulations for the One-Class SVM (a hyperplane separating the data from the origin in kernel space), its hypersphere relative SVDD, and Isolation Forest path lengths.',
      'Predict how sample contamination rates and isolation tree depths isolate anomalous data points.',
      'Recognise challenges associated with high-dimensional masking, swamping, and multimodal normal distributions.',
      'Compare Mahalanobis, LOF and DBSCAN with isolation and one-class methods, and evaluate detectors when anomalies are rare.',
    ],
    theorySections: [
      {
        title: '1. Isolation-Based Outlier Detection',
        content: [
          'In plain words: anomalies are the few points that are easy to tell apart from the rest, so a detector either learns the shape of "normal" or measures how quickly a point can be separated.',
          'Anomalies are few and structurally different from normal observations [30], making them susceptible to rapid isolation in randomized feature space partitions [29]. Isolation depends on how sparse a region is rather than on distance to one centre, so it does not require the normal data to form a single compact group. A single hypersphere (SVDD) or Gaussian model (Mahalanobis) can instead enclose the empty space between several normal modes and hide anomalies there, unless a flexible kernel is used.',
        ].join('\n\n'),
      },
      {
        title: '2. Isolation Forest Path Length Formulation',
        content: [
          'An ensemble of isolation trees recursively partitions data via random attribute splits, each tree built on a random subsample of ψ points (typically ψ = 256) [29]. The anomaly score s(v, ψ) for an instance v is:',
          's(v, ψ) = 2^(−E(h(v)) / c(ψ))',
          'where E(h(v)) is the average path length across all isolation trees, and c(ψ) is the average path length of unsuccessful searches in a Binary Search Tree built on ψ points:',
          'c(ψ) = 2(ln(ψ − 1) + 0.5772156649) − 2(ψ − 1) / ψ',
          'Here ψ is the subsample size per tree, not the size of the full dataset. Instances with s → 1 are flagged as anomalies; instances with s ≪ 0.5 are normal; if all scores are close to 0.5, the data contain no clearly distinct anomalies. The cut-off is chosen from the expected contamination (for example, flag the highest 1% of scores), not fixed in advance.',
        ].join('\n\n'),
      },
      {
        title: '3. One-Class Support Vector Machines (OC-SVM) and SVDD',
        content: [
          'The One-Class SVM [28] maps input vectors into a high-dimensional feature space via kernel function Φ(v) and constructs a separating hyperplane maximizing margin from the origin:',
          'min_{w,ξ,ρ}  ½‖w‖² + (1 / (νn)) Σᵢ₌₁ⁿ ξᵢ − ρ',
          'subject to  ⟨w, Φ(vᵢ)⟩ ≥ ρ − ξᵢ,   ξᵢ ≥ 0',
          'where ν ∈ (0, 1] sets an upper bound on outlier fraction and a lower bound on support vector count. A new point is classified by the decision rule:',
          'f(v) = sign(⟨w, Φ(v)⟩ − ρ)',
          'with f = +1 for normal and f = −1 for an outlier. Support Vector Data Description (SVDD) [49] instead fits the smallest hypersphere that encloses most of the data; with a Gaussian (RBF) kernel the two formulations give the same decision boundary.',
        ].join('\n\n'),
      },
      {
        title: '4. Other Detection Protocols',
        content: [
          '- **Mahalanobis distance [53]:** d²(v) = (v − μ)ᵀΣ⁻¹(v − μ). Under approximately normal data d² follows a chi-square distribution with p degrees of freedom, so a large value flags an outlier. It assumes one elliptical mode.',
          '- **Local Outlier Factor (LOF) [51]:** compares the local density around a point with the density around its neighbours; values well above 1 indicate an outlier in a sparser region than its surroundings.',
          '- **DBSCAN [52]:** a density-based clustering method that labels points in low-density regions as noise.',
        ].join('\n\n'),
      },
      {
        title: '5. Evaluating Detectors',
        content: [
          'Anomaly labels are rare, so accuracy is meaningless. When some labels exist, use precision at k and the area under the precision-recall curve [56] (the ROC curve can look optimistic when positives are very rare). Without labels, check that the flagged points are stable across random seeds and review a sample with domain experts.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Asymmetric Prevalence:** Assumes anomalous instances represent a small minority of overall observations.',
          '- **Masking and Swamping:** A large group of anomalies can make each other look normal (masking), and normal points near anomalies can look abnormal (swamping). Isolation Forest reduces both with small subsamples; for neighbourhood methods such as LOF the neighbourhood size must exceed the size of an anomaly cluster.',
          '- **High-Dimensional Irrelevance:** Irrelevant noisy features can degrade isolation path lengths unless feature selection is applied.',
          '- **Contamination Is a Guess:** the expected anomaly rate must be estimated; a wrong value gives too many or too few alerts.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Financial fraud monitoring and credit transaction verification.',
          '- Industrial sensor fault detection and cyber-security intrusion prevention.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Isolation Forest path length scoring (illustrative numbers).** An Isolation Forest is built with subsample size ψ = 256 per tree. A data point is isolated at an average depth of E(h(v)) = 3.2. The normalization factor is c(256) = 2(ln 255 + 0.5772) − 2(255/256) ≈ 10.24. The anomaly score is:',
          's(v, 256) = 2^(−3.2 / 10.24) = 2^(−0.3125) ≈ 0.805',
          'A score of 0.805 is high. Whether it is called an anomaly depends on a cut-off chosen from the expected contamination (for example, flagging the top 1% of scores); flagged points are candidates for review, not final verdicts.',
          '**Mahalanobis distance by hand.** For two uncorrelated features with means (0, 0) and variances (4, 1), the point (4, 1) has d² = 4²/4 + 1²/1 = 5. The 95% chi-square quantile with 2 degrees of freedom is 5.99, so this point is not flagged, whereas (6, 0) has d² = 9 and is flagged.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Contamination Factor | Sets target anomaly proportion for the score cut-off.',
          'Isolation Tree Count | Defines ensemble size for averaging path length expectations.',
          'Subsample Size (ψ) | Limits the sample size per isolation tree to mitigate masking and swamping and to keep trees fast.',
          'OC-SVM ν | Upper bound on the fraction of outliers and lower bound on the fraction of support vectors.',
          'Kernel Gamma (γ) | Controls radial basis function boundary sensitivity in kernel space.',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([28, 29, 30, 49, 51, 52, 53, 56]),
    exercises: [
      {
        question: 'For Isolation Forest with ψ = 256 (c(256) ≈ 10.24) and E(h(v)) = 3.2, compute anomaly score s(v, 256).',
        answer: 's(v, 256) = 2^(−3.2 / 10.24) = 2^(−0.3125) ≈ 0.805 (high anomaly score).',
      },
      {
        question: 'For uncorrelated features with means (0, 0) and variances (4, 1), compute Mahalanobis d² for (4, 1) and (6, 0).',
        answer: 'For (4, 1): d² = 16/4 + 1/1 = 5 (< 5.99, normal). For (6, 0): d² = 36/4 + 0 = 9 (> 5.99, flagged).',
      },
      {
        question: 'What does an Isolation Forest score close to 0.5 for every point indicate?',
        answer: 'No clearly distinct anomalies exist in the dataset.',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why are anomalies isolated faster in random trees?',
        answer: 'They are few in number and lie in sparse regions far from dense clusters, so random splits separate them in fewer steps (shorter path length).',
      },
      {
        question: 'What are masking and swamping?',
        answer: 'Masking happens when a cluster of anomalies hides each other so they look normal; swamping happens when normal points near anomalies get flagged as abnormal.',
      },
      {
        question: 'What does the hyperparameter ν control in One-Class SVM?',
        answer: 'It sets an upper bound on the fraction of outliers and a lower bound on the fraction of support vectors.',
      },
      {
        question: 'Why is the precision-recall curve preferred over accuracy for anomaly detection?',
        answer: 'Anomalies are rare, so predicting all points as normal yields high accuracy while missing every outlier; PR curves focus directly on rare-positive performance.',
      },
    ],
  },

  'ML-8': {
    level: 'Beginner',
    levelLabel: 'Beginner / Intermediate',
    prerequisiteLabel: 'ST-1 (distributions); ST-5 (likelihood); ML-1 (evaluation); linear algebra',
    unlockLabel: 'Regularized Generalized Linear Models, Neural Network Classification (DL-2)',
    aim: 'Train logistic regression with gradient descent, interpret log-odds and odds ratios, explore L2 regularization and decision thresholds, and connect binary classification to the GLM family.',
    learningObjectives: [
      'Explain probabilistic binary classification using log-odds linear modeling.',
      'State mathematical formulations for the sigmoid activation function, log-loss, and gradient updates.',
      'Predict how coefficient weights shift log-odds probability distributions across predictor variables.',
      'Recognise limitations regarding linear structure in the logit, multicollinearity and separable data.',
      'Describe how generalized linear models (link functions, Poisson regression, softmax) extend logistic regression.',
    ],
    theorySections: [
      {
        title: '1. Probabilistic Log-Odds Formulation',
        content: [
          'In plain words: logistic regression adds up weighted features into a score, then squeezes the score into a probability between 0 and 1.',
          'Models conditional class probability P(Y = 1 | v) [31, 32] by mapping a linear combination of input features z = wᵀv + b through the logistic sigmoid function:',
          'σ(z) = 1 / (1 + e⁻ᶻ)',
          'P(Y = 1 | v) = p = 1 / (1 + e⁻⁽ʷᵀᵛ⁺ᵇ⁾)',
          'The log-odds (logit) transformation establishes a linear relationship with features:',
          'logit(p) = ln( p / (1 − p) ) = wᵀv + b',
        ].join('\n\n'),
      },
      {
        title: '2. Maximum Likelihood Estimation (MLE)',
        content: [
          'Parameter vector w is estimated by maximizing the Bernoulli log-likelihood function (or minimizing binary cross-entropy loss):',
          'L(w) = −(1 / n) Σᵢ₌₁ⁿ [ yᵢ ln(pᵢ) + (1 − yᵢ) ln(1 − pᵢ) ]',
        ].join('\n\n'),
      },
      {
        title: '3. Gradient Vector and Optimization',
        content: [
          'Parameter optimization computes the gradient vector:',
          '∇_w L(w) = (1 / n) Σᵢ₌₁ⁿ (pᵢ − yᵢ) vᵢ',
          'Weights are updated iteratively using gradient descent or Newton-Raphson (Iteratively Reweighted Least Squares) procedures. If the classes are perfectly separable, the likelihood keeps increasing as the weights grow, so the maximum likelihood estimate does not exist (the weights diverge); a penalty, or an early stop, is needed.',
        ].join('\n\n'),
      },
      {
        title: '4. Regularization',
        content: [
          'Adding L2 (Ridge) or L1 (Lasso) penalties prevents parameter explosion on linearly separable data. The bias b is normally not penalised:',
          'L_reg(w) = L(w) + λ‖w‖₂²',
          'Software often uses a "C" parameter instead: minimising C × (sum of losses) + ½‖w‖² corresponds to λ proportional to 1/C, with the exact factor depending on the ½ and on whether the loss is averaged over n; so C = 1/λ holds only up to such scaling.',
        ].join('\n\n'),
      },
      {
        title: '5. Generalized Linear Models',
        content: [
          'A generalized linear model [63, 64] has three parts: a response distribution from the exponential family, a linear predictor η = wᵀv + b, and a link function g that connects the mean μ to the predictor, g(μ) = η.',
          '- **Logistic regression:** Bernoulli response with the logit link.',
          '- **Linear regression:** Gaussian response with the identity link, μ = η.',
          '- **Poisson regression (counts):** log μ = wᵀv + b, so μ = e^(wᵀv + b) is always positive.',
          '- **Multiclass (softmax) regression:** P(Y = k | v) = exp(zₖ) / Σⱼ exp(zⱼ), with zₖ = wₖᵀv + bₖ, trained with the cross-entropy loss.',
        ].join('\n\n'),
      },
      {
        title: '6. Calibration and the Link to Margin Losses',
        content: [
          'Logistic regression often gives well-calibrated probabilities, but regularisation, class imbalance and model misspecification can distort them, so check a calibration curve. Logistic regression minimises the log-loss ln(1 + e⁻ʸᶠ) (with y = ±1 and score f), while the SVM of ML-9 minimises the hinge loss max(0, 1 − yf); both are convex margin-based losses. A side-by-side comparison of the two losses, including why the SVM solution is sparse and logistic regression is not, is given in ML-9, section 5.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Linearity in the Logit:** Assumes the log-odds are a linear function of the predictors (this is not the same as linear separability of the classes).',
          '- **Observation Independence:** Requires independent sample observations without cluster dependencies.',
          '- **Multicollinearity Sensitivity:** Highly correlated predictors inflate coefficient standard error estimates.',
          '- **Separable Data:** with perfectly separable classes the unpenalised maximum likelihood estimate does not exist.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Binary credit scoring, loan default risk assessment, and financial modeling.',
          '- Clinical trial outcome evaluation and disease incidence prediction.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Log-odds to class probability (illustrative numbers).** A trained logistic regression model for disease risk prediction yields intercept b = −2.0 and coefficient w₁ = 0.8 for a standardized clinical metric v₁ = 2.5. Calculating linear predictor z:',
          'z = −2.0 + (0.8 × 2.5) = −2.0 + 2.0 = 0.0',
          'Applying the logistic sigmoid function:',
          'P(Y = 1 | v₁ = 2.5) = 1 / (1 + e⁰·⁰) = 1 / (1 + 1) = 0.50',
          'An input score of 2.5 yields a 50% estimated probability of positive disease risk (a convenient but special case). For v₁ = 3.5 the score is z = −2.0 + 2.8 = 0.8 and P = 1/(1 + e⁻⁰·⁸) ≈ 0.69.',
          '**Poisson and softmax by hand.** For log μ = 0.5 + 0.3x at x = 2, log μ = 1.1 and μ = e¹·¹ ≈ 3.0 expected events. For softmax scores z = (2, 1, 0), the exponentials are 7.389, 2.718 and 1, with sum 11.107, so the class probabilities are 0.665, 0.245 and 0.090.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Penalty Type (L1 / L2) | Constrains parameter magnitude to prevent overfitting and handle collinearity; the bias is not penalised.',
          'Inverse Regularization (C) | Controls regularization strength; larger C means weaker regularization (C is proportional to 1/λ up to scaling).',
          'Decision Threshold | Converts continuous probability outputs into discrete class assignments.',
          'Link / Family | Selects logit (Bernoulli), log (Poisson), identity (Gaussian) or softmax (multiclass).',
          'Solver Algorithm (Newton-CG, L-BFGS) | Selects numerical optimization routine for likelihood maximization.',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([31, 32, 33, 63, 64]),
    exercises: [
      {
        question: 'With b = −2.0 and w₁ = 0.8, find the predicted probability P(Y = 1) at v₁ = 2.5 and v₁ = 3.5.',
        answer: 'At v₁ = 2.5: z = 0.0, P = 0.50. At v₁ = 3.5: z = 0.8, P = 1 / (1 + e⁻⁰·⁸) ≈ 0.69.',
      },
      {
        question: 'For a Poisson GLM log μ = 0.5 + 0.3x, compute the expected count μ at x = 2.',
        answer: 'log μ = 1.1 ⇒ μ = e¹·¹ ≈ 3.0 expected events.',
      },
      {
        question: 'Compute softmax probabilities for scores z = (2, 1, 0).',
        answer: 'Exponentials: e² ≈ 7.389, e¹ ≈ 2.718, e⁰ = 1 (sum = 11.107) ⇒ probabilities (0.665, 0.245, 0.090).',
      },
    ],
    vivaQuestions: [
      {
        question: 'How do you interpret a logistic regression coefficient w₁?',
        answer: 'A one-unit increase in feature 1 adds w₁ to the log-odds, which multiplies the odds by e^(w₁) (the odds ratio).',
      },
      {
        question: 'What happens to unpenalized MLE weights when classes are perfectly linearly separable?',
        answer: 'The weights grow without bound (diverge) because the likelihood keeps increasing; L1/L2 regularization or early stopping is required.',
      },
      {
        question: 'Name the three components of a generalized linear model (GLM).',
        answer: 'An exponential-family response distribution, a linear predictor η = wᵀv + b, and a link function g(μ) = η.',
      },
      {
        question: 'Why is the bias term b normally excluded from L2 regularization?',
        answer: 'Penalizing b shifts the baseline class log-odds even when features are zero; regularization targets slope magnitude w to prevent overfitting.',
      },
    ],
  },

  'ML-9': {
    level: 'Intermediate',
    levelLabel: 'Intermediate / Advanced',
    prerequisiteLabel: 'ML-8 (loss functions); convex optimization (Lagrange multipliers, duality) and vector geometry',
    unlockLabel: 'Kernel Trick Extensions, Structural Risk Minimization; ML-7 (One-Class SVM)',
    aim: 'Compare maximum-margin classifiers with linear, polynomial, and RBF kernels, examine support vector sparsity vs. logistic regression log-loss, and interpret C, γ, and Platt scaling.',
    learningObjectives: [
      'Explain maximum-margin hyperplane classification in linear and Hilbert feature spaces.',
      'State mathematical formulations for primal convex optimization, Wolfe duals, and kernel functions.',
      'Predict how regularization parameter C and kernel hyper-parameters govern margin width and support vector count.',
      'Recognise computational limitations when scaling kernel matrices to large datasets.',
      'Compute a decision value with a kernel, find the bias b, and explain multiclass strategies and probability calibration.',
    ],
    theorySections: [
      {
        title: '1. Maximum-Margin Hyperplane, Hard and Soft Margin',
        content: [
          'In plain words: among all lines (or planes) that separate the two classes, an SVM picks the one with the widest empty street between them; only the points on the edge of the street matter.',
          'Finds a decision boundary wᵀv + b = 0 [34, 35] maximizing geometric margin 2 / ‖w‖ between opposing classes. The hard-margin form requires yᵢ(wᵀvᵢ + b) ≥ 1 for every point and exists only if the classes are separable. The soft-margin form below allows bounded misclassifications via slack variables ξᵢ ≥ 0.',
        ].join('\n\n'),
      },
      {
        title: '2. Primal Convex Formulation',
        content: [
          'min_{w,b,ξ}  ½‖w‖² + C Σᵢ₌₁ⁿ ξᵢ',
          'subject to  yᵢ(wᵀΦ(vᵢ) + b) ≥ 1 − ξᵢ,   ξᵢ ≥ 0',
          'Equivalently the SVM minimises ½‖w‖² + C Σ max(0, 1 − yᵢf(vᵢ)), the hinge loss. Compared with the logistic loss of ML-8, the hinge loss is exactly zero for points beyond the margin, which is why the solution is sparse, but it does not give probabilities.',
        ].join('\n\n'),
      },
      {
        title: '3. Dual Quadratic Formulation and Support Vectors',
        content: [
          'Applying Lagrange multipliers αᵢ ≥ 0 transforms the problem into a dual optimization (the Wolfe dual) depending only on inner products:',
          'max_α  Σᵢ₌₁ⁿ αᵢ − ½ Σᵢ₌₁ⁿ Σⱼ₌₁ⁿ αᵢαⱼyᵢyⱼK(vᵢ, vⱼ)',
          'subject to  0 ≤ αᵢ ≤ C,   Σᵢ₌₁ⁿ αᵢyᵢ = 0',
          'where K(vᵢ, vⱼ) = ⟨Φ(vᵢ), Φ(vⱼ)⟩ is a positive definite kernel function (e.g., Gaussian RBF: K(vᵢ, vⱼ) = exp(−γ‖vᵢ − vⱼ‖²); polynomial: (⟨vᵢ, vⱼ⟩ + c)ᵈ). The multipliers show where each point lies: αᵢ = 0 means the point is outside the margin and is not a support vector; 0 < αᵢ < C means it lies exactly on the margin (yᵢf(vᵢ) = 1); αᵢ = C means it lies inside the margin or is misclassified.',
        ].join('\n\n'),
      },
      {
        title: '4. Decision Function, the Bias b, Multiclass and Probabilities',
        content: [
          'Final predictions depend only on support vectors (instances with αᵢ > 0):',
          'f(v) = sign( Σ_{i∈SV} αᵢyᵢK(vᵢ, v) + b )',
          'The bias is found from any support vector k with 0 < αₖ < C, for which yₖf(vₖ) = 1, giving b = yₖ − Σ_{i∈SV} αᵢyᵢK(vᵢ, vₖ); averaging over several such points is more stable. SVMs are binary, so a problem with K classes uses one-versus-rest (K classifiers) or one-versus-one (K(K − 1)/2 classifiers with voting). The raw decision value is not a probability; Platt scaling [50] fits P(y = 1 | f) = 1 / (1 + exp(Af + B)) on held-out decision values to calibrate it.',
        ].join('\n\n'),
      },
      {
        title: '5. Hinge Loss versus Log-Loss: Why the SVM Is Sparse and Logistic Regression Is Not',
        content: [
          'Both the SVM (ML-9) and logistic regression (ML-8) minimise a convex penalty on the margin m = y·f(v), with y = ±1 and score f. They differ in what the penalty does to points that are already classified well [36, 71].',
          'Property | Hinge loss (SVM) | Log-loss (logistic regression)',
          'Formula | max(0, 1 − m) | ln(1 + e⁻ᵐ)',
          'Loss when m ≥ 1 | Exactly 0 | Small but always positive',
          'Gradient with respect to f | −y when m < 1, and 0 when m > 1 | −y/(1 + eᵐ), never exactly 0',
          'Points that shape the solution | Only support vectors (αᵢ > 0): points on the margin, inside it or misclassified | Every training point, weighted by |pᵢ − yᵢ| (Eq. 41)',
          'What the minimiser estimates | Only the sign of P(y = 1 | v) − ½, so there are no probabilities (Platt scaling is added afterwards) | The log-odds of P(y = 1 | v), so p = σ(f) is a probability',
          'Prediction cost with a kernel | Proportional to the number of support vectors | All training points are involved in kernel logistic regression',
          '**Why the SVM solution is sparse.** The hinge loss has zero slope beyond the margin, so by the KKT conditions a point with y f > 1 gets αᵢ = 0 and drops out of w = Σ αᵢ yᵢ Φ(vᵢ); moving or deleting it leaves the solution unchanged. **Why logistic regression is not.** The log-loss slope never reaches zero, so each point adds a term (pᵢ − yᵢ) vᵢ to the gradient; a point far from the boundary has a tiny but non-zero weight.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Quadratic Complexity:** Dual optimization requires computing and storing an n × n kernel matrix (O(n²) to O(n³) complexity).',
          '- **Hyperparameter Sensitivity:** Model performance depends heavily on appropriate selection of penalty parameter C and kernel width γ.',
          '- **Uncalibrated Outputs:** Standard formulation yields uncalibrated decision distances rather than direct class probabilities.',
          '- **Scale Dependence:** distances and margins depend on feature scale, so features must be standardized.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- Bioinformatics, gene expression profiling, and protein structure classification.',
          '- Handwriting recognition, text categorization, and image classification.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Kernel decision value with three support vectors (solved example).** Let C = 2 and use the RBF kernel with γ = 0.5. Take the points v₁ = (0, 0), v₂ = (2, 0), v₃ = (1, 2) with labels y = (+1, −1, +1). Suppose all three are free support vectors (0 < αᵢ < C), so each point sits exactly on its margin, yᵢ f(vᵢ) = 1, and Σ αᵢ yᵢ = 0. The kernel values are K(v₁, v₂) = e⁻² = 0.135, K(v₁, v₃) = e⁻²·⁵ = 0.082 and K(v₂, v₃) = e⁻²·⁵ = 0.082 (and K(vᵢ, vᵢ) = 1).',
          'Writing aᵢ = αᵢ yᵢ, these conditions give four linear equations in a₁, a₂, a₃ and b, whose solution is a = (0.800, −1.513, 0.713) and b = 0.346, so α = (0.800, 1.513, 0.713). All three multipliers lie strictly between 0 and C = 2, and Σ αᵢ yᵢ = 0.800 − 1.513 + 0.713 = 0, so the assumption holds. (With C = 1, α₂ = 1.513 would exceed C, so v₂ would become a bounded support vector instead.)',
          '**Step 1 (check the bias):** for v₁, b = 1 − (0.800 − 0.205 + 0.058) = 0.346; for v₂, b = −1 − (0.108 − 1.513 + 0.058) = 0.346; for v₃, b = 1 − (0.066 − 0.124 + 0.713) = 0.346.',
          '**Step 2 (prediction):** for the test point v = (1.5, 0), K(v₁, v) = e⁻¹·¹²⁵ = 0.325, K(v₂, v) = e⁻⁰·¹²⁵ = 0.882 and K(v₃, v) = e⁻²·¹²⁵ = 0.119. The sum is 0.800(0.325) − 1.513(0.882) + 0.713(0.119) = −0.990, so f = −0.990 + 0.346 = −0.644 and the predicted class is −1.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Penalty Parameter (C) | Controls trade-off between margin width maximization and slack error penalty; as C grows the model approaches a hard margin.',
          'Kernel Function (RBF / Poly / Linear) | Maps features implicitly into high-dimensional linear separability spaces.',
          'Gamma Parameter (γ) | Defines radius of influence for individual support vectors.',
          'Support Vector Count | Measures decision boundary sparsity and model complexity.',
          'Multiclass Strategy / Platt Scaling | One-versus-rest or one-versus-one for K classes; Platt scaling for probabilities.',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([34, 35, 36, 50, 71]),
    exercises: [
      {
        question: 'Compare hinge loss max(0, 1 − m) and log-loss ln(1 + e⁻ᵐ) at margin m = 2.',
        answer: 'Hinge loss = 0. Log-loss = ln(1 + e⁻²) ≈ 0.127 (small, but strictly positive).',
      },
      {
        question: 'How many binary classifiers are trained for K = 4 classes under one-versus-rest vs. one-versus-one?',
        answer: 'One-versus-rest: K = 4 classifiers. One-versus-one: K(K − 1)/2 = 6 classifiers.',
      },
      {
        question: 'In a soft-margin SVM, where does a point lie if αᵢ = 0, 0 < αᵢ < C, or αᵢ = C?',
        answer: 'αᵢ = 0: outside the margin (not a support vector); 0 < αᵢ < C: exactly on the margin; αᵢ = C: inside the margin or misclassified.',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why is the SVM solution sparse while logistic regression is dense?',
        answer: 'Hinge loss has zero value and zero slope for m ≥ 1, so correctly classified points beyond the margin get αᵢ = 0 and drop out; log-loss slope never hits zero.',
      },
      {
        question: 'What does the RBF kernel width γ control?',
        answer: 'Small γ gives a smooth boundary (wide radius of influence); large γ wraps tightly around individual support vectors and risks overfitting.',
      },
      {
        question: 'Why must features be scaled before training an SVM?',
        answer: 'Distances and geometric margins depend directly on feature scale, so unscaled large-range features distort the hyperplane.',
      },
      {
        question: 'Are raw SVM decision values probabilities? How do you obtain probabilities?',
        answer: 'No, they are signed margin scores. Platt scaling fits a logistic sigmoid P(y = 1 | f) = 1 / (1 + exp(Af + B)) on held-out decision values.',
      },
    ],
  },

  'ML-10': {
    level: 'Intermediate',
    levelLabel: 'Intermediate',
    prerequisiteLabel: 'ML-2 (decision trees); ML-1 (cross-validation); ST-4 (bootstrap); variance reduction and bootstrap aggregation',
    unlockLabel: 'Gradient Boosted Trees (ML-11), Out-Of-Bag Error Estimation, Feature Importance Analysis',
    aim: 'Build a randomized decision-tree forest and explore how bootstrap aggregation, random feature subsampling, tree correlation ρ, and out-of-bag error drive variance reduction.',
    learningObjectives: [
      'Explain variance reduction through randomized decision tree ensembles and feature subspace sampling.',
      'State mathematical formulations for bootstrap aggregation (bagging), random feature split selection, and out-of-bag (OOB) error estimation.',
      'Predict how tree correlation and individual tree strength govern ensemble generalization error bounds.',
      'Recognise feature subspace sampling overcomes individual tree instability.',
    ],
    theorySections: [
      {
        title: '1. Bootstrap Aggregation and Feature Subspace Sampling',
        content: [
          'In plain words: one deep tree is jumpy; many deep trees, each trained on a different resample and forced to look at different features, vote together and the jumps average out.',
          'Constructs an ensemble of B unpruned decision trees. Each tree T_b is grown on an independent bootstrap sample D_b drawn with replacement from training dataset D (bagging [44]). At each node split, candidate features are restricted to a random subset of size m ≤ p (typically m = ⌊√p⌋ for classification) [37, 38]. Unlike a single tree (ML-2), the trees are grown deep, because averaging removes most of the variance while keeping the low bias of deep trees.',
        ].join('\n\n'),
      },
      {
        title: '2. Ensemble Prediction Aggregation',
        content: [
          'For classification, individual tree predictions are combined via majority voting (for regression the tree outputs are averaged):',
          'Ĉ_rf^B(v) = argmax_{y∈Y} Σ_{b=1}ᴮ I(T_b(v) = y)',
        ].join('\n\n'),
      },
      {
        title: '3. Variance Reduction',
        content: [
          'For an average of B identically distributed trees (not necessarily independent), each with variance σ² and pairwise correlation ρ, the variance of the average is:',
          'Var(Ensemble) = ρσ² + ((1 − ρ) / B) σ²',
          'Random feature selection reduces tree correlation ρ, driving total ensemble variance down towards ρσ² as B → ∞. The formula is exact for averaging (regression); for majority voting it is only a heuristic guide.',
        ].join('\n\n'),
      },
      {
        title: '4. Generalization Error Bound',
        content: [
          'Breiman [38] shows that the forest\'s generalization error satisfies PE* ≤ ρ̄(1 − s²) / s², where s > 0 is the strength of the forest (the expected margin between the vote for the correct class and the best wrong class) and ρ̄ is the mean correlation between the trees\' margin functions. A low error therefore needs strong individual trees and low correlation between them, which is why shrinking m lowers ρ̄ but, if pushed too far, weakens the trees.',
        ].join('\n\n'),
      },
      {
        title: '5. Out-Of-Bag (OOB) Generalization Estimation',
        content: [
          'Each bootstrap sample omits approximately 36.8% of training instances. OOB error estimates generalization accuracy by evaluating each instance only on trees where it was excluded during training:',
          'OOB Error = (1 / n) Σᵢ₌₁ⁿ I(ŷ_{i,OOB} ≠ yᵢ)',
          'The OOB error is approximately unbiased as an estimate of the forest\'s error (slightly pessimistic, because each case is scored by only part of the forest). It stops being an honest estimate once you tune hyperparameters on it; then use separate held-out data or nested cross-validation (ML-1).',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Computational Footprint:** Training and storing hundreds of deep decision trees increases memory and inference latency.',
          '- **Sub-optimal on Sparse Features:** When informative features are extremely sparse, small feature subsets m can select only uninformative variables.',
          '- **Interpretability Trade-off:** Aggregating hundreds of trees loses the intuitive single-tree visual rule structure.',
          '- **Variance Formula Is Heuristic for Voting:** the correlation argument is exact for averaging and only a guide for majority votes.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- High-dimensional gene expression modeling and remote sensing classification.',
          '- Financial credit risk scoring, churn prediction, and tabular dataset benchmarking.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**Tree decorrelation and ensemble variance reduction (illustrative numbers).** An ensemble of B = 500 decision trees is trained on a dataset with p = 100 features using random feature sampling m = √100 = 10. Individual trees exhibit average variance σ² = 0.25. Without feature subsampling, tree correlation is ρ = 0.40, so the ensemble variance is 0.40 × 0.25 + (0.60/500)(0.25) ≈ 0.100. Introducing random feature subsampling decorrelates trees to ρ = 0.12, reducing ensemble variance to:',
          'Var = 0.12 × 0.25 + (0.88 / 500)(0.25) ≈ 0.030',
          'Variance drops by about 70%, which can improve test set accuracy.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Tree Count (B) | Controls ensemble size for variance reduction stabilization.',
          'Feature Subspace Size (m) | Controls tree decorrelation (ρ) by restricting split feature candidates.',
          'Max Depth / Min Leaf Size | Controls individual tree strength and individual tree variance (σ²).',
          'Out-Of-Bag Score | Provides an approximately unbiased internal validation estimate without separate cross-validation splits (not if tuned on it).',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([37, 38, 44]),
    exercises: [
      {
        question: 'For B = 500 trees with σ² = 0.25 and pairwise correlation ρ = 0.12, compute Var(Ensemble).',
        answer: '0.12 × 0.25 + (0.88 / 500)(0.25) = 0.030 + 0.00044 ≈ 0.0304.',
      },
      {
        question: 'If p = 100 features in classification, what is the typical random feature subset size m per split?',
        answer: 'm = ⌊√p⌋ = √100 = 10 features.',
      },
      {
        question: 'Approximately what fraction of training rows is left out-of-bag in each bootstrap sample?',
        answer: 'Approximately e⁻¹ ≈ 36.8% of the training rows.',
      },
    ],
    vivaQuestions: [
      {
        question: 'Why does a Random Forest use random feature subsampling at each split?',
        answer: 'It decorrelates the trees (lowering ρ), pushing ensemble variance down toward a smaller floor ρσ² than plain bagging.',
      },
      {
        question: 'Why are trees grown deep in a Random Forest instead of heavily pruned?',
        answer: 'Deep trees keep low bias (high strength); averaging many decorrelated deep trees removes most of the variance.',
      },
      {
        question: 'How is Out-of-Bag (OOB) error computed?',
        answer: 'Each training instance is predicted only by the trees whose bootstrap sample excluded that instance, and errors are averaged over all n points.',
      },
      {
        question: 'Is the variance formula ρσ² + ((1 − ρ)/B)σ² exact for majority voting?',
        answer: 'No, it is exact for averaging (regression) and serves only as a heuristic guide for majority-vote classification.',
      },
    ],
  },

  'ML-11': {
    level: 'Advanced',
    levelLabel: 'Advanced',
    prerequisiteLabel: 'ML-2 (decision trees); ML-10 (bagging); ML-8 (logistic loss); probability theory and loss optimization',
    unlockLabel: 'Multi-Model Blending, Competitive Machine Learning Pipelines, Gradient Boosting Machines',
    aim: 'Compare bagging, AdaBoost, gradient boosting, and out-of-fold stacking, tracing sample reweighting, negative-gradient residual fitting, shrinkage η, and early stopping.',
    learningObjectives: [
      'Explain core ensemble paradigms: Bagging (variance reduction), Boosting (bias reduction), and Stacking (meta-learning).',
      'State mathematical formulations for exponential loss adaptive boosting, gradient boosting functional updates, and stacked meta-features.',
      'Predict how iterative sample reweighting and residual fitting shift ensemble bias and variance bounds.',
      'Recognise trade-offs between base learner diversity, computational complexity, and noise sensitivity.',
    ],
    theorySections: [
      {
        title: '1. Ensemble Taxonomy',
        content: [
          'In plain words: an ensemble combines many simple models. Bagging averages models trained in parallel, boosting trains models one after another so each fixes the last one\'s mistakes, and stacking learns how to combine the models\' answers.',
          '- **Bagging [44]:** Trains independent base models in parallel on bootstrap samples to reduce prediction variance; the prediction is the average (or vote) f_bag(v) = (1/B) Σ_b f_b(v). Random forests (ML-10) are the best-known example.',
          '- **Boosting [39, 41]:** Sequential training of weak base models where each new model focuses on misclassified samples or pseudo-residuals to reduce bias.',
          '- **Stacking [40]:** Heterogeneous base models generate out-of-fold predictions that serve as input features for a meta-learner classifier.',
        ].join('\n\n'),
      },
      {
        title: '2. Adaptive Boosting (AdaBoost) and Exponential Loss',
        content: [
          'Start with equal weights wᵢ⁽¹⁾ = 1/n. In round m, fit a weak classifier hₘ (for example a stump) on the weighted data, and compute its weighted error εₘ:',
          'εₘ = Σᵢ₌₁ⁿ wᵢ⁽ᵐ⁾ I(yᵢ ≠ hₘ(vᵢ)) / Σᵢ₌₁ⁿ wᵢ⁽ᵐ⁾',
          'Classifier stage weight βₘ is computed as:',
          'βₘ = ½ ln( (1 − εₘ) / εₘ )',
          'Sample weights are updated for the next iteration, with Zₘ a normaliser that makes the weights sum to 1:',
          'wᵢ⁽ᵐ⁺¹⁾ = wᵢ⁽ᵐ⁾ exp(−βₘ yᵢ hₘ(vᵢ)) / Zₘ',
          'The final classifier is the weighted vote:',
          'H(v) = sign( Σₘ₌₁ᴹ βₘ hₘ(v) )',
          'AdaBoost is stagewise additive modelling that minimises the exponential loss exp(−y f(v)) [45]: for normalised weights the stage loss is e⁻ᵝ(1 − ε) + eᵝε, whose minimum over β is exactly β = ½ ln((1 − ε)/ε). With this β, the normaliser is Z = 2√(ε(1 − ε)), and after reweighting the correctly classified and the misclassified samples each carry exactly half of the total weight. If ε > 0.5 then β is negative, which flips the classifier.',
        ].join('\n\n'),
      },
      {
        title: '3. Gradient Boosted Decision Trees (GBDT)',
        content: [
          'Start from the constant model f₀(v) = argmin_c Σ L(yᵢ, c) (the mean for squared loss). In each round m, fit a base tree hₘ(v) directly to the negative gradients (pseudo-residuals) [42] of a differentiable loss function L(y, f):',
          'rᵢₘ = −[ ∂L(yᵢ, f(vᵢ)) / ∂f(vᵢ) ]_{f(v) = f_{m−1}(v)}',
          'Then find the step length by a line search, γₘ = argmin_γ Σᵢ L(yᵢ, f_{m−1}(vᵢ) + γ hₘ(vᵢ)). The ensemble updates iteratively:',
          'fₘ(v) = f_{m−1}(v) + η · γₘ hₘ(v)',
          'where η ∈ (0, 1] represents the learning rate shrinkage parameter. Stochastic gradient boosting [46] fits each tree on a random subsample of the rows, and early stopping halts the rounds when the validation loss stops improving. Modern libraries such as XGBoost [47] and LightGBM [48] add regularisation, second-order information and fast histogram-based splitting.',
        ].join('\n\n'),
      },
      {
        title: '4. Stacking With Out-of-Fold Predictions',
        content: [
          'Let f₁, …, fₖ be the base models. Split the training data into folds; for each case i, the base prediction zᵢₖ comes from model k trained on the folds that exclude case i. A meta-learner g is trained on the pairs (zᵢ, yᵢ) with zᵢ = (zᵢ₁, …, zᵢₖ); at prediction time the base models are refitted on all the data and ŷ(v) = g(f₁(v), …, fₖ(v)). Using in-fold predictions would leak the labels into the meta-features.',
        ].join('\n\n'),
      },
      {
        title: 'Assumptions and limitations',
        content: [
          '- **Base Learner Diversity:** Ensemble performance improvements require base models that make non-identical, uncorrelated errors.',
          '- **Sensitivity to Noise in Boosting:** Iterative boosting reweights outliers aggressively, making algorithms sensitive to mislabeled training noise.',
          '- **Overfitting in Stacking:** Reusing training data directly for meta-learner training without out-of-fold cross-validation causes severe data leakage and overfitting.',
          '- **Many Rounds Overfit:** boosting too long overfits; use a small η, subsampling and early stopping.',
        ].join('\n\n'),
      },
      {
        title: 'Applications',
        content: [
          '- High-performance competitive tabular data modeling.',
          '- Financial risk modeling, search ranking engines, and complex multi-modal decision systems.',
        ].join('\n\n'),
      },
      {
        title: 'Worked example',
        content: [
          '**AdaBoost stage weighting and sample reweighting (illustrative numbers).** An AdaBoost binary classification ensemble with n = 10 samples evaluates a weak base decision stump that misclassifies 2 samples, yielding weighted error rate ε₁ = 0.20. Computing stage weight β₁:',
          'β₁ = ½ ln( (1 − 0.20) / 0.20 ) = ½ ln(4.0) = ½ (1.386) = 0.693',
          'Sample weights for correctly classified instances are scaled down by e⁻⁰·⁶⁹³ = 0.50, while misclassified sample weights are scaled up by e⁺⁰·⁶⁹³ = 2.00. Before normalising, the 8 correct samples carry 8 × 0.1 × 0.5 = 0.4 in total and the 2 misclassified samples carry 2 × 0.1 × 2 = 0.4; the normaliser is Z₁ = 0.8, so after normalising each group carries exactly 0.5. This is the key AdaBoost property: the next stump faces a problem in which the previous stump is no better than chance.',
          '**Gradient boosting by hand.** Squared loss, targets y = (2, 4, 9). The start is f₀ = mean = 5 and the residuals are (−3, −1, 4). A stump that splits the first two cases from the third predicts (−2, −2, 4) (the group means); for squared loss γ = 1. With η = 0.5 the update gives f₁ = 5 + 0.5(−2, −2, 4) = (4, 4, 7), and the mean squared error falls from (9 + 1 + 16)/3 = 8.67 to (4 + 0 + 4)/3 = 2.67.',
          '**Stacking by hand.** Three base models give a new case the probabilities (0.9, 0.6, 0.2). A logistic meta-learner with weights (2.0, 1.0, 0.5) and bias −1.8 has z = 1.8 + 0.6 + 0.1 − 1.8 = 0.7, so the stacked probability is 1/(1 + e⁻⁰·⁷) ≈ 0.67. With 1,000 training cases, 3 base models and 5 folds, the meta-feature matrix has shape 1000 × 3, and each entry comes from a model trained on 800 cases.',
        ].join('\n\n'),
      },
      {
        title: 'Implementation and hyperparameter matrix',
        content: [
          'Hyperparameter / Feature | Theory and algorithmic function',
          'Learning Rate (η) | Shrinks stage updates to prevent gradient boosting from overfitting.',
          'Base Estimator Count | Sets total sequential boosting rounds or parallel bagging trees.',
          'Early Stopping | Stops adding rounds when the validation loss no longer improves.',
          'Out-Of-Fold Stacking Protocol | Prevents meta-learner target leakage by generating out-of-fold validation features.',
          'Subsample Fraction | Introduces stochastic sampling per boosting iteration to lower model correlation.',
        ].join('\n\n'),
      },
    ],
    references: pickRefs([39, 40, 41, 42, 43, 44, 45, 46, 47, 48]),
    exercises: [
      {
        question: 'An AdaBoost stump has weighted error ε₁ = 0.20. Compute stage weight β₁ and the scaling factors for correct and wrong samples.',
        answer: 'β₁ = ½ ln((1 − 0.20)/0.20) = ½ ln(4) ≈ 0.693. Correct weights scale by e⁻⁰·⁶⁹³ = 0.50; misclassified weights scale by e⁺⁰·⁶⁹³ = 2.00.',
      },
      {
        question: 'For squared-loss gradient boosting on y = (2, 4, 9) starting at f₀ = 5, what are the initial pseudo-residuals rᵢ₁?',
        answer: 'r = y − f₀ = (−3, −1, 4).',
      },
      {
        question: 'With n = 1,000 rows, 3 base models, and 5-fold stacking, what is the shape of the meta-feature matrix and how many rows train each base model?',
        answer: 'Shape is 1,000 × 3, and each out-of-fold base model trains on 800 rows.',
      },
    ],
    vivaQuestions: [
      {
        question: 'What is the core difference between bagging, boosting, and stacking?',
        answer: 'Bagging trains models in parallel on bootstrap samples to cut variance; boosting trains models sequentially on errors/residuals to cut bias; stacking trains a meta-learner on out-of-fold predictions of diverse models.',
      },
      {
        question: 'What happens in AdaBoost after each round\'s sample reweighting?',
        answer: 'The correctly classified and misclassified samples each carry exactly 0.5 of the total weight, so the previous stump is no better than chance on the new weights.',
      },
      {
        question: 'Why do gradient boosting models use shrinkage (small η) and early stopping?',
        answer: 'Small η slows each update so the ensemble learns gradually, and early stopping halts training before validation loss begins to rise from overfitting.',
      },
      {
        question: 'Why must stacking use out-of-fold predictions instead of in-fold training predictions?',
        answer: 'In-fold predictions leak training labels into the meta-features, causing the meta-learner to overfit severely and report false optimistic accuracy.',
      },
    ],
  },
}
