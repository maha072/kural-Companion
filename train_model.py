"""Train the emotion classifier used by the chatbot.

Run:  python train_model.py
Dataset: data/emotions.csv  (columns: text,emotion)
Model:   TF-IDF (character n-grams, so it copes with Tanglish spelling
         variations and Tamil script) + Logistic Regression.
"""
import csv
import os

import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import Pipeline

BASE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(BASE, "data", "emotions.csv")
MODEL = os.path.join(BASE, "model", "emotion_model.joblib")


def load_data():
    texts, labels = [], []
    with open(DATA, encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            texts.append(row["text"].strip().lower())
            labels.append(row["emotion"].strip())
    return texts, labels


def build_pipeline():
    return Pipeline([
        ("tfidf", TfidfVectorizer(analyzer="char_wb", ngram_range=(2, 5),
                                  sublinear_tf=True)),
        ("clf", LogisticRegression(C=20, max_iter=2000)),
    ])


def train(verbose=True):
    texts, labels = load_data()
    pipe = build_pipeline()
    if verbose:
        cv = StratifiedKFold(5, shuffle=True, random_state=1)
        scores = cross_val_score(pipe, texts, labels, cv=cv)
        print(f"Samples: {len(texts)} | Emotions: {len(set(labels))}")
        print(f"5-fold cross-validation accuracy: {scores.mean():.2%} (+/- {scores.std():.2%})")
    pipe.fit(texts, labels)
    os.makedirs(os.path.dirname(MODEL), exist_ok=True)
    joblib.dump(pipe, MODEL)
    if verbose:
        print("Model saved to", MODEL)
    return pipe


if __name__ == "__main__":
    train()
