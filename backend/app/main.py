from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.predict import predict_churn
from app.recommend_offer import get_offer
import os
import pandas as pd

app = FastAPI(title="TelcoPulse API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

class ChurnInput(BaseModel):
    gender: int
    SeniorCitizen: int
    Partner: int
    Dependents: int
    tenure: float
    PhoneService: int
    MultipleLines: int
    InternetService: int
    OnlineSecurity: int
    OnlineBackup: int
    DeviceProtection: int
    TechSupport: int
    StreamingTV: int
    StreamingMovies: int
    Contract: int
    PaperlessBilling: int
    PaymentMethod: int
    MonthlyCharges: float
    TotalCharges: float

@app.get("/")
def root():
    return {"status": "TelcoPulse API jalan!"}

@app.post("/predict")
def predict(data: ChurnInput):
    proba = predict_churn(data.model_dump())
    offer_data = get_offer(proba)
    return {
        "churn_probability": proba,
        "risk": "HIGH" if proba > 0.7 else "MEDIUM" if proba > 0.4 else "LOW",
        "offer": offer_data["offer"],
        "reason": offer_data["reason"],
        "priority": offer_data["priority"]
    }

@app.get("/customers")
def customers(limit: int = 20):
    path = os.path.join(os.path.dirname(__file__), "..", "..", "data", "telco_churn.csv")
    df = pd.read_csv(path)
    df["TotalCharges"] = pd.to_numeric(df["TotalCharges"], errors="coerce").fillna(0)

    maps = {
        "gender": {"Female": 0, "Male": 1},
        "Partner": {"No": 0, "Yes": 1},
        "Dependents": {"No": 0, "Yes": 1},
        "PhoneService": {"No": 0, "Yes": 1},
        "MultipleLines": {"No": 0, "No phone service": 1, "Yes": 2},
        "InternetService": {"DSL": 0, "Fiber optic": 1, "No": 2},
        "Contract": {"Month-to-month": 0, "One year": 1, "Two year": 2},
        "PaperlessBilling": {"No": 0, "Yes": 1},
        "PaymentMethod": {"Bank transfer (automatic)": 0, "Credit card (automatic)": 1, "Electronic check": 2, "Mailed check": 3},
    }
    for col in ["OnlineSecurity","OnlineBackup","DeviceProtection","TechSupport","StreamingTV","StreamingMovies"]:
        maps[col] = {"No": 0, "No internet service": 1, "Yes": 2}

    results = []
    for _, row in df.iterrows():
        data = {}
        for col, mapping in maps.items():
            data[col] = mapping.get(row[col], 0)
        data["SeniorCitizen"] = int(row["SeniorCitizen"])
        data["tenure"] = float(row["tenure"])
        data["MonthlyCharges"] = float(row["MonthlyCharges"])
        data["TotalCharges"] = float(row["TotalCharges"])

        proba = predict_churn(data)
        offer = get_offer(proba)
        results.append({
            "id": row["customerID"],
            "tenure": int(row["tenure"]),
            "monthly": float(row["MonthlyCharges"]),
            "contract": row["Contract"],
            "score": round(proba * 100),
            "risk": "HIGH" if proba > 0.7 else "MEDIUM" if proba > 0.4 else "LOW",
            "offer": offer["offer"],
            "priority": offer["priority"],
        })

    results.sort(key=lambda x: x["score"], reverse=True)
    return results[:limit]