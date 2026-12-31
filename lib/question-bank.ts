import { scQuestionBanks } from '@/lib/sc-question-bank';
import { maQuestionBanks } from '@/lib/ma-question-bank';
import { stQuestionBanks } from '@/lib/st-question-bank';

export type QuizPhase = 'pre' | 'post';

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface ExperimentQuizBank {
  pre: QuizQuestion[];
  post: QuizQuestion[];
}

// Content-team question banks: Machine Learning ML-1 to ML-11, Deep Learning DL-1 to DL-9, and Soft Computing SC-1 to SC-6.
// Questions, option order, answer keys and explanations are transcribed from the uploaded banks.
const questionBanks: Record<string, ExperimentQuizBank> = {
  ...maQuestionBanks,
  ...stQuestionBanks,
  ...scQuestionBanks,
  "ML-2": {
    "pre": [
      {
        "question": "In supervised learning, the training data consist of:",
        "options": [
          "random numbers unrelated to the target",
          "input features paired with known labels",
          "input features only, with no labels",
          "labels only, with no input features"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "A model that scores very well on its training data but poorly on new data is:",
        "options": [
          "unbiased",
          "well generalised",
          "underfitting",
          "overfitting"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "In a classification problem the target variable is:",
        "options": [
          "always a continuous number",
          "always a cluster centre",
          "a category or class label",
          "always an image"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Which data should be used to estimate how well a model works on unseen cases?",
        "options": [
          "A held-out test set that was not used for training",
          "The training set after adding noise",
          "Only the first few training rows",
          "The same data used to fit the model"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A decision tree makes a prediction by:",
        "options": [
          "averaging the labels of every training case for each query",
          "fitting one straight line through all points",
          "clustering the test points with k-means",
          "following feature tests from the root down to a leaf"
        ],
        "answer": 3,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "Which of these is an impurity measure used to choose a split in a decision tree?",
        "options": [
          "Learning rate",
          "Gini impurity",
          "Silhouette score",
          "Euclidean distance"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The entropy of a node whose samples all belong to one class is:",
        "options": [
          "0",
          "0.5",
          "1",
          "−1"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "The node at the very top of a decision tree is called the:",
        "options": [
          "leaf node",
          "terminal node",
          "pruned node",
          "root node"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A leaf (terminal) node of a classification tree assigns:",
        "options": [
          "a kernel function",
          "a bootstrap sample",
          "a class label",
          "a new split test"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The Gini impurity of a pure node is:",
        "options": [
          "0.5",
          "0",
          "1",
          "2"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Information gain is the:",
        "options": [
          "reduction in entropy achieved by a split",
          "training error of the tree",
          "number of leaves in the tree",
          "depth of the tree"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Pruning a decision tree is mainly done to:",
        "options": [
          "raise training accuracy to 100%",
          "increase the tree depth",
          "reduce overfitting by removing branches",
          "add noise to the data"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "An unpruned tree grown on training data typically has resubstitution accuracy of about:",
        "options": [
          "0%",
          "75%",
          "50%",
          "100%"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "In cost-complexity pruning, the parameter α controls:",
        "options": [
          "the learning rate",
          "the number of folds",
          "the distance metric",
          "the penalty applied to tree size"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Saying that tree splits are axis-aligned means each split:",
        "options": [
          "draws a diagonal line across all features",
          "measures distance to a cluster centroid",
          "tests a threshold on a single feature",
          "needs every feature at the same time"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The Gini impurity of a binary node with 50% of each class is:",
        "options": [
          "1",
          "0.25",
          "0.5",
          "0"
        ],
        "answer": 2,
        "explanation": "1 − (0.5² + 0.5²) = 0.5."
      },
      {
        "question": "The entropy (log base 2) of a binary node with 50% of each class is:",
        "options": [
          "1",
          "0.5",
          "2",
          "0"
        ],
        "answer": 0,
        "explanation": "−(0.5 log₂0.5 + 0.5 log₂0.5) = 1."
      },
      {
        "question": "In Rα(T) = R(T) + α|T|, increasing α generally leads to:",
        "options": [
          "zero training error",
          "no change in the tree",
          "a larger tree",
          "a smaller tree"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "In the handbook example, leaves fell from 45 to 8 and test accuracy rose from 65% to 84%. Why did accuracy improve?",
        "options": [
          "Pruning made the tree deeper",
          "Collapsing leaves that had memorised noise lowered the variance of the tree",
          "Pruning changed the test set",
          "Pruning added extra training data"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The handbook recommends stratified 10-fold cross-validation to guide pruning because it:",
        "options": [
          "increases the depth of the tree",
          "gives an unbiased way to choose the tree size instead of training resubstitution accuracy",
          "guarantees 100% test accuracy",
          "removes the need for pruning"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Greedy split selection means that:",
        "options": [
          "each split is chosen as locally best, with no guarantee the whole tree is optimal",
          "the final tree is always globally optimal",
          "splits are chosen at random",
          "splits are chosen by validating the whole tree at each node"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A node has 3 positive and 1 negative sample. Its entropy (log base 2) is about:",
        "options": [
          "0.50",
          "0.25",
          "0.81",
          "1.00"
        ],
        "answer": 2,
        "explanation": "−0.75 log₂0.75 − 0.25 log₂0.25 ≈ 0.311 + 0.5 = 0.811."
      },
      {
        "question": "A node has 3 positive and 1 negative sample. Its Gini impurity is:",
        "options": [
          "0.25",
          "0.75",
          "0.5",
          "0.375"
        ],
        "answer": 3,
        "explanation": "1 − (0.75² + 0.25²) = 1 − 0.625 = 0.375."
      },
      {
        "question": "An unpruned tree with minimum leaf size 1 and no depth limit mainly suffers from:",
        "options": [
          "high variance",
          "high bias and low variance",
          "no overfitting",
          "zero variance"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A small change in the training sample can completely change the top split of an unpruned tree. This property is called:",
        "options": [
          "kernel sparsity",
          "structural instability (high variance)",
          "monotonic convergence",
          "multicollinearity"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "A node has 8 positive and 8 negative samples. A split gives children (6 pos, 2 neg) and (2 pos, 6 neg). The information gain is about:",
        "options": [
          "0.19",
          "0.31",
          "0.50",
          "0.81"
        ],
        "answer": 0,
        "explanation": "Each child has entropy 0.811, so the weighted child entropy is 0.811 and the gain is 1 − 0.811 = 0.189."
      },
      {
        "question": "For the same split (8/8 parent, children 6/2 and 2/6), the decrease in Gini impurity is:",
        "options": [
          "0.375",
          "0.125",
          "0.25",
          "0.0625"
        ],
        "answer": 1,
        "explanation": "Parent Gini 0.5; each child 1 − (0.75² + 0.25²) = 0.375; decrease = 0.5 − 0.375 = 0.125."
      },
      {
        "question": "Tree A has R = 0.12 with 4 leaves; tree B has R = 0.08 with 10 leaves. With α = 0.01, which tree minimises Rα(T)?",
        "options": [
          "It cannot be decided without a test set",
          "Both trees tie",
          "Tree A, since 0.12 + 0.04 = 0.16 is below 0.18",
          "Tree B, since it has the lower training error"
        ],
        "answer": 2,
        "explanation": "R_α(A) = 0.12 + 0.01·4 = 0.16; R_α(B) = 0.08 + 0.01·10 = 0.18."
      },
      {
        "question": "For the same trees A (R = 0.12, 4 leaves) and B (R = 0.08, 10 leaves), at which α do the two have equal Rα?",
        "options": [
          "0.01",
          "0.02",
          "0.04",
          "about 0.0067"
        ],
        "answer": 3,
        "explanation": "0.12 + 4α = 0.08 + 10α gives α = 0.04/6 ≈ 0.0067."
      },
      {
        "question": "In the handbook example holdout accuracy rose from 65% to 84% after pruning. By what fraction did the holdout error fall?",
        "options": [
          "about 54%",
          "about 46%",
          "about 19%",
          "about 84%"
        ],
        "answer": 0,
        "explanation": "Error fell from 35% to 16%, a drop of 19 points, and 19/35 ≈ 0.543."
      },
      {
        "question": "Why is training-set resubstitution accuracy a poor guide for choosing α?",
        "options": [
          "It changes α automatically",
          "The training set is always too small",
          "The full tree always has the lowest training error, so it would never choose to prune",
          "It needs the test labels"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "To approximate the diagonal boundary x₁ = x₂ in two dimensions, an axis-aligned tree needs:",
        "options": [
          "one split that uses both features at once",
          "many splits that form a staircase, increasing depth",
          "no splits at all",
          "a single split"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "A node has class probabilities 0.5, 0.25 and 0.25. Its entropy (log base 2) is:",
        "options": [
          "0.5",
          "1.0",
          "1.585",
          "1.5"
        ],
        "answer": 3,
        "explanation": "0.5(1) + 0.25(2) + 0.25(2) = 1.5."
      },
      {
        "question": "Under which condition can a fully grown tree NOT reach 100% resubstitution accuracy?",
        "options": [
          "α = 0",
          "The features have been standardised",
          "The tree is very deep",
          "Identical feature vectors carry different class labels"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "As maximum depth increases from 2 to 20 on noisy data, the most likely pattern is:",
        "options": [
          "both accuracies rise steadily",
          "both accuracies stay constant",
          "training accuracy rises towards 100% while test accuracy rises and then falls",
          "training accuracy falls while test accuracy rises"
        ],
        "answer": 2,
        "explanation": ""
      }
    ]
  },
  "ML-3": {
    "pre": [
      {
        "question": "The Euclidean distance between the points (0, 0) and (3, 4) is:",
        "options": [
          "25",
          "7",
          "5",
          "3.5"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A data point with p features is best seen as a point in:",
        "options": [
          "a tree",
          "a two-dimensional plane only",
          "a one-dimensional line only",
          "p-dimensional space"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Standardising a feature means:",
        "options": [
          "subtracting its mean and dividing by its standard deviation",
          "sorting its values",
          "removing it from the data",
          "adding random noise to it"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A lazy (instance-based) learner is one that:",
        "options": [
          "deletes all data after training",
          "stores the training data and does most of its work at prediction time",
          "never uses the training data",
          "builds a full parametric model before seeing any query"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Five neighbours have classes A, A, B, A, B. The majority vote gives:",
        "options": [
          "no prediction",
          "a tie",
          "B",
          "A"
        ],
        "answer": 3,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "KNN is best described as a:",
        "options": [
          "generative neural network",
          "nonparametric, instance-based method",
          "clustering method",
          "parametric linear model"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "In KNN, the symbol k stands for:",
        "options": [
          "the number of classes",
          "the number of iterations",
          "the number of nearest neighbours consulted",
          "the number of features"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A KNN classifier predicts the class by:",
        "options": [
          "averaging all the training labels",
          "solving a system of linear equations",
          "splitting the data with thresholds",
          "majority vote among the k nearest training instances"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The training phase of KNN consists of:",
        "options": [
          "simply storing the training data",
          "building a tree",
          "gradient descent",
          "an eigen-decomposition"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A distance measure commonly used by KNN is:",
        "options": [
          "Euclidean distance",
          "Log-loss",
          "Gini impurity",
          "Information gain"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "With k = 1 the training accuracy of KNN is:",
        "options": [
          "equal to k",
          "100%",
          "50%",
          "0%"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Increasing k generally makes the decision boundary:",
        "options": [
          "always linear",
          "disappear",
          "smoother",
          "more jagged"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Features should be standardised before KNN because:",
        "options": [
          "it increases k automatically",
          "KNN cannot read raw numbers",
          "standardising removes all noise",
          "features with large ranges would dominate the distance"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The search cost of brute-force KNN for one query grows like:",
        "options": [
          "O(n³)",
          "O(n), proportional to the training set size",
          "O(log k)",
          "O(1)"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Distance weighting with 1/d means that:",
        "options": [
          "farther neighbours get larger votes",
          "only the farthest neighbour votes",
          "closer neighbours get larger votes",
          "all neighbours vote equally"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "With k = 3 and 1/d weighting, the neighbours are class A at distance 1, class B at distance 3 and class B at distance 3. The predicted class is:",
        "options": [
          "A",
          "a tie",
          "it cannot be decided",
          "B"
        ],
        "answer": 0,
        "explanation": "A has weight 1.0; B has 1/3 + 1/3 = 0.667, so A wins even though B has two of the three votes."
      },
      {
        "question": "If k is too large relative to the sample size, the model tends to have:",
        "options": [
          "higher variance because the boundary is jagged",
          "zero error",
          "no decision boundary",
          "higher bias because the boundary is over-smoothed"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "For a 1-NN classifier on random two-class noise, accresub = 100% and ε0 = 50%. The .632 bootstrap estimate is:",
        "options": [
          "75%",
          "68.4%",
          "50%",
          "81.6%"
        ],
        "answer": 1,
        "explanation": "0.632(50) + 0.368(100) = 31.6 + 36.8 = 68.4."
      },
      {
        "question": "Why does the .632 bootstrap overestimate the accuracy of 1-NN?",
        "options": [
          "k is too large",
          "ε0 is always 100%",
          "Resubstitution accuracy is 100% and still carries weight 0.368",
          "the features are not scaled"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "For two classes with Bayes error 0.10, the tightest asymptotic 1-NN bound from equation (7) is:",
        "options": [
          "0.10",
          "0.18",
          "0.20",
          "0.05"
        ],
        "answer": 1,
        "explanation": "R_B(2 − (C/(C−1))R_B) = 0.1(2 − 0.2) = 0.18; the looser bound is 2R_B = 0.20."
      },
      {
        "question": "The Euclidean distance between (1, 2, 3) and (4, 6, 3) is:",
        "options": [
          "√7",
          "25",
          "5",
          "7"
        ],
        "answer": 2,
        "explanation": "√(9 + 16 + 0) = 5."
      },
      {
        "question": "A dataset has age (20 to 60) and income (20,000 to 100,000). Before KNN you should:",
        "options": [
          "use only age",
          "use only income",
          "add random noise to age",
          "standardise both features"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "In a two-class problem, ties in the vote are most simply avoided by:",
        "options": [
          "choosing an odd k",
          "removing a class",
          "choosing an even k",
          "setting k = 2"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A real limitation of KNN is that it:",
        "options": [
          "cannot be used for classification",
          "always overfits at large k",
          "must keep all training instances in memory",
          "needs no distance computations"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Moving k from 1 to 15 typically:",
        "options": [
          "leaves both unchanged",
          "raises training error and smooths the boundary",
          "makes the model parametric",
          "lowers training error and makes the boundary more jagged"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "For k = 5 the neighbours are (distance 1, A), (2, A), (3, B), (3, B), (3, B). The unweighted vote and the 1/d weighted vote give, respectively:",
        "options": [
          "A and A",
          "A and B",
          "B and A",
          "B and B"
        ],
        "answer": 2,
        "explanation": "Unweighted: B has 3 votes against 2. Weighted: A = 1 + 0.5 = 1.5; B = 3 × 1/3 = 1.0."
      },
      {
        "question": "As the number of features p grows very large with random data, the ratio of farthest to nearest neighbour distance tends to:",
        "options": [
          "0",
          "1",
          "k",
          "infinity"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "A 1-NN classifier has ε0 = 55% and accresub = 100%. The .632 bootstrap estimate is about:",
        "options": [
          "55%",
          "68.4%",
          "77.5%",
          "71.6%"
        ],
        "answer": 3,
        "explanation": "0.632(55) + 0.368(100) = 34.76 + 36.8 = 71.56."
      },
      {
        "question": "Setting k = n (all training points) makes every prediction equal to:",
        "options": [
          "the overall majority class of the training set",
          "the class of the farthest point",
          "the class of the nearest point",
          "a random class"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Points A (age 30, income 50,000) and B (age 40, income 52,000) are standardised with sd(age) = 10 and sd(income) = 10,000. Their distance is about:",
        "options": [
          "2000",
          "1.02",
          "0.2",
          "10"
        ],
        "answer": 1,
        "explanation": "Differences are 1 and 0.2 in z-units: √(1 + 0.04) ≈ 1.02. Raw distance (about 2000) is dominated by income."
      },
      {
        "question": "For C = 3 classes and Bayes error 0.30, the bound R_B(2 − (C/(C−1))R_B) equals:",
        "options": [
          "0.51",
          "0.30",
          "0.465",
          "0.60"
        ],
        "answer": 2,
        "explanation": "0.3(2 − 1.5 × 0.3) = 0.3 × 1.55 = 0.465."
      },
      {
        "question": "With n = 10⁶ training points and p = 100 features, brute-force distance computation for one query needs roughly how many coordinate differences?",
        "options": [
          "10⁶",
          "10¹⁴",
          "10²",
          "10⁸"
        ],
        "answer": 3,
        "explanation": "n·p = 10⁶ × 10² = 10⁸."
      },
      {
        "question": "KNN regression with k = 3 has neighbour targets 10, 12, 20 at distances 1, 2, 4 and uses 1/d weights. The prediction is:",
        "options": [
          "12.0",
          "10.0",
          "14.0",
          "20.0"
        ],
        "answer": 0,
        "explanation": "(10·1 + 12·0.5 + 20·0.25)/(1 + 0.5 + 0.25) = 21/1.75 = 12.0. The unweighted mean would be 14."
      },
      {
        "question": "If k is chosen by resubstitution accuracy on random noise data, the selected k will be:",
        "options": [
          "k = n",
          "k = √n",
          "any k, since all are equal",
          "k = 1"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "If the Bayes error is 0, the asymptotic 1-NN error rate is:",
        "options": [
          "undefined",
          "0.5",
          "0",
          "1"
        ],
        "answer": 2,
        "explanation": "The bound 0 ≤ R* ≤ 0 forces the error to be 0."
      }
    ]
  },
  "ML-4": {
    "pre": [
      {
        "question": "The mean (centroid) of the values 2, 4 and 6 is:",
        "options": [
          "6",
          "3",
          "4",
          "12"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The squared Euclidean distance between (1, 1) and (4, 5) is:",
        "options": [
          "25",
          "7",
          "5",
          "10"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Unsupervised learning means the data:",
        "options": [
          "must be split into folds",
          "have no target labels",
          "are all labelled",
          "always have a numeric target"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The goal of clustering is to:",
        "options": [
          "predict a numeric target",
          "remove all outliers",
          "rank the features",
          "group similar observations together"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A local minimum of an objective is a point that:",
        "options": [
          "is the highest value",
          "is lower than its neighbours but may not be the lowest overall",
          "has zero gradient and zero value",
          "is always the lowest possible value"
        ],
        "answer": 1,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "K-means clustering minimises the:",
        "options": [
          "number of clusters",
          "entropy of the labels",
          "classification error",
          "within-cluster sum of squares (inertia)"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "In K-means, K stands for:",
        "options": [
          "the number of features",
          "the number of clusters",
          "the number of neighbours",
          "the number of folds"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The centroid of a cluster is:",
        "options": [
          "its median label",
          "its largest feature",
          "the mean vector of its points",
          "its farthest point"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "In the assignment step each observation is assigned to:",
        "options": [
          "its nearest centroid",
          "the cluster with the farthest centroid",
          "a random cluster",
          "the largest cluster"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "In the update step each centroid is recomputed as:",
        "options": [
          "the mean of the points assigned to it",
          "a random point",
          "the previous centroid plus noise",
          "the farthest assigned point"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Across iterations the objective J:",
        "options": [
          "is always zero",
          "always increases",
          "oscillates forever",
          "never increases"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "K-means is an example of:",
        "options": [
          "supervised classification",
          "unsupervised learning",
          "reinforcement learning",
          "regression"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "k-means++ is used to:",
        "options": [
          "standardise features",
          "choose the number of clusters",
          "choose better initial centroids",
          "remove outliers"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Before running K-means you must:",
        "options": [
          "label the data",
          "compute a decision tree",
          "split the data into train and test",
          "specify the number of clusters K"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "K-means works best when clusters are:",
        "options": [
          "ring shaped",
          "roughly spherical with similar size and density",
          "long and thin",
          "nested inside each other"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The centroid of the points (1, 2), (3, 4) and (5, 6) is:",
        "options": [
          "(1, 6)",
          "(4, 3)",
          "(9, 12)",
          "(3, 4)"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A point (2, 2) is compared with centroids (0, 0) and (5, 5). It joins:",
        "options": [
          "neither cluster",
          "the cluster with centroid (5, 5)",
          "the cluster with centroid (0, 0)",
          "both clusters equally"
        ],
        "answer": 2,
        "explanation": "Squared distances are 8 and 18."
      },
      {
        "question": "In k-means++ the next seed is chosen with probability proportional to:",
        "options": [
          "the squared distance from the existing seeds",
          "the distance to the origin",
          "the cluster size",
          "a uniform probability"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Random initialisation can fail because:",
        "options": [
          "the assignment step ignores distance",
          "two initial centroids may fall in the same dense cluster and trap the algorithm in a local minimum",
          "K-means cannot start without labels",
          "the update step is random"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "In the handbook example probabilistic seeding lowered J from 412.5 to 184.2. The reduction is about:",
        "options": [
          "228%",
          "45%",
          "55%",
          "30%"
        ],
        "answer": 2,
        "explanation": "(412.5 − 184.2)/412.5 = 228.3/412.5 ≈ 0.553."
      },
      {
        "question": "K-means struggles with elongated clusters because:",
        "options": [
          "Euclidean distance assumes isotropic, roughly spherical clusters",
          "it always picks K = 1",
          "it needs labels",
          "its objective is not defined"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Which is a typical stopping rule for K-means?",
        "options": [
          "The test accuracy reaches 100%",
          "The number of features is reduced to one",
          "All points become identical",
          "Centroid positions stop changing (within a tolerance) or a maximum number of iterations is reached"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Running several random restarts and keeping the lowest J:",
        "options": [
          "guarantees the global minimum",
          "raises the chance of finding a better partition",
          "makes K-means supervised",
          "changes K automatically"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "A cluster has the points 1 and 2 with centroid 1.5. Its contribution to J is:",
        "options": [
          "0.25",
          "1.0",
          "2",
          "0.5"
        ],
        "answer": 3,
        "explanation": "(1 − 1.5)² + (2 − 1.5)² = 0.25 + 0.25 = 0.5."
      },
      {
        "question": "K-means always converges in a finite number of steps because:",
        "options": [
          "the data are standardised",
          "K is small",
          "J decreases monotonically and there are only finitely many partitions",
          "the seeds are random"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Data: 1, 2, 4, 11, 12, 15 with initial centroids 1 and 2. After the first update the second centroid is:",
        "options": [
          "2.0",
          "9.0",
          "8.8",
          "7.0"
        ],
        "answer": 2,
        "explanation": "Cluster 2 = {2, 4, 11, 12, 15}; mean = 44/5 = 8.8."
      },
      {
        "question": "For the same data and start, K-means converges with clusters {1, 2, 4} and {11, 12, 15}. The final J is about:",
        "options": [
          "13.33",
          "122.8",
          "4.67",
          "8.67"
        ],
        "answer": 0,
        "explanation": "Centroids 2.333 and 12.667; J = 4.667 + 8.667 = 13.33."
      },
      {
        "question": "With the first seed at 1 and remaining points 2, 4, 11, 12, 15, the k-means++ probability of choosing 15 as the next seed is about:",
        "options": [
          "0.333",
          "0.459",
          "0.5",
          "0.196"
        ],
        "answer": 1,
        "explanation": "D² values 1, 9, 100, 121, 196 sum to 427; 196/427 ≈ 0.459."
      },
      {
        "question": "A cluster contains the values 0, 0, 0 and 12. Its centroid is 3. This shows that:",
        "options": [
          "the centroid always equals the median",
          "outliers have no effect",
          "the centroid equals 0",
          "a single outlier pulls the mean away from the bulk of the points"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "K-means can end in a poor solution even though J never increases because:",
        "options": [
          "J can be negative",
          "it converges to a local minimum that depends on the initial centroids",
          "it ignores distances",
          "the update step is random"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "For n = 100,000, K = 10 and p = 20, one assignment step needs about how many coordinate-level operations?",
        "options": [
          "10⁹",
          "2 × 10⁵",
          "2 × 10⁶",
          "2 × 10⁷"
        ],
        "answer": 3,
        "explanation": "n·K·p = 10⁵ × 10 × 20 = 2 × 10⁷."
      },
      {
        "question": "Under D² seeding, one seed is at 0 and the candidate points are five at distance 1 and one at distance 10. The chance the far point is chosen next is about:",
        "options": [
          "0.67",
          "0.5",
          "0.95",
          "0.17"
        ],
        "answer": 2,
        "explanation": "100/(5 × 1 + 100) = 0.952; a uniform choice would give 1/6 ≈ 0.17."
      },
      {
        "question": "Standard K-means with K = 2 will most likely fail on:",
        "options": [
          "two concentric rings of points",
          "two well separated round blobs",
          "two compact groups of equal size",
          "one compact blob"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "If K is chosen by minimising J alone, then:",
        "options": [
          "K = 1 is chosen",
          "the true K is always found",
          "K = 2 is chosen",
          "K = n is chosen, because J = 0 when every point is its own cluster"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Matching K-means to the EM view, the assignment step corresponds to:",
        "options": [
          "a hard E-step and the update step to an M-step",
          "a bootstrap step and a voting step",
          "an M-step and the update step to an E-step",
          "a gradient step and a pruning step"
        ],
        "answer": 0,
        "explanation": ""
      }
    ]
  },
  "ML-1": {
    "pre": [
      {
        "question": "Classification accuracy is the:",
        "options": [
          "average of the features",
          "fraction of predictions that are correct",
          "number of classes",
          "number of training rows"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "A holdout set is data that is:",
        "options": [
          "used only for training",
          "duplicated from the training set",
          "made of random noise",
          "kept aside and not used for training"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "\"Independent and identically distributed\" (i.i.d.) samples are:",
        "options": [
          "always equal in value",
          "always sorted in time",
          "drawn independently from the same distribution",
          "taken from different distributions"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The variance of an estimator describes:",
        "options": [
          "how much the estimate fluctuates from sample to sample",
          "how fast it can be computed",
          "how large its average is",
          "how many parameters it has"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Stratified sampling preserves:",
        "options": [
          "the number of features",
          "the feature scales",
          "the order of the rows",
          "the class proportions of the full data"
        ],
        "answer": 3,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "In k-fold cross-validation each fold is used:",
        "options": [
          "only for training",
          "only to scale features",
          "once as the test set",
          "never as a test set"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Leave-one-out cross-validation corresponds to:",
        "options": [
          "k = 10",
          "k = 1",
          "k = 2",
          "k = n"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Stratification keeps:",
        "options": [
          "only the majority class",
          "class label proportions in every fold",
          "all rare classes out of the test set",
          "the folds all identical"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The fold count the handbook highlights as a good trade-off is:",
        "options": [
          "k = 10 with stratification",
          "k = 2 only",
          "k = 1",
          "k = 1000"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "The .632 bootstrap estimator combines:",
        "options": [
          "out-of-bag accuracy and resubstitution accuracy",
          "depth and leaves",
          "precision and recall",
          "bias and variance"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "The probability that a given instance is left out of a bootstrap sample is about:",
        "options": [
          "0.632",
          "0.368",
          "0.1",
          "0.5"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Selection bias appears when:",
        "options": [
          "the data are stratified",
          "the test set is never touched",
          "k is set to 10",
          "the same validation data are used both to tune hyperparameters and to report performance"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The purpose of nested cross-validation is to:",
        "options": [
          "make training faster",
          "remove the need for a test set",
          "give an unbiased performance estimate while tuning hyperparameters",
          "increase the number of features"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A drawback of a single holdout split is that:",
        "options": [
          "it cannot measure accuracy",
          "it always overfits",
          "it uses too many folds",
          "the estimate depends on one particular split and wastes data"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Under 0/1 loss, accuracy is defined as:",
        "options": [
          "the number of leaves",
          "the sum of squared errors",
          "acc = Pr(C(v) = y)",
          "the mean of the labels"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A bootstrap sample of size n contains on average about what fraction of distinct instances?",
        "options": [
          "0.5",
          "0.368",
          "1.0",
          "0.632"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A dataset has 150 cases and is split into 10 stratified folds. Each test fold contains:",
        "options": [
          "10 cases",
          "150 cases",
          "15 cases",
          "135 cases"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "With acccv = 0.80 and n = 100, the approximate standard error √(acccv(1 − acccv)/n) is:",
        "options": [
          "0.04",
          "0.0016",
          "0.4",
          "0.16"
        ],
        "answer": 0,
        "explanation": "Variance = 0.8 × 0.2/100 = 0.0016; standard error = √0.0016 = 0.04."
      },
      {
        "question": "A majority-class predictor is evaluated with leave-one-out CV on a balanced 3-class dataset (50 per class). Its estimated accuracy is:",
        "options": [
          "50%",
          "0%",
          "100%",
          "33.3%"
        ],
        "answer": 1,
        "explanation": "The left-out case always belongs to the class that now has one fewer training example, so the majority vote picks another class."
      },
      {
        "question": "For the same majority predictor, which protocol estimates the true 33.3% baseline?",
        "options": [
          "None of them can",
          "Training resubstitution",
          "Stratified 10-fold cross-validation",
          "Leave-one-out cross-validation"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Using only k = 2 folds tends to give a:",
        "options": [
          "optimistic estimate",
          "pessimistic estimate, since each model trains on only half of the data",
          "zero-variance estimate",
          "perfect estimate"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Leave-one-out (k = n) is known for:",
        "options": [
          "high bias and high variance",
          "no bias and no variance",
          "high bias but low variance",
          "low bias but high variance"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Nested CV has 5 outer folds, 3 inner folds and 10 hyperparameter settings. The inner-loop model fits number:",
        "options": [
          "150",
          "30",
          "15",
          "50"
        ],
        "answer": 0,
        "explanation": "5 × 3 × 10 = 150."
      },
      {
        "question": "With ε0 = 60% and accs = 100%, the .632 estimate is about:",
        "options": [
          "74.7%",
          "68.4%",
          "60%",
          "80%"
        ],
        "answer": 0,
        "explanation": "0.632(60) + 0.368(100) = 37.92 + 36.8 = 74.72."
      },
      {
        "question": "Reporting the best cross-validated score found while tuning hyperparameters gives an estimate that is:",
        "options": [
          "pessimistically biased",
          "exactly equal to test error",
          "optimistically biased",
          "unbiased"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "For n = 10, the probability that an instance is omitted from a bootstrap sample, (1 − 1/n)n, is about:",
        "options": [
          "0.349",
          "0.368",
          "0.632",
          "0.10"
        ],
        "answer": 0,
        "explanation": "0.9¹⁰ ≈ 0.349; the value 0.368 is the limit as n grows."
      },
      {
        "question": "For n = 10, the expected number of distinct instances in a bootstrap sample is about:",
        "options": [
          "6.32",
          "3.5",
          "9.0",
          "6.5"
        ],
        "answer": 3,
        "explanation": "10 × (1 − 0.349) ≈ 6.5."
      },
      {
        "question": "Labels are random, so true accuracy is 50%. You tune 100 settings with 10-fold CV and report the best score. That score is typically:",
        "options": [
          "exactly 50%",
          "equal to 100%",
          "above 50%",
          "below 50%"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A balanced two-class dataset has 100 samples (50 per class). A majority-class predictor under leave-one-out CV scores:",
        "options": [
          "25%",
          "0%",
          "50%",
          "100%"
        ],
        "answer": 1,
        "explanation": "The training set always has one fewer of the test case's class, so the predicted class is the other one."
      },
      {
        "question": "A dataset has 200 cases of which 20 are positive. With stratified 10-fold CV, each test fold holds how many positives?",
        "options": [
          "2",
          "10",
          "1",
          "20"
        ],
        "answer": 0,
        "explanation": "Each test fold has 20 cases and the positive rate is 10%."
      },
      {
        "question": "With acccv = 0.90 and n = 400, the standard error √(acc(1 − acc)/n) is:",
        "options": [
          "0.15",
          "0.0225",
          "0.0009",
          "0.015"
        ],
        "answer": 3,
        "explanation": "√(0.09/400) = √0.000225 = 0.015."
      },
      {
        "question": "Nested CV uses 10 outer folds, 5 inner folds and 20 settings. The inner-loop fits number:",
        "options": [
          "100",
          "1000",
          "200",
          "50"
        ],
        "answer": 1,
        "explanation": "10 × 5 × 20 = 1000."
      },
      {
        "question": "When scaling features inside cross-validation, the correct practice is to:",
        "options": [
          "skip scaling",
          "fit the scaler on all data first",
          "fit the scaler on the training folds only and apply it to the test fold",
          "fit the scaler on the test fold"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A classifier has resubstitution accuracy 100% and ε0 = 50% (true accuracy 50%). By how many percentage points does the .632 estimate overshoot?",
        "options": [
          "18.4",
          "50",
          "31.6",
          "36.8"
        ],
        "answer": 0,
        "explanation": "68.4 − 50 = 18.4."
      },
      {
        "question": "Leave-one-out estimates are highly variable mainly because:",
        "options": [
          "the data are always imbalanced",
          "the model is always a tree",
          "too many folds make them biased",
          "the training sets are almost identical and each test set is a single case"
        ],
        "answer": 3,
        "explanation": ""
      }
    ]
  },
  "ML-5": {
    "pre": [
      {
        "question": "A covariance matrix measures:",
        "options": [
          "the mean of each variable",
          "how pairs of variables vary together",
          "the number of samples",
          "the class labels"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "An eigenvector v of a matrix A satisfies:",
        "options": [
          "A + v = λ",
          "Av = 0 for every λ",
          "Av = λv for a scalar λ",
          "vᵀv = A"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Two orthogonal vectors have a dot product equal to:",
        "options": [
          "their lengths multiplied",
          "−1",
          "1",
          "0"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Centering a dataset means:",
        "options": [
          "subtracting each feature's mean",
          "sorting the rows",
          "dividing by the range",
          "adding noise"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "The aim of dimensionality reduction is to:",
        "options": [
          "add more features",
          "remove all variance",
          "label the data",
          "represent the data with fewer features while keeping most of the information"
        ],
        "answer": 3,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "PCA looks for directions of:",
        "options": [
          "minimum distance to labels",
          "maximum variance",
          "maximum class labels",
          "minimum variance"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Principal components are:",
        "options": [
          "always three in number",
          "identical to the original features",
          "correlated with each other",
          "orthogonal and uncorrelated"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The first principal component captures:",
        "options": [
          "the smallest share of the variance",
          "the class labels",
          "the largest share of the variance",
          "only noise"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "In PCA, the eigenvalue λj equals:",
        "options": [
          "the variance along component j",
          "the number of samples",
          "the class count",
          "the mean of component j"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "SVD decomposes the centered data matrix as:",
        "options": [
          "X = UV",
          "X = USVᵀ",
          "X = U + S + V",
          "X = SᵀS"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The explained variance ratio is:",
        "options": [
          "the number of features kept",
          "the learning rate",
          "the fraction of misclassified samples",
          "the fraction of total variance captured by the chosen components"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Before PCA the data should be:",
        "options": [
          "centered",
          "made binary",
          "sorted by class",
          "duplicated"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "PCA is a:",
        "options": [
          "classification method",
          "clustering method",
          "linear transformation",
          "non-linear kernel method"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Variables with very large variances dominate PCA unless the data are:",
        "options": [
          "shuffled",
          "duplicated",
          "labelled",
          "standardised"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The projection onto k components is:",
        "options": [
          "Zk = X/Vk",
          "Zk = VX",
          "Zk = XVk",
          "Zk = X + Vk"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Eigenvalues are 6, 3 and 1. The explained variance ratio of the first two components is:",
        "options": [
          "0.3",
          "0.6",
          "0.75",
          "0.9"
        ],
        "answer": 3,
        "explanation": "(6 + 3)/10 = 0.9."
      },
      {
        "question": "In the handbook example λ₁ = 28, λ₂ = 12, λ₃ = 5 and the total variance is 50. The EVR of the first two components is:",
        "options": [
          "0.56",
          "0.80",
          "0.24",
          "0.90"
        ],
        "answer": 1,
        "explanation": "(28 + 12)/50 = 0.80."
      },
      {
        "question": "With sj = 10 and n = 101, the eigenvalue λj = sj²/(n − 1) is:",
        "options": [
          "1",
          "100",
          "10",
          "0.1"
        ],
        "answer": 0,
        "explanation": "100/100 = 1."
      },
      {
        "question": "Reducing 10 features to 3 principal components removes what share of the dimensions?",
        "options": [
          "3%",
          "30%",
          "70%",
          "90%"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "PCA on raw features with very different units mainly causes:",
        "options": [
          "large-scale variables to dominate the principal directions",
          "zero variance",
          "the data to become labelled",
          "all components to be equal"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Which assumption does PCA make?",
        "options": [
          "The data form clusters",
          "The target is binary",
          "The features are independent of each other",
          "The structure is well captured by linear combinations of the features"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A centered feature has the values −1, 0 and 1 (n = 3). Its sample variance Σ = XᵀX/(n − 1) is:",
        "options": [
          "0.5",
          "1",
          "0",
          "2"
        ],
        "answer": 1,
        "explanation": "(1 + 0 + 1)/2 = 1."
      },
      {
        "question": "Orthonormal loadings satisfy:",
        "options": [
          "wj = wk",
          "wjᵀwk = λj",
          "wjᵀwk = 0 for j ≠ k and 1 for j = k",
          "wjᵀwk = 1 for all j, k"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A common way to pick the number of components is to:",
        "options": [
          "always pick k = 2",
          "pick k = p",
          "pick the k with the smallest eigenvalue",
          "take the smallest k that reaches a target cumulative EVR such as 90%"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "For large data, SVD solver choices such as randomized or truncated SVD are used to:",
        "options": [
          "increase noise",
          "save computation",
          "add labels",
          "remove the centering step"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Eigenvalues are 5, 3, 1.5 and 0.5. The smallest k reaching at least 90% of the variance is:",
        "options": [
          "3",
          "2",
          "1",
          "4"
        ],
        "answer": 0,
        "explanation": "Cumulative shares are 0.5, 0.8, 0.95 and 1.0."
      },
      {
        "question": "Singular values are 20, 10 and 5 with n = 101. The EVR of the first component is about:",
        "options": [
          "0.80",
          "0.57",
          "0.76",
          "0.67"
        ],
        "answer": 2,
        "explanation": "λ = 4, 1, 0.25 (total 5.25); 4/5.25 ≈ 0.762."
      },
      {
        "question": "Two perfectly correlated standardised features have covariance matrix [[1, 1], [1, 1]]. The EVR of the first component is:",
        "options": [
          "0.75",
          "1.0",
          "2.0",
          "0.5"
        ],
        "answer": 1,
        "explanation": "The eigenvalues are 2 and 0."
      },
      {
        "question": "For the covariance matrix [[1, 0.5], [0.5, 1]] the EVR of the first component is:",
        "options": [
          "0.5",
          "0.9",
          "1.0",
          "0.75"
        ],
        "answer": 3,
        "explanation": "The eigenvalues are 1.5 and 0.5; 1.5/2 = 0.75."
      },
      {
        "question": "For standardised data with p = 10 features, the total variance Σλj equals:",
        "options": [
          "5",
          "100",
          "10",
          "1"
        ],
        "answer": 2,
        "explanation": "It equals the trace of the correlation matrix, which is p."
      },
      {
        "question": "If one feature is rescaled by a factor of 100 (for example metres to centimetres) before PCA, the first component will tend to:",
        "options": [
          "align with that feature",
          "become orthogonal to it",
          "ignore that feature",
          "split equally across features"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Data lie on a circle in two dimensions. Which statement is correct?",
        "options": [
          "PCA unrolls the circle into a line without loss",
          "No single linear direction preserves the circular structure, since PCA is linear",
          "PCA needs labels to handle it",
          "The first component recovers the angle exactly"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "A centered dataset has n = 5 observations and p = 10 features. The number of non-zero eigenvalues is at most:",
        "options": [
          "10",
          "9",
          "5",
          "4"
        ],
        "answer": 3,
        "explanation": "The rank of a centered matrix is at most n − 1."
      },
      {
        "question": "If all p components are kept, the reconstruction error of the centered data is:",
        "options": [
          "equal to the largest eigenvalue",
          "zero",
          "equal to the total variance",
          "undefined"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "With n = 200 observations and k = 3 retained components, the projection Zk has shape:",
        "options": [
          "3 × 200",
          "10 × 3",
          "200 × 3",
          "200 × 10"
        ],
        "answer": 2,
        "explanation": ""
      }
    ]
  },
  "ML-6": {
    "pre": [
      {
        "question": "P(A | B) is the probability of:",
        "options": [
          "A and B together",
          "A given that B has occurred",
          "A or B",
          "B given that A has occurred"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The mean of 2, 4, 6 and 8 is:",
        "options": [
          "4",
          "6",
          "5",
          "20"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A regression model is used to:",
        "options": [
          "sort the data",
          "cluster unlabelled points",
          "remove outliers",
          "predict a numeric target from predictors"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Variance measures:",
        "options": [
          "the spread of values around their mean",
          "the largest value",
          "the number of values",
          "the average value"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "In Bayesian inference the posterior combines:",
        "options": [
          "two likelihoods",
          "the mean and the median",
          "the prior and the likelihood",
          "two priors"
        ],
        "answer": 2,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "In MCAR data, missingness is:",
        "options": [
          "dependent only on observed values",
          "always zero",
          "independent of both observed and missing values",
          "dependent on the missing values"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "In MAR data, missingness depends:",
        "options": [
          "only on observed data",
          "on the unobserved values",
          "on nothing",
          "on the future"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "In MNAR data, missingness depends:",
        "options": [
          "on the row number",
          "directly on the unobserved (missing) values",
          "on nothing",
          "only on observed values"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "MICE stands for:",
        "options": [
          "Median Imputation with Constant Error",
          "Mean Imputation of Complete Entries",
          "Missing Index Count Estimate",
          "Multiple Imputation by Chained Equations"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Multiple imputation creates:",
        "options": [
          "m completed datasets",
          "no completed datasets",
          "a smaller dataset",
          "one completed dataset"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A drawback of simple mean imputation is that it:",
        "options": [
          "increases the variance",
          "preserves correlations",
          "adds noise",
          "shrinks the variance of the variable"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Listwise deletion:",
        "options": [
          "fills missing values with the mean",
          "removes every case that has any missing value",
          "only removes outliers",
          "adds new cases"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The pooled point estimate Q̄ is:",
        "options": [
          "the estimate from the first dataset",
          "the smallest estimate",
          "the average of the m estimates",
          "the largest estimate"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The missingness indicator matrix R records:",
        "options": [
          "the number of imputations",
          "the variance",
          "which values are missing",
          "the values of the missing data"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The imputation model should include:",
        "options": [
          "all variables used in the later analysis model",
          "only the target",
          "random numbers",
          "no predictors"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Three completed datasets give estimates 4, 6 and 5. The pooled estimate Q̄ is:",
        "options": [
          "5",
          "4",
          "6",
          "15"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "For the estimates 4, 6 and 5 the between-imputation variance B is:",
        "options": [
          "0.67",
          "1",
          "0.5",
          "2"
        ],
        "answer": 1,
        "explanation": "Squared deviations sum to 2; divided by m − 1 = 2 gives 1."
      },
      {
        "question": "With Ū = 0.04, B = 0.02 and m = 4 the total variance T = Ū + (1 + 1/m)B is:",
        "options": [
          "0.07",
          "0.045",
          "0.06",
          "0.065"
        ],
        "answer": 3,
        "explanation": "0.04 + 1.25 × 0.02 = 0.065."
      },
      {
        "question": "Income is missing more often for younger respondents, and age is always observed. This is:",
        "options": [
          "MNAR",
          "not a missing data problem",
          "MAR",
          "MCAR"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "High earners refuse to report income, and the refusal depends on the income itself. This is:",
        "options": [
          "MAR",
          "complete data",
          "MCAR",
          "MNAR"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The factor (1 + 1/m) in the total variance is there to:",
        "options": [
          "account for between-imputation uncertainty and the finite number of imputations",
          "make T smaller",
          "remove the within-imputation variance",
          "standardise B"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Mean imputation tends to:",
        "options": [
          "make all variables binary",
          "weaken correlations between variables",
          "leave correlations unchanged",
          "strengthen correlations"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Under MAR, standard multiple imputation gives approximately unbiased estimates, but under MNAR it:",
        "options": [
          "cannot be run",
          "is still always unbiased",
          "can give biased estimates unless non-ignorable modelling is used",
          "has zero variance"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "In the handbook example Ū = 0.040 and T = 0.070. The total variance exceeds the within-imputation variance by a factor of:",
        "options": [
          "0.57",
          "1.75",
          "1.2",
          "2.5"
        ],
        "answer": 1,
        "explanation": "0.070/0.040 = 1.75."
      },
      {
        "question": "MICE imputes each incomplete variable by:",
        "options": [
          "using the global mean",
          "deleting the rows",
          "copying the previous value",
          "drawing from a conditional model given the other variables, cycling through them with Gibbs sampling"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Five estimates are 1.8, 2.2, 2.0, 2.4 and 2.1 (m = 5). The between-imputation variance B is:",
        "options": [
          "0.04",
          "0.05",
          "0.25",
          "0.20"
        ],
        "answer": 1,
        "explanation": "Mean 2.1; squared deviations 0.09, 0.01, 0.01, 0.09, 0 sum to 0.20; 0.20/4 = 0.05."
      },
      {
        "question": "With B = 0.05, Ū = 0.03 and m = 5, the total variance T is:",
        "options": [
          "0.06",
          "0.08",
          "0.12",
          "0.09"
        ],
        "answer": 3,
        "explanation": "0.03 + 1.2 × 0.05 = 0.09."
      },
      {
        "question": "With T = 0.09, the standard error of the pooled estimate is:",
        "options": [
          "0.30",
          "0.17",
          "0.22",
          "0.09"
        ],
        "answer": 0,
        "explanation": "√0.09 = 0.30."
      },
      {
        "question": "With Ū = 0.03, B = 0.05 and m = 5, the share of T that comes from the between-imputation term is:",
        "options": [
          "about 0.33",
          "0.50",
          "about 0.67",
          "about 0.05"
        ],
        "answer": 2,
        "explanation": "(1.2 × 0.05)/0.09 = 0.06/0.09 ≈ 0.667."
      },
      {
        "question": "Can the observed data alone prove that missingness is MAR rather than MNAR?",
        "options": [
          "Yes, if the data are standardised",
          "Yes, a simple t-test proves it",
          "No, the difference depends on the unobserved values, so it cannot be fully verified from the observed data",
          "Yes, if more than 5 imputations are used"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Complete-case analysis can be biased under MAR because:",
        "options": [
          "the data are standardised",
          "the variance is zero",
          "the sample is always too large",
          "the complete cases are a non-random subset related to observed variables"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "As m rises from 5 to 50, the factor (1 + 1/m) changes from 1.2 to:",
        "options": [
          "1.05",
          "1.02",
          "1.5",
          "1.2 still"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "If the analysis model has an interaction term that the imputation model omits, the interaction estimate is typically:",
        "options": [
          "biased towards zero",
          "unaffected",
          "exact",
          "inflated"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Five predictors each have 20% of values missing independently (MCAR). The expected share of complete cases is about:",
        "options": [
          "0.80",
          "0.67",
          "0.20",
          "0.33"
        ],
        "answer": 3,
        "explanation": "0.8⁵ ≈ 0.328."
      },
      {
        "question": "Analysing one singly imputed dataset as if it were complete gives standard errors that are:",
        "options": [
          "too large",
          "too small, because the between-imputation variance B is ignored",
          "exactly right",
          "undefined"
        ],
        "answer": 1,
        "explanation": ""
      }
    ]
  },
  "ML-7": {
    "pre": [
      {
        "question": "An outlier is an observation that:",
        "options": [
          "differs markedly from most of the data",
          "is always an error",
          "appears most often",
          "equals the mean"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A histogram is used to:",
        "options": [
          "remove noise",
          "sort the features",
          "approximate the distribution (density) of the data",
          "label the data"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A decision tree splits the data using:",
        "options": [
          "class means only",
          "threshold tests on features",
          "distances to centroids",
          "kernel inner products"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Which is a typical anomaly detection task?",
        "options": [
          "Grouping customers into segments",
          "Predicting house prices from area",
          "Translating text",
          "Flagging fraudulent credit card transactions"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "In most anomaly detection problems, anomalies are:",
        "options": [
          "rare compared with normal observations",
          "evenly mixed with normal points",
          "the majority of the data",
          "always labelled"
        ],
        "answer": 0,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "Isolation Forest isolates a point using:",
        "options": [
          "gradient descent",
          "class labels",
          "kernel matrices",
          "random splits on random features"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Anomalies in an Isolation Forest tend to have:",
        "options": [
          "the same path length as normal points",
          "shorter average path lengths",
          "no path",
          "longer average path lengths"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "An anomaly score s close to 1 indicates:",
        "options": [
          "an anomaly",
          "a normal point",
          "a duplicate",
          "a missing value"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "An anomaly score s much below 0.5 indicates:",
        "options": [
          "a missing value",
          "a label error",
          "a normal point",
          "an anomaly"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A One-Class SVM is trained mainly on:",
        "options": [
          "labelled anomalies only",
          "data with balanced classes",
          "image data only",
          "data assumed to be mostly normal"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "In OC-SVM the parameter ν sets:",
        "options": [
          "an upper bound on the fraction of outliers",
          "the number of features",
          "the number of trees",
          "the learning rate"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "The kernel parameter γ controls:",
        "options": [
          "the number of folds",
          "the sensitivity (tightness) of the boundary in kernel space",
          "the tree depth",
          "the sampling rate"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Anomaly detection methods like Isolation Forest are:",
        "options": [
          "supervised with labels",
          "regression models",
          "unsupervised",
          "reinforcement learning"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Subsampling in an isolation ensemble helps to:",
        "options": [
          "increase tree depth",
          "remove all anomalies",
          "reduce masking and swamping",
          "label the data"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Anomalies are assumed to be:",
        "options": [
          "identical to each other",
          "few and structurally different from normal points",
          "always at the origin",
          "numerous and similar to normal points"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "If the average path length E(h(v)) equals c(n), the score s(v, n) = 2−E(h(v))/c(n) is:",
        "options": [
          "0",
          "0.25",
          "1",
          "0.5"
        ],
        "answer": 3,
        "explanation": "2−1 = 0.5."
      },
      {
        "question": "If E(h(v)) = 0.5 c(n), the score is about:",
        "options": [
          "0.90",
          "0.71",
          "0.25",
          "0.50"
        ],
        "answer": 1,
        "explanation": "2−0.5 ≈ 0.707."
      },
      {
        "question": "If E(h(v)) = 2 c(n), the score is:",
        "options": [
          "0.75",
          "4",
          "0.25",
          "0.50"
        ],
        "answer": 2,
        "explanation": "2−2 = 0.25."
      },
      {
        "question": "In the handbook a score of 0.783 is classified as:",
        "options": [
          "a high-confidence anomaly (above 0.6)",
          "a normal point",
          "a missing value",
          "an undefined value"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "With ν = 0.05 in OC-SVM, the training fraction treated as outliers is:",
        "options": [
          "always zero",
          "exactly 50%",
          "at most about 5%",
          "at least 95%"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Masking occurs when:",
        "options": [
          "a cluster of anomalies hides each other",
          "the data are standardised",
          "the trees are too few",
          "normal points are removed"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Swamping means that:",
        "options": [
          "features are scaled",
          "normal points are wrongly flagged as anomalies",
          "trees are pruned",
          "anomalies are hidden"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Irrelevant noisy features hurt isolation methods because:",
        "options": [
          "they shorten all paths",
          "they increase ν",
          "they add labels",
          "random splits on them make path lengths less informative"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A common mistake is to set a high contamination threshold on clean data, which:",
        "options": [
          "makes s equal to 0",
          "forces normal points to be flagged as anomalies",
          "hides all anomalies",
          "removes all trees"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Averaging path lengths over many isolation trees mainly:",
        "options": [
          "removes the need for random splits",
          "increases bias",
          "labels the data",
          "reduces the variance of the path length estimate"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "For c(n) = 10 and a score s = 0.8, the average path length E(h(v)) is about:",
        "options": [
          "8.0",
          "3.22",
          "0.8",
          "2.0"
        ],
        "answer": 1,
        "explanation": "E = −c log₂(0.8) = 10 × 0.322 = 3.22."
      },
      {
        "question": "For E(h(v)) = 7.5 and c(n) = 10, the score is about:",
        "options": [
          "0.59",
          "0.75",
          "0.50",
          "0.25"
        ],
        "answer": 0,
        "explanation": "2−0.75 ≈ 0.595."
      },
      {
        "question": "Using c(n) = 2(ln(n − 1) + 0.5772) − 2(n − 1)/n, c(101) is about:",
        "options": [
          "6.19",
          "4.61",
          "10.36",
          "8.38"
        ],
        "answer": 3,
        "explanation": "2(4.605 + 0.577) − 2(100)/101 = 10.365 − 1.980 = 8.38."
      },
      {
        "question": "With ν = 0.1 and n = 200 training points, OC-SVM guarantees:",
        "options": [
          "at most 2 outliers and at least 2 support vectors",
          "exactly 20 outliers and exactly 20 support vectors",
          "at most 20 outliers and at least 20 support vectors",
          "at least 20 outliers and at most 20 support vectors"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Random splits isolate anomalies quickly because:",
        "options": [
          "anomalies are the largest cluster",
          "anomalies lie in sparse regions, so few splits separate them",
          "anomalies are always at the mean",
          "splits are chosen using labels"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "In very high dimensions with mostly irrelevant features, Isolation Forest scores become less reliable because:",
        "options": [
          "labels are missing",
          "ν becomes negative",
          "random splits mostly use irrelevant features",
          "trees become too shallow"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "If almost all scores s are near 0.5, the data most likely:",
        "options": [
          "contain only anomalies",
          "are perfectly clustered",
          "are mislabelled",
          "contain no clearly distinct anomalies"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A contamination factor of 0.01 on 10,000 points flags about:",
        "options": [
          "100 points",
          "1,000 points",
          "1 point",
          "10 points"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "In an RBF OC-SVM, a very large γ typically:",
        "options": [
          "fits a tight, overfitted boundary and raises false alarms",
          "makes the boundary very smooth",
          "sets ν to 1",
          "removes all support vectors"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Multimodal normal data (several separate normal groups) challenge a single compact boundary because:",
        "options": [
          "the data are unlabelled",
          "ν must be zero",
          "the trees become deeper",
          "the boundary may enclose empty space between the groups, hiding anomalies there"
        ],
        "answer": 3,
        "explanation": ""
      }
    ]
  },
  "ML-8": {
    "pre": [
      {
        "question": "A probability always lies between:",
        "options": [
          "0 and 100",
          "1 and infinity",
          "−1 and 1",
          "0 and 1"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "For w = (1, 2) and v = (3, 4), the dot product wᵀv is:",
        "options": [
          "7",
          "11",
          "10",
          "24"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The odds of an event with probability 0.8 are:",
        "options": [
          "1.25",
          "0.25",
          "4",
          "0.8"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Maximum likelihood estimation chooses the parameters that:",
        "options": [
          "make the observed data most probable",
          "equal the sample mean",
          "minimise the number of parameters",
          "maximise the number of errors"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "The value of e⁰ is:",
        "options": [
          "undefined",
          "e",
          "1",
          "0"
        ],
        "answer": 2,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "Logistic regression predicts:",
        "options": [
          "a tree depth",
          "a distance to a centroid",
          "a cluster label",
          "the probability of the positive class"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The logistic sigmoid maps a real number z to:",
        "options": [
          "the interval (−1, 1)",
          "only integers",
          "the interval (0, 1)",
          "any real number"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The sigmoid value at z = 0 is:",
        "options": [
          "0",
          "0.5",
          "−1",
          "1"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The logit of p is:",
        "options": [
          "ln(p/(1 − p))",
          "1 − p",
          "p/(1 − p)",
          "ln(p)"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "The loss minimised in logistic regression is:",
        "options": [
          "hinge distance to a centroid",
          "binary cross-entropy (log-loss)",
          "inertia",
          "the Gini index"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Logistic regression weights are updated using:",
        "options": [
          "pruning",
          "bootstrap voting",
          "gradient descent or Newton-Raphson (IRLS)",
          "k-means steps"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "An L2 (Ridge) penalty adds:",
        "options": [
          "a kernel",
          "a distance weight",
          "a count of leaves",
          "λ‖w‖² to the loss"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The decision threshold is used to:",
        "options": [
          "convert probabilities into class assignments",
          "select the solver",
          "standardise features",
          "compute the gradient"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Exponentiating a coefficient (ew) gives:",
        "options": [
          "an odds ratio per unit change in the predictor",
          "the threshold",
          "the loss",
          "the probability"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Logistic regression assumes the log-odds are:",
        "options": [
          "a random variable",
          "a linear function of the predictors",
          "a tree of the predictors",
          "independent of the predictors"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "For b = −1, w = 0.5 and v = 4, the predicted probability is about:",
        "options": [
          "0.27",
          "0.88",
          "0.73",
          "0.50"
        ],
        "answer": 2,
        "explanation": "z = −1 + 2 = 1; 1/(1 + e−1) ≈ 0.731."
      },
      {
        "question": "The log-odds of an event with probability 0.75 are about:",
        "options": [
          "0.75",
          "1.10",
          "0.29",
          "3.0"
        ],
        "answer": 1,
        "explanation": "ln(0.75/0.25) = ln 3 ≈ 1.099."
      },
      {
        "question": "A coefficient of 0.693 corresponds to an odds ratio of about:",
        "options": [
          "2",
          "0.5",
          "0.693",
          "4"
        ],
        "answer": 0,
        "explanation": "e0.693 ≈ 2."
      },
      {
        "question": "Using the handbook model (b = −2.0, w₁ = 0.8), what is P(Y = 1) at v₁ = 3.5?",
        "options": [
          "0.50",
          "0.80",
          "0.31",
          "about 0.69"
        ],
        "answer": 3,
        "explanation": "z = −2 + 2.8 = 0.8; 1/(1 + e−0.8) ≈ 0.690."
      },
      {
        "question": "For one sample with p = 0.8, y = 1 and v = 2, the gradient term (p − y)v is:",
        "options": [
          "0.2",
          "−0.4",
          "−1.6",
          "0.4"
        ],
        "answer": 1,
        "explanation": "(0.8 − 1) × 2 = −0.4."
      },
      {
        "question": "Strongly correlated predictors mainly cause:",
        "options": [
          "inflated standard errors of the coefficients",
          "perfect accuracy",
          "zero coefficients",
          "an unbounded sigmoid"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Compared with L2, an L1 (Lasso) penalty can:",
        "options": [
          "remove the intercept",
          "make all coefficients equal",
          "never change a coefficient",
          "drive some coefficients exactly to zero"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Since C = 1/λ, a larger C means:",
        "options": [
          "a smaller dataset",
          "no regularisation is possible",
          "weaker regularisation",
          "stronger regularisation"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A regularisation penalty helps on linearly separable data because:",
        "options": [
          "the data become non-separable",
          "the loss becomes zero",
          "the sigmoid disappears",
          "without it the weights can grow without bound"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A common mistake is to read a raw coefficient as:",
        "options": [
          "a change in log-odds",
          "a weight on the log scale",
          "a direct change in probability, ignoring the logit transformation",
          "an odds ratio after exponentiating"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The log-loss of one case with y = 1 and p = 0.8 is:",
        "options": [
          "0.8",
          "0.2",
          "1.609",
          "0.223"
        ],
        "answer": 3,
        "explanation": "−ln(0.8) = 0.223."
      },
      {
        "question": "The log-loss of one case with y = 0 and p = 0.9 is:",
        "options": [
          "2.303",
          "0.105",
          "0.9",
          "0.1"
        ],
        "answer": 0,
        "explanation": "−ln(1 − 0.9) = −ln(0.1) = 2.303."
      },
      {
        "question": "Two cases: (y = 1, p = 0.8) and (y = 0, p = 0.4). The average log-loss is about:",
        "options": [
          "0.51",
          "0.22",
          "0.37",
          "0.73"
        ],
        "answer": 2,
        "explanation": "(0.223 + 0.511)/2 = 0.367."
      },
      {
        "question": "A coefficient of 0.8 means that a rise of 2 units in the predictor multiplies the odds by about:",
        "options": [
          "2.23",
          "4.95",
          "1.6",
          "0.8"
        ],
        "answer": 1,
        "explanation": "e1.6 ≈ 4.95."
      },
      {
        "question": "Compared with plain gradient descent, Newton-Raphson (IRLS) additionally uses:",
        "options": [
          "tree splits",
          "second-order (Hessian) information",
          "random sampling of features",
          "kernel matrices"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "With w = (3, 4) and λ = 0.1 the penalty λ‖w‖² equals:",
        "options": [
          "25",
          "0.7",
          "2.5",
          "0.5"
        ],
        "answer": 2,
        "explanation": "0.1 × (9 + 16) = 2.5."
      },
      {
        "question": "Lowering the decision threshold from 0.5 to 0.3 will typically:",
        "options": [
          "increase the number of positive predictions",
          "reduce the number of positive predictions",
          "leave predictions unchanged",
          "change the coefficients"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "For perfectly separable data and no penalty, the maximum likelihood estimate:",
        "options": [
          "is exactly zero",
          "equals the sample mean",
          "is unique and finite",
          "does not exist because the weights grow without bound"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A case has p = 0.9 and the coefficient is 0.5 per unit. After a rise of 2 units, the probability becomes about:",
        "options": [
          "0.99",
          "0.96",
          "0.90",
          "0.95"
        ],
        "answer": 1,
        "explanation": "The log-odds ln 9 = 2.197 rise by 1.0 to 3.197; 1/(1 + e−3.197) ≈ 0.961."
      },
      {
        "question": "In the handbook's description, which model's output is directly a calibrated class probability?",
        "options": [
          "A standard SVM",
          "A single decision stump",
          "K-means",
          "Logistic regression"
        ],
        "answer": 3,
        "explanation": ""
      }
    ]
  },
  "ML-9": {
    "pre": [
      {
        "question": "In two dimensions, a hyperplane is:",
        "options": [
          "a tree",
          "a point",
          "a circle",
          "a straight line"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The distance from the origin to the line wᵀx + b = 0 with w = (3, 4) and b = 10 is:",
        "options": [
          "5",
          "0.5",
          "2",
          "10"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Lagrange multipliers are used to:",
        "options": [
          "handle constraints in an optimisation problem",
          "compute averages",
          "standardise the data",
          "sort the features"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A convex function has:",
        "options": [
          "only maxima",
          "no local minima other than the global one",
          "no minimum",
          "many separate local minima"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The inner product of a = (1, 2) and b = (3, −1) is:",
        "options": [
          "1",
          "5",
          "3",
          "0"
        ],
        "answer": 0,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "An SVM finds the:",
        "options": [
          "nearest neighbour",
          "smallest tree",
          "maximum-margin hyperplane",
          "cluster centroid"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The geometric margin of an SVM equals:",
        "options": [
          "‖w‖",
          "2/‖w‖",
          "2‖w‖",
          "wᵀw"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Support vectors are the training points with:",
        "options": [
          "αi > 0",
          "αi = 0",
          "yi = 0",
          "ξi < 0"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Slack variables ξi allow:",
        "options": [
          "missing data",
          "deeper trees",
          "free feature scaling",
          "bounded misclassifications"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The parameter C controls:",
        "options": [
          "the number of folds",
          "the number of trees",
          "the trade-off between a wide margin and slack penalties",
          "the number of clusters"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The kernel trick computes:",
        "options": [
          "inner products in a high-dimensional space without mapping explicitly",
          "decision tree splits",
          "missing values",
          "cluster centroids"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "The Gaussian RBF kernel is:",
        "options": [
          "1/(1 + e−z)",
          "exp(−γ‖vi − vj‖²)",
          "viᵀvj",
          "‖vi − vj‖"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The SVM decision function is:",
        "options": [
          "majority vote of neighbours",
          "the Gini index",
          "the mean of the features",
          "sign(Σ αiyiK(vi, v) + b)"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Before training an SVM you should:",
        "options": [
          "add noise",
          "sort the rows",
          "scale the features",
          "remove the labels"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A standard SVM outputs:",
        "options": [
          "uncalibrated decision values, not probabilities",
          "calibrated probabilities",
          "cluster labels",
          "tree depths"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Maximising the margin 2/‖w‖ is equivalent to:",
        "options": [
          "minimising the number of features",
          "maximising C",
          "minimising ½‖w‖²",
          "maximising ‖w‖²"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "For w = (3, 4), the margin 2/‖w‖ equals:",
        "options": [
          "0.4",
          "0.2",
          "5",
          "2.5"
        ],
        "answer": 0,
        "explanation": "‖w‖ = 5 so 2/5 = 0.4."
      },
      {
        "question": "An SVM has 12 support vectors out of 200 training points. The fraction that are support vectors is:",
        "options": [
          "0.6%",
          "12%",
          "60%",
          "6%"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "In the dual, two samples have labels +1 and −1 and the constraint Σαiyi = 0. If α₁ = 0.4 then α₂ is:",
        "options": [
          "0",
          "0.4",
          "0.8",
          "−0.4"
        ],
        "answer": 1,
        "explanation": "α₁(+1) + α₂(−1) = 0 gives α₂ = α₁."
      },
      {
        "question": "A very large C makes the SVM:",
        "options": [
          "ignore the margin",
          "less tolerant of margin violations",
          "linear",
          "more tolerant of margin violations"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "A very large γ in the RBF kernel makes the influence of each support vector:",
        "options": [
          "zero",
          "very wide, giving a nearly linear boundary",
          "small and local, giving a complex boundary",
          "infinite"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "In the handbook example the dual decision sum is +1.45. This value is:",
        "options": [
          "an uncalibrated score, not a probability",
          "the margin width",
          "a calibrated probability",
          "the number of support vectors"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "With n = 10,000 training points the n × n kernel matrix has about:",
        "options": [
          "10⁴ entries",
          "10¹² entries",
          "10⁶ entries",
          "10⁸ entries"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A kernel is useful because:",
        "options": [
          "it speeds up K-means",
          "data may not be linearly separable in the input space",
          "it removes the need for labels",
          "it replaces the margin"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The recommended way to tune C and γ is:",
        "options": [
          "grid search with cross-validation, tuned jointly",
          "using the test set",
          "setting them to 1",
          "using training accuracy"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "For an RBF kernel with γ = 0.5 and ‖vi − vj‖² = 4, the kernel value is:",
        "options": [
          "0.368",
          "0.018",
          "0.135",
          "0.607"
        ],
        "answer": 2,
        "explanation": "exp(−0.5 × 4) = e−2 ≈ 0.135."
      },
      {
        "question": "For the RBF kernel, K(v, v) equals:",
        "options": [
          "1",
          "γ",
          "e",
          "0"
        ],
        "answer": 0,
        "explanation": "exp(0) = 1."
      },
      {
        "question": "Support vectors have α = (0.5, 0.5, 1.0) and labels (+1, −1, +1). Kernel values with the test point are (0.8, 0.6, 0.1) and b = −0.5. The prediction is:",
        "options": [
          "class −1, since the sum is −0.7",
          "class −1, since the sum is −0.3",
          "class +1, since the sum is +0.2",
          "class +1, since the sum is +0.3"
        ],
        "answer": 1,
        "explanation": "0.4 − 0.3 + 0.1 − 0.5 = −0.3."
      },
      {
        "question": "With w = (1, 1), C = 2 and slacks ξ = (0.5, 0, 0.25), the primal objective ½‖w‖² + CΣξ equals:",
        "options": [
          "1.75",
          "4",
          "3.5",
          "2.5"
        ],
        "answer": 3,
        "explanation": "1 + 2 × 0.75 = 2.5."
      },
      {
        "question": "A positive-class point has wᵀΦ(v) + b = 0.4. The smallest slack that satisfies the constraint is:",
        "options": [
          "1.4",
          "0.6",
          "0",
          "0.4"
        ],
        "answer": 1,
        "explanation": "ξ ≥ 1 − 0.4 = 0.6."
      },
      {
        "question": "As C → ∞ the SVM approaches:",
        "options": [
          "a clustering model",
          "a model with no margin",
          "a hard-margin SVM with no slack",
          "a decision tree"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "If n doubles, the memory needed for the full kernel matrix grows by a factor of:",
        "options": [
          "4",
          "1",
          "2",
          "8"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "The dual objective and the decision function depend on the data only through:",
        "options": [
          "the raw feature values",
          "tree splits",
          "class priors",
          "inner products K(vi, vj)"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A model where almost every training point is a support vector most likely indicates:",
        "options": [
          "perfect generalisation",
          "a very complex, possibly overfitted boundary",
          "an unscaled dataset only",
          "a very simple model"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Feature A lies in [0, 1] and feature B in [0, 1000]. With an RBF kernel and no scaling:",
        "options": [
          "both features count equally",
          "A dominates the distance",
          "B dominates the squared distance, so the kernel depends mostly on B",
          "the kernel is always 0"
        ],
        "answer": 2,
        "explanation": ""
      }
    ]
  },
  "ML-10": {
    "pre": [
      {
        "question": "A bootstrap sample is drawn:",
        "options": [
          "only from the test set",
          "with replacement, with the same size as the original data",
          "without replacement, with half the size",
          "by sorting the data"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Averaging many noisy, weakly related estimates tends to:",
        "options": [
          "reduce the variance",
          "increase the variance",
          "change the labels",
          "remove all bias"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A fully grown decision tree typically has:",
        "options": [
          "zero error on new data",
          "high bias and low variance",
          "high bias and high variance",
          "low bias and high variance"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Majority voting predicts:",
        "options": [
          "the average class number",
          "the rarest class",
          "the class chosen by most of the models",
          "the class of the first model"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "\"Bagging\" is short for:",
        "options": [
          "balanced grouping",
          "binary graphing",
          "batch gradient",
          "bootstrap aggregation"
        ],
        "answer": 3,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "A random forest is built from many decision trees, each trained on:",
        "options": [
          "the same exact sample",
          "the test set",
          "a bootstrap sample",
          "only one feature"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "At each split a random forest considers:",
        "options": [
          "a random subset of the features",
          "only the first feature",
          "no features",
          "all of the features"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "For classification, a random forest combines the trees by:",
        "options": [
          "picking the shallowest tree",
          "summing the labels",
          "picking the deepest tree",
          "majority vote"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "A typical subset size for classification is:",
        "options": [
          "m = p²",
          "m = ⌊√p⌋",
          "m = 1",
          "m = 2p"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Each bootstrap sample leaves out about what share of the training instances?",
        "options": [
          "50%",
          "63.2%",
          "36.8%",
          "10%"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The OOB error is computed by evaluating each instance on:",
        "options": [
          "only the trees that did not train on it",
          "the test set",
          "all trees",
          "only the first tree"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "The trees in a random forest are usually:",
        "options": [
          "limited to depth 1",
          "grown deep and left unpruned",
          "pruned to a single split",
          "replaced by lines"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The main goal of the random forest design is to:",
        "options": [
          "increase the bias",
          "remove the need for data",
          "reduce the number of trees",
          "reduce the variance of the ensemble"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "As B grows very large, the ensemble variance approaches:",
        "options": [
          "σ²/ρ",
          "ρσ²",
          "σ²",
          "0 always"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Compared with a single decision tree, a random forest is:",
        "options": [
          "identical in interpretation",
          "always a single rule",
          "harder to interpret",
          "easier to interpret"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "For p = 49 features, the typical subset size m = ⌊√p⌋ is:",
        "options": [
          "7",
          "24",
          "6",
          "49"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "For B = 100, ρ = 0.5 and σ² = 0.2, the ensemble variance ρσ² + ((1 − ρ)/B)σ² is:",
        "options": [
          "0.100",
          "0.200",
          "0.050",
          "0.101"
        ],
        "answer": 3,
        "explanation": "0.1 + (0.5/100)(0.2) = 0.101."
      },
      {
        "question": "For ρ = 0.3 and σ² = 0.4, the variance as B → ∞ is:",
        "options": [
          "0",
          "0.30",
          "0.12",
          "0.40"
        ],
        "answer": 2,
        "explanation": "ρσ² = 0.3 × 0.4."
      },
      {
        "question": "With B large and σ² fixed, lowering ρ from 0.5 to 0.25 reduces the ensemble variance by about:",
        "options": [
          "10%",
          "50%",
          "75%",
          "25%"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Random feature selection helps because it:",
        "options": [
          "prunes the trees",
          "raises the correlation between trees",
          "removes all bias",
          "lowers the correlation ρ between trees"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Limiting tree depth too severely in a random forest:",
        "options": [
          "always improves accuracy",
          "reduces the strength of each tree and hurts the ensemble",
          "removes the OOB error",
          "makes trees identical"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "The OOB score is useful because it:",
        "options": [
          "measures tree depth",
          "needs labelled test data only",
          "gives an internal validation estimate without separate cross-validation",
          "replaces the training set"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "With n = 1000 instances, about how many are out-of-bag for one tree?",
        "options": [
          "368",
          "632",
          "100",
          "500"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "A real cost of a large random forest is:",
        "options": [
          "higher memory use and inference latency",
          "no ability to classify",
          "zero variance reduction",
          "a single tree structure"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "When informative features are very sparse, a small m can:",
        "options": [
          "always find the best feature",
          "raise the OOB error to zero",
          "remove the noise",
          "select only uninformative variables at many splits"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "For B = 10, ρ = 0.2 and σ² = 1, the ensemble variance is:",
        "options": [
          "0.10",
          "0.30",
          "0.20",
          "0.28"
        ],
        "answer": 3,
        "explanation": "0.2 + (0.8/10)(1) = 0.28."
      },
      {
        "question": "For B = 50, ρ = 0.12 and σ² = 0.25, the ensemble variance is about:",
        "options": [
          "0.0344",
          "0.0264",
          "0.030",
          "0.0425"
        ],
        "answer": 0,
        "explanation": "0.12 × 0.25 + (0.88/50)(0.25) = 0.03 + 0.0044."
      },
      {
        "question": "For uncorrelated trees (ρ = 0) with σ² = 0.25 and B = 100, the variance is:",
        "options": [
          "0.025",
          "0.0025",
          "0",
          "0.25"
        ],
        "answer": 1,
        "explanation": "σ²/B = 0.25/100."
      },
      {
        "question": "An instance is OOB for one tree with probability about 0.368. The chance it is OOB for at least one of 5 independent trees is about:",
        "options": [
          "0.63",
          "0.37",
          "0.90",
          "0.99"
        ],
        "answer": 2,
        "explanation": "1 − 0.632⁵ ≈ 1 − 0.10."
      },
      {
        "question": "With B = 500 trees, an instance is out-of-bag in about how many trees?",
        "options": [
          "250",
          "184",
          "500",
          "316"
        ],
        "answer": 1,
        "explanation": "0.368 × 500 = 184."
      },
      {
        "question": "Why are the individual trees in a random forest grown deep?",
        "options": [
          "Deep trees have low bias, and averaging then controls their variance",
          "Deep trees have low variance already",
          "Deep trees remove the need for bootstrap samples",
          "Deep trees guarantee ρ = 0"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Using m = p at every split (plain bagging) compared with m = √p tends to:",
        "options": [
          "make trees identical in strength only",
          "lower the correlation ρ",
          "remove the variance floor",
          "raise the correlation ρ and so the variance floor ρσ²"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Lowering m reduces ρ but can:",
        "options": [
          "raise ρ",
          "remove the need for B",
          "weaken each individual tree, so there is a trade-off",
          "eliminate bias"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Averaging many trees does not reduce bias much because:",
        "options": [
          "bootstrap samples have no bias",
          "averaging always removes bias",
          "the OOB error is zero",
          "the average of trees that each have the same bias keeps that bias"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "OOB predictions for 200 instances contain 14 errors. The OOB error is:",
        "options": [
          "86%",
          "7%",
          "14%",
          "0.7%"
        ],
        "answer": 1,
        "explanation": ""
      }
    ]
  },
  "ML-11": {
    "pre": [
      {
        "question": "A weak learner is a model that is:",
        "options": [
          "perfect on the training data",
          "never better than random",
          "always a deep tree",
          "only slightly better than random guessing"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "The negative gradient of a loss function points:",
        "options": [
          "towards the largest weight",
          "in the direction in which the loss falls fastest",
          "away from the data",
          "in the direction in which the loss rises fastest"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "A residual is:",
        "options": [
          "actual value minus predicted value",
          "the number of errors",
          "predicted value plus actual value",
          "the average of the features"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Overfitting means the model:",
        "options": [
          "uses no data",
          "cannot fit the training data",
          "fits noise in the training data",
          "has zero parameters"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Combining several different models can help because:",
        "options": [
          "their errors may partly cancel",
          "it makes the training faster",
          "it removes the need for data",
          "they always make the same errors"
        ],
        "answer": 0,
        "explanation": ""
      }
    ],
    "post": [
      {
        "question": "Bagging mainly reduces:",
        "options": [
          "the number of features",
          "bias",
          "variance",
          "both bias and variance fully"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "Boosting mainly reduces:",
        "options": [
          "variance only",
          "bias",
          "the training set size",
          "the number of classes"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "In stacking, a meta-learner is trained on:",
        "options": [
          "the predictions of the base models",
          "the test set",
          "the raw labels only",
          "random noise"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "AdaBoost works by:",
        "options": [
          "clustering the samples",
          "averaging bootstrap trees",
          "removing features",
          "reweighting the training samples after each round"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "Gradient boosting fits each new tree to:",
        "options": [
          "the original labels again",
          "a random subset of features",
          "the negative gradients (pseudo-residuals) of the loss",
          "the test set"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "The learning rate ν in gradient boosting:",
        "options": [
          "sets the fold count",
          "sets the number of classes",
          "sets the tree depth",
          "shrinks each stage's update"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "To train the meta-learner in stacking you should use:",
        "options": [
          "test labels",
          "out-of-fold predictions",
          "in-fold training predictions",
          "random predictions"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "Compared with bagging, boosting trains models:",
        "options": [
          "sequentially",
          "on the test set",
          "in parallel only",
          "without data"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Boosting is especially sensitive to:",
        "options": [
          "the number of classes",
          "feature scaling only",
          "mislabelled noisy training points",
          "the file format"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "For an ensemble to help, the base models should make:",
        "options": [
          "different, weakly correlated errors",
          "no errors",
          "identical errors",
          "only false positives"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "For a weighted error ε = 0.1, the AdaBoost stage weight α = ½ ln((1 − ε)/ε) is about:",
        "options": [
          "1.10",
          "0.69",
          "0.55",
          "2.20"
        ],
        "answer": 0,
        "explanation": "½ ln 9 = 1.099."
      },
      {
        "question": "If the weighted error is ε = 0.5, the stage weight α is:",
        "options": [
          "1",
          "0",
          "negative infinity",
          "0.5"
        ],
        "answer": 1,
        "explanation": ""
      },
      {
        "question": "With ε = 0.25, α = ½ ln 3. Misclassified samples have their weights multiplied by about:",
        "options": [
          "0.58",
          "0.25",
          "3.0",
          "1.73"
        ],
        "answer": 3,
        "explanation": "eα = √3 ≈ 1.73."
      },
      {
        "question": "For squared loss ½(y − f)² with y = 5 and f = 3.5, the pseudo-residual is:",
        "options": [
          "−1.5",
          "8.5",
          "1.5",
          "3.5"
        ],
        "answer": 2,
        "explanation": "r = −∂L/∂f = y − f = 1.5."
      },
      {
        "question": "With fm−1 = 2, ν = 0.1, γm = 1 and hm(v) = 5, the update fm(v) is:",
        "options": [
          "2.05",
          "2.5",
          "0.5",
          "7"
        ],
        "answer": 1,
        "explanation": "2 + 0.1 × 1 × 5 = 2.5."
      },
      {
        "question": "Training a stacking meta-learner on in-fold training predictions causes:",
        "options": [
          "data leakage and falsely optimistic performance",
          "more diversity",
          "lower variance",
          "faster training"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Which pairing is correct?",
        "options": [
          "Both reduce only bias",
          "Bagging reduces bias; boosting reduces variance",
          "Neither changes bias or variance",
          "Bagging reduces variance; boosting reduces bias"
        ],
        "answer": 3,
        "explanation": ""
      },
      {
        "question": "With a smaller learning rate ν, gradient boosting typically needs:",
        "options": [
          "a larger tree",
          "fewer boosting rounds",
          "more boosting rounds",
          "no boosting rounds"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A subsample fraction below 1 in boosting:",
        "options": [
          "adds stochastic sampling that lowers the correlation between models",
          "makes all models identical",
          "increases leakage",
          "removes shrinkage"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "Base learner diversity matters because:",
        "options": [
          "diversity guarantees zero error",
          "correlated errors cancel automatically",
          "uncorrelated errors average out",
          "diversity removes the labels"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "For ε₁ = 0.30, the AdaBoost stage weight α₁ is about:",
        "options": [
          "0.30",
          "0.42",
          "0.85",
          "0.70"
        ],
        "answer": 1,
        "explanation": "½ ln(0.7/0.3) = ½(0.847) = 0.424."
      },
      {
        "question": "There are 10 samples with equal weights, 2 of them misclassified (ε = 0.2, α = 0.693). After the update and renormalisation, the total weight on the misclassified samples is:",
        "options": [
          "0.25",
          "0.8",
          "0.2",
          "0.5"
        ],
        "answer": 3,
        "explanation": "Correct: 8 × 0.05 = 0.4; wrong: 2 × 0.2 = 0.4; normalised share = 0.4/0.8 = 0.5."
      },
      {
        "question": "If a weak classifier has weighted error ε > 0.5, then α is:",
        "options": [
          "negative, which effectively flips the classifier",
          "zero",
          "undefined",
          "positive and large"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "For absolute loss L = |y − f| with y = 5 and f = 7, the pseudo-residual −∂L/∂f is:",
        "options": [
          "+1",
          "−2",
          "−1",
          "+2"
        ],
        "answer": 2,
        "explanation": "∂L/∂f = +1 because f > y, so the negative gradient is −1."
      },
      {
        "question": "Three AdaBoost stages predict (+1, −1, +1) with weights α = (0.5, 0.3, 0.4). The final classification is:",
        "options": [
          "−1, with weighted sum 0.2",
          "+1, with weighted sum 0.6",
          "−1, with weighted sum −0.6",
          "+1, with weighted sum 1.2"
        ],
        "answer": 1,
        "explanation": "0.5 − 0.3 + 0.4 = 0.6."
      },
      {
        "question": "A stacking model uses 5-fold out-of-fold predictions from 3 base models on 1,000 training cases. The meta-feature matrix has shape:",
        "options": [
          "200 × 3",
          "5000 × 3",
          "1000 × 3",
          "1000 × 15"
        ],
        "answer": 2,
        "explanation": ""
      },
      {
        "question": "A mislabelled case is misclassified in every round and α stays at 0.693. Before normalisation its weight after 5 rounds is multiplied by:",
        "options": [
          "10",
          "2",
          "5",
          "32"
        ],
        "answer": 3,
        "explanation": "2⁵ = 32."
      },
      {
        "question": "Between ν = 0.1 with 500 rounds and ν = 1 with 50 rounds, which generally generalises better?",
        "options": [
          "The smaller ν with more rounds",
          "Neither can be trained",
          "They are always identical",
          "The larger ν with fewer rounds"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "For squared loss, the initial model f₀ for targets 2, 4 and 9 is the:",
        "options": [
          "mean, 5",
          "maximum, 9",
          "median, 4",
          "minimum, 2"
        ],
        "answer": 0,
        "explanation": ""
      },
      {
        "question": "For stacking, the handbook advises combining:",
        "options": [
          "copies of the same algorithm",
          "only linear models",
          "only trees of depth 1",
          "diverse algorithm families"
        ],
        "answer": 3,
        "explanation": ""
      }
    ]
  },
  "AI-1": {
    "pre": [
      {
        "question": "Which search uses a FIFO queue for its frontier?",
        "options": [
          "BFS",
          "DFS",
          "Greedy best-first",
          "Hill climbing"
        ],
        "answer": 0,
        "explanation": "BFS expands the oldest frontier node first."
      },
      {
        "question": "A* ranks nodes by which value?",
        "options": [
          "g(n) only",
          "h(n) only",
          "g(n) + h(n)",
          "g(n) − h(n)"
        ],
        "answer": 2,
        "explanation": "A* adds cost so far and estimated cost to go."
      },
      {
        "question": "What does a heuristic h(n) estimate?",
        "options": [
          "Cost from the start to n",
          "Memory used",
          "Number of walls",
          "Cost from n to the goal"
        ],
        "answer": 3,
        "explanation": "h estimates the remaining cost to the goal."
      },
      {
        "question": "Which search uses a stack (LIFO) for its frontier?",
        "options": [
          "BFS",
          "A*",
          "DFS",
          "Dijkstra"
        ],
        "answer": 2,
        "explanation": "DFS always expands the newest node first."
      },
      {
        "question": "What is the Manhattan distance between (0,0) and (3,4)?",
        "options": [
          "5",
          "7",
          "12",
          "1"
        ],
        "answer": 1,
        "explanation": "3 + 4 = 7."
      }
    ],
    "post": [
      {
        "question": "The set of all states reachable from the initial state is the",
        "options": [
          "goal test",
          "frontier",
          "heuristic",
          "state space"
        ],
        "answer": 3,
        "explanation": "This is the definition of the state space."
      },
      {
        "question": "The frontier contains nodes that are",
        "options": [
          "generated but not yet expanded",
          "already expanded",
          "walls",
          "the goal only"
        ],
        "answer": 0,
        "explanation": "Frontier = waiting nodes."
      },
      {
        "question": "BFS is optimal when",
        "options": [
          "all step costs are equal",
          "step costs differ widely",
          "the grid has no walls only",
          "h is admissible"
        ],
        "answer": 0,
        "explanation": "BFS minimises the number of steps."
      },
      {
        "question": "Which of these is an informed search algorithm?",
        "options": [
          "BFS",
          "DFS",
          "Random walk",
          "A*"
        ],
        "answer": 3,
        "explanation": "A* uses a heuristic."
      },
      {
        "question": "A heuristic is admissible if it",
        "options": [
          "is always zero",
          "never overestimates the true cost to the goal",
          "always overestimates",
          "is computed from the path"
        ],
        "answer": 1,
        "explanation": "Admissible means optimistic."
      },
      {
        "question": "Greedy best-first search orders nodes by",
        "options": [
          "g(n)",
          "g(n) + h(n)",
          "h(n)",
          "depth"
        ],
        "answer": 2,
        "explanation": "f(n) = h(n) for greedy search."
      },
      {
        "question": "Which heuristic is natural for a 4-move grid?",
        "options": [
          "Cosine similarity",
          "Hamming distance",
          "Manhattan distance",
          "Number of walls"
        ],
        "answer": 2,
        "explanation": "It counts the minimum horizontal plus vertical moves."
      },
      {
        "question": "Uniform-cost search expands the node with the lowest",
        "options": [
          "h(n)",
          "g(n)",
          "depth",
          "f(n) = h(n)"
        ],
        "answer": 1,
        "explanation": "It orders the frontier by cost so far."
      },
      {
        "question": "A search algorithm is complete if it",
        "options": [
          "is fast",
          "uses little memory",
          "always finds a solution when one exists",
          "always finds the cheapest solution"
        ],
        "answer": 2,
        "explanation": "This is completeness."
      },
      {
        "question": "BFS needs a lot of memory mainly because it",
        "options": [
          "stores the whole frontier",
          "stores walls",
          "recomputes h",
          "uses recursion"
        ],
        "answer": 0,
        "explanation": "The frontier grows like bᵈ."
      },
      {
        "question": "With b = 3, how many nodes are at depth 4?",
        "options": [
          "12",
          "64",
          "81",
          "243"
        ],
        "answer": 2,
        "explanation": "3⁴ = 81."
      },
      {
        "question": "DFS on a graph with cycles and no visited set can",
        "options": [
          "run forever",
          "always find the shortest path",
          "be optimal",
          "use no memory"
        ],
        "answer": 0,
        "explanation": "It may keep revisiting the same nodes."
      },
      {
        "question": "If h(n) = 0 for all n, A* behaves like",
        "options": [
          "DFS",
          "greedy search",
          "hill climbing",
          "uniform-cost search"
        ],
        "answer": 3,
        "explanation": "f(n) = g(n), the same ordering as uniform-cost."
      },
      {
        "question": "On a 4-move grid, compared with Euclidean, the Manhattan heuristic",
        "options": [
          "is inadmissible",
          "cannot be used with A*",
          "expands more nodes",
          "is admissible and usually expands fewer nodes"
        ],
        "answer": 3,
        "explanation": "Manhattan ≥ Euclidean and both are admissible."
      },
      {
        "question": "In an open grid with a far goal, which usually explores the fewest nodes?",
        "options": [
          "A* with Manhattan",
          "DFS",
          "BFS",
          "Uniform-cost"
        ],
        "answer": 0,
        "explanation": "The heuristic guides the search toward the goal."
      },
      {
        "question": "A node has g = 5 and h = 3. Its f value in A* is",
        "options": [
          "2",
          "8",
          "15",
          "3"
        ],
        "answer": 1,
        "explanation": "f = g + h = 8."
      },
      {
        "question": "If A* uses a heuristic that overestimates, the result may be",
        "options": [
          "no path at all",
          "always optimal",
          "a path that is not optimal",
          "faster and optimal"
        ],
        "answer": 2,
        "explanation": "Admissibility is needed for the optimality guarantee."
      },
      {
        "question": "The goal is sealed inside walls. Every algorithm will",
        "options": [
          "find a path quickly",
          "explore the reachable region and report no path",
          "crash",
          "loop forever with a visited set"
        ],
        "answer": 1,
        "explanation": "With a visited set the search ends after the reachable cells are exhausted."
      },
      {
        "question": "Why can greedy best-first return a longer path than A*?",
        "options": [
          "It expands too few nodes",
          "It uses a stack",
          "It is not informed",
          "It ignores cost already spent"
        ],
        "answer": 3,
        "explanation": "It looks only at h."
      },
      {
        "question": "In the lab, 'nodes explored' counts",
        "options": [
          "walls drawn",
          "path cells only",
          "nodes expanded from the frontier",
          "heuristic calls only"
        ],
        "answer": 2,
        "explanation": "It counts expansions."
      },
      {
        "question": "For b = 2 and d = 5, the maximum number of nodes generated by BFS (root included) is",
        "options": [
          "32",
          "62",
          "63",
          "64"
        ],
        "answer": 2,
        "explanation": "1 + 2 + 4 + 8 + 16 + 32 = 63."
      },
      {
        "question": "DFS with b = 10 and maximum depth m = 20 needs memory on the order of",
        "options": [
          "10²⁰ nodes",
          "200 nodes",
          "20 nodes",
          "10 nodes"
        ],
        "answer": 1,
        "explanation": "O(b·m) = about 200."
      },
      {
        "question": "h(A) = 5, h(B) = 2 and the step cost from A to B is 2. Is h consistent on this edge?",
        "options": [
          "Yes, 5 ≤ 2 + 2",
          "Cannot be decided",
          "Yes, because h(B) < h(A)",
          "No, because 5 > 2 + 2"
        ],
        "answer": 3,
        "explanation": "Consistency needs h(A) ≤ c + h(B) = 4; 5 > 4."
      },
      {
        "question": "Manhattan minus Euclidean distance from (1,2) to (4,6) is",
        "options": [
          "0",
          "1",
          "2",
          "3"
        ],
        "answer": 2,
        "explanation": "7 − 5 = 2."
      },
      {
        "question": "A* frontier: A(g=2,h=7), B(g=4,h=4), C(g=6,h=1), D(g=1,h=9). Which node is expanded next?",
        "options": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answer": 2,
        "explanation": "f values are 9, 8, 7, 10; the lowest is C."
      },
      {
        "question": "Frontier: A(g=2,h=7), B(g=5,h=3), C(g=9,h=1), D(g=1,h=8). Which nodes do A* and greedy choose, in that order?",
        "options": [
          "B and C",
          "C and B",
          "A and D",
          "B and B"
        ],
        "answer": 0,
        "explanation": "A* f = 9, 8, 10, 9, so B; greedy lowest h is C."
      },
      {
        "question": "If diagonal moves of cost 1 are allowed, the Manhattan heuristic",
        "options": [
          "stays admissible",
          "becomes consistent",
          "becomes exact",
          "becomes inadmissible"
        ],
        "answer": 3,
        "explanation": "From (0,0) to (1,1) Manhattan = 2 but the true cost is 1. †"
      },
      {
        "question": "Weighted A* with f = g + 2h returns a path whose cost is",
        "options": [
          "always optimal",
          "at most 2 × optimal for an admissible h",
          "at most half of optimal",
          "unrelated to optimal"
        ],
        "answer": 1,
        "explanation": "Weight w gives a w-suboptimality bound. †"
      },
      {
        "question": "Iterative-deepening DFS is attractive because it",
        "options": [
          "is complete and optimal for unit costs with O(b·d) memory",
          "has no repeated work",
          "uses a priority queue",
          "needs a heuristic"
        ],
        "answer": 0,
        "explanation": "It combines BFS guarantees with DFS memory. †"
      },
      {
        "question": "On a large empty 4-move grid with a visited set, how many cells does BFS expand within Manhattan distance 3 of the start?",
        "options": [
          "12",
          "16",
          "25",
          "36"
        ],
        "answer": 2,
        "explanation": "1 + 4 + 8 + 12 = 25."
      }
    ]
  },
  "AI-2": {
    "pre": [
      {
        "question": "In a CSP, a solution is",
        "options": [
          "any assignment of values",
          "the first value tried",
          "the variable with the largest domain",
          "a complete assignment that satisfies all constraints"
        ],
        "answer": 3,
        "explanation": "All variables must be assigned and no constraint broken."
      },
      {
        "question": "How many variables are there in a standard Sudoku?",
        "options": [
          "9",
          "27",
          "81",
          "729"
        ],
        "answer": 2,
        "explanation": "One variable per cell, 9 × 9 = 81."
      },
      {
        "question": "What does backtracking do when no value works for a variable?",
        "options": [
          "Undoes the last assignment and tries another",
          "Stops and returns success",
          "Deletes the puzzle",
          "Restarts with random values"
        ],
        "answer": 0,
        "explanation": "It goes back one step."
      },
      {
        "question": "The domain of a variable is",
        "options": [
          "its name",
          "the set of values it may take",
          "its constraints",
          "its neighbours"
        ],
        "answer": 1,
        "explanation": "The domain lists the allowed values."
      },
      {
        "question": "Which rule applies to Sudoku?",
        "options": [
          "Digits increase left to right",
          "Digits must be prime",
          "Each row sums to 10",
          "No repeated digit in a row, column or box"
        ],
        "answer": 3,
        "explanation": "These are the all-different constraints."
      }
    ],
    "post": [
      {
        "question": "The three parts of a CSP are",
        "options": [
          "nodes, edges, weights",
          "inputs, outputs, loss",
          "states, actions, rewards",
          "variables, domains, constraints"
        ],
        "answer": 3,
        "explanation": "That is the definition of a CSP."
      },
      {
        "question": "At the start, an empty Sudoku cell has the domain",
        "options": [
          "{1,…,9}",
          "{0,1}",
          "{1,…,81}",
          "empty"
        ],
        "answer": 0,
        "explanation": "Any digit 1 to 9 is allowed."
      },
      {
        "question": "Forward checking, after an assignment,",
        "options": [
          "removes conflicting values from neighbours' domains",
          "re-runs the whole search",
          "chooses the goal",
          "sorts the domains"
        ],
        "answer": 0,
        "explanation": "It prunes the neighbours straight away."
      },
      {
        "question": "Which heuristic picks the variable with the fewest legal values?",
        "options": [
          "LCV",
          "MRV",
          "Manhattan",
          "Greedy"
        ],
        "answer": 1,
        "explanation": "MRV = minimum remaining values."
      },
      {
        "question": "A constraint between two variables is called",
        "options": [
          "unary",
          "binary",
          "global",
          "ternary"
        ],
        "answer": 1,
        "explanation": "Binary constraints involve two variables."
      },
      {
        "question": "The backtrack counter increases when",
        "options": [
          "a value is assigned",
          "a clue is shown",
          "a puzzle is loaded",
          "a dead end forces an undo"
        ],
        "answer": 3,
        "explanation": "Each undo step is a backtrack."
      },
      {
        "question": "An empty domain after an assignment means",
        "options": [
          "the puzzle is solved",
          "a new variable is added",
          "the current partial assignment fails",
          "a constraint is removed"
        ],
        "answer": 2,
        "explanation": "No legal value remains for that variable."
      },
      {
        "question": "In a constraint graph, edges represent",
        "options": [
          "variables",
          "domains",
          "constraints",
          "solutions"
        ],
        "answer": 2,
        "explanation": "Edges join variables that share a constraint."
      },
      {
        "question": "Arc consistency requires that every value in Di",
        "options": [
          "has a supporting value in Dj",
          "is odd",
          "is the largest",
          "appears twice"
        ],
        "answer": 0,
        "explanation": "Each value must be compatible with something."
      },
      {
        "question": "Compared with plain backtracking, forward checking usually",
        "options": [
          "needs more backtracks",
          "ignores constraints",
          "has no effect",
          "needs fewer backtracks"
        ],
        "answer": 3,
        "explanation": "Early pruning avoids dead ends."
      },
      {
        "question": "A triangle of three mutually different regions is coloured with only 2 colours. The CSP has",
        "options": [
          "one solution",
          "two solutions",
          "no solution",
          "six solutions"
        ],
        "answer": 2,
        "explanation": "Three mutually different variables need three values."
      },
      {
        "question": "Dᴀ = Dʙ = {1,2,3} with the constraint A < B. After REVISE(A,B), Dᴀ is",
        "options": [
          "{1,2,3}",
          "{2,3}",
          "{1,2}",
          "{1}"
        ],
        "answer": 2,
        "explanation": "A = 3 has no larger B, so it is removed."
      },
      {
        "question": "A Sudoku cell's row has {1,2,3,4}, its column {5,6} and its box {7}. How many candidates remain?",
        "options": [
          "1",
          "2",
          "3",
          "7"
        ],
        "answer": 1,
        "explanation": "8 and 9 remain."
      },
      {
        "question": "How many all-different constraints are there in standard Sudoku?",
        "options": [
          "9",
          "18",
          "27",
          "81"
        ],
        "answer": 2,
        "explanation": "9 rows + 9 columns + 9 boxes."
      },
      {
        "question": "Chain A ≠ B, B ≠ C with all domains {R,G}. After A = R and forward checking, the domains of B and C are",
        "options": [
          "both empty",
          "B = {R}, C = {G}",
          "B = {G}, C = {G}",
          "B = {G}, C = {R,G}"
        ],
        "answer": 3,
        "explanation": "C is not a neighbour of A, so FC does not change it."
      },
      {
        "question": "MRV selects",
        "options": [
          "the cell with the fewest candidates",
          "the cell with the most candidates",
          "the top-left cell",
          "a random cell"
        ],
        "answer": 0,
        "explanation": "It targets the most constrained variable."
      },
      {
        "question": "The degree heuristic breaks ties by choosing the variable that",
        "options": [
          "has the largest domain",
          "was assigned last",
          "is in no constraints",
          "is in the most constraints with unassigned variables"
        ],
        "answer": 3,
        "explanation": "It is the one that restricts others the most."
      },
      {
        "question": "LCV orders values so that the first value tried",
        "options": [
          "rules out the fewest choices for neighbours",
          "rules out the most choices",
          "is the largest",
          "is random"
        ],
        "answer": 0,
        "explanation": "It keeps future options open."
      },
      {
        "question": "Running arc consistency before search helps because",
        "options": [
          "it adds new variables",
          "it shrinks domains and so cuts branches",
          "it removes constraints",
          "it guarantees a solution"
        ],
        "answer": 1,
        "explanation": "Smaller domains give a smaller tree."
      },
      {
        "question": "In the lab, a higher backtrack count for the same puzzle means",
        "options": [
          "the puzzle is easier",
          "the solver hit more dead ends",
          "fewer assignments",
          "a bug"
        ],
        "answer": 1,
        "explanation": "Backtracks count dead ends."
      },
      {
        "question": "A triangle constraint graph has A ≠ B, B ≠ C, A ≠ C. How many arcs does AC-3 start with?",
        "options": [
          "3",
          "6",
          "9",
          "12"
        ],
        "answer": 1,
        "explanation": "Each binary constraint gives two directed arcs, 3 × 2 = 6."
      },
      {
        "question": "The worst-case time of AC-3 with c binary constraints and domain size d is",
        "options": [
          "O(c·d³)",
          "O(c + d)",
          "O(d!)",
          "O(c·log d)"
        ],
        "answer": 0,
        "explanation": "Each arc can be revised up to d times at cost d² each."
      },
      {
        "question": "Why can a puzzle remain unsolved after full arc consistency?",
        "options": [
          "Domains become negative",
          "Arc consistency adds values",
          "Constraints disappear",
          "Arc consistency removes only values with no support, so several consistent values can remain"
        ],
        "answer": 3,
        "explanation": "Pairwise consistency does not guarantee a global solution."
      },
      {
        "question": "Three variables each have a domain of size 4. Complete assignments before applying constraints:",
        "options": [
          "12",
          "24",
          "64",
          "81"
        ],
        "answer": 2,
        "explanation": "4 × 4 × 4 = 64."
      },
      {
        "question": "A ≠ B with Dᴀ = {R} and Dʙ = {R,G}. REVISE(B, A) gives",
        "options": [
          "Dʙ = {R,G}",
          "Dʙ = {G}",
          "Dʙ = {R}",
          "Dʙ = ∅"
        ],
        "answer": 1,
        "explanation": "B = R has no value of A that differs from it, so it is removed."
      },
      {
        "question": "After A = 1 and B = 2, a variable C has D = {1,2} with constraints C ≠ A and C > B. Forward checking",
        "options": [
          "leaves D unchanged",
          "leaves C = {2}",
          "solves the puzzle",
          "empties D, so it backtracks at once"
        ],
        "answer": 3,
        "explanation": "C ≠ 1 removes 1, and C > 2 removes 2, so the domain is empty."
      },
      {
        "question": "MRV is called fail-first because",
        "options": [
          "it picks the variable most likely to fail soon, so the tree is pruned early",
          "it always fails",
          "it picks variables at random",
          "it ignores constraints"
        ],
        "answer": 0,
        "explanation": "Early failure cuts large subtrees."
      },
      {
        "question": "A cell is left with the single candidate {4}. A sensible solver",
        "options": [
          "tries every digit",
          "skips the cell",
          "backtracks",
          "assigns 4 and propagates to its row, column and box"
        ],
        "answer": 3,
        "explanation": "Single-candidate cells are forced moves."
      },
      {
        "question": "How many pairwise ≠ constraints replace one AllDifferent over 9 cells? †",
        "options": [
          "9",
          "18",
          "36",
          "72"
        ],
        "answer": 2,
        "explanation": "C(9,2) = 36."
      },
      {
        "question": "Min-conflicts local search † solves large n-queens by",
        "options": [
          "trying all assignments",
          "changing a conflicted variable to the value with the fewest conflicts",
          "sorting domains",
          "running AC-3 only"
        ],
        "answer": 1,
        "explanation": "It repairs a full assignment step by step."
      }
    ]
  },
  "AI-3": {
    "pre": [
      {
        "question": "A fuzzy membership value lies in the range",
        "options": [
          "0 to 100",
          "−1 to 1",
          "0 to 1",
          "0 to infinity"
        ],
        "answer": 2,
        "explanation": "Membership degrees are between 0 and 1."
      },
      {
        "question": "Using min for AND, what is min(0.3, 0.8)?",
        "options": [
          "0.3",
          "0.8",
          "1.1",
          "0.24"
        ],
        "answer": 0,
        "explanation": "The smaller value is taken."
      },
      {
        "question": "Fuzzification converts",
        "options": [
          "a fuzzy set into a number",
          "a crisp input into membership degrees",
          "rules into code",
          "a set into a rule"
        ],
        "answer": 1,
        "explanation": "It maps the input to degrees of the sets."
      },
      {
        "question": "Which step converts a fuzzy output into one crisp number?",
        "options": [
          "Fuzzification",
          "Aggregation",
          "Implication",
          "Defuzzification"
        ],
        "answer": 3,
        "explanation": "Defuzzification gives the final value."
      },
      {
        "question": "'IF temperature is hot THEN fan is high' is an example of",
        "options": [
          "a membership function",
          "a fuzzy rule",
          "a defuzzifier",
          "a crisp set"
        ],
        "answer": 1,
        "explanation": "It is an IF-THEN fuzzy rule."
      }
    ],
    "post": [
      {
        "question": "Fuzzy sets were introduced by",
        "options": [
          "Zadeh in 1965",
          "Mamdani in 1975",
          "Sugeno in 1985",
          "Turing in 1950"
        ],
        "answer": 0,
        "explanation": "Lotfi Zadeh, 1965."
      },
      {
        "question": "In a crisp set the membership of an element is",
        "options": [
          "negative",
          "any value between 0 and 1",
          "only 0 or 1",
          "a probability"
        ],
        "answer": 2,
        "explanation": "Crisp sets have two values."
      },
      {
        "question": "A triangular membership function is defined by",
        "options": [
          "one parameter",
          "two parameters",
          "five parameters",
          "three parameters (a, b, c)"
        ],
        "answer": 3,
        "explanation": "The left foot, peak and right foot."
      },
      {
        "question": "If μA(x) = 0.3, then NOT A has membership",
        "options": [
          "0.3",
          "0.7",
          "1.3",
          "0"
        ],
        "answer": 1,
        "explanation": "1 − 0.3 = 0.7."
      },
      {
        "question": "Using max for OR, what is max(0.3, 0.8)?",
        "options": [
          "0.3",
          "0.8",
          "1.1",
          "0.24"
        ],
        "answer": 1,
        "explanation": "The larger value is taken."
      },
      {
        "question": "The firing strength of a rule is",
        "options": [
          "the output value",
          "the area of the set",
          "the number of inputs",
          "the degree to which its IF part is true"
        ],
        "answer": 3,
        "explanation": "It measures how strongly the rule applies."
      },
      {
        "question": "In Mamdani inference, the output of each rule is",
        "options": [
          "a fuzzy set",
          "a crisp number only",
          "a probability",
          "a matrix"
        ],
        "answer": 0,
        "explanation": "Mamdani rules have fuzzy-set outputs."
      },
      {
        "question": "Centroid defuzzification finds",
        "options": [
          "the highest point of the set",
          "the smallest value",
          "the centre of gravity of the aggregated area",
          "the first non-zero value"
        ],
        "answer": 2,
        "explanation": "It balances the area."
      },
      {
        "question": "A linguistic variable such as Temperature has terms like",
        "options": [
          "0 and 1",
          "Cold, Warm, Hot",
          "sin, cos",
          "mean, variance"
        ],
        "answer": 1,
        "explanation": "Terms are words that label fuzzy sets."
      },
      {
        "question": "Fuzzy logic is especially useful when",
        "options": [
          "inputs are vague and expert rules exist",
          "data are exact",
          "no rules are known",
          "only images are used"
        ],
        "answer": 0,
        "explanation": "It captures human-like rules for imprecise input."
      },
      {
        "question": "Triangle (10, 20, 30). What is μ(24)?",
        "options": [
          "0.4",
          "0.6",
          "0.8",
          "1"
        ],
        "answer": 1,
        "explanation": "(30 − 24)/10 = 0.6."
      },
      {
        "question": "With Warm = triangle (10, 20, 30), μWarm(15) is",
        "options": [
          "0",
          "0.25",
          "0.5",
          "1"
        ],
        "answer": 2,
        "explanation": "(15 − 10)/10 = 0.5."
      },
      {
        "question": "IF cold AND humid, with μcold = 0.6 and μhumid = 0.4 (min operator), the firing strength is",
        "options": [
          "0.24",
          "0.4",
          "0.6",
          "1.0"
        ],
        "answer": 1,
        "explanation": "min(0.6, 0.4) = 0.4."
      },
      {
        "question": "A rule fires at 0.5. Mamdani implication clips the output set at",
        "options": [
          "width 0.5",
          "height 0.5",
          "centre 0.5",
          "nothing"
        ],
        "answer": 1,
        "explanation": "The set is cut at the firing strength."
      },
      {
        "question": "The clipped output sets of all rules are combined using",
        "options": [
          "min",
          "max",
          "sum of squares",
          "division"
        ],
        "answer": 1,
        "explanation": "Aggregation uses max."
      },
      {
        "question": "Trapezoid (0, 10, 20, 30). The membership at x = 5 and x = 15 is",
        "options": [
          "0.5 and 1",
          "0.25 and 0.5",
          "1 and 1",
          "0 and 1"
        ],
        "answer": 0,
        "explanation": "It rises 0 to 1 between 0 and 10 (0.5 at 5) and equals 1 from 10 to 20."
      },
      {
        "question": "Increasing the overlap of neighbouring sets generally makes the output",
        "options": [
          "smoother",
          "more step-like",
          "always larger",
          "constant"
        ],
        "answer": 0,
        "explanation": "Overlap blends neighbouring rules."
      },
      {
        "question": "Rules Cold → Low fires at 0.25 and Warm → Medium fires at 0.5. The defuzzified fan speed is",
        "options": [
          "equal to Low's centre",
          "exactly 50 only",
          "above High",
          "between Low and Medium, nearer Medium"
        ],
        "answer": 3,
        "explanation": "The stronger rule pulls the centroid toward Medium."
      },
      {
        "question": "If the sets do not overlap at all, the controller output tends to",
        "options": [
          "change smoothly",
          "stay at zero",
          "jump abruptly between levels",
          "be random"
        ],
        "answer": 2,
        "explanation": "Only one rule fires at a time."
      },
      {
        "question": "In the lab, the centroid output is shown as",
        "options": [
          "a probability",
          "a rule list",
          "a membership curve",
          "one crisp fan-speed value"
        ],
        "answer": 3,
        "explanation": "Defuzzification gives one number."
      },
      {
        "question": "Aggregated set sampled at x = 20, 40, 60 with μ = 0.2, 0.6, 0.4. The discrete centroid is about",
        "options": [
          "40.0",
          "43.3",
          "50.0",
          "52.0"
        ],
        "answer": 1,
        "explanation": "Σxμ = 4 + 24 + 24 = 52; Σμ = 1.2; 52/1.2 = 43.3."
      },
      {
        "question": "Sugeno rules: z₁ = 20 with w₁ = 0.25 and z₂ = 50 with w₂ = 0.5. The output is †",
        "options": [
          "35",
          "40",
          "45",
          "50"
        ],
        "answer": 1,
        "explanation": "(0.25·20 + 0.5·50)/0.75 = 30/0.75 = 40."
      },
      {
        "question": "Product implication (scaling) instead of min (clipping) †",
        "options": [
          "changes the inputs",
          "removes the output set",
          "makes membership negative",
          "keeps the shape of the output set"
        ],
        "answer": 3,
        "explanation": "Scaling multiplies the set by the firing strength."
      },
      {
        "question": "If no rule fires (all strengths are 0), the centroid is",
        "options": [
          "0",
          "1",
          "the maximum",
          "undefined (0/0), so a default output is needed"
        ],
        "answer": 3,
        "explanation": "The area is zero."
      },
      {
        "question": "Using the worked sets, at T = 25 °C the strongest rule is",
        "options": [
          "Cold → Low",
          "Warm → Medium",
          "Hot → High",
          "none"
        ],
        "answer": 1,
        "explanation": "μWarm = 0.5 is larger than μHot = 0.25."
      },
      {
        "question": "'Tall to degree 0.7' means",
        "options": [
          "the person belongs to the set 'tall' to degree 0.7",
          "a 70% chance the person is tall",
          "the person is 70% of the average height",
          "tall = 70 cm"
        ],
        "answer": 0,
        "explanation": "It is a degree of truth, not a probability."
      },
      {
        "question": "With A = 0.3 and B = 0.8, NOT(A AND B) and (NOT A) OR (NOT B) using min and max are",
        "options": [
          "0.7 and 0.7",
          "0.7 and 0.2",
          "0.24 and 0.7",
          "0.3 and 0.8"
        ],
        "answer": 0,
        "explanation": "min = 0.3, NOT = 0.7; NOT A = 0.7, NOT B = 0.2, max = 0.7 (De Morgan holds)."
      },
      {
        "question": "Triangle (0, 0, 20). What is μ(0)?",
        "options": [
          "0",
          "0.5",
          "1",
          "undefined"
        ],
        "answer": 2,
        "explanation": "The peak is at x = 0, so the membership is 1."
      },
      {
        "question": "The centroid of a symmetric triangle (30, 50, 70) is",
        "options": [
          "30",
          "50",
          "70",
          "100"
        ],
        "answer": 1,
        "explanation": "A symmetric shape balances at its centre."
      },
      {
        "question": "A complete rule base for 3 inputs with 3 sets each has",
        "options": [
          "9 rules",
          "27 rules",
          "81 rules",
          "6 rules"
        ],
        "answer": 1,
        "explanation": "3³ = 27 (the rule explosion)."
      }
    ]
  },
  "AI-4": {
    "pre": [
      {
        "question": "Genetic algorithms are inspired by",
        "options": [
          "electric circuits",
          "gravity",
          "sound waves",
          "natural selection and evolution"
        ],
        "answer": 3,
        "explanation": "They mimic selection, crossover and mutation."
      },
      {
        "question": "In a GA, a chromosome represents",
        "options": [
          "the fitness function",
          "the mutation rate",
          "one candidate solution",
          "the stopping rule"
        ],
        "answer": 2,
        "explanation": "Each chromosome encodes one solution."
      },
      {
        "question": "The fitness function measures",
        "options": [
          "how good a solution is",
          "the population size",
          "how long the code runs",
          "the number of cities"
        ],
        "answer": 0,
        "explanation": "Higher fitness means a better solution."
      },
      {
        "question": "Crossover",
        "options": [
          "deletes the population",
          "combines parts of two parents",
          "flips a coin only",
          "sorts the cities"
        ],
        "answer": 1,
        "explanation": "It mixes parent genes to make offspring."
      },
      {
        "question": "The goal of the traveling salesperson problem is to find",
        "options": [
          "the shortest tour visiting each city once and returning",
          "the longest route",
          "the nearest city",
          "a tour with repeats"
        ],
        "answer": 0,
        "explanation": "It minimises the closed tour length."
      }
    ],
    "post": [
      {
        "question": "The main purpose of mutation is to",
        "options": [
          "copy the best individual",
          "stop the search",
          "sort the population",
          "add small random changes and keep diversity"
        ],
        "answer": 3,
        "explanation": "Mutation introduces variation."
      },
      {
        "question": "One generation is",
        "options": [
          "one cycle of selection, crossover and mutation giving a new population",
          "one city",
          "one chromosome",
          "one fitness value"
        ],
        "answer": 0,
        "explanation": "A generation produces the next population."
      },
      {
        "question": "A TSP tour is usually encoded as",
        "options": [
          "a binary number",
          "a single number",
          "a permutation of city numbers",
          "a decision tree"
        ],
        "answer": 2,
        "explanation": "Each city appears once in an order."
      },
      {
        "question": "A common fitness for TSP is",
        "options": [
          "the tour length",
          "the number of cities",
          "1 divided by the tour length",
          "the mutation rate"
        ],
        "answer": 2,
        "explanation": "Shorter tours get higher fitness."
      },
      {
        "question": "Elitism means",
        "options": [
          "the best individuals are copied unchanged to the next generation",
          "mutation is turned off",
          "all parents are removed",
          "the population doubles"
        ],
        "answer": 0,
        "explanation": "It protects the best solutions."
      },
      {
        "question": "In roulette wheel selection, an individual's chance is proportional to its",
        "options": [
          "age",
          "fitness",
          "position",
          "length of name"
        ],
        "answer": 1,
        "explanation": "More fit means a larger slice."
      },
      {
        "question": "Tournament selection",
        "options": [
          "picks the worst",
          "picks k random individuals and keeps the best",
          "picks all",
          "uses no randomness"
        ],
        "answer": 1,
        "explanation": "The best of the sample wins."
      },
      {
        "question": "The population size is",
        "options": [
          "the number of cities",
          "the mutation rate",
          "the number of generations",
          "the number of individuals in each generation"
        ],
        "answer": 3,
        "explanation": "It is the count of chromosomes."
      },
      {
        "question": "In the best-fitness plot, the curve usually",
        "options": [
          "oscillates wildly forever",
          "falls to zero",
          "rises quickly and then flattens",
          "is always flat"
        ],
        "answer": 2,
        "explanation": "Fast early progress, then slow improvement."
      },
      {
        "question": "A genetic algorithm is",
        "options": [
          "a stochastic population-based search without a guarantee of optimality",
          "guaranteed to find the optimum",
          "a deterministic exact method",
          "a neural network"
        ],
        "answer": 0,
        "explanation": "It is heuristic and random."
      },
      {
        "question": "Square with A(0,0), B(0,3), C(4,3), D(4,0). The length of tour A-B-C-D-A is",
        "options": [
          "12",
          "14",
          "16",
          "18"
        ],
        "answer": 1,
        "explanation": "3 + 4 + 3 + 4 = 14."
      },
      {
        "question": "How many distinct symmetric tours exist for 5 cities?",
        "options": [
          "5",
          "12",
          "24",
          "120"
        ],
        "answer": 1,
        "explanation": "(5 − 1)!/2 = 12."
      },
      {
        "question": "Fitness values 1, 2, 3 and 4. The roulette probability of the fittest individual is",
        "options": [
          "0.25",
          "0.3",
          "0.4",
          "0.5"
        ],
        "answer": 2,
        "explanation": "4/10 = 0.4."
      },
      {
        "question": "Order crossover with P1 = [1 2 3 4 5 6 7 8], P2 = [3 7 5 1 6 8 2 4] and the segment in positions 3–5 of P1 gives the child",
        "options": [
          "[1 6 3 4 5 7 8 2]",
          "[3 7 5 1 6 8 2 4]",
          "[1 2 3 4 5 6 7 8]",
          "[1 6 3 4 5 8 2 7]"
        ],
        "answer": 3,
        "explanation": "Fill after the segment with 8, 2, 7, 1, 6 in P2 order."
      },
      {
        "question": "Swap positions 2 and 5 of [1 2 3 4 5]. The result is",
        "options": [
          "[1 5 3 4 2]",
          "[5 2 3 4 1]",
          "[1 2 3 5 4]",
          "[2 1 3 4 5]"
        ],
        "answer": 0,
        "explanation": "Values at positions 2 and 5 change places."
      },
      {
        "question": "Ordinary one-point crossover is unsuitable for permutations because it",
        "options": [
          "can create duplicated or missing cities",
          "is too slow",
          "needs no parents",
          "always keeps the best"
        ],
        "answer": 0,
        "explanation": "The child may not be a valid tour."
      },
      {
        "question": "A very high mutation rate makes the GA behave like",
        "options": [
          "a greedy search",
          "gradient descent",
          "an exact solver",
          "a nearly random search"
        ],
        "answer": 3,
        "explanation": "Good solutions are destroyed too often."
      },
      {
        "question": "A mutation rate of zero tends to cause",
        "options": [
          "faster optimum",
          "random search",
          "premature convergence",
          "larger population"
        ],
        "answer": 2,
        "explanation": "Diversity disappears and the search stalls."
      },
      {
        "question": "Increasing the population size generally gives",
        "options": [
          "less diversity and fewer evaluations",
          "exact answers",
          "no change",
          "more diversity and more evaluations per generation"
        ],
        "answer": 3,
        "explanation": "More individuals need more fitness evaluations."
      },
      {
        "question": "A population of 100 has 50 mating pairs and a crossover rate of 0.8. About how many pairs are crossed over?",
        "options": [
          "8",
          "40",
          "50",
          "80"
        ],
        "answer": 1,
        "explanation": "0.8 × 50 = 40."
      },
      {
        "question": "For 10 cities, the number of distinct symmetric tours is",
        "options": [
          "9! = 362,880",
          "10!/2",
          "10! = 3,628,800",
          "9!/2 = 181,440"
        ],
        "answer": 3,
        "explanation": "(n − 1)!/2 with n = 10."
      },
      {
        "question": "For 20 cities, checking 10⁹ tours per second, brute force takes about",
        "options": [
          "2 years",
          "1 hour",
          "1 second",
          "2 million years"
        ],
        "answer": 0,
        "explanation": "19!/2 ≈ 6.1 × 10¹⁶ tours / 10⁹ per s ≈ 6.1 × 10⁷ s ≈ 1.9 years."
      },
      {
        "question": "Increasing the tournament size k generally",
        "options": [
          "raises selection pressure",
          "lowers selection pressure",
          "has no effect",
          "removes mutation"
        ],
        "answer": 0,
        "explanation": "The best of a larger sample is usually fitter."
      },
      {
        "question": "A GA with population 50 and 200 generations, evaluating every new individual, needs about",
        "options": [
          "250",
          "10,000",
          "50,000",
          "200,000"
        ],
        "answer": 1,
        "explanation": "50 × 200 = 10,000 evaluations."
      },
      {
        "question": "The best and average fitness lines meet and stay flat early. This suggests",
        "options": [
          "a perfect solution",
          "too many cities",
          "a bug in the distance",
          "premature convergence from lost diversity"
        ],
        "answer": 3,
        "explanation": "The population has become alike."
      },
      {
        "question": "Reversing one segment of a symmetric tour (a 2-opt style move) changes †",
        "options": [
          "1 edge",
          "2 edges",
          "all edges",
          "no edges"
        ],
        "answer": 1,
        "explanation": "Two edges are removed and two are added."
      },
      {
        "question": "Tour lengths 10, 20 and 20 with fitness = 1/L. The roulette probability of the first tour is",
        "options": [
          "0.2",
          "0.33",
          "0.5",
          "0.75"
        ],
        "answer": 2,
        "explanation": "0.1/(0.1 + 0.05 + 0.05) = 0.5."
      },
      {
        "question": "Population 50 with 2 elites. The number of newly created offspring per generation is",
        "options": [
          "2",
          "25",
          "48",
          "50"
        ],
        "answer": 2,
        "explanation": "50 − 2 = 48."
      },
      {
        "question": "The schema theorem † states that short, low-order schemata with above-average fitness",
        "options": [
          "disappear",
          "are mutated first",
          "receive exponentially more trials in later generations",
          "never cross over"
        ],
        "answer": 2,
        "explanation": "This is Holland's building-block argument."
      },
      {
        "question": "A memetic algorithm † improves a GA by",
        "options": [
          "removing crossover",
          "lowering the population",
          "using only mutation",
          "applying local search such as 2-opt to offspring"
        ],
        "answer": 3,
        "explanation": "It hybridises evolution with local improvement."
      }
    ]
  },
  "AI-5": {
    "pre": [
      {
        "question": "A reinforcement-learning agent learns by",
        "options": [
          "trial and error using rewards",
          "labelled examples only",
          "copying a teacher exactly",
          "clustering"
        ],
        "answer": 0,
        "explanation": "It improves from reward feedback."
      },
      {
        "question": "The goal of an RL agent is to maximise",
        "options": [
          "the number of states",
          "the cumulative (discounted) reward",
          "the table size",
          "the exploration rate"
        ],
        "answer": 1,
        "explanation": "It maximises the expected return."
      },
      {
        "question": "In ε-greedy, ε is the probability of",
        "options": [
          "choosing the best action",
          "stopping",
          "choosing a random action",
          "resetting"
        ],
        "answer": 2,
        "explanation": "ε controls exploration."
      },
      {
        "question": "Q(s, a) represents",
        "options": [
          "the number of states",
          "the reward only",
          "the learning rate",
          "the expected return of taking action a in state s"
        ],
        "answer": 3,
        "explanation": "It is the action value."
      },
      {
        "question": "A policy is",
        "options": [
          "a table of rewards",
          "a type of reward",
          "a mapping from states to actions",
          "the learning rate"
        ],
        "answer": 2,
        "explanation": "A policy says what to do in each state."
      }
    ],
    "post": [
      {
        "question": "The basic elements of RL are",
        "options": [
          "inputs, outputs, labels",
          "features, targets, loss",
          "nodes, edges, weights",
          "states, actions, rewards"
        ],
        "answer": 3,
        "explanation": "These are the core signals."
      },
      {
        "question": "A Q-table has size",
        "options": [
          "number of states + number of actions",
          "number of episodes",
          "number of states × number of actions",
          "number of rewards"
        ],
        "answer": 2,
        "explanation": "One entry per state-action pair."
      },
      {
        "question": "The learning rate α controls",
        "options": [
          "how much each update moves Q toward the target",
          "the number of states",
          "the grid size",
          "the reward size"
        ],
        "answer": 0,
        "explanation": "A larger α means larger steps."
      },
      {
        "question": "With γ = 0, an agent cares only about",
        "options": [
          "the final reward",
          "the immediate reward",
          "the policy",
          "exploration"
        ],
        "answer": 1,
        "explanation": "Future rewards are multiplied by 0."
      },
      {
        "question": "Exploration means",
        "options": [
          "using the best known action",
          "resetting the table",
          "trying actions to gather information",
          "reducing α"
        ],
        "answer": 2,
        "explanation": "It is trying new actions."
      },
      {
        "question": "Exploitation means",
        "options": [
          "stopping early",
          "always acting randomly",
          "ignoring rewards",
          "choosing the best-known action"
        ],
        "answer": 3,
        "explanation": "It uses current knowledge."
      },
      {
        "question": "Q-learning is",
        "options": [
          "model-free and off-policy",
          "model-based and on-policy",
          "supervised",
          "unsupervised clustering"
        ],
        "answer": 0,
        "explanation": "It needs no transition model and learns the greedy policy."
      },
      {
        "question": "In the lab, the Reset button",
        "options": [
          "adds more states",
          "clears the learned Q-values",
          "increases the reward",
          "changes the slip only"
        ],
        "answer": 1,
        "explanation": "Training starts again from zero."
      },
      {
        "question": "Reaching the goal state usually",
        "options": [
          "ends the episode",
          "doubles the reward",
          "resets α",
          "removes the walls"
        ],
        "answer": 0,
        "explanation": "The goal is terminal."
      },
      {
        "question": "The greedy path in the grid follows",
        "options": [
          "random arrows",
          "the longest route",
          "the best-action arrow in each cell",
          "the walls"
        ],
        "answer": 2,
        "explanation": "It uses argmax Q."
      },
      {
        "question": "α = 0.5, γ = 0.9, Q = 0. The first update at s2 (r = 10, terminal) gives Q(s2,R) =",
        "options": [
          "0",
          "5",
          "9",
          "10"
        ],
        "answer": 1,
        "explanation": "0 + 0.5 × (10 − 0) = 5."
      },
      {
        "question": "Next, from s1 moving to s2 (r = 0), with Q(s2,R) = 5, gives Q(s1,R) =",
        "options": [
          "2.25",
          "4.5",
          "5",
          "0"
        ],
        "answer": 0,
        "explanation": "0.5 × (0.9 × 5) = 2.25."
      },
      {
        "question": "Rewards 0, 0, 10 with γ = 0.9 give a return of",
        "options": [
          "10",
          "9",
          "8.1",
          "7.29"
        ],
        "answer": 2,
        "explanation": "0.9² × 10 = 8.1."
      },
      {
        "question": "With ε = 0.1 and 4 actions, the probability of picking the greedy action is",
        "options": [
          "0.9",
          "0.925",
          "0.975",
          "1"
        ],
        "answer": 1,
        "explanation": "0.9 + 0.1/4 = 0.925."
      },
      {
        "question": "Goal reward 10, γ = 0.9. Q* for a cell 3 steps from the goal is",
        "options": [
          "10",
          "9",
          "8.1",
          "7.29"
        ],
        "answer": 2,
        "explanation": "10 × 0.9² = 8.1."
      },
      {
        "question": "With slip probability 0.2, the agent moves in the intended direction with probability",
        "options": [
          "0.2",
          "0.5",
          "0.8",
          "1"
        ],
        "answer": 2,
        "explanation": "1 − 0.2 = 0.8."
      },
      {
        "question": "Raising γ toward 1 makes the agent",
        "options": [
          "more short-sighted",
          "ignore the goal",
          "stop learning",
          "value distant rewards more"
        ],
        "answer": 3,
        "explanation": "Future rewards are discounted less."
      },
      {
        "question": "A very high ε results in",
        "options": [
          "larger Q-table",
          "a perfect policy",
          "no learning",
          "a lower average return because the agent wanders"
        ],
        "answer": 3,
        "explanation": "Too much random action keeps returns low."
      },
      {
        "question": "If ε = 0 and all Q start at 0, the agent",
        "options": [
          "may never discover the goal or a better path",
          "explores widely",
          "always finds the best path",
          "learns faster"
        ],
        "answer": 0,
        "explanation": "Without exploration it can stay stuck."
      },
      {
        "question": "The average-return plot per episode usually",
        "options": [
          "stays constant",
          "rises as the policy improves",
          "falls to zero",
          "is random"
        ],
        "answer": 1,
        "explanation": "Better policies earn more reward."
      },
      {
        "question": "Q = 2, r = 1, γ = 0.9, max Q′ = 5, α = 0.1. The updated Q is",
        "options": [
          "2.35",
          "2.5",
          "3.5",
          "5.5"
        ],
        "answer": 0,
        "explanation": "2 + 0.1 × (5.5 − 2) = 2.35."
      },
      {
        "question": "In the same update the TD error is",
        "options": [
          "0.35",
          "2",
          "3.5",
          "5.5"
        ],
        "answer": 2,
        "explanation": "Target 5.5 minus Q 2."
      },
      {
        "question": "With α = 1 in a deterministic world, the update becomes",
        "options": [
          "Q = Q",
          "Q = α",
          "Q = 0",
          "Q = r + γ max Q′"
        ],
        "answer": 3,
        "explanation": "The old value is replaced by the target."
      },
      {
        "question": "Q-learning converges to Q* if",
        "options": [
          "ε = 0 always",
          "every state-action pair is visited infinitely often and α decays suitably",
          "γ = 1",
          "the grid is square"
        ],
        "answer": 1,
        "explanation": "These are the classic conditions [2]."
      },
      {
        "question": "SARSA † differs from Q-learning because it",
        "options": [
          "is model-based",
          "needs no reward",
          "has no α",
          "uses the action actually taken next instead of the max"
        ],
        "answer": 3,
        "explanation": "SARSA is on-policy."
      },
      {
        "question": "A 10 × 10 grid with 4 actions needs a Q-table of",
        "options": [
          "40 entries",
          "100 entries",
          "400 entries",
          "1,000 entries"
        ],
        "answer": 2,
        "explanation": "100 × 4 = 400."
      },
      {
        "question": "A DQN † replaces the Q-table with",
        "options": [
          "a neural network trained with replay and a target network",
          "a lookup list",
          "a decision tree",
          "a fuzzy rule base"
        ],
        "answer": 0,
        "explanation": "It approximates Q for large state spaces."
      },
      {
        "question": "For a terminal next state, the Q-learning target is",
        "options": [
          "r + γ max Q′",
          "r",
          "γ",
          "0"
        ],
        "answer": 1,
        "explanation": "There is no future return after the end."
      },
      {
        "question": "In cliff-walking style tasks †, with ε-greedy exploration, Q-learning typically learns",
        "options": [
          "the optimal greedy path next to the cliff edge",
          "only random moves",
          "the safest long path (that is SARSA)",
          "nothing"
        ],
        "answer": 0,
        "explanation": "Q-learning learns the greedy optimum while exploration may cause falls."
      },
      {
        "question": "Goal reward 8, γ = 0.5. Q* for a cell 3 steps from the goal is",
        "options": [
          "8",
          "4",
          "2",
          "1"
        ],
        "answer": 2,
        "explanation": "8 × 0.5² = 2."
      }
    ]
  },
  "AI-6": {
    "pre": [
      {
        "question": "OCR converts",
        "options": [
          "speech to text",
          "text to images",
          "images of text to machine-readable text",
          "audio to video"
        ],
        "answer": 2,
        "explanation": "OCR reads text from images."
      },
      {
        "question": "Binarization turns an image into",
        "options": [
          "colour",
          "audio",
          "3D",
          "two levels, black and white"
        ],
        "answer": 3,
        "explanation": "Pixels become ink or background."
      },
      {
        "question": "Segmentation splits an image into",
        "options": [
          "lines, words or characters",
          "colours",
          "layers of a network",
          "epochs"
        ],
        "answer": 0,
        "explanation": "It finds the text units."
      },
      {
        "question": "CER measures",
        "options": [
          "colour accuracy",
          "the error rate at character level",
          "speed",
          "image size"
        ],
        "answer": 1,
        "explanation": "Character error rate."
      },
      {
        "question": "Which condition hurts OCR accuracy most?",
        "options": [
          "High resolution",
          "Clear print",
          "Heavy blur and noise",
          "Dark text on a white page"
        ],
        "answer": 2,
        "explanation": "Blur and noise destroy character shapes."
      }
    ],
    "post": [
      {
        "question": "The usual order of OCR stages is",
        "options": [
          "preprocess, segment, recognise",
          "recognise, segment, preprocess",
          "segment, preprocess, recognise",
          "recognise only"
        ],
        "answer": 0,
        "explanation": "Clean first, then cut, then read."
      },
      {
        "question": "A grayscale pixel has",
        "options": [
          "three colour values",
          "a letter",
          "only 0 or 1",
          "one intensity from 0 to 255"
        ],
        "answer": 3,
        "explanation": "Grayscale stores brightness."
      },
      {
        "question": "In binarization, the threshold is used to",
        "options": [
          "compress the file",
          "rotate the image",
          "decide which pixels are ink and which are background",
          "recognise letters"
        ],
        "answer": 2,
        "explanation": "Pixels are compared with T."
      },
      {
        "question": "Skew means that",
        "options": [
          "the image is too bright",
          "the text lines are tilted",
          "characters are missing",
          "the file is large"
        ],
        "answer": 1,
        "explanation": "The page is rotated."
      },
      {
        "question": "Noise in an image is",
        "options": [
          "the recognised text",
          "sharp edges",
          "random specks and variations",
          "the threshold"
        ],
        "answer": 2,
        "explanation": "It is unwanted random variation."
      },
      {
        "question": "Per-character confidence shows",
        "options": [
          "how certain the recogniser is about a character",
          "the image size",
          "the number of lines",
          "the threshold"
        ],
        "answer": 0,
        "explanation": "It is the model's probability."
      },
      {
        "question": "Otsu's method",
        "options": [
          "trains a CNN",
          "selects a global threshold automatically",
          "rotates text",
          "removes blur"
        ],
        "answer": 1,
        "explanation": "It maximises between-class variance."
      },
      {
        "question": "In the lab, the recogniser",
        "options": [
          "is trained live",
          "is rule-based only",
          "is chosen by the user",
          "is pretrained and not trained here"
        ],
        "answer": 3,
        "explanation": "The lab runs a fixed model."
      },
      {
        "question": "Scanning at about 300 dpi instead of 72 dpi generally",
        "options": [
          "lowers accuracy",
          "hides noise",
          "has no effect",
          "improves accuracy"
        ],
        "answer": 3,
        "explanation": "More detail helps the recogniser."
      },
      {
        "question": "Handwriting is usually harder than print because",
        "options": [
          "it is colourful",
          "shapes vary much more between writers",
          "it is larger",
          "it has no letters"
        ],
        "answer": 1,
        "explanation": "Variation is large."
      },
      {
        "question": "Gray row [30, 200, 120, 250, 90] with T = 128 and ink ≤ T gives",
        "options": [
          "[1,0,1,0,1]",
          "[0,1,0,1,0]",
          "[1,1,1,1,1]",
          "[0,0,0,0,0]"
        ],
        "answer": 0,
        "explanation": "30, 120 and 90 are ≤ 128."
      },
      {
        "question": "Reference HELLO WORLD (11 characters), output HELL0 W0RLD. The CER is",
        "options": [
          "0.09",
          "0.18",
          "0.27",
          "0.50"
        ],
        "answer": 1,
        "explanation": "2 substitutions / 11 = 0.18."
      },
      {
        "question": "Reference CAT, output CT. The CER is",
        "options": [
          "0",
          "1/3",
          "2/3",
          "1"
        ],
        "answer": 1,
        "explanation": "One deletion out of 3 characters."
      },
      {
        "question": "Column profile [0, 3, 4, 0, 0, 5, 2, 0]. The number of characters found is",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": 1,
        "explanation": "Two ink groups separated by gaps."
      },
      {
        "question": "A threshold that is too low usually",
        "options": [
          "has no effect",
          "fills the background with ink",
          "breaks strokes and loses parts of characters",
          "rotates the text"
        ],
        "answer": 2,
        "explanation": "Few pixels count as ink."
      },
      {
        "question": "A threshold that is too high usually",
        "options": [
          "removes all text",
          "deskews the page",
          "sharpens text",
          "turns background and noise into ink"
        ],
        "answer": 3,
        "explanation": "Too many pixels count as ink."
      },
      {
        "question": "Increasing blur generally",
        "options": [
          "colours the image",
          "improves the CER",
          "removes skew",
          "merges strokes and lowers confidence"
        ],
        "answer": 3,
        "explanation": "Edges and details are lost."
      },
      {
        "question": "A 500-pixel text line is tilted by 2°. The drift is about",
        "options": [
          "2 px",
          "17 px",
          "100 px",
          "500 px"
        ],
        "answer": 1,
        "explanation": "500 × tan 2° ≈ 17.5."
      },
      {
        "question": "A median filter is best at removing",
        "options": [
          "blur",
          "skew",
          "salt-and-pepper noise",
          "colour"
        ],
        "answer": 2,
        "explanation": "It replaces each pixel by the local median."
      },
      {
        "question": "Touching characters mainly cause",
        "options": [
          "segmentation errors where two characters are read as one",
          "faster OCR",
          "higher confidence",
          "better threshold"
        ],
        "answer": 0,
        "explanation": "Gaps disappear from the projection profile."
      },
      {
        "question": "CTC frames H H − E E − L L − L − O O decode to",
        "options": [
          "HELO",
          "HELLO",
          "HHEELLLOO",
          "HLLO"
        ],
        "answer": 1,
        "explanation": "Collapse repeats, remove blanks; the blank between the two L runs keeps both L."
      },
      {
        "question": "S = 3, D = 1, I = 2 and N = 40 characters. The CER is",
        "options": [
          "0.05",
          "0.10",
          "0.15",
          "0.20"
        ],
        "answer": 2,
        "explanation": "6/40 = 0.15."
      },
      {
        "question": "CER can exceed 1 when",
        "options": [
          "the text is short",
          "the image is clear",
          "the threshold is low",
          "there are many insertions"
        ],
        "answer": 3,
        "explanation": "Errors can exceed the reference length."
      },
      {
        "question": "Otsu's method picks the threshold that",
        "options": [
          "is always 128",
          "maximises the between-class variance",
          "minimises image size",
          "removes noise"
        ],
        "answer": 1,
        "explanation": "It separates ink and background best."
      },
      {
        "question": "Adaptive thresholding † is useful when",
        "options": [
          "the lighting is uneven or shadowed",
          "the image is perfect",
          "the text is rotated only",
          "text is handwritten only"
        ],
        "answer": 0,
        "explanation": "A local T adapts to each region."
      },
      {
        "question": "A CRNN † is made of",
        "options": [
          "a fuzzy rule base",
          "only a decision tree",
          "a clustering step",
          "a CNN, a recurrent layer and CTC"
        ],
        "answer": 3,
        "explanation": "Convolution, sequence model and alignment loss."
      },
      {
        "question": "Reference \"the cat sat\", output \"the cut sat\". The WER and CER are about",
        "options": [
          "0.33 and 0.09",
          "0.09 and 0.33",
          "0.33 and 0.33",
          "1 and 1"
        ],
        "answer": 0,
        "explanation": "1 of 3 words; 1 of 11 characters."
      },
      {
        "question": "A dictionary or language model in post-processing can",
        "options": [
          "raise the threshold",
          "rotate the image",
          "correct HELL0 to HELLO from context",
          "remove noise pixels"
        ],
        "answer": 2,
        "explanation": "Context helps choose likely words."
      },
      {
        "question": "TrOCR † reads text with",
        "options": [
          "an image Transformer encoder and a text Transformer decoder",
          "template matching",
          "a projection profile",
          "a median filter"
        ],
        "answer": 0,
        "explanation": "It is an end-to-end Transformer model."
      },
      {
        "question": "Segmentation-free recognisers (CTC) are preferred for cursive text because they",
        "options": [
          "ignore confidence",
          "need no model",
          "avoid unreliable character cutting",
          "use a higher threshold"
        ],
        "answer": 2,
        "explanation": "Connected letters cannot be cut reliably."
      }
    ]
  },
  "AI-7": {
    "pre": [
      {
        "question": "Pose estimation finds",
        "options": [
          "the colour of clothing",
          "the speed of the camera",
          "the person's name",
          "the positions of body joints (keypoints)"
        ],
        "answer": 3,
        "explanation": "It locates body keypoints."
      },
      {
        "question": "A keypoint output has",
        "options": [
          "x, y and a confidence score",
          "only a label",
          "only a colour",
          "a sound"
        ],
        "answer": 0,
        "explanation": "Position and score."
      },
      {
        "question": "The skeleton is drawn by",
        "options": [
          "deleting keypoints",
          "colouring the image",
          "joining related keypoints with lines",
          "cropping the image"
        ],
        "answer": 2,
        "explanation": "Edges connect joints."
      },
      {
        "question": "A minimum-confidence threshold",
        "options": [
          "trains the model",
          "hides keypoints with a score below it",
          "rotates the image",
          "makes the image sharper"
        ],
        "answer": 1,
        "explanation": "Low-score keypoints are not shown."
      },
      {
        "question": "The input to PoseNet is",
        "options": [
          "a sound clip",
          "a text file",
          "an image or a video frame",
          "a table"
        ],
        "answer": 2,
        "explanation": "It processes pictures."
      }
    ],
    "post": [
      {
        "question": "PoseNet, as in the COCO set, detects how many keypoints?",
        "options": [
          "5",
          "10",
          "17",
          "33"
        ],
        "answer": 2,
        "explanation": "COCO has 17 keypoints."
      },
      {
        "question": "A confidence score lies between",
        "options": [
          "0 and 1",
          "−1 and 1",
          "0 and 100",
          "1 and 10"
        ],
        "answer": 0,
        "explanation": "It is a probability-like score."
      },
      {
        "question": "The elbow joint lies between the",
        "options": [
          "knee and ankle",
          "hip and knee",
          "nose and ear",
          "shoulder and wrist"
        ],
        "answer": 3,
        "explanation": "Elbow connects upper arm and forearm."
      },
      {
        "question": "A heat map shows",
        "options": [
          "the colour of the image",
          "where a keypoint is likely to be",
          "the temperature of the room",
          "the number of people"
        ],
        "answer": 1,
        "explanation": "High values mark likely positions."
      },
      {
        "question": "Raising the minimum confidence generally",
        "options": [
          "shows fewer keypoints",
          "shows more keypoints",
          "has no effect",
          "rotates the skeleton"
        ],
        "answer": 0,
        "explanation": "Fewer joints pass the threshold."
      },
      {
        "question": "A pretrained model is",
        "options": [
          "a decision tree",
          "trained live in the lab",
          "untrained",
          "trained on a large dataset beforehand"
        ],
        "answer": 3,
        "explanation": "The lab uses fixed weights."
      },
      {
        "question": "A multi-person model",
        "options": [
          "draws no skeleton",
          "works only on one person",
          "finds more than one pose in an image",
          "needs no image"
        ],
        "answer": 2,
        "explanation": "It handles several people."
      },
      {
        "question": "A joint angle is computed from",
        "options": [
          "one keypoint",
          "three keypoints",
          "seventeen keypoints",
          "the image size"
        ],
        "answer": 1,
        "explanation": "The joint and its two neighbours."
      },
      {
        "question": "In the lab, only the model's",
        "options": [
          "inference runs live",
          "training runs live",
          "data collection runs live",
          "labelling runs live"
        ],
        "answer": 0,
        "explanation": "The model is pretrained."
      },
      {
        "question": "Which one is a COCO keypoint?",
        "options": [
          "Belly button",
          "Left ankle",
          "Top of head",
          "Mid spine"
        ],
        "answer": 1,
        "explanation": "Left ankle is one of the 17."
      },
      {
        "question": "Scores: nose 0.98, left wrist 0.42, right wrist 0.15, left knee 0.67. With a threshold of 0.5, how many keypoints are drawn?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": 1,
        "explanation": "Only 0.98 and 0.67 pass."
      },
      {
        "question": "The mean of the scores 0.98, 0.42, 0.15 and 0.67 is about",
        "options": [
          "0.45",
          "0.56",
          "0.67",
          "0.98"
        ],
        "answer": 1,
        "explanation": "2.22/4 = 0.555."
      },
      {
        "question": "Elbow (0,0), shoulder (0,−4), wrist (3,0). The elbow angle is",
        "options": [
          "0°",
          "45°",
          "90°",
          "180°"
        ],
        "answer": 2,
        "explanation": "The vectors are perpendicular."
      },
      {
        "question": "Elbow (0,0), shoulder (1,0), wrist (1,1). The angle is",
        "options": [
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        "answer": 1,
        "explanation": "cos θ = 1/√2."
      },
      {
        "question": "Input 257 px and output stride 16. The heat map has size",
        "options": [
          "16 × 16",
          "17 × 17",
          "257 × 257",
          "32 × 32"
        ],
        "answer": 1,
        "explanation": "(257 − 1)/16 + 1 = 17."
      },
      {
        "question": "Offset vectors in PoseNet",
        "options": [
          "change the threshold",
          "colour the skeleton",
          "count people",
          "refine a keypoint's position within a coarse heat-map cell"
        ],
        "answer": 3,
        "explanation": "They give sub-cell accuracy."
      },
      {
        "question": "Heat-map cell column 8 and row 5, stride 16, offset (+6, −4). The keypoint is at",
        "options": [
          "(128, 80)",
          "(134, 76)",
          "(134, 84)",
          "(122, 76)"
        ],
        "answer": 1,
        "explanation": "(8·16 + 6, 5·16 − 4) = (134, 76)."
      },
      {
        "question": "A partly hidden (occluded) joint typically gets",
        "options": [
          "a lower confidence score or a wrong position",
          "a high score always",
          "exactly 1",
          "no keypoint type"
        ],
        "answer": 0,
        "explanation": "Hidden joints are hard to see."
      },
      {
        "question": "A straight arm gives an elbow angle close to",
        "options": [
          "0°",
          "90°",
          "180°",
          "360°"
        ],
        "answer": 2,
        "explanation": "Shoulder, elbow and wrist lie almost on a line."
      },
      {
        "question": "12 of 17 predicted keypoints are within the PCK distance. The PCK is about",
        "options": [
          "12%",
          "50%",
          "70.6%",
          "85%"
        ],
        "answer": 2,
        "explanation": "12/17 = 0.706."
      },
      {
        "question": "A bottom-up multi-person method",
        "options": [
          "detects all keypoints first and then groups them into people",
          "detects each person first and then the pose",
          "needs one camera per person",
          "needs no heat map"
        ],
        "answer": 0,
        "explanation": "PoseNet-style decoding is bottom-up."
      },
      {
        "question": "u = (1, 0), v = (−1, 1). The angle between them is",
        "options": [
          "45°",
          "90°",
          "135°",
          "180°"
        ],
        "answer": 2,
        "explanation": "cos θ = −1/√2, so θ = 135°."
      },
      {
        "question": "A single camera gives only 2D keypoints, so a joint angle †",
        "options": [
          "is the exact 3D angle",
          "is unaffected by the view",
          "is always 90°",
          "depends on the viewing direction because depth is lost"
        ],
        "answer": 3,
        "explanation": "Foreshortening changes the 2D angle."
      },
      {
        "question": "OKS † is used to",
        "options": [
          "draw the skeleton",
          "train the model",
          "scale keypoint errors by object size and keypoint type to compare poses",
          "choose the threshold"
        ],
        "answer": 2,
        "explanation": "It is the COCO keypoint similarity score."
      },
      {
        "question": "Lowering the threshold from 0.5 to 0.2 tends to",
        "options": [
          "remove all keypoints",
          "change the model",
          "increase accuracy for sure",
          "add more low-confidence and sometimes wrong keypoints"
        ],
        "answer": 3,
        "explanation": "More uncertain keypoints pass."
      },
      {
        "question": "A heat-map output has one 17 × 17 grid for each of 17 keypoints. The number of heat-map values is",
        "options": [
          "289",
          "4,913",
          "17",
          "83,521"
        ],
        "answer": 1,
        "explanation": "17 × 17 × 17 = 4,913."
      },
      {
        "question": "BlazePose † predicts",
        "options": [
          "33 body landmarks",
          "5 keypoints",
          "only the face",
          "1 keypoint"
        ],
        "answer": 0,
        "explanation": "BlazePose is a 33-landmark model."
      },
      {
        "question": "Running the model in the browser helps privacy because",
        "options": [
          "it hides the user's face",
          "the image is deleted by the camera",
          "it needs no model",
          "images need not be sent to a server"
        ],
        "answer": 3,
        "explanation": "Inference stays on the device."
      },
      {
        "question": "Knee-angle jitter between video frames can be reduced by",
        "options": [
          "a lower threshold only",
          "moving-average smoothing",
          "rotating the image",
          "removing the heat map"
        ],
        "answer": 1,
        "explanation": "Smoothing averages the noise."
      },
      {
        "question": "Knee angles per frame: 170, 150, 95, 150, 172. With the rule 'below 100° then above 160°', the number of squats counted is",
        "options": [
          "0",
          "1",
          "2",
          "5"
        ],
        "answer": 1,
        "explanation": "One full down-and-up cycle."
      }
    ]
  },
  "AI-8": {
    "pre": [
      {
        "question": "Object detection gives",
        "options": [
          "only one label for the image",
          "boxes, class labels and scores",
          "only colours",
          "only the image size"
        ],
        "answer": 1,
        "explanation": "It localises and classifies objects."
      },
      {
        "question": "YOLO stands for",
        "options": [
          "You Only Learn Once",
          "Yet Another Learning Object",
          "Your Object Layer Output",
          "You Only Look Once"
        ],
        "answer": 3,
        "explanation": "It detects in one pass."
      },
      {
        "question": "IoU measures",
        "options": [
          "training time",
          "image brightness",
          "the overlap between two boxes",
          "number of classes"
        ],
        "answer": 2,
        "explanation": "Intersection over union."
      },
      {
        "question": "Non-maximum suppression removes",
        "options": [
          "duplicate overlapping boxes",
          "the best box",
          "the image",
          "the classes"
        ],
        "answer": 0,
        "explanation": "It keeps the best box of each overlapping group."
      },
      {
        "question": "Raising the confidence threshold results in",
        "options": [
          "more detections",
          "no change",
          "fewer detections",
          "larger boxes"
        ],
        "answer": 2,
        "explanation": "Low-score boxes are removed."
      }
    ],
    "post": [
      {
        "question": "YOLO predicts boxes",
        "options": [
          "with one forward pass of a network",
          "by sliding a classifier over thousands of regions",
          "by hand",
          "without any network"
        ],
        "answer": 0,
        "explanation": "It is a single-stage detector."
      },
      {
        "question": "In YOLO, the grid cell responsible for an object is the one",
        "options": [
          "at the top-left",
          "chosen at random",
          "with the lowest score",
          "containing the object's centre"
        ],
        "answer": 3,
        "explanation": "The centre cell predicts the object."
      },
      {
        "question": "The IoU formula is",
        "options": [
          "union / intersection",
          "intersection × union",
          "intersection / union",
          "union − intersection"
        ],
        "answer": 2,
        "explanation": "Overlap area divided by combined area."
      },
      {
        "question": "The value of IoU always lies between",
        "options": [
          "−1 and 1",
          "0 and 1",
          "0 and 100",
          "1 and 10"
        ],
        "answer": 1,
        "explanation": "From no overlap to identical boxes."
      },
      {
        "question": "A box's confidence score in YOLO is",
        "options": [
          "the IoU threshold",
          "the box area",
          "the grid size",
          "objectness × class probability"
        ],
        "answer": 3,
        "explanation": "It combines two predictions."
      },
      {
        "question": "NMS keeps",
        "options": [
          "the lowest-scoring box",
          "the highest-scoring box in an overlapping group",
          "all boxes",
          "the largest box"
        ],
        "answer": 1,
        "explanation": "It suppresses lower-scoring overlaps."
      },
      {
        "question": "A bounding box is usually described by",
        "options": [
          "x, y, width and height (or two corners)",
          "colour and size",
          "only its centre",
          "its class only"
        ],
        "answer": 0,
        "explanation": "These numbers fix the rectangle."
      },
      {
        "question": "In the lab, the two draggable boxes show",
        "options": [
          "the training loss",
          "the class names",
          "IoU computed live",
          "the grid size"
        ],
        "answer": 2,
        "explanation": "The overlap changes as you drag."
      },
      {
        "question": "Compared with classification, detection also",
        "options": [
          "gives one label",
          "ignores the class",
          "uses no image",
          "finds where each object is and can find many objects"
        ],
        "answer": 3,
        "explanation": "It adds localisation."
      },
      {
        "question": "mAP stands for",
        "options": [
          "maximum accuracy percent",
          "mean absolute prediction",
          "mean average precision",
          "minimum area per prediction"
        ],
        "answer": 2,
        "explanation": "Mean of AP over the classes."
      },
      {
        "question": "A = (0,0)–(4,4), B = (2,2)–(6,6). The IoU is about",
        "options": [
          "0.14",
          "0.25",
          "0.50",
          "1.00"
        ],
        "answer": 0,
        "explanation": "4/28 ≈ 0.14."
      },
      {
        "question": "The IoU of two identical boxes is",
        "options": [
          "0",
          "0.5",
          "1",
          "undefined"
        ],
        "answer": 2,
        "explanation": "Intersection equals union."
      },
      {
        "question": "The IoU of two boxes that do not touch is",
        "options": [
          "0",
          "0.5",
          "1",
          "−1"
        ],
        "answer": 0,
        "explanation": "There is no overlap."
      },
      {
        "question": "A = (0,0)–(4,4) and B = (1,1)–(3,3) inside A. The IoU is",
        "options": [
          "0.25",
          "0.5",
          "0.75",
          "1"
        ],
        "answer": 0,
        "explanation": "4/16 = 0.25."
      },
      {
        "question": "B1 (0.90), B2 (0.75, IoU 0.70 with B1), B3 (0.60, IoU 0.10 with B1). NMS with IoU threshold 0.5 keeps",
        "options": [
          "B1 only",
          "B1 and B3",
          "B2 and B3",
          "all three"
        ],
        "answer": 1,
        "explanation": "B2 overlaps B1 too much; B3 does not."
      },
      {
        "question": "Raising the NMS IoU threshold from 0.5 to 0.9",
        "options": [
          "removes more boxes",
          "changes the classes",
          "removes all boxes",
          "keeps more overlapping boxes, so more duplicates remain"
        ],
        "answer": 3,
        "explanation": "Boxes are suppressed only if they overlap more than 0.9."
      },
      {
        "question": "Lowering the confidence threshold generally",
        "options": [
          "reduces recall",
          "changes the grid",
          "removes duplicates",
          "increases detections and false positives"
        ],
        "answer": 3,
        "explanation": "More low-score boxes pass."
      },
      {
        "question": "YOLOv1 with S = 7, B = 2, C = 20 outputs how many numbers?",
        "options": [
          "980",
          "1,470",
          "2,940",
          "7,000"
        ],
        "answer": 1,
        "explanation": "7 × 7 × (2 × 5 + 20) = 1,470."
      },
      {
        "question": "TP = 8 and FP = 2. The precision is",
        "options": [
          "0.2",
          "0.5",
          "0.8",
          "1.0"
        ],
        "answer": 2,
        "explanation": "8/(8 + 2)."
      },
      {
        "question": "TP = 8 and FN = 4. The recall is about",
        "options": [
          "0.33",
          "0.50",
          "0.67",
          "0.80"
        ],
        "answer": 2,
        "explanation": "8/12 = 0.67."
      },
      {
        "question": "A 13 × 13 grid, 5 anchors and 80 classes give an output size of",
        "options": [
          "845",
          "13 × 13 × 5 × 85 = 71,825",
          "13 × 13 × 85",
          "13 × 13 × 80"
        ],
        "answer": 1,
        "explanation": "Each box has 5 + 80 = 85 values."
      },
      {
        "question": "The number of raw boxes for a 13 × 13 grid with 5 anchors is",
        "options": [
          "65",
          "169",
          "845",
          "1,470"
        ],
        "answer": 2,
        "explanation": "13 × 13 × 5 = 845."
      },
      {
        "question": "A very low NMS IoU threshold (for example 0.1) most risks",
        "options": [
          "keeping many duplicates",
          "a lower IoU",
          "raising the confidence",
          "removing true boxes of nearby objects"
        ],
        "answer": 3,
        "explanation": "Boxes of separate but close objects overlap a little and are suppressed."
      },
      {
        "question": "Two real people overlap with IoU 0.6 between their boxes and NMS uses 0.5. The result is",
        "options": [
          "one person is suppressed and missed",
          "both kept",
          "both removed",
          "a new box added"
        ],
        "answer": 0,
        "explanation": "The lower-scoring box has IoU > 0.5."
      },
      {
        "question": "COCO mAP@0.5:0.95 † is the mean of AP over",
        "options": [
          "1 threshold",
          "10 IoU thresholds from 0.50 to 0.95",
          "5 classes",
          "80 images"
        ],
        "answer": 1,
        "explanation": "Steps of 0.05 give 10 thresholds."
      },
      {
        "question": "NMS-free (end-to-end) detectors † such as YOLOv10 and YOLO26",
        "options": [
          "need no training",
          "have no confidence score",
          "output final boxes without a separate NMS step",
          "use more NMS"
        ],
        "answer": 2,
        "explanation": "One-to-one assignment makes duplicates unlikely."
      },
      {
        "question": "The YOLO training loss † combines",
        "options": [
          "box coordinate, objectness and class terms",
          "only the classes",
          "only the image size",
          "the NMS threshold"
        ],
        "answer": 0,
        "explanation": "Localisation, confidence and classification."
      },
      {
        "question": "In the lab, detections on sample images are",
        "options": [
          "computed live by training",
          "typed by hand",
          "random",
          "precomputed from a pretrained YOLO and labelled as such"
        ],
        "answer": 3,
        "explanation": "Only IoU, thresholds and NMS run live."
      },
      {
        "question": "Class-wise NMS means",
        "options": [
          "boxes of different classes suppress each other",
          "all classes share one box",
          "only boxes of the same class are compared",
          "NMS is skipped"
        ],
        "answer": 2,
        "explanation": "A dog box does not remove a cat box."
      },
      {
        "question": "Greedy NMS with n boxes needs, in the worst case, about",
        "options": [
          "O(1) comparisons",
          "O(n) comparisons",
          "O(2ⁿ) comparisons",
          "O(n²) comparisons"
        ],
        "answer": 3,
        "explanation": "Each kept box is compared with all remaining ones."
      }
    ]
  }
,
  "DL-1": {
    "pre": [
      {
        "question": "Which activation function gives outputs strictly between 0 and 1?",
        "options": [
          "ReLU",
          "Linear",
          "Sigmoid",
          "Binary step"
        ],
        "answer": 2,
        "explanation": "Sigmoid squashes any input into the range (0, 1)."
      },
      {
        "question": "What is the job of an activation function in a neuron?",
        "options": [
          "Add non-linearity to the net input",
          "Store the training data",
          "Choose the learning rate",
          "Count the layers"
        ],
        "answer": 0,
        "explanation": "It applies a non-linear transformation to the weighted sum."
      },
      {
        "question": "What is ReLU(−3)?",
        "options": [
          "−3",
          "0",
          "3",
          "1"
        ],
        "answer": 1,
        "explanation": "ReLU(x) = max(0, x), so any negative input gives 0."
      },
      {
        "question": "Which function is normally used at the output of a many-class classifier?",
        "options": [
          "Binary step",
          "ReLU",
          "Tanh",
          "Softmax"
        ],
        "answer": 3,
        "explanation": "Softmax gives probabilities that add up to 1."
      },
      {
        "question": "If every layer used a linear activation, a deep network would behave like",
        "options": [
          "a convolutional network",
          "a decision tree",
          "an autoencoder",
          "a single linear model"
        ],
        "answer": 3,
        "explanation": "Linear layers multiply into one linear map."
      }
    ],
    "post": [
      {
        "question": "The net input (pre-activation) of a neuron is",
        "options": [
          "the product of all inputs",
          "the largest input",
          "a weighted sum of inputs plus a bias",
          "the squared error"
        ],
        "answer": 2,
        "explanation": "a = w·x + b."
      },
      {
        "question": "The output range of tanh is",
        "options": [
          "(0, 1)",
          "(−1, 1)",
          "[0, ∞)",
          "(−∞, ∞)"
        ],
        "answer": 1,
        "explanation": "Tanh is a zero-centred squashing function."
      },
      {
        "question": "The formula of ReLU is",
        "options": [
          "1 / (1 + e^−x)",
          "x · sigmoid(x)",
          "min(0, x)",
          "max(0, x)"
        ],
        "answer": 3,
        "explanation": "It passes positive values and blocks negatives."
      },
      {
        "question": "Vanishing gradients are most associated with",
        "options": [
          "sigmoid and tanh in deep networks",
          "ReLU on positive inputs",
          "the identity function",
          "softmax with cross-entropy"
        ],
        "answer": 0,
        "explanation": "Saturating functions have near-zero slope at large inputs."
      },
      {
        "question": "Which activation is the default in Transformers such as BERT and GPT?",
        "options": [
          "Binary step",
          "Sigmoid",
          "GELU",
          "Leaky ReLU"
        ],
        "answer": 2,
        "explanation": "GELU is the standard choice in Transformer models."
      },
      {
        "question": "Which of these has a zero-centred output?",
        "options": [
          "Tanh",
          "Sigmoid",
          "ReLU",
          "Softmax"
        ],
        "answer": 0,
        "explanation": "Tanh(0) = 0 and outputs lie in (−1, 1)."
      },
      {
        "question": "The derivative of the binary step function is",
        "options": [
          "1 everywhere",
          "equal to x",
          "equal to the output",
          "0 almost everywhere"
        ],
        "answer": 3,
        "explanation": "A zero gradient makes gradient-based learning impossible."
      },
      {
        "question": "For x < 0, Leaky ReLU outputs",
        "options": [
          "0",
          "0.01x",
          "x",
          "−x"
        ],
        "answer": 1,
        "explanation": "A small negative slope keeps some gradient alive."
      },
      {
        "question": "A \"dying ReLU\" neuron",
        "options": [
          "has a gradient that explodes at every step",
          "has too large a learning rate for its inputs",
          "outputs 0 for all inputs and stops learning",
          "has no bias term, so it cannot shift"
        ],
        "answer": 2,
        "explanation": "Its output and slope are both 0, so it cannot recover."
      },
      {
        "question": "The outputs of softmax add up to",
        "options": [
          "0",
          "1",
          "the number of classes",
          "infinity"
        ],
        "answer": 1,
        "explanation": "Softmax produces a probability distribution."
      },
      {
        "question": "The maximum slope of the sigmoid function is",
        "options": [
          "0.5",
          "1",
          "2",
          "0.25"
        ],
        "answer": 3,
        "explanation": "σ′(x) = σ(1 − σ) peaks at 0.25 when x = 0."
      },
      {
        "question": "The slope of tanh at x = 0 is",
        "options": [
          "0",
          "0.25",
          "0.5",
          "1"
        ],
        "answer": 3,
        "explanation": "Tanh′(x) = 1 − tanh²(x) = 1 at 0."
      },
      {
        "question": "Why is a network with only linear activations no better than one layer?",
        "options": [
          "Composing linear maps gives another linear map",
          "Linear functions are too slow to compute on a GPU",
          "Linear outputs are always negative after two layers",
          "A linear network needs far more memory than a non-linear one"
        ],
        "answer": 0,
        "explanation": "W₂(W₁x) = (W₂W₁)x."
      },
      {
        "question": "Which activation suits the output layer for predicting an unbounded real value?",
        "options": [
          "Linear",
          "Sigmoid",
          "Tanh",
          "Softmax"
        ],
        "answer": 0,
        "explanation": "Regression outputs should not be squashed."
      },
      {
        "question": "The derivative of sigmoid σ(x) is",
        "options": [
          "σ(x)",
          "σ(x)(1 − σ(x))",
          "1 − σ(x)²",
          "e^−x"
        ],
        "answer": 1,
        "explanation": "A neat property used in backpropagation."
      },
      {
        "question": "Which activation learns its negative-side slope during training?",
        "options": [
          "Binary step",
          "Softmax",
          "PReLU",
          "Sigmoid"
        ],
        "answer": 2,
        "explanation": "PReLU has a trainable slope p."
      },
      {
        "question": "For ELU with α = 1, the output saturates at which value for very negative x?",
        "options": [
          "0",
          "1",
          "−1",
          "−∞"
        ],
        "answer": 2,
        "explanation": "ELU(x) → −α as x → −∞."
      },
      {
        "question": "Swish with β = 1 is the same function as",
        "options": [
          "ReLU",
          "Tanh",
          "Softmax",
          "SiLU"
        ],
        "answer": 3,
        "explanation": "SiLU(x) = x · σ(x)."
      },
      {
        "question": "Softmax with cross-entropy loss avoids saturation because",
        "options": [
          "softmax is a linear function so its slope never changes",
          "the log in the loss cancels the exponential",
          "softmax has no gradient so nothing can saturate",
          "it uses a ReLU inside, which has no flat region"
        ],
        "answer": 1,
        "explanation": "The loss becomes linear in the logit error."
      },
      {
        "question": "LSTM and GRU gates usually use",
        "options": [
          "sigmoid",
          "ReLU",
          "softmax",
          "binary step"
        ],
        "answer": 0,
        "explanation": "Sigmoid gives a 0 to 1 \"how much to let through\" value."
      },
      {
        "question": "Five sigmoid layers each pass at most 0.25 of the gradient. The overall maximum factor is about",
        "options": [
          "1.25",
          "0.05",
          "0.001",
          "0.0001"
        ],
        "answer": 2,
        "explanation": "0.25⁵ ≈ 0.00098."
      },
      {
        "question": "sigmoid(4) ≈ 0.982. The slope there is about",
        "options": [
          "0.25",
          "0.982",
          "0.018",
          "0.5"
        ],
        "answer": 2,
        "explanation": "0.982 × (1 − 0.982) ≈ 0.018."
      },
      {
        "question": "A ReLU XOR network has W = [[1,1],[1,1]], c = [0, −1], w = [1, −2]. For input (1,1) the output is",
        "options": [
          "1",
          "2",
          "−1",
          "0"
        ],
        "answer": 3,
        "explanation": "Hidden = ReLU(2, 1) = (2, 1), so y = 2 − 2 = 0."
      },
      {
        "question": "For the same XOR network and input (0,1), the output is",
        "options": [
          "0",
          "1",
          "−1",
          "2"
        ],
        "answer": 1,
        "explanation": "Hidden = ReLU(1, 0) = (1, 0), so y = 1."
      },
      {
        "question": "Which statement is correct?",
        "options": [
          "GELU and Swish are non-monotonic",
          "ReLU is smooth everywhere",
          "Sigmoid is unbounded",
          "Tanh is non-monotonic"
        ],
        "answer": 0,
        "explanation": "GELU and Swish dip slightly below zero before rising."
      },
      {
        "question": "Why does tanh usually train better than sigmoid in hidden layers?",
        "options": [
          "It never saturates",
          "Its outputs are zero-centred",
          "It is cheaper to compute",
          "Its derivative is constant"
        ],
        "answer": 1,
        "explanation": "Zero-centred outputs reduce zig-zag in the updates."
      },
      {
        "question": "Tanh can be written in terms of sigmoid as",
        "options": [
          "σ(2x)",
          "2σ(x)",
          "σ(x) − 1",
          "2σ(2x) − 1"
        ],
        "answer": 3,
        "explanation": "This shows tanh is a scaled and shifted sigmoid."
      },
      {
        "question": "For PReLU, the gradient of the output with respect to p when x < 0 is",
        "options": [
          "1",
          "p",
          "x",
          "0"
        ],
        "answer": 2,
        "explanation": "Output = p·x, so ∂/∂p = x."
      },
      {
        "question": "The Universal Approximation Theorem states that",
        "options": [
          "one non-linear hidden layer can approximate any continuous function on a compact set",
          "every network trained by gradient descent reaches the global minimum of its cost",
          "networks need at least three hidden layers to represent any continuous function",
          "purely linear networks can represent any function if they are made wide enough to hold it"
        ],
        "answer": 0,
        "explanation": "It is an existence result, not a training guarantee."
      },
      {
        "question": "For numerical stability, softmax is computed after subtracting",
        "options": [
          "the mean logit",
          "the maximum logit",
          "the sum of logits",
          "the minimum logit"
        ],
        "answer": 1,
        "explanation": "This prevents overflow in e^z."
      }
    ]
  },
  "DL-2": {
    "pre": [
      {
        "question": "In a forward pass, data flows",
        "options": [
          "output → hidden → input",
          "hidden → input → output",
          "randomly",
          "input → hidden layers → output"
        ],
        "answer": 3,
        "explanation": "Feedforward networks compute strictly forward."
      },
      {
        "question": "Backpropagation is used to",
        "options": [
          "choose which examples go into the training set",
          "split the data into training and test parts",
          "compute gradients of the cost for all weights",
          "draw the loss graph after every epoch"
        ],
        "answer": 2,
        "explanation": "It applies the chain rule backward."
      },
      {
        "question": "The learning rate controls",
        "options": [
          "the number of layers",
          "the size of each weight update",
          "the number of classes",
          "the input size"
        ],
        "answer": 1,
        "explanation": "It scales the gradient step."
      },
      {
        "question": "One epoch is",
        "options": [
          "one update made on a single mini-batch",
          "one change to a single weight value",
          "one full pass over the training data",
          "one neuron's output for one example"
        ],
        "answer": 2,
        "explanation": "All training examples are seen once."
      },
      {
        "question": "Mean squared error is typically used for",
        "options": [
          "regression",
          "sorting",
          "data splitting",
          "clustering"
        ],
        "answer": 0,
        "explanation": "It measures squared distance to the target."
      }
    ],
    "post": [
      {
        "question": "Hidden layers are called \"hidden\" because",
        "options": [
          "their values are stored only in memory and never displayed",
          "they cannot be trained because no error reaches them",
          "they have no weights, only biases, so nothing is learned there",
          "the training data does not specify their desired outputs"
        ],
        "answer": 3,
        "explanation": "The network decides how to use them."
      },
      {
        "question": "The weighted input of layer l is",
        "options": [
          "σ(z)",
          "a(previous)",
          "δ",
          "z = W·a(previous) + b"
        ],
        "answer": 3,
        "explanation": "Weighted input comes before the activation."
      },
      {
        "question": "The gradient descent update is",
        "options": [
          "θ ← θ + η∇C",
          "θ ← θ − η∇C",
          "θ ← θ × C",
          "θ ← ∇C"
        ],
        "answer": 1,
        "explanation": "Move against the gradient to reduce cost."
      },
      {
        "question": "A typical mini-batch size is",
        "options": [
          "32 to 256",
          "one million",
          "exactly 1",
          "the whole data only"
        ],
        "answer": 0,
        "explanation": "Mini-batches balance speed and stability."
      },
      {
        "question": "Binary cross-entropy is used for",
        "options": [
          "regression with real-valued targets",
          "two-class classification",
          "clustering unlabelled points",
          "reducing the dimension of the data"
        ],
        "answer": 1,
        "explanation": "It comes from maximum likelihood with a sigmoid output."
      },
      {
        "question": "Which data set is kept for the final evaluation only?",
        "options": [
          "Test set",
          "Training set",
          "Validation set",
          "Mini-batch"
        ],
        "answer": 0,
        "explanation": "It estimates real-world performance."
      },
      {
        "question": "A learning rate that is too high usually causes",
        "options": [
          "slow convergence",
          "oscillation or divergence",
          "zero loss",
          "fewer weights"
        ],
        "answer": 1,
        "explanation": "Steps overshoot the minimum."
      },
      {
        "question": "Softmax with cross-entropy is used for",
        "options": [
          "regression with continuous targets",
          "clustering unlabelled points",
          "many-class classification",
          "sorting the examples before training"
        ],
        "answer": 2,
        "explanation": "Softmax gives class probabilities."
      },
      {
        "question": "Pure online SGD (the one-example version) uses how many examples per update?",
        "options": [
          "All examples",
          "Half of them",
          "One random example",
          "None"
        ],
        "answer": 2,
        "explanation": "In these notes \"SGD\" means the usual mini-batch version; the one-example version is called online SGD."
      },
      {
        "question": "Backpropagation is an application of",
        "options": [
          "the chain rule",
          "the central limit theorem",
          "Bayes rule",
          "the pigeonhole principle"
        ],
        "answer": 0,
        "explanation": "Derivatives are passed through the layers."
      },
      {
        "question": "With 1000 examples and a batch size of 100, one epoch has",
        "options": [
          "100 iterations",
          "1000 iterations",
          "10 iterations",
          "1 iteration"
        ],
        "answer": 2,
        "explanation": "1000 / 100 = 10."
      },
      {
        "question": "Equation BP3 says ∂C/∂b equals",
        "options": [
          "a",
          "δ",
          "W",
          "σ′(z)"
        ],
        "answer": 1,
        "explanation": "The bias gradient equals the neuron error."
      },
      {
        "question": "Equation BP4 says ∂C/∂W equals",
        "options": [
          "δ alone, with no dependence on earlier layers",
          "the previous activation alone, with no error term",
          "W multiplied by δ and summed over every layer",
          "δ times the transpose of the previous activation"
        ],
        "answer": 3,
        "explanation": "An outer product of error and incoming activation."
      },
      {
        "question": "The output error for quadratic cost is",
        "options": [
          "(y − a)",
          "(a − y) ⊙ σ′(z)",
          "σ(z)",
          "a · y"
        ],
        "answer": 1,
        "explanation": "Cost slope times activation slope."
      },
      {
        "question": "Compared with numerical gradients, backpropagation costs about",
        "options": [
          "two forward passes in total",
          "one forward pass per weight",
          "the same as numerical gradients",
          "a second derivative per weight"
        ],
        "answer": 0,
        "explanation": "It computes all gradients in one backward sweep."
      },
      {
        "question": "The momentum update is",
        "options": [
          "θ ← θ − v², with v the previous step",
          "v ← g, then θ ← v, ignoring past steps",
          "θ ← αθ, with no gradient term at all",
          "v ← αv − ηg, then θ ← θ + v"
        ],
        "answer": 3,
        "explanation": "Velocity accumulates past gradients."
      },
      {
        "question": "Which technique helps against exploding gradients?",
        "options": [
          "A larger learning rate",
          "Removing the bias",
          "Gradient clipping",
          "More sigmoid layers"
        ],
        "answer": 2,
        "explanation": "It rescales gradients above a limit."
      },
      {
        "question": "Random weight initialisation is used mainly to",
        "options": [
          "make training slower",
          "remove bias terms",
          "break symmetry between neurons",
          "reduce the dataset"
        ],
        "answer": 2,
        "explanation": "Equal weights make neurons learn identical features."
      },
      {
        "question": "The validation set is used for",
        "options": [
          "tuning settings and early stopping",
          "reporting the final accuracy of the model",
          "fitting the weights by gradient descent",
          "nothing, it is ignored during training"
        ],
        "answer": 0,
        "explanation": "The test set stays untouched."
      },
      {
        "question": "Minimising mean squared error equals maximum likelihood under",
        "options": [
          "Bernoulli output",
          "Poisson output",
          "Uniform output",
          "Gaussian output noise"
        ],
        "answer": 3,
        "explanation": "A standard result from Chapter 6."
      },
      {
        "question": "For z = (0.5, −0.3) with sigmoid, the activations are about",
        "options": [
          "0.6225 and 0.4256",
          "0.5 and 0.5",
          "0.6225 and 0.5744",
          "0.3775 and 0.4256"
        ],
        "answer": 0,
        "explanation": "σ(0.5) = 0.6225 and σ(−0.3) = 0.4256."
      },
      {
        "question": "The sigmoid slope σ′(z) for a = 0.6225 is about",
        "options": [
          "0.6225",
          "0.2350",
          "0.3775",
          "0.25"
        ],
        "answer": 1,
        "explanation": "a(1 − a) = 0.6225 × 0.3775."
      },
      {
        "question": "With target y = 1, a = 0.6225 and a quadratic (squared-error) cost, the output error δ is about",
        "options": [
          "0.0887",
          "−0.3775",
          "−0.2350",
          "−0.0887"
        ],
        "answer": 3,
        "explanation": "(−0.3775) × 0.2350 = −0.0887."
      },
      {
        "question": "In the worked example δ₁ = −0.0887 and the first input to the layer is 1.0. With η = 0.5 and W₁₁ = 0.2, the new W₁₁ is",
        "options": [
          "0.2222",
          "0.1556",
          "0.2444",
          "0.0887"
        ],
        "answer": 2,
        "explanation": "∂C/∂W₁₁ = δ₁ × 1.0 = −0.0887, so W₁₁ = 0.2 − 0.5 × (−0.0887) = 0.2444."
      },
      {
        "question": "Why does ReLU help training of deep nets compared with sigmoid?",
        "options": [
          "Its slope is at most 0.25",
          "Its slope is 1 for positive inputs",
          "It is smooth",
          "It is bounded"
        ],
        "answer": 1,
        "explanation": "Gradients do not shrink on the active side."
      },
      {
        "question": "In BP2 the error of layer l is found using",
        "options": [
          "the inverse of the weight matrix of that layer",
          "the transpose of the next layer's weights",
          "the weights of the same layer and nothing else",
          "the bias vector of the next layer only"
        ],
        "answer": 1,
        "explanation": "The error travels backward through Wᵀ."
      },
      {
        "question": "Backpropagation is described as dynamic programming because",
        "options": [
          "it solves a table of sub-problems twice and keeps the larger result",
          "it uses a recursive loss that calls itself on each example",
          "it reuses stored layer errors instead of re-summing every path",
          "it needs the training data to be sorted before every pass"
        ],
        "answer": 2,
        "explanation": "Paths grow exponentially, reuse avoids that."
      },
      {
        "question": "Which learning-rate schedule satisfies Σε = ∞ and Σε² < ∞?",
        "options": [
          "ε = 1/k",
          "a constant rate",
          "ε = 1/k²",
          "ε = 0.1 × k"
        ],
        "answer": 0,
        "explanation": "Only 1/k meets both conditions."
      },
      {
        "question": "With momentum α = 0.9 and always-agreeing gradients, the step is about how many times larger than plain SGD?",
        "options": [
          "10",
          "9",
          "0.1",
          "90"
        ],
        "answer": 0,
        "explanation": "The factor is 1 / (1 − α)."
      },
      {
        "question": "\"Ill-conditioning\" of the cost surface means",
        "options": [
          "there are far more classes than hidden units in the network",
          "the data set is too small to estimate the gradient reliably",
          "the loss is negative on some examples, so gradients flip sign",
          "curvature differs greatly by direction, causing zig-zag"
        ],
        "answer": 3,
        "explanation": "Updates bounce across steep walls of a narrow canyon."
      }
    ]
  },
  "DL-3": {
    "pre": [
      {
        "question": "The learning rate is",
        "options": [
          "the step size of each update",
          "the number of layers",
          "the batch size",
          "the number of epochs"
        ],
        "answer": 0,
        "explanation": "It scales how far we move per step."
      },
      {
        "question": "SGD stands for",
        "options": [
          "Simple Gradient Distance",
          "Stochastic Gradient Descent",
          "Sequential Gradient Data",
          "Scaled Gradient Decay"
        ],
        "answer": 1,
        "explanation": "It uses random mini-batches."
      },
      {
        "question": "A learning rate that is too small leads to",
        "options": [
          "divergence",
          "very slow training",
          "exploding weights",
          "overfitting only"
        ],
        "answer": 1,
        "explanation": "Progress per step is tiny."
      },
      {
        "question": "Which optimizer is a very common default for deep networks?",
        "options": [
          "Plain batch gradient descent",
          "AdaGrad only",
          "Random search",
          "Adam"
        ],
        "answer": 3,
        "explanation": "Adam needs little tuning."
      },
      {
        "question": "Momentum helps because it",
        "options": [
          "removes the gradient so only noise remains",
          "sets the loss to zero after a few steps",
          "builds speed in consistent directions",
          "doubles the amount of data in each batch"
        ],
        "answer": 2,
        "explanation": "It smooths zig-zag movement."
      }
    ],
    "post": [
      {
        "question": "In these notes, SGD (mini-batch SGD) estimates the gradient from",
        "options": [
          "the whole dataset only",
          "the test set",
          "a single weight",
          "a small random mini-batch"
        ],
        "answer": 3,
        "explanation": "That is what \"stochastic\" means."
      },
      {
        "question": "A typical momentum value is",
        "options": [
          "0.9",
          "5",
          "100",
          "−1"
        ],
        "answer": 0,
        "explanation": "The decay coefficient α lies in [0, 1)."
      },
      {
        "question": "†  AdaGrad accumulates",
        "options": [
          "the sum of weights",
          "the loss values",
          "the sum of squared gradients",
          "the batch sizes"
        ],
        "answer": 2,
        "explanation": "It uses s ← s + g²."
      },
      {
        "question": "†  RMSProp was designed to fix",
        "options": [
          "momentum overshooting the minimum on narrow valleys",
          "AdaGrad's learning rate shrinking to zero",
          "the missing bias correction in the first steps",
          "limits on the largest usable batch size"
        ],
        "answer": 1,
        "explanation": "It uses an exponential moving average."
      },
      {
        "question": "Adam combines the ideas of",
        "options": [
          "SGD and PCA",
          "AdaGrad and dropout",
          "Newton and Nesterov",
          "Momentum and RMSProp"
        ],
        "answer": 3,
        "explanation": "It tracks the average of g and of g²."
      },
      {
        "question": "The default β₁ and β₂ in Adam are",
        "options": [
          "0.1 and 0.01",
          "0.9 and 0.999",
          "1 and 2",
          "0.5 and 0.5"
        ],
        "answer": 1,
        "explanation": "Values recommended by Kingma and Ba."
      },
      {
        "question": "†  Nesterov momentum evaluates the gradient at",
        "options": [
          "the starting point",
          "the minimum",
          "a random point",
          "a look-ahead position"
        ],
        "answer": 3,
        "explanation": "It first moves by the velocity."
      },
      {
        "question": "Which optimizer does NOT adapt step size per parameter?",
        "options": [
          "Plain SGD",
          "Adam",
          "RMSProp",
          "AdaGrad"
        ],
        "answer": 0,
        "explanation": "SGD uses one global rate."
      },
      {
        "question": "†  Learning-rate decay is used to",
        "options": [
          "settle near the minimum with less noise",
          "increase the noise so the search explores more",
          "grow the batch size as training goes on",
          "remove momentum once the loss stops changing"
        ],
        "answer": 0,
        "explanation": "Smaller steps late in training help convergence."
      },
      {
        "question": "The small constant δ or ε in these optimizers prevents",
        "options": [
          "overfitting",
          "momentum loss",
          "division by zero",
          "negative weights"
        ],
        "answer": 2,
        "explanation": "It keeps the denominator positive."
      },
      {
        "question": "With momentum α = 0.9, the terminal step is larger than SGD by",
        "options": [
          "0.9 times",
          "2 times",
          "10 times",
          "100 times"
        ],
        "answer": 2,
        "explanation": "1 / (1 − 0.9) = 10."
      },
      {
        "question": "†  The usual final learning rate in linear decay is about",
        "options": [
          "50% of the initial rate",
          "200% of the initial rate",
          "exactly zero",
          "1% of the initial rate"
        ],
        "answer": 3,
        "explanation": "Goodfellow et al. recommend about 1%."
      },
      {
        "question": "On a narrow canyon-shaped loss, plain SGD tends to",
        "options": [
          "go straight to the minimum",
          "zig-zag across the walls",
          "stay still",
          "jump to the saddle"
        ],
        "answer": 1,
        "explanation": "Steep sides dominate the gradient."
      },
      {
        "question": "†  Why does AdaGrad often stop learning too early?",
        "options": [
          "It has no learning rate, so steps are undefined",
          "Its accumulator only grows, so steps shrink",
          "It forgets all past gradients at each step",
          "It uses negative gradients that cancel the steps"
        ],
        "answer": 1,
        "explanation": "s never decreases."
      },
      {
        "question": "Adam needs bias correction because",
        "options": [
          "gradients are negative",
          "the batch is small",
          "m and v start at zero",
          "the loss is flat"
        ],
        "answer": 2,
        "explanation": "Early estimates are biased towards zero."
      },
      {
        "question": "†  Which optimizer suits data with many rare (sparse) features?",
        "options": [
          "AdaGrad",
          "Plain SGD only",
          "Momentum only",
          "Batch gradient descent"
        ],
        "answer": 0,
        "explanation": "It gives larger steps to rare features."
      },
      {
        "question": "†  A typical RMSProp decay rate γ is",
        "options": [
          "0.9",
          "0.01",
          "5",
          "1.5"
        ],
        "answer": 0,
        "explanation": "It sets the memory of the moving average."
      },
      {
        "question": "†  For full-batch (deterministic) convex problems, Nesterov improves the convergence rate from",
        "options": [
          "O(k) to O(1)",
          "O(1/k²) to O(1/k)",
          "O(1/k) to O(1/k²)",
          "exponential to linear"
        ],
        "answer": 2,
        "explanation": "A known theoretical result for exact gradients; it does not carry over to noisy mini-batch gradients."
      },
      {
        "question": "In some vision tasks, Adam may generalise worse than",
        "options": [
          "AdaGrad",
          "well-tuned SGD with momentum",
          "plain batch descent",
          "random search"
        ],
        "answer": 1,
        "explanation": "A known trade-off."
      },
      {
        "question": "†  The condition Σε² < ∞ makes sure that",
        "options": [
          "the step size never changes during training",
          "the loss reaches exactly zero at the end",
          "gradients stay large for all iterations",
          "the noise from mini-batches dies out"
        ],
        "answer": 3,
        "explanation": "It bounds accumulated variance."
      },
      {
        "question": "Start at θ = 1, gradient g = 2 always, ε = 0.1. After 2 plain SGD steps, θ is",
        "options": [
          "0.80",
          "0.40",
          "0.20",
          "0.60"
        ],
        "answer": 3,
        "explanation": "Each step subtracts 0.2."
      },
      {
        "question": "Same setup with momentum α = 0.9 (v starts at 0). After 2 steps, θ is",
        "options": [
          "0.60",
          "0.80",
          "0.42",
          "0.38"
        ],
        "answer": 2,
        "explanation": "v₁ = −0.2, v₂ = −0.38, so θ = 1 − 0.2 − 0.38 = 0.42."
      },
      {
        "question": "Adam's first step with α = 0.1 and gradient g = 2 changes θ by about",
        "options": [
          "0.1",
          "0.2",
          "2",
          "0.001"
        ],
        "answer": 0,
        "explanation": "m̂ / √v̂ = 2 / 2 = 1, times 0.1."
      },
      {
        "question": "Why is Adam's first step about equal to α whatever the gradient size?",
        "options": [
          "m̂ divided by √v̂ equals ±1 on step one",
          "The gradient is ignored on the first step",
          "Bias correction removes the gradient completely",
          "The learning rate is reset to one at step one"
        ],
        "answer": 0,
        "explanation": "m̂ = g and √v̂ = |g|."
      },
      {
        "question": "†  RMSProp with γ = 0.9, s = 0 and g = 2 gives s after one step",
        "options": [
          "0.2",
          "4",
          "3.6",
          "0.4"
        ],
        "answer": 3,
        "explanation": "(1 − 0.9) × 4 = 0.4."
      },
      {
        "question": "†  In AdaGrad, after the first step the accumulator is s = g² = 4. With learning rate 0.1 and g = 2 (the tiny constant ignored), the update size is",
        "options": [
          "0.2",
          "0.1",
          "0.4",
          "0.05"
        ],
        "answer": 1,
        "explanation": "0.1 × 2 / √4 = 0.1 (the accumulator already includes this step's g²)."
      },
      {
        "question": "Momentum can overshoot a minimum because",
        "options": [
          "accumulated velocity carries on past it",
          "the gradient there is always exactly zero",
          "the learning rate becomes zero at that point",
          "the batches used are too small to measure it"
        ],
        "answer": 0,
        "explanation": "Inertia takes time to decelerate."
      },
      {
        "question": "†  Which statement about AdaGrad and RMSProp is correct?",
        "options": [
          "AdaGrad uses an exponential average, so its rates never vanish",
          "RMSProp uses an exponential average, so rates do not vanish",
          "They are identical because both divide by the sum of gradients",
          "RMSProp has no square root, so it cannot adapt step sizes"
        ],
        "answer": 1,
        "explanation": "Decay is the key difference."
      },
      {
        "question": "In Adam with m = 0.2, β₁ = 0.9 at t = 1, the corrected m̂ is",
        "options": [
          "0.2",
          "0.02",
          "20",
          "2"
        ],
        "answer": 3,
        "explanation": "0.2 / (1 − 0.9) = 2."
      },
      {
        "question": "The terminal step size in momentum is",
        "options": [
          "ε‖g‖ × α",
          "ε / (1 − α)‖g‖²",
          "ε‖g‖ / (1 − α)",
          "‖g‖ / ε"
        ],
        "answer": 2,
        "explanation": "Aligned gradients build velocity up to this size."
      }
    ]
  },
  "DL-4": {
    "pre": [
      {
        "question": "Overfitting means the model has",
        "options": [
          "low training error but high test error",
          "high training error and high test error",
          "no weights",
          "no bias"
        ],
        "answer": 0,
        "explanation": "It memorises noise in the training data."
      },
      {
        "question": "Underfitting usually means the model is",
        "options": [
          "too simple for the data",
          "too complex",
          "perfectly fitted",
          "untrained on test data only"
        ],
        "answer": 0,
        "explanation": "It cannot capture the pattern."
      },
      {
        "question": "The purpose of regularization is to",
        "options": [
          "increase training error only",
          "add more layers",
          "remove the loss",
          "reduce generalisation error"
        ],
        "answer": 3,
        "explanation": "It helps the model do well on new data."
      },
      {
        "question": "Dropout works by",
        "options": [
          "deleting part of the dataset before training starts",
          "doubling every weight at the end of each epoch",
          "randomly switching off units during training",
          "stopping training after the very first epoch"
        ],
        "answer": 2,
        "explanation": "It prevents units from depending on each other."
      },
      {
        "question": "Early stopping halts training when",
        "options": [
          "training loss reaches zero",
          "validation loss stops improving",
          "the test set is used",
          "weights are zero"
        ],
        "answer": 1,
        "explanation": "It keeps the best validation point."
      }
    ],
    "post": [
      {
        "question": "Generalisation means performing well on",
        "options": [
          "the training data only",
          "unseen data",
          "random noise",
          "the validation labels only"
        ],
        "answer": 1,
        "explanation": "It is the real goal of learning."
      },
      {
        "question": "The L2 penalty is applied to",
        "options": [
          "the sum of absolute weights",
          "the number of weights",
          "the sum of squared weights",
          "the learning rate"
        ],
        "answer": 2,
        "explanation": "It discourages large weights."
      },
      {
        "question": "†  L1 regularization tends to produce",
        "options": [
          "only large weights",
          "sparse weights",
          "negative weights only",
          "identical weights"
        ],
        "answer": 1,
        "explanation": "Some weights become exactly zero."
      },
      {
        "question": "†  Data augmentation means",
        "options": [
          "creating modified copies of training examples",
          "deleting the noisy examples from the training data",
          "shrinking the model until it fits the data",
          "stopping training as soon as validation loss rises"
        ],
        "answer": 0,
        "explanation": "Flips and crops are common examples."
      },
      {
        "question": "The test set should be used",
        "options": [
          "for tuning the model",
          "for training",
          "only for the final evaluation",
          "at every epoch"
        ],
        "answer": 2,
        "explanation": "Tuning on it would bias the result."
      },
      {
        "question": "A typical sign of overfitting is",
        "options": [
          "training and test error that are exactly equal at every epoch",
          "a test error of zero together with a high training error",
          "a loss curve that stays flat from the very first epoch",
          "a large gap between training and test error"
        ],
        "answer": 3,
        "explanation": "The model fits training data too well."
      },
      {
        "question": "Weight decay shrinks each weight by multiplying it by",
        "options": [
          "(1 + εα)",
          "α²",
          "ε/α",
          "(1 − εα)"
        ],
        "answer": 3,
        "explanation": "This happens before the gradient step."
      },
      {
        "question": "At test time, dropout",
        "options": [
          "still drops half the units",
          "uses one unit",
          "is stricter",
          "uses all units"
        ],
        "answer": 3,
        "explanation": "Scaling keeps the expected activation the same."
      },
      {
        "question": "Model capacity refers to",
        "options": [
          "the range of functions the model can fit",
          "the amount of memory the model needs on the GPU",
          "the number of examples in each mini-batch",
          "the size of the training data set"
        ],
        "answer": 0,
        "explanation": "More capacity allows more complex fits."
      },
      {
        "question": "Bias in the bias–variance sense is",
        "options": [
          "error from noise only",
          "the bias neuron",
          "error from wrong assumptions",
          "the learning rate"
        ],
        "answer": 2,
        "explanation": "High bias leads to underfitting."
      },
      {
        "question": "High variance in a model usually leads to",
        "options": [
          "overfitting",
          "underfitting",
          "zero error",
          "faster training"
        ],
        "answer": 0,
        "explanation": "The model reacts to the quirks of the training set."
      },
      {
        "question": "As model capacity grows, test error typically",
        "options": [
          "falls and then rises (U-shape)",
          "always falls as the model gets larger",
          "always rises as the model gets larger",
          "stays constant whatever the capacity"
        ],
        "answer": 0,
        "explanation": "Bias falls but variance rises."
      },
      {
        "question": "†  L1 regularization matches which prior on weights?",
        "options": [
          "Laplace",
          "Gaussian",
          "Uniform",
          "Poisson"
        ],
        "answer": 0,
        "explanation": "A standard Bayesian interpretation."
      },
      {
        "question": "L2 regularization matches which prior on weights?",
        "options": [
          "Laplace",
          "Gaussian",
          "Uniform",
          "Binomial"
        ],
        "answer": 1,
        "explanation": "Weights are assumed to be small and bell-shaped."
      },
      {
        "question": "In inverted dropout, the kept activations are divided by",
        "options": [
          "2 always",
          "the keep probability p",
          "the batch size",
          "the learning rate"
        ],
        "answer": 1,
        "explanation": "This removes the need to scale at test time."
      },
      {
        "question": "In early stopping, \"patience\" is",
        "options": [
          "the number of epochs after which the learning rate is halved",
          "how many checks without improvement are tolerated",
          "the size of the validation set used for each check",
          "the probability that a unit is dropped in each epoch"
        ],
        "answer": 1,
        "explanation": "It decides when to stop."
      },
      {
        "question": "Standard L2 with Adam is improved by",
        "options": [
          "AdaGrad",
          "plain SGD",
          "AdamW",
          "bigger batches"
        ],
        "answer": 2,
        "explanation": "AdamW decouples the decay from the adaptive step."
      },
      {
        "question": "The most effective cure for overfitting, when possible, is",
        "options": [
          "using fewer epochs only",
          "removing the validation set",
          "collecting more data",
          "using larger weights"
        ],
        "answer": 2,
        "explanation": "More data reduces variance."
      },
      {
        "question": "Dropout can be viewed as",
        "options": [
          "removing the loss term for random examples",
          "a rule that changes the learning rate each epoch",
          "a way of splitting the data into three sets",
          "training an ensemble of thinned networks"
        ],
        "answer": 3,
        "explanation": "Many sub-networks share weights."
      },
      {
        "question": "†  L1 acts as a form of",
        "options": [
          "data augmentation",
          "early stopping",
          "normalisation",
          "automatic feature selection"
        ],
        "answer": 3,
        "explanation": "Unneeded weights are set to zero."
      },
      {
        "question": "With w = 2.0, ε = 0.1, α = 0.5 the L2 decay factor and result are",
        "options": [
          "0.5 and 1.0",
          "0.95 and 1.9",
          "1.05 and 2.1",
          "0.9 and 1.8"
        ],
        "answer": 1,
        "explanation": "1 − 0.1 × 0.5 = 0.95."
      },
      {
        "question": "†  For L1 with α/H = 0.5, an unregularised optimum w* = 0.3 becomes",
        "options": [
          "0.3",
          "−0.2",
          "0.5",
          "0"
        ],
        "answer": 3,
        "explanation": "|w*| is below the threshold, so it is set to zero."
      },
      {
        "question": "†  For L1 with α/H = 0.5, w* = 1.2 becomes",
        "options": [
          "1.2",
          "0",
          "1.7",
          "0.7"
        ],
        "answer": 3,
        "explanation": "Soft-thresholding subtracts 0.5."
      },
      {
        "question": "Inverted dropout with p = 0.5, h = [4, 2, 6, 8] and mask [1, 0, 1, 0] gives",
        "options": [
          "[4, 0, 6, 0]",
          "[2, 0, 3, 0]",
          "[8, 0, 12, 0]",
          "[8, 2, 12, 8]"
        ],
        "answer": 2,
        "explanation": "Kept values are doubled."
      },
      {
        "question": "Validation losses are 0.90, 0.60, 0.50, 0.52, 0.55, 0.60 with patience 2. Which weights are restored?",
        "options": [
          "those from epoch 5",
          "those from epoch 6",
          "those from epoch 1",
          "those from epoch 3"
        ],
        "answer": 3,
        "explanation": "Epoch 3 had the lowest loss, and training stops after epoch 5."
      },
      {
        "question": "Why is plain L2 weaker for weights with large gradients in Adam?",
        "options": [
          "Adam divides the penalty by the root of the squared-gradient average",
          "Adam removes the penalty term from the gradient before every update step",
          "Adam sets the gradients of regularised weights to exactly zero at the start",
          "Adam applies the penalty to the learning rate instead of to the weights"
        ],
        "answer": 0,
        "explanation": "Large history makes the denominator large."
      },
      {
        "question": "In the Hessian view of L2, a direction with eigenvalue λ = α is shrunk by a factor of",
        "options": [
          "0.5",
          "1",
          "0",
          "2"
        ],
        "answer": 0,
        "explanation": "λ / (λ + α) = 0.5."
      },
      {
        "question": "Early stopping after τ steps is similar to L2 with α ≈",
        "options": [
          "ετ",
          "τ²",
          "1 / (ετ)",
          "ε / τ"
        ],
        "answer": 2,
        "explanation": "More steps means weaker regularisation."
      },
      {
        "question": "The Universal Approximation Theorem does NOT guarantee that",
        "options": [
          "a network can represent the function",
          "enough hidden units help",
          "training finds good parameters that generalise",
          "the function is continuous"
        ],
        "answer": 2,
        "explanation": "It is a representation result only."
      },
      {
        "question": "When the parameters are fitted on the training set, the expected test error compared with the expected training error is",
        "options": [
          "always smaller",
          "greater than or equal",
          "always equal",
          "unrelated"
        ],
        "answer": 1,
        "explanation": "The parameters were chosen to fit the training set."
      }
    ]
  },
  "DL-5": {
    "pre": [
      {
        "question": "An autoencoder is trained to",
        "options": [
          "predict class labels",
          "rebuild its own input",
          "sort data",
          "draw graphs"
        ],
        "answer": 1,
        "explanation": "The target is the input itself."
      },
      {
        "question": "The encoder",
        "options": [
          "expands the code to the output",
          "adds labels",
          "removes the bias",
          "compresses the input into a code"
        ],
        "answer": 3,
        "explanation": "The code is the compressed representation."
      },
      {
        "question": "A bottleneck layer is",
        "options": [
          "the output layer",
          "the loss",
          "a narrow middle layer",
          "the optimizer"
        ],
        "answer": 2,
        "explanation": "It forces compression."
      },
      {
        "question": "Does a basic autoencoder need labels?",
        "options": [
          "No",
          "Yes, always",
          "Only for the decoder",
          "Only for the encoder"
        ],
        "answer": 0,
        "explanation": "It is unsupervised or self-supervised."
      },
      {
        "question": "Which samples usually have a HIGH reconstruction error?",
        "options": [
          "Typical training samples",
          "Duplicate samples",
          "All samples",
          "Unusual (anomalous) samples"
        ],
        "answer": 3,
        "explanation": "The model learned only normal patterns."
      }
    ],
    "post": [
      {
        "question": "The decoder maps",
        "options": [
          "the input to labels",
          "the labels to weights",
          "the code back to the input space",
          "the loss to the gradient"
        ],
        "answer": 2,
        "explanation": "It reconstructs the input."
      },
      {
        "question": "The latent space is",
        "options": [
          "the space occupied by the input image",
          "the space of the compressed code",
          "the set of output labels of the data",
          "the whole data set used for training"
        ],
        "answer": 1,
        "explanation": "It is where the code lives."
      },
      {
        "question": "An undercomplete autoencoder has",
        "options": [
          "code size larger than input size",
          "no hidden layer",
          "no decoder",
          "code size smaller than input size"
        ],
        "answer": 3,
        "explanation": "d′ < d."
      },
      {
        "question": "For real-valued inputs, a common reconstruction loss is",
        "options": [
          "cross-entropy only",
          "mean squared error",
          "accuracy",
          "recall"
        ],
        "answer": 1,
        "explanation": "MSE measures squared difference."
      },
      {
        "question": "For inputs between 0 and 1, a common loss is",
        "options": [
          "MSE only",
          "accuracy",
          "F1",
          "cross-entropy"
        ],
        "answer": 3,
        "explanation": "It matches Bernoulli outputs."
      },
      {
        "question": "A denoising autoencoder is given",
        "options": [
          "a larger dataset",
          "labels",
          "a corrupted input",
          "no input"
        ],
        "answer": 2,
        "explanation": "It must rebuild the clean version."
      },
      {
        "question": "†  A variational autoencoder encoder outputs",
        "options": [
          "a mean and a variance",
          "one fixed vector only",
          "a class label",
          "a loss value"
        ],
        "answer": 0,
        "explanation": "It defines a distribution over codes."
      },
      {
        "question": "†  A sparse autoencoder adds a penalty on",
        "options": [
          "the input",
          "the batch size",
          "hidden activations",
          "the optimizer"
        ],
        "answer": 2,
        "explanation": "Most code units should stay near zero."
      },
      {
        "question": "A linear autoencoder with MSE learns the same subspace as",
        "options": [
          "K-Means",
          "PCA",
          "decision trees",
          "logistic regression"
        ],
        "answer": 1,
        "explanation": "A known equivalence."
      },
      {
        "question": "Tied weights mean",
        "options": [
          "the decoder weights are the transpose of the encoder weights",
          "all weights in the network are set to the same constant value",
          "the weights stay fixed at their random starting values during training",
          "the decoder is trained first and the encoder copies its biases"
        ],
        "answer": 0,
        "explanation": "W′ = Wᵀ."
      },
      {
        "question": "An overcomplete autoencoder without constraints risks",
        "options": [
          "being too small to store any information",
          "learning the identity function",
          "needing class labels for every sample",
          "running too slowly at inference time"
        ],
        "answer": 1,
        "explanation": "It can simply copy the input."
      },
      {
        "question": "Masking noise in a denoising autoencoder",
        "options": [
          "adds labels",
          "removes the decoder",
          "doubles the data",
          "sets random inputs to zero"
        ],
        "answer": 3,
        "explanation": "A common corruption type."
      },
      {
        "question": "†  The reparameterisation trick writes z as",
        "options": [
          "μ + σ ⊙ ε with ε from N(0, 1)",
          "μ × σ, the product of mean and spread",
          "ε only, drawn directly from the prior",
          "σ − μ, scaled by the batch size"
        ],
        "answer": 0,
        "explanation": "Randomness is moved into ε."
      },
      {
        "question": "†  The KL term in a VAE pulls the posterior towards",
        "options": [
          "a uniform distribution",
          "the input",
          "zero loss",
          "N(0, I)"
        ],
        "answer": 3,
        "explanation": "It keeps the latent space smooth."
      },
      {
        "question": "†  Which autoencoder type can generate new data?",
        "options": [
          "Plain undercomplete",
          "Variational",
          "Sparse",
          "Tied-weight only"
        ],
        "answer": 1,
        "explanation": "Sampling z and decoding gives new samples."
      },
      {
        "question": "†  The L1 sparsity penalty on the code is written as",
        "options": [
          "λ times the sum of absolute activations",
          "λ times the sum of the squared activations",
          "λ times the product of all the activations",
          "λ divided by the sum of the activations"
        ],
        "answer": 0,
        "explanation": "Ω(h) = λ Σ |hᵢ|."
      },
      {
        "question": "Autoencoders detect anomalies by",
        "options": [
          "counting the layers that fail to activate",
          "using class labels to separate the samples",
          "using dropout at the output layer only",
          "looking for high reconstruction error"
        ],
        "answer": 3,
        "explanation": "Unusual data are rebuilt poorly."
      },
      {
        "question": "Semantic hashing uses autoencoders to produce",
        "options": [
          "short binary codes for fast search",
          "image labels for supervised classification",
          "larger images generated from the compressed codes",
          "class weights for imbalanced data"
        ],
        "answer": 0,
        "explanation": "Similar items get nearby codes."
      },
      {
        "question": "Layer-by-layer pre-training was historically used to",
        "options": [
          "create class labels for the samples",
          "remove the decoder after training",
          "make deep autoencoders trainable",
          "shrink the data set before training"
        ],
        "answer": 2,
        "explanation": "It helped with poor local minima."
      },
      {
        "question": "†  VAE reconstructions are often slightly blurry because",
        "options": [
          "the input images are blurry to begin with",
          "the decoder has no weights to sharpen detail",
          "the loss averages over possible outputs",
          "the code is far too large for the image"
        ],
        "answer": 2,
        "explanation": "Mean-squared-style averaging smooths detail."
      },
      {
        "question": "Compressing a 784-pixel image into a 32-number code gives a compression factor of",
        "options": [
          "32",
          "784",
          "2.45",
          "24.5"
        ],
        "answer": 3,
        "explanation": "784 / 32 = 24.5."
      },
      {
        "question": "For x = [0.8, 0.2] and r = [0.7, 0.3], the squared error is",
        "options": [
          "0.02",
          "0.2",
          "0.1",
          "0.01"
        ],
        "answer": 0,
        "explanation": "0.1² + 0.1² = 0.02."
      },
      {
        "question": "†  For a VAE with μ = 0 and σ = 1, the term ½(1 + log σ² − μ² − σ²) equals",
        "options": [
          "1",
          "0",
          "−1",
          "0.5"
        ],
        "answer": 1,
        "explanation": "1 + 0 − 0 − 1 = 0, so the KL is 0."
      },
      {
        "question": "†  For μ = 1 and σ = 1 in one latent dimension, ½(1 + log σ² − μ² − σ²) equals",
        "options": [
          "0.5",
          "−0.5",
          "0",
          "−1"
        ],
        "answer": 1,
        "explanation": "½(1 + 0 − 1 − 1) = −0.5, so KL = 0.5."
      },
      {
        "question": "†  Why is the reparameterisation trick needed?",
        "options": [
          "It speeds up the decoder by skipping its last layer",
          "It adds labels so that each class has its own code",
          "It lets gradients flow through the sampling step",
          "It removes the KL term from the training loss"
        ],
        "answer": 2,
        "explanation": "Direct sampling blocks backpropagation."
      },
      {
        "question": "A trained denoising autoencoder's vector g(f(x)) − x points towards",
        "options": [
          "the origin, where all inputs are zero",
          "random directions that change at every step",
          "regions of higher data density",
          "regions where the data density is lowest"
        ],
        "answer": 2,
        "explanation": "It estimates the score of the data distribution."
      },
      {
        "question": "Why can a denoising autoencoder not learn the identity map?",
        "options": [
          "The input is corrupted but the target is clean",
          "It has no encoder, so nothing can be copied across",
          "It uses labels, which stop the network copying its input",
          "It has fewer layers than a standard autoencoder"
        ],
        "answer": 0,
        "explanation": "Copying the noisy input would not give the clean target."
      },
      {
        "question": "†  The ELBO of a VAE equals",
        "options": [
          "the reconstruction term plus the KL divergence",
          "reconstruction term minus KL divergence",
          "the KL divergence alone, with no reconstruction",
          "the loss multiplied by the class labels"
        ],
        "answer": 1,
        "explanation": "A lower bound on the log-likelihood."
      },
      {
        "question": "†  The L1 penalty on the code corresponds to",
        "options": [
          "a Gaussian prior on the latent variables",
          "a uniform prior on the latent variables",
          "no prior, because the penalty is only a heuristic",
          "a Laplace prior on the latent variables"
        ],
        "answer": 3,
        "explanation": "−log of a Laplace density gives λ|h|."
      },
      {
        "question": "†  Why is a VAE's latent space smooth and usable for generation?",
        "options": [
          "The decoder is removed, so every code decodes to the same output",
          "Labels are used to place each class in a separate region of the space",
          "The KL term pushes codes towards a standard Gaussian",
          "The code is forced to be binary, so nearby codes are identical"
        ],
        "answer": 2,
        "explanation": "Nearby codes decode to similar outputs."
      }
    ]
  },
  "DL-6": {
    "pre": [
      {
        "question": "CNNs are mainly designed for",
        "options": [
          "tabular text data with many columns",
          "sound labels without any structure",
          "grid-like data such as images",
          "random numbers drawn from a distribution"
        ],
        "answer": 2,
        "explanation": "They exploit spatial structure."
      },
      {
        "question": "In a CNN, a convolution layer uses",
        "options": [
          "one huge weight matrix",
          "no weights",
          "only pooling",
          "small filters (kernels)"
        ],
        "answer": 3,
        "explanation": "Kernels slide over the input."
      },
      {
        "question": "Pooling",
        "options": [
          "adds labels",
          "reduces the size of feature maps",
          "increases the image size",
          "removes filters"
        ],
        "answer": 1,
        "explanation": "It summarises small areas."
      },
      {
        "question": "A feature map is",
        "options": [
          "the output grid produced by one filter",
          "the original input image before any filtering",
          "a plot of the loss against the epoch number",
          "the list of class labels used for training"
        ],
        "answer": 0,
        "explanation": "It shows where a pattern appears."
      },
      {
        "question": "Early CNN layers mostly detect",
        "options": [
          "whole faces",
          "text sentences",
          "edges and colour blobs",
          "class names"
        ],
        "answer": 2,
        "explanation": "Simple patterns come first."
      }
    ],
    "post": [
      {
        "question": "Parameter sharing means",
        "options": [
          "each pixel has its own weights",
          "the same kernel is used at every position",
          "no weights are stored",
          "weights are random"
        ],
        "answer": 1,
        "explanation": "It saves parameters."
      },
      {
        "question": "Max pooling keeps",
        "options": [
          "the average of all values in each window",
          "the smallest value found in each window",
          "the largest value in each window",
          "a randomly chosen value from each window"
        ],
        "answer": 2,
        "explanation": "It records the strongest response."
      },
      {
        "question": "Stride is",
        "options": [
          "the step the kernel moves each time",
          "the width and height of the kernel itself",
          "the value used to fill the padded border",
          "the number of classes the network predicts"
        ],
        "answer": 0,
        "explanation": "A larger stride gives a smaller output."
      },
      {
        "question": "†  \"Same\" padding",
        "options": [
          "keeps the output size equal to the input size",
          "removes the border pixels so the output is smaller",
          "doubles the output size by adding extra rows and columns of zeros",
          "shrinks the output by exactly the kernel size every time"
        ],
        "answer": 0,
        "explanation": "Zeros are added around the border."
      },
      {
        "question": "ReLU in a CNN",
        "options": [
          "adds random noise to every value",
          "sets negative values to zero",
          "flips the image left to right",
          "resizes the map to a fixed size"
        ],
        "answer": 1,
        "explanation": "It is the detector stage."
      },
      {
        "question": "Deep CNN layers tend to detect",
        "options": [
          "object parts and whole objects",
          "only edges and simple colour blobs",
          "only the colours present in the image",
          "nothing, because deep layers are not trainable"
        ],
        "answer": 0,
        "explanation": "Features become more abstract with depth."
      },
      {
        "question": "The number of feature maps from a layer equals",
        "options": [
          "the number of pixels",
          "the number of classes",
          "the kernel size",
          "the number of filters"
        ],
        "answer": 3,
        "explanation": "One map per filter."
      },
      {
        "question": "The receptive field of a unit is",
        "options": [
          "the number of kernels used in the layer",
          "the loss measured on the validation data",
          "the number of images in each batch",
          "the input region that influences it"
        ],
        "answer": 3,
        "explanation": "It grows with depth."
      },
      {
        "question": "Translation equivariance means",
        "options": [
          "the output never changes when the input moves",
          "the kernel moves randomly across the image",
          "shifting the input shifts the feature map",
          "images are flipped before they are filtered"
        ],
        "answer": 2,
        "explanation": "It follows from weight sharing."
      },
      {
        "question": "First-layer filters of trained CNNs often look like",
        "options": [
          "random noise patterns with no structure",
          "oriented edge detectors (Gabor-like)",
          "complete objects such as faces and wheels",
          "text fragments and whole words"
        ],
        "answer": 1,
        "explanation": "They resemble cells in the visual cortex V1."
      },
      {
        "question": "†  For W = 5, K = 3, P = 1, s = 1 the output width is",
        "options": [
          "3",
          "7",
          "5",
          "4"
        ],
        "answer": 2,
        "explanation": "(5 − 3 + 2)/1 + 1 = 5."
      },
      {
        "question": "†  For W = 5, K = 3, P = 1, s = 2 the output width is",
        "options": [
          "5",
          "2",
          "3",
          "4"
        ],
        "answer": 2,
        "explanation": "(5 − 3 + 2)/2 + 1 = 3."
      },
      {
        "question": "†  A valid convolution with W = 28 and K = 5 gives a width of",
        "options": [
          "28",
          "24",
          "23",
          "33"
        ],
        "answer": 1,
        "explanation": "28 − 5 + 1 = 24."
      },
      {
        "question": "Pooling provides",
        "options": [
          "exact position information",
          "local translation invariance",
          "more parameters",
          "colour"
        ],
        "answer": 1,
        "explanation": "Small shifts do not change the pooled value."
      },
      {
        "question": "†  A deconvnet uses \"switches\" to",
        "options": [
          "change the class labels of the activations being displayed",
          "add noise so the reconstruction looks less blurred",
          "train the filters faster by skipping the pooling layers",
          "place values back at the original max positions"
        ],
        "answer": 3,
        "explanation": "Max pooling is not invertible on its own."
      },
      {
        "question": "†  Occlusion sensitivity analysis",
        "options": [
          "covers parts of the image and watches the class score",
          "deletes filters one at a time and watches the training loss",
          "trains a new set of filters on the blocked images only",
          "changes the class labels of covered images and retrains the network"
        ],
        "answer": 0,
        "explanation": "A big drop shows an important region."
      },
      {
        "question": "†  Activation maximisation",
        "options": [
          "removes a unit from the layer to test its effect",
          "changes the kernel size until the map improves",
          "resizes the feature map to the input size",
          "optimises an image to strongly excite a unit"
        ],
        "answer": 3,
        "explanation": "It shows what the unit looks for."
      },
      {
        "question": "†  Grad-CAM builds its heat map by",
        "options": [
          "ranking the input pixels by colour intensity and keeping the brightest ones",
          "removing one filter at a time and measuring the drop in accuracy",
          "adding noise to the image several times and averaging the resulting class scores",
          "weighting the last conv feature maps by the average gradient of the class score"
        ],
        "answer": 3,
        "explanation": "It shows which regions of the image mattered for the chosen class."
      },
      {
        "question": "Compared with a fully connected layer on images, a CNN layer has",
        "options": [
          "far fewer parameters",
          "far more parameters",
          "no weights",
          "no bias"
        ],
        "answer": 0,
        "explanation": "Sparse connections and shared kernels."
      },
      {
        "question": "In AlexNet, feature maps showed aliasing caused by",
        "options": [
          "having far too many output classes for the data",
          "using no ReLU after the first convolution",
          "an 11×11 first filter with stride 4",
          "a batch size that was too large for the GPU"
        ],
        "answer": 2,
        "explanation": "Using 7×7 with stride 2 fixed it."
      },
      {
        "question": "A 4×4 image has every row 0 0 1 1. With kernel [[−1, 1], [−1, 1]], stride 1, the value at the vertical edge position is",
        "options": [
          "2",
          "1",
          "0",
          "−2"
        ],
        "answer": 0,
        "explanation": "−0 + 1 − 0 + 1 = 2."
      },
      {
        "question": "For the same example, the feature map size is",
        "options": [
          "4 × 4",
          "3 × 3",
          "2 × 2",
          "5 × 5"
        ],
        "answer": 1,
        "explanation": "(4 − 2)/1 + 1 = 3."
      },
      {
        "question": "After ReLU and 2×2 max pooling with stride 1 on the 3×3 map (rows 0 2 0), the result is",
        "options": [
          "a 2×2 map of 2s",
          "a 3×3 map of 2s",
          "a 1×1 map of 0",
          "a 2×2 map of 0s"
        ],
        "answer": 0,
        "explanation": "Every window contains the value 2."
      },
      {
        "question": "How many parameters does a 3×3 convolution with 3 input and 16 output channels have, with biases?",
        "options": [
          "432",
          "144",
          "48",
          "448"
        ],
        "answer": 3,
        "explanation": "3 × 3 × 3 × 16 + 16 = 448."
      },
      {
        "question": "Deep learning libraries usually compute",
        "options": [
          "cross-correlation (no kernel flip)",
          "true convolution with flipping",
          "a Fourier transform",
          "a convolution with random flips"
        ],
        "answer": 0,
        "explanation": "They still call it convolution."
      },
      {
        "question": "A polysemantic neuron is one that",
        "options": [
          "has no weights, so it only copies its input",
          "responds to several unrelated concepts",
          "never fires, so it can be removed safely",
          "detects only edges, whatever the image shows"
        ],
        "answer": 1,
        "explanation": "It makes single-neuron explanations misleading."
      },
      {
        "question": "†  Which helps make activation-maximisation images readable?",
        "options": [
          "Adding larger random noise to every pixel in the image",
          "Jitter, smoothing and Fourier decorrelation",
          "Removing every regulariser so the optimiser is free",
          "Using a single pixel as the whole image"
        ],
        "answer": 1,
        "explanation": "They suppress high-frequency artefacts."
      },
      {
        "question": "†  For K = 5, stride 1, which padding keeps the width unchanged?",
        "options": [
          "P = 1",
          "P = 5",
          "P = 0",
          "P = 2"
        ],
        "answer": 3,
        "explanation": "P = (K − 1)/2 = 2."
      },
      {
        "question": "†  A \"full\" convolution with W = 5 and K = 3 gives width",
        "options": [
          "5",
          "3",
          "7",
          "9"
        ],
        "answer": 2,
        "explanation": "W + K − 1 = 7."
      },
      {
        "question": "†  Diversity terms based on the Gram matrix are used to",
        "options": [
          "speed up the optimisation by sharing the gradient across steps",
          "remove channels that carry little information",
          "avoid showing only one facet of a feature",
          "add class labels to the optimised images"
        ],
        "answer": 2,
        "explanation": "They penalise similar optimised images."
      }
    ]
  },
  "DL-7": {
    "pre": [
      {
        "question": "Image classification means",
        "options": [
          "cutting an image",
          "assigning one label to an image",
          "drawing a boundary box only",
          "colouring an image"
        ],
        "answer": 1,
        "explanation": "The output is a class from a fixed list."
      },
      {
        "question": "Softmax converts raw scores into",
        "options": [
          "pixel values rescaled to the range 0 to 255",
          "probabilities that add up to 1",
          "random numbers drawn from a Gaussian",
          "filters that are applied to the image"
        ],
        "answer": 1,
        "explanation": "Each class gets a probability."
      },
      {
        "question": "A typical CNN block order is",
        "options": [
          "pooling, softmax, convolution",
          "softmax, ReLU, convolution",
          "ReLU only",
          "convolution, ReLU, pooling"
        ],
        "answer": 3,
        "explanation": "Features are extracted then summarised."
      },
      {
        "question": "Top-1 error is the share of images where",
        "options": [
          "the single best guess is wrong",
          "the label is in the top five",
          "the image is blurred",
          "the model is slow"
        ],
        "answer": 0,
        "explanation": "It uses only the highest-probability class."
      },
      {
        "question": "†  Dropout is used to",
        "options": [
          "increase image size",
          "add labels",
          "reduce overfitting",
          "speed up pooling"
        ],
        "answer": 2,
        "explanation": "Random units are switched off in training."
      }
    ],
    "post": [
      {
        "question": "Cross-entropy loss is normally used together with",
        "options": [
          "a binary step",
          "the identity",
          "softmax",
          "max pooling"
        ],
        "answer": 2,
        "explanation": "They form the standard classifier output."
      },
      {
        "question": "Fully connected layers in a classifier CNN are placed",
        "options": [
          "at the very start only",
          "between every pixel",
          "nowhere",
          "at the end"
        ],
        "answer": 3,
        "explanation": "They combine features into class scores."
      },
      {
        "question": "AlexNet won the ImageNet challenge in",
        "options": [
          "2012",
          "1998",
          "2020",
          "1989"
        ],
        "answer": 0,
        "explanation": "It re-started the deep learning wave in vision."
      },
      {
        "question": "VGG networks mainly use",
        "options": [
          "11×11 filters only",
          "3×3 convolution filters",
          "1×1 filters only",
          "no filters"
        ],
        "answer": 1,
        "explanation": "Stacks of small filters."
      },
      {
        "question": "The argmax step",
        "options": [
          "adds random noise to the probabilities for testing",
          "counts how many classes the data set contains",
          "normalises the input image before the first layer",
          "picks the class with the highest probability"
        ],
        "answer": 3,
        "explanation": "It produces the predicted label."
      },
      {
        "question": "The diagonal of a confusion matrix shows",
        "options": [
          "wrong predictions",
          "the learning rate",
          "correct predictions",
          "the weights"
        ],
        "answer": 2,
        "explanation": "Row and column match."
      },
      {
        "question": "†  A data augmentation example is",
        "options": [
          "removing labels",
          "adding more layers",
          "lowering the batch size",
          "random cropping and flipping"
        ],
        "answer": 3,
        "explanation": "It creates varied copies of images."
      },
      {
        "question": "An advantage of ReLU in CNNs is",
        "options": [
          "outputs that are bounded between 0 and 1",
          "faster training without saturation",
          "a network that needs no weights to be stored",
          "negative outputs that centre the activations"
        ],
        "answer": 1,
        "explanation": "Its slope is 1 for positive inputs."
      },
      {
        "question": "†  Top-5 accuracy counts a prediction correct if",
        "options": [
          "the true label is among the five best guesses",
          "the true label is exactly the fifth best guess",
          "five images of the same class are all classified right",
          "five filters fire strongly on that image"
        ],
        "answer": 0,
        "explanation": "It is a standard ImageNet metric."
      },
      {
        "question": "†  Transfer learning means",
        "options": [
          "reusing a pretrained network's features on a new task",
          "training a network from random weights on one task only",
          "removing all layers except the output layer",
          "using no training data, only the test set"
        ],
        "answer": 0,
        "explanation": "It works well with small datasets."
      },
      {
        "question": "For logits [2.0, 1.0, 0.1], the highest softmax probability is about",
        "options": [
          "0.659",
          "0.5",
          "0.9",
          "0.333"
        ],
        "answer": 0,
        "explanation": "e² / (e² + e¹ + e⁰·¹) ≈ 0.659."
      },
      {
        "question": "If the true class has probability 0.659, the cross-entropy loss is about",
        "options": [
          "0.659",
          "1.0",
          "0.341",
          "0.417"
        ],
        "answer": 3,
        "explanation": "−ln(0.659) ≈ 0.417."
      },
      {
        "question": "Three stacked 3×3 filters use about how much fewer weights than one 7×7 filter?",
        "options": [
          "45% fewer",
          "81% fewer",
          "the same",
          "10% more"
        ],
        "answer": 0,
        "explanation": "27C² compared with 49C²."
      },
      {
        "question": "Two stacked 3×3 convolutions have an effective receptive field of",
        "options": [
          "6×6",
          "5×5",
          "9×9",
          "3×3"
        ],
        "answer": 1,
        "explanation": "Each extra layer adds 2 pixels."
      },
      {
        "question": "Weight decay in a CNN is",
        "options": [
          "a dropout rule",
          "an L2 penalty on weights",
          "a pooling rule",
          "a data split"
        ],
        "answer": 1,
        "explanation": "It prevents very large weights."
      },
      {
        "question": "A 224×224 map after 2×2 max pooling with stride 2 becomes",
        "options": [
          "56×56",
          "224×224",
          "112×112",
          "100×100"
        ],
        "answer": 2,
        "explanation": "Stride 2 halves each dimension."
      },
      {
        "question": "AlexNet has roughly how many parameters?",
        "options": [
          "60 thousand",
          "6 billion",
          "60 million",
          "600"
        ],
        "answer": 2,
        "explanation": "A well-known figure from the 2012 paper."
      },
      {
        "question": "A main cause of overfitting in large CNNs is",
        "options": [
          "using too few convolution layers for the images",
          "the absence of a softmax output layer",
          "training only on images that are very small",
          "many parameters compared with the data"
        ],
        "answer": 3,
        "explanation": "The model can memorise the training set."
      },
      {
        "question": "Per-class metrics are especially needed when",
        "options": [
          "all classes are equal",
          "the classes are imbalanced",
          "the image is large",
          "there is one class"
        ],
        "answer": 1,
        "explanation": "Overall accuracy can hide poor minority-class results."
      },
      {
        "question": "Global average pooling lets a CNN",
        "options": [
          "skip convolution",
          "remove softmax",
          "accept different input sizes",
          "train without labels"
        ],
        "answer": 2,
        "explanation": "It collapses each map to one number."
      },
      {
        "question": "For true-class probability 0.242, the cross-entropy loss is about",
        "options": [
          "0.24",
          "0.76",
          "2.42",
          "1.42"
        ],
        "answer": 3,
        "explanation": "−ln(0.242) ≈ 1.419."
      },
      {
        "question": "For equal logits [0, 0, 0] and 3 classes, the loss for any true class is about",
        "options": [
          "1.10",
          "0.33",
          "3.0",
          "0"
        ],
        "answer": 0,
        "explanation": "−ln(1/3) = 1.0986."
      },
      {
        "question": "†  In transfer learning with VGG, features are often taken from",
        "options": [
          "the input image",
          "the softmax output",
          "the penultimate 4096-number layer",
          "the first pooling only"
        ],
        "answer": 2,
        "explanation": "They are rich generic descriptors."
      },
      {
        "question": "The batch loss in classification is",
        "options": [
          "the sum of the predicted probabilities over all classes",
          "the largest logit produced for each image in the batch",
          "the total number of images that the model classified incorrectly",
          "the average negative log probability of the true classes"
        ],
        "answer": 3,
        "explanation": "J = −(1/N) Σ log p(true)."
      },
      {
        "question": "Why is accuracy alone misleading on an imbalanced test set?",
        "options": [
          "A model can score high by predicting the majority class",
          "Accuracy cannot be computed when one class has fewer images",
          "Accuracy ignores the true labels and only counts predictions",
          "Accuracy needs a softmax layer, which imbalanced data lacks"
        ],
        "answer": 0,
        "explanation": "Minority errors count for little."
      },
      {
        "question": "Why are sigmoid and tanh slower than ReLU in deep CNNs?",
        "options": [
          "They have no derivative",
          "They need labels",
          "They are linear",
          "They saturate and shrink gradients"
        ],
        "answer": 3,
        "explanation": "Small slopes slow learning."
      },
      {
        "question": "Which update includes both momentum and weight decay?",
        "options": [
          "v ← μv − γεw − ε·gradient, then w ← w + v",
          "w ← w − ε·gradient, with no velocity and no decay term",
          "v ← gradient, then w ← w − v, so past steps are ignored",
          "w ← (1 − γ)w + v, where v is the current gradient only"
        ],
        "answer": 0,
        "explanation": "It is the AlexNet and VGG training rule."
      },
      {
        "question": "Which is a limitation of standard CNNs?",
        "options": [
          "They cannot use labels",
          "They cannot use GPUs",
          "They need grid-structured inputs",
          "They cannot learn edges"
        ],
        "answer": 2,
        "explanation": "Graphs and point clouds need other designs."
      },
      {
        "question": "If the true class has probability 1, the cross-entropy loss is",
        "options": [
          "1",
          "0",
          "infinity",
          "0.5"
        ],
        "answer": 1,
        "explanation": "−ln(1) = 0."
      },
      {
        "question": "In the pipeline 7×7×512 → flatten, the vector length is",
        "options": [
          "3,584",
          "25,088",
          "512",
          "49"
        ],
        "answer": 1,
        "explanation": "7 × 7 × 512 = 25,088."
      }
    ]
  },
  "DL-8": {
    "pre": [
      {
        "question": "A skip (shortcut) connection",
        "options": [
          "adds the block input to its output",
          "removes layers from the network at test time",
          "doubles the number of labels per image",
          "stops training when the loss is small"
        ],
        "answer": 0,
        "explanation": "It lets the signal bypass layers."
      },
      {
        "question": "ResNet was designed to solve",
        "options": [
          "the difficulty of training very deep networks",
          "the lack of labelled data in small image datasets",
          "the problem of images having different sizes",
          "the slow speed of loading images from disk"
        ],
        "answer": 0,
        "explanation": "Very deep plain nets degrade."
      },
      {
        "question": "An Inception module",
        "options": [
          "uses a single filter size for the whole network",
          "runs filters of different sizes in parallel",
          "contains no convolution and only applies pooling",
          "removes the pooling layers from the network"
        ],
        "answer": 1,
        "explanation": "It captures several scales at once."
      },
      {
        "question": "A 1×1 convolution is mainly used to",
        "options": [
          "enlarge the image before filtering",
          "add class labels to each pixel",
          "flip the features along the channel axis",
          "change the number of channels"
        ],
        "answer": 3,
        "explanation": "It mixes channels cheaply."
      },
      {
        "question": "Inception-ResNet combines",
        "options": [
          "LSTM cells and gated recurrent connections together",
          "PCA and K-Means clustering for feature selection",
          "Inception modules and residual connections",
          "support vector machines and decision trees"
        ],
        "answer": 2,
        "explanation": "It is a hybrid design."
      }
    ],
    "post": [
      {
        "question": "A residual block computes",
        "options": [
          "y = F(x) × x",
          "y = F(x) + x",
          "y = x − F(x)",
          "y = x²"
        ],
        "answer": 1,
        "explanation": "The block adds its input back."
      },
      {
        "question": "In an Inception module, the branches are joined by",
        "options": [
          "concatenation along the channel axis",
          "subtraction of one branch from the others",
          "element-wise division by the largest branch",
          "sorting the branches by their output size"
        ],
        "answer": 0,
        "explanation": "Channel concatenation merges them."
      },
      {
        "question": "GoogLeNet (Inception-v1) has about",
        "options": [
          "2 layers",
          "500 layers",
          "22 layers",
          "1000 layers"
        ],
        "answer": 2,
        "explanation": "A 22-layer design with auxiliary classifiers."
      },
      {
        "question": "An identity shortcut adds",
        "options": [
          "millions of parameters",
          "a softmax",
          "a new dataset",
          "no extra parameters"
        ],
        "answer": 3,
        "explanation": "It is just an addition."
      },
      {
        "question": "The degradation problem means",
        "options": [
          "the images are degraded by compression before training starts",
          "labels are lost when the batch size is increased too far",
          "the GPU slows down as the number of layers increases",
          "deeper plain networks can have higher training error"
        ],
        "answer": 3,
        "explanation": "It is not overfitting."
      },
      {
        "question": "Auxiliary classifiers in GoogLeNet help",
        "options": [
          "print intermediate results for the user",
          "remove the ReLU from the deepest layers",
          "add more training data automatically",
          "gradients reach the middle layers"
        ],
        "answer": 3,
        "explanation": "They are used only in training."
      },
      {
        "question": "Global average pooling is placed",
        "options": [
          "at the input, before the first convolution",
          "near the end before the classifier",
          "inside the stem only, and nowhere else",
          "after the labels have been compared with the output"
        ],
        "answer": 1,
        "explanation": "It collapses the final maps."
      },
      {
        "question": "After the residual addition, Inception-ResNet applies",
        "options": [
          "ReLU",
          "softmax",
          "dropout only",
          "nothing"
        ],
        "answer": 0,
        "explanation": "y = ReLU(x + F(x))."
      },
      {
        "question": "Inception-ResNet-v2 has a cost similar to",
        "options": [
          "Inception-v1",
          "LeNet",
          "Inception-v4",
          "AlexNet"
        ],
        "answer": 2,
        "explanation": "Designed to match v4's computation."
      },
      {
        "question": "The residual scaling factor γ is typically between",
        "options": [
          "5 and 10",
          "1 and 2",
          "0.1 and 0.3",
          "100 and 200"
        ],
        "answer": 2,
        "explanation": "It shrinks the residual branch."
      },
      {
        "question": "Why is a 1×1 convolution placed before a 3×3 or 5×5 convolution?",
        "options": [
          "To enlarge the image before the larger filters",
          "To add noise that regularises the network",
          "To remove the ReLU from the branch",
          "To cut the number of channels and the cost"
        ],
        "answer": 3,
        "explanation": "A bottleneck reduces computation."
      },
      {
        "question": "The gradient through a residual block contains",
        "options": [
          "∂F/∂x + I",
          "∂F/∂x only",
          "zero",
          "I only for deep layers"
        ],
        "answer": 0,
        "explanation": "The identity term gives a direct path."
      },
      {
        "question": "A projection shortcut is needed when",
        "options": [
          "input and output dimensions differ",
          "the network is shallow with few layers",
          "the batch is too small to normalise",
          "there is no ReLU after the addition"
        ],
        "answer": 0,
        "explanation": "A 1×1 convolution matches sizes."
      },
      {
        "question": "Batch normalisation is omitted on the summation nodes because",
        "options": [
          "it is illegal",
          "of GPU memory limits",
          "it causes overfitting",
          "it removes the skip"
        ],
        "answer": 1,
        "explanation": "Wide maps are costly to normalise."
      },
      {
        "question": "The final 1×1 linear convolution in an Inception-ResNet block",
        "options": [
          "adds a ReLU before the addition takes place",
          "pools the map to half of its width and height",
          "expands channels to match the shortcut",
          "removes channels that the shortcut does not need"
        ],
        "answer": 2,
        "explanation": "It enables element-wise addition."
      },
      {
        "question": "A ResNet bottleneck block has the layers",
        "options": [
          "3×3, 3×3, 3×3",
          "1×1, 3×3, 1×1",
          "5×5, 1×1, 5×5",
          "7×7 only"
        ],
        "answer": 1,
        "explanation": "Reduce, filter, restore."
      },
      {
        "question": "Which optimizer was used to train Inception-ResNet in the paper?",
        "options": [
          "RMSProp",
          "Plain batch gradient descent",
          "AdaGrad",
          "Newton's method"
        ],
        "answer": 0,
        "explanation": "With decay 0.9 and ε = 1.0."
      },
      {
        "question": "The degradation problem is not overfitting because",
        "options": [
          "test error is lower",
          "the data is small",
          "there is no loss",
          "training error is also higher"
        ],
        "answer": 3,
        "explanation": "Overfitting would show low training error."
      },
      {
        "question": "Inception-ResNet-B blocks use filters of size",
        "options": [
          "11×11",
          "2×2",
          "1×7 and 7×1",
          "9×9"
        ],
        "answer": 2,
        "explanation": "Factorised asymmetric convolutions."
      },
      {
        "question": "A four-model ensemble reached what top-5 error on the ILSVRC test set?",
        "options": [
          "10.5%",
          "3.08%",
          "20.1%",
          "0.5%"
        ],
        "answer": 1,
        "explanation": "The paper's headline result."
      },
      {
        "question": "A plain 3×3 convolution from 256 to 256 channels has 589,824 weights. The bottleneck version (1×1 to 64, 3×3, 1×1 back to 256) has about",
        "options": [
          "147,456",
          "16,384",
          "69,632",
          "589,824"
        ],
        "answer": 2,
        "explanation": "16,384 + 36,864 + 16,384."
      },
      {
        "question": "The bottleneck in the previous question is about how many times cheaper?",
        "options": [
          "2",
          "20",
          "1",
          "8.5"
        ],
        "answer": 3,
        "explanation": "589,824 / 69,632 ≈ 8.5."
      },
      {
        "question": "A plain stack with gradient factor 0.5 per layer over 20 layers leaves about",
        "options": [
          "0.5",
          "0.01",
          "10",
          "0.000001"
        ],
        "answer": 3,
        "explanation": "0.5²⁰ ≈ 9.5 × 10⁻⁷."
      },
      {
        "question": "A residual stack with F′ ≈ 0.01 per layer over 20 layers leaves about",
        "options": [
          "0.0000001",
          "1.22",
          "0.2",
          "20"
        ],
        "answer": 1,
        "explanation": "(1.01)²⁰ ≈ 1.22."
      },
      {
        "question": "With x = 1.0, F(x) = 4.0 and γ = 0.2, the output y = ReLU(x + γF(x)) is",
        "options": [
          "5.0",
          "1.8",
          "0.8",
          "4.2"
        ],
        "answer": 1,
        "explanation": "1.0 + 0.2 × 4.0 = 1.8."
      },
      {
        "question": "Why was residual scaling introduced?",
        "options": [
          "Narrow blocks overfitted the training data",
          "The training data was missing for wide blocks",
          "ReLU was removed from the Inception branches",
          "Very wide blocks died early in training"
        ],
        "answer": 3,
        "explanation": "Scaling kept activations from collapsing."
      },
      {
        "question": "He et al.'s argument about identity mappings says",
        "options": [
          "a deeper net could copy a shallower one, yet SGD fails to find it",
          "deeper nets always overfit, so extra layers can never lower training error",
          "identity mappings need labelled examples of the same size to be learned",
          "a shallow network cannot be extended, so depth must be fixed in advance"
        ],
        "answer": 0,
        "explanation": "This motivated learning the residual."
      },
      {
        "question": "What was the problem with naive Inception modules?",
        "options": [
          "It had no convolution layers, so it could not learn",
          "It used no ReLU, so the network stayed linear throughout",
          "Pooling keeps depth, so channels and cost explode",
          "It used only 1×1 filters, so no spatial pattern was seen"
        ],
        "answer": 2,
        "explanation": "Dimension reduction was added."
      },
      {
        "question": "ResNet layer responses were smaller than plain nets, which suggests",
        "options": [
          "many blocks are unused and can be removed",
          "most weights in the network are exactly zero",
          "each block makes a small correction",
          "the network is not learning in later blocks"
        ],
        "answer": 2,
        "explanation": "Residual branches are small perturbations."
      },
      {
        "question": "Which statement is TRUE?",
        "options": [
          "Inception-ResNet-v1 has a cost similar to Inception-v3",
          "Inception-ResNet-v1 has a cost similar to Inception-v4",
          "Inception-ResNet uses concatenation after the sum",
          "Inception-ResNet uses no ReLU"
        ],
        "answer": 0,
        "explanation": "v2 matches v4."
      }
    ]
  },
  "DL-9": {
    "pre": [
      {
        "question": "Attention lets a model",
        "options": [
          "ignore the input and rely only on its stored weights",
          "delete the parts of the output that are not needed",
          "focus on the most relevant parts of the input",
          "print the weights so that people can read them"
        ],
        "answer": 2,
        "explanation": "It weights input positions by relevance."
      },
      {
        "question": "Q, K and V stand for",
        "options": [
          "quick, kernel and vector",
          "query, key and value",
          "query, kernel and variance",
          "quantity, key and value"
        ],
        "answer": 1,
        "explanation": "They are the three attention inputs."
      },
      {
        "question": "Softmax in attention",
        "options": [
          "turns scores into weights that sum to 1",
          "adds random noise to the scores before use",
          "removes the lowest scores from the sequence",
          "doubles the keys to make matching easier"
        ],
        "answer": 0,
        "explanation": "It normalises the scores."
      },
      {
        "question": "The Transformer is built mainly on",
        "options": [
          "recurrent loops",
          "max pooling",
          "K-Means",
          "attention"
        ],
        "answer": 3,
        "explanation": "\"Attention is all you need\"."
      },
      {
        "question": "†  Positional encoding is added to give the model",
        "options": [
          "more words",
          "labels",
          "a bigger vocabulary",
          "information about word order"
        ],
        "answer": 3,
        "explanation": "Attention alone ignores order."
      }
    ],
    "post": [
      {
        "question": "The problem with a single fixed-length context vector is",
        "options": [
          "long sentences overload it",
          "it is too small to store",
          "it has no weights",
          "it needs labels"
        ],
        "answer": 0,
        "explanation": "It becomes an information bottleneck."
      },
      {
        "question": "In self-attention, Q, K and V come from",
        "options": [
          "the same sequence",
          "different languages",
          "labels",
          "random numbers"
        ],
        "answer": 0,
        "explanation": "Each word attends to others in its own sentence."
      },
      {
        "question": "The base Transformer uses how many attention heads?",
        "options": [
          "1",
          "100",
          "3",
          "8"
        ],
        "answer": 3,
        "explanation": "With d_model = 512 and 64 per head."
      },
      {
        "question": "The scaled dot-product attention formula is",
        "options": [
          "QKᵀ + V",
          "softmax(Q) K V",
          "QV / K",
          "softmax(QKᵀ / √dₖ) V"
        ],
        "answer": 3,
        "explanation": "It scores, scales, normalises and mixes values."
      },
      {
        "question": "†  In cross-attention, keys and values come from",
        "options": [
          "the decoder only",
          "random noise",
          "the encoder output",
          "the loss"
        ],
        "answer": 2,
        "explanation": "The decoder queries the source sentence."
      },
      {
        "question": "†  A mask in decoder self-attention prevents",
        "options": [
          "looking at the past",
          "using softmax",
          "looking at future positions",
          "using values"
        ],
        "answer": 2,
        "explanation": "It keeps generation left-to-right."
      },
      {
        "question": "The base Transformer's model dimension is",
        "options": [
          "64",
          "512",
          "8",
          "4096"
        ],
        "answer": 1,
        "explanation": "d_model = 512."
      },
      {
        "question": "The path length between any two positions in self-attention is",
        "options": [
          "O(n)",
          "O(1)",
          "O(n²)",
          "O(log k)"
        ],
        "answer": 1,
        "explanation": "Any two words connect directly."
      },
      {
        "question": "†  Positional encodings are",
        "options": [
          "multiplied by labels",
          "sent to the loss",
          "added to the word embeddings",
          "removed at the end"
        ],
        "answer": 2,
        "explanation": "Input = embedding + PE."
      },
      {
        "question": "The base Transformer encoder has how many layers?",
        "options": [
          "1",
          "6",
          "24",
          "100"
        ],
        "answer": 1,
        "explanation": "N = 6 identical layers."
      },
      {
        "question": "For dₖ = 64, √dₖ equals",
        "options": [
          "64",
          "8",
          "4",
          "32"
        ],
        "answer": 1,
        "explanation": "√64 = 8."
      },
      {
        "question": "With d_model = 512 and 8 heads, each head's dimension is",
        "options": [
          "64",
          "512",
          "8",
          "128"
        ],
        "answer": 0,
        "explanation": "512 / 8 = 64."
      },
      {
        "question": "Dot products are scaled by √dₖ because",
        "options": [
          "their variance grows with dₖ and softmax would saturate",
          "it makes every score negative so softmax gives equal weights",
          "softmax only accepts integers, so scores must be made small",
          "it removes the keys that are too long to store in memory"
        ],
        "answer": 0,
        "explanation": "Scaling restores variance to about 1."
      },
      {
        "question": "Self-attention has time and memory cost that grows",
        "options": [
          "only linearly, in proportion to the sequence length",
          "not at all, because the score matrix has a fixed size",
          "quadratically with sequence length",
          "logarithmically, because softmax compresses the scores"
        ],
        "answer": 2,
        "explanation": "It builds an n × n score matrix."
      },
      {
        "question": "Additive attention was introduced by",
        "options": [
          "Vaswani et al.",
          "He et al.",
          "Hinton et al.",
          "Bahdanau et al."
        ],
        "answer": 3,
        "explanation": "In the 2014 translation paper."
      },
      {
        "question": "Each Transformer sub-layer is wrapped in",
        "options": [
          "max pooling and a dropout layer with probability one half",
          "a softmax followed by a second softmax over the heads",
          "a batch normalisation layer and a recurrent loop over time",
          "a residual connection and layer normalisation"
        ],
        "answer": 3,
        "explanation": "Output = LayerNorm(x + Sublayer(x))."
      },
      {
        "question": "Each row of the attention weight matrix",
        "options": [
          "sums to 0",
          "equals the keys",
          "sums to 1",
          "is negative"
        ],
        "answer": 2,
        "explanation": "It is a probability distribution."
      },
      {
        "question": "In an attention heatmap, rows and columns show",
        "options": [
          "the word being built and the word looked at",
          "the training loss and the validation accuracy",
          "the layers and the heads used in the model",
          "the class labels and the input images"
        ],
        "answer": 0,
        "explanation": "Bright cells are large weights."
      },
      {
        "question": "In \"The animal didn't cross the street because it was too tired\", \"it\" attends mostly to",
        "options": [
          "street",
          "because",
          "the",
          "animal"
        ],
        "answer": 3,
        "explanation": "The model resolves the pronoun."
      },
      {
        "question": "†  Sinusoidal positional encodings allow the model to",
        "options": [
          "skip the softmax step by using fixed weights",
          "represent relative positions and longer sequences",
          "remove attention heads that are not needed",
          "train much faster while needing no training data at all"
        ],
        "answer": 1,
        "explanation": "Shifts are linear transformations."
      },
      {
        "question": "Q = [1, 0] and K₁ = [1, 0], K₂ = [0, 1], K₃ = [1, 1], with dₖ = 2. The scaled scores are about",
        "options": [
          "[1, 0, 1]",
          "[0.707, 0, 0.707]",
          "[0.5, 0.5, 0.5]",
          "[2, 0, 2]"
        ],
        "answer": 1,
        "explanation": "Scores [1, 0, 1] divided by 1.414."
      },
      {
        "question": "For the same scores, the attention weights are about",
        "options": [
          "[0.33, 0.33, 0.33]",
          "[0.5, 0, 0.5]",
          "[0.401, 0.198, 0.401]",
          "[0.707, 0, 0.707]"
        ],
        "answer": 2,
        "explanation": "exp = [2.028, 1, 2.028], sum = 5.056."
      },
      {
        "question": "With V₁ = [1, 0], V₂ = [0, 1], V₃ = [2, 2], the output is about",
        "options": [
          "[1.203, 1.000]",
          "[1, 1]",
          "[0.401, 0.198]",
          "[2, 2]"
        ],
        "answer": 0,
        "explanation": "0.401·V₁ + 0.198·V₂ + 0.401·V₃."
      },
      {
        "question": "Why are raw attention weights not a complete explanation?",
        "options": [
          "Attention weights are always random numbers that change at every step",
          "Attention weights are negative for words that are not important to the output",
          "Attention heads only exist in the decoder, so the encoder has no such weights",
          "Values already mix context and later layers transform them"
        ],
        "answer": 3,
        "explanation": "A high weight does not prove high causal effect."
      },
      {
        "question": "Why does multi-head attention cost about the same as one full-size head?",
        "options": [
          "Each head uses a smaller dimension",
          "All heads share a single set of weights",
          "Only the first head is actually computed",
          "There is no softmax inside the heads"
        ],
        "answer": 0,
        "explanation": "8 heads of 64 equal 512."
      },
      {
        "question": "†  In masked attention, blocked positions are set to −∞ before softmax so that",
        "options": [
          "their weights become 1",
          "the scores double",
          "the rows sum to 2",
          "their weights become 0"
        ],
        "answer": 3,
        "explanation": "exp(−∞) = 0."
      },
      {
        "question": "If query and key entries have mean 0 and variance 1, the dot product has variance",
        "options": [
          "1",
          "dₖ",
          "√dₖ",
          "0"
        ],
        "answer": 1,
        "explanation": "Sum of dₖ independent products."
      },
      {
        "question": "Lowering the softmax temperature makes attention",
        "options": [
          "flatter (closer to uniform)",
          "sharper (more peaked)",
          "negative for unimportant words",
          "random, with no link to the scores"
        ],
        "answer": 1,
        "explanation": "Dividing scores by a small value exaggerates differences."
      },
      {
        "question": "†  In cross-attention, the queries come from",
        "options": [
          "the final output of the encoder stack",
          "the keys and values of the source sentence",
          "the previous decoder sub-layer",
          "the loss computed on the previous batch"
        ],
        "answer": 2,
        "explanation": "Keys and values come from the encoder."
      },
      {
        "question": "†  Self-attention without positional encoding is",
        "options": [
          "order-sensitive",
          "recurrent",
          "permutation-equivariant",
          "convolutional"
        ],
        "answer": 2,
        "explanation": "Shuffling the input shuffles the output in the same way, so it keeps no sense of order."
      }
    ]
  }
};

const dlQuestionKeyMap: Record<string, string> = {
  'DL-1': 'DL-3',
  'DL-2': 'DL-4',
  'DL-3': 'DL-5',
  'DL-4': 'DL-6',
  'DL-5': 'DL-7',
  'DL-6': 'DL-8',
  'DL-7': 'DL-9',
};

export function getQuizQuestions(code: string, phase: QuizPhase): QuizQuestion[] {
  const mappedCode = dlQuestionKeyMap[code] ?? code;
  const questions = questionBanks[mappedCode]?.[phase] ?? [];
  if (phase === 'post' && /^(AI|ML|DL)-/.test(code)) {
    return [
      ...questions.slice(0, 4),
      ...questions.slice(10, 13),
      ...questions.slice(20, 23),
    ];
  }
  return questions;
}

export function hasQuizBank(code: string): boolean {
  const mappedCode = dlQuestionKeyMap[code] ?? code;
  return Boolean(questionBanks[mappedCode]);
}
