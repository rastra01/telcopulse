import joblib
import os
import pandas as pd

BASE = os.path.dirname(os.path.dirname(__file__))
model = joblib.load(os.path.join(BASE, "model.pkl"))
columns = joblib.load(os.path.join(BASE, "columns.pkl"))

def predict_churn(data: dict):
    missing_columns = [col for col in columns if col not in data]
    if missing_columns:
        raise ValueError(f"Missing model features: {', '.join(missing_columns)}")

    features = pd.DataFrame([[data[col] for col in columns]], columns=columns)
    proba = model.predict_proba(features)[0][1]
    return float(proba)