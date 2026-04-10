# save as retrain_url.py and run it
import pandas as pd
import numpy as np
import re
import math
import joblib
from urllib.parse import urlparse
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

def get_entropy(string):
    if not string: return 0
    prob = [float(string.count(c)) / len(string) for c in dict.fromkeys(list(string))]
    return -sum([p * math.log(p) / math.log(2.0) for p in prob])

def get_url_features(url):
    if not url or not isinstance(url, str): return [0]*5
    try:
        parsed = urlparse(url.lower())
        hostname = parsed.netloc
    except:
        hostname = url
    prefix  = 1 if '-' in hostname else 0
    dots    = hostname.count('.')
    entropy = get_entropy(hostname)
    have_ip = 1 if re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url) else 0
    tiny    = 1 if len(url) < 25 else 0
    return [prefix, dots, entropy, have_ip, tiny]

# Load your dataset - try these filenames in order
df = pd.read_csv("final_dataset.csv")

# Normalize label column
for col in ['label', 'Label', 'labels']:
    if col in df.columns:
        df['label'] = df[col].astype(int)
        break

# Extract features
print("Extracting features...")
X = np.array([get_url_features(u) for u in df['url']])
y = df['label'].values

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print("Training Random Forest...")
rf = RandomForestClassifier(
    n_estimators=100,
    max_depth=10,
    min_samples_leaf=2,
    random_state=42,
    n_jobs=-1
)
rf.fit(X_train, y_train)

acc = accuracy_score(y_test, rf.predict(X_test))
print(f"Accuracy: {acc:.4f}")
print(f"Classes: {rf.classes_}")

joblib.dump(rf, 'rf_winner_v2.joblib')
print("Saved as rf_winner_v2.joblib")