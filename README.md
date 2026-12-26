# TelcoPulse - Customer Churn Prediction Dashboard

A web dashboard that predicts telecom customer churn probability
and recommends retention actions based on risk level.

## Key Finding

Changing only the contract type from month-to-month to a 2-year
contract drops predicted churn probability from 59.6% to 25.0%
for the same customer profile. Contract migration is the single
strongest retention lever in this dataset.

## Features

- Interactive churn simulator with 16 customer attributes,
  grouped by impact: key factors, add-on services, and profile
- Risk classification: HIGH, MEDIUM, and LOW
- Retention recommendation per risk level, from a 30% discount
  for high-risk customers to a simple thank-you message for
  loyal customers, so promo budget is not wasted on customers
  who are not leaving

## Tech Stack

- Frontend: Next.js, Tailwind CSS
- Backend: FastAPI
- Machine learning: scikit-learn (Logistic Regression)

## Model

- Dataset: Telco Customer Churn (Kaggle), 7,043 customers
- Algorithm: Logistic Regression
- Accuracy: 78.5% on the test set
- Strongest predictors: contract type, tenure, internet service
- Weakest predictors: gender, phone service

Risk thresholds (0.4 and 0.7) are currently heuristic. A next
step is calibrating them against the predicted probability
distribution and retention cost.

## How to Run

Backend:
    cd backend
    pip install -r requirements.txt
    uvicorn app.main:app --reload

Frontend:
    cd frontend
    npm install
    npm run dev