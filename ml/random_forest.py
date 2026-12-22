"""
PhishGuard AI - Pure-NumPy Production Random Forest Classifier
High-performance, standalone, Scikit-learn-compatible Random Forest implementation
using standard library random for total stability on Python 3.15.
"""

import numpy as np
import random


class DecisionNode:
    """Represents a single decision node or leaf in a decision tree."""
    def __init__(self, feature=None, threshold=None, left=None, right=None, *, value=None, proba=None):
        self.feature = feature
        self.threshold = threshold
        self.left = left
        self.right = right
        self.value = value
        self.proba = proba  # Class probability distribution [p0, p1]

    @property
    def is_leaf(self):
        return self.value is not None


class DecisionTreeClassifier:
    """Individual Decision Tree with Gini Impurity split criterion."""
    def __init__(self, max_depth=10, min_samples_split=4, max_features="sqrt", random_state=None):
        self.max_depth = max_depth
        self.min_samples_split = min_samples_split
        self.max_features = max_features
        self.random_state = random_state
        self.root = None
        self.feature_importances_ = None

    def fit(self, X, y):
        self.n_features_ = X.shape[1]
        self.feature_importances_ = np.zeros(self.n_features_)
        self.root = self._grow_tree(X, y, depth=0)
        total_imp = np.sum(self.feature_importances_)
        if total_imp > 0:
            self.feature_importances_ /= total_imp
        return self

    def _gini(self, y):
        m = len(y)
        if m == 0:
            return 0.0
        p1 = np.sum(y == 1) / m
        p0 = 1.0 - p1
        return 1.0 - (p0 ** 2 + p1 ** 2)

    def _best_split(self, X, y):
        m, n = X.shape
        if m < self.min_samples_split:
            return None, None, 0.0

        current_gini = self._gini(y)
        best_gain = 0.0
        best_feat, best_thresh = None, None

        # Determine feature subsample
        if self.max_features == "sqrt":
            n_sub = max(1, int(np.sqrt(n)))
        elif isinstance(self.max_features, int):
            n_sub = min(n, self.max_features)
        else:
            n_sub = n

        feat_indices = random.sample(range(n), n_sub)

        for feat in feat_indices:
            values = X[:, feat]
            thresholds = np.unique(values)
            if len(thresholds) > 12:
                # Subsample quantiles for efficiency
                thresholds = np.percentile(values, np.linspace(10, 90, 8))

            for thresh in thresholds:
                left_mask = values <= thresh
                right_mask = ~left_mask
                if np.sum(left_mask) == 0 or np.sum(right_mask) == 0:
                    continue

                gini_left = self._gini(y[left_mask])
                gini_right = self._gini(y[right_mask])
                w_left = np.sum(left_mask) / m
                w_right = 1.0 - w_left
                gain = current_gini - (w_left * gini_left + w_right * gini_right)

                if gain > best_gain:
                    best_gain = gain
                    best_feat = feat
                    best_thresh = thresh

        return best_feat, best_thresh, best_gain

    def _grow_tree(self, X, y, depth=0):
        n_samples = len(y)
        p1 = np.sum(y == 1) / max(n_samples, 1)
        p0 = 1.0 - p1
        proba = np.array([p0, p1])
        predicted_class = 1 if p1 >= 0.5 else 0

        # Check stopping criteria
        if depth >= self.max_depth or n_samples < self.min_samples_split or p0 == 1.0 or p1 == 1.0:
            return DecisionNode(value=predicted_class, proba=proba)

        feat, thresh, gain = self._best_split(X, y)
        if feat is None or gain <= 0.0:
            return DecisionNode(value=predicted_class, proba=proba)

        # Track feature importance
        self.feature_importances_[feat] += gain * n_samples

        left_mask = X[:, feat] <= thresh
        left_child = self._grow_tree(X[left_mask], y[left_mask], depth + 1)
        right_child = self._grow_tree(X[~left_mask], y[~left_mask], depth + 1)

        return DecisionNode(feature=feat, threshold=thresh, left=left_child, right=right_child, proba=proba)

    def _predict_row(self, node, x):
        while not node.is_leaf:
            if x[node.feature] <= node.threshold:
                node = node.left
            else:
                node = node.right
        return node.value, node.proba

    def predict(self, X):
        return np.array([self._predict_row(self.root, row)[0] for row in X])

    def predict_proba(self, X):
        return np.array([self._predict_row(self.root, row)[1] for row in X])


class RandomForestClassifier:
    """
    Random Forest Classifier ensemble with bootstrap aggregation
    and random feature subspaces.
    """
    def __init__(self, n_estimators=30, max_depth=10, min_samples_split=4, random_state=42):
        self.n_estimators = n_estimators
        self.max_depth = max_depth
        self.min_samples_split = min_samples_split
        self.random_state = random_state
        self.trees = []
        self.feature_importances_ = None

    def fit(self, X, y):
        if self.random_state is not None:
            random.seed(self.random_state)
        n_samples, n_features = X.shape
        self.trees = []
        all_importances = np.zeros(n_features)

        for i in range(self.n_estimators):
            # Bootstrap sample using standard random.choices
            indices = np.array(random.choices(range(n_samples), k=n_samples))
            X_sample, y_sample = X[indices], y[indices]

            tree = DecisionTreeClassifier(
                max_depth=self.max_depth,
                min_samples_split=self.min_samples_split,
                max_features="sqrt",
                random_state=None if self.random_state is None else self.random_state + i
            )
            tree.fit(X_sample, y_sample)
            self.trees.append(tree)
            if tree.feature_importances_ is not None:
                all_importances += tree.feature_importances_

        total_imp = np.sum(all_importances)
        self.feature_importances_ = all_importances / total_imp if total_imp > 0 else np.ones(n_features) / n_features
        return self

    def predict_proba(self, X):
        """Average probability predictions across all ensemble trees."""
        all_probas = np.zeros((len(X), 2))
        for tree in self.trees:
            all_probas += tree.predict_proba(X)
        return all_probas / len(self.trees)

    def predict(self, X):
        probas = self.predict_proba(X)
        return np.argmax(probas, axis=1)
