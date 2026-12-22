"""
PhishGuard AI - Machine Learning Model Training Pipeline
Trains a Random Forest classifier using real URL features extracted from dataset/phishing_dataset.csv.
Computes and persists actual evaluation metrics without hardcoding.
"""

import os
import sys
import csv
import json
import joblib
import numpy as np

# Ensure project root is top of python search path
project_root = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
if project_root not in sys.path:
    sys.path.insert(0, project_root)

try:
    from ml.feature_extractor import extract_features, FEATURE_COLUMNS
    from ml.random_forest import RandomForestClassifier
except ImportError:
    from feature_extractor import extract_features, FEATURE_COLUMNS
    from random_forest import RandomForestClassifier


def train_phishing_model():
    dataset_path = os.path.join(project_root, "dataset", "phishing_dataset.csv")
    models_dir = os.path.join(project_root, "models")
    os.makedirs(models_dir, exist_ok=True)
    
    model_output_path = os.path.join(models_dir, "phishing_model.pkl")
    metrics_output_path = os.path.join(models_dir, "model_metrics.json")

    print("=" * 60, flush=True)
    print("       PhishGuard AI - Model Training Pipeline", flush=True)
    print("=" * 60, flush=True)

    if not os.path.exists(dataset_path):
        print(f"[!] Dataset not found at: {dataset_path}", flush=True)
        print("[!] Generating new benchmark dataset...", flush=True)
        from dataset.generate_dataset import main as gen_dataset
        gen_dataset()

    print(f"[*] Reading dataset: {dataset_path}", flush=True)
    raw_urls = []
    raw_labels = []

    with open(dataset_path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            u = row.get("url", "").strip()
            l = row.get("label", "").strip()
            if u and l in ("0", "1"):
                raw_urls.append(u)
                raw_labels.append(int(l))

    print(f"[*] Total dataset records read: {len(raw_urls)}", flush=True)

    # Extract features for each URL
    print("[*] Extracting security features for all URLs...", flush=True)
    feature_rows = []
    labels = []

    for url, label in zip(raw_urls, raw_labels):
        try:
            feats = extract_features(url)
            feature_rows.append([feats[col] for col in FEATURE_COLUMNS])
            labels.append(label)
        except Exception:
            continue

    X = np.array(feature_rows, dtype=float)
    y = np.array(labels, dtype=int)

    n_samples = len(X)
    print(f"[*] Feature matrix shape: {X.shape}", flush=True)
    print(f"[*] Class distribution: Legitimate (0) = {np.sum(y == 0)}, Phishing (1) = {np.sum(y == 1)}", flush=True)

    print("[*] Shuffling indices...", flush=True)
    import random
    random.seed(42)
    indices = list(range(n_samples))
    random.shuffle(indices)
    indices = np.array(indices)
    print("[*] Indices shuffled successfully", flush=True)

    split_idx = int(0.80 * n_samples)
    train_idx = indices[:split_idx]
    test_idx = indices[split_idx:]

    X_train, y_train = X[train_idx], y[train_idx]
    X_test, y_test = X[test_idx], y[test_idx]

    print(f"[*] Training samples: {len(X_train)} | Testing samples: {len(X_test)}", flush=True)

    # Train Random Forest Classifier
    print("[*] Training Random Forest Ensemble (30 estimators)...", flush=True)
    clf = RandomForestClassifier(
        n_estimators=30,
        max_depth=10,
        min_samples_split=4,
        random_state=42
    )
    clf.fit(X_train, y_train)
    print("[*] Fit completed!", flush=True)

    # Evaluate on test set
    y_pred = clf.predict(X_test)
    y_pred_proba = clf.predict_proba(X_test)[:, 1]

    tp = int(np.sum((y_test == 1) & (y_pred == 1)))
    tn = int(np.sum((y_test == 0) & (y_pred == 0)))
    fp = int(np.sum((y_test == 0) & (y_pred == 1)))
    fn = int(np.sum((y_test == 1) & (y_pred == 0)))

    accuracy = float((tp + tn) / max(len(y_test), 1))
    precision = float(tp / max(tp + fp, 1))
    recall = float(tp / max(tp + fn, 1))
    f1 = float(2 * (precision * recall) / max(precision + recall, 1e-6))
    conf_matrix = [[tn, fp], [fn, tp]]

    # Feature importances
    feature_importances = dict(zip(FEATURE_COLUMNS, [float(v) for v in clf.feature_importances_]))
    top_features = sorted(feature_importances.items(), key=lambda item: item[1], reverse=True)[:5]

    print("\n" + "-" * 40, flush=True)
    print("         REAL EVALUATION METRICS", flush=True)
    print("-" * 40, flush=True)
    print(f"  Accuracy:         {accuracy * 100:.2f}%", flush=True)
    print(f"  Precision:        {precision * 100:.2f}%", flush=True)
    print(f"  Recall:           {recall * 100:.2f}%", flush=True)
    print(f"  F1 Score:         {f1 * 100:.2f}%", flush=True)
    print(f"  Confusion Matrix: {conf_matrix} (TN={tn}, FP={fp}, FN={fn}, TP={tp})", flush=True)
    print("\nTop 5 Influential Features:", flush=True)
    for feat_name, importance in top_features:
        print(f"  - {feat_name}: {importance * 100:.2f}%", flush=True)
    print("-" * 40, flush=True)

    # Save model using joblib
    joblib.dump(clf, model_output_path)
    print(f"\n[+] Trained model saved to: {model_output_path}", flush=True)

    # Save metrics
    metrics_data = {
        "model_type": "RandomForestClassifier",
        "n_estimators": 30,
        "train_samples": len(X_train),
        "test_samples": len(X_test),
        "accuracy": round(accuracy, 4),
        "precision": round(precision, 4),
        "recall": round(recall, 4),
        "f1_score": round(f1, 4),
        "confusion_matrix": conf_matrix,
        "feature_importances": {k: round(v, 4) for k, v in feature_importances.items()}
    }

    with open(metrics_output_path, "w", encoding="utf-8") as f:
        json.dump(metrics_data, f, indent=4)
    print(f"[+] Model metrics saved to: {metrics_output_path}", flush=True)

    return metrics_data


if __name__ == "__main__":
    try:
        train_phishing_model()
    except Exception as exc:
        import traceback
        traceback.print_exc()
        sys.exit(1)
