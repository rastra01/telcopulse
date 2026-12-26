# TelcoPulse

Customer churn prediction dashboard built with Next.js, FastAPI, and scikit-learn. Includes an interactive simulator and risk-based retention recommendations.

![TelcoPulse Dashboard](assets/dashboard1.png)

|  |  |
| --- | --- |
| ![Dashboard 2](assets/dashboard2.png) | ![Dashboard 3](assets/dashboard3.png) |

## Features

- Churn risk prediction for individual customers
- Interactive simulator to test how customer attributes affect churn probability
- Dashboard overview with churn distribution and key metrics
- Risk table highlighting high-risk customers
- Retention offer recommendations based on predicted risk level

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js, TypeScript, Tailwind CSS |
| Backend | FastAPI, Python |
| Machine Learning | scikit-learn, pandas |
| Dataset | Telco Customer Churn |

## Project Structure

```
telcopulse/
├── backend/        # FastAPI app, training script, trained model
├── frontend/       # Next.js dashboard
├── data/           # Dataset
└── assets/         # Screenshots
```

## Getting Started

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API runs at `http://localhost:8000`, interactive docs at `http://localhost:8000/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Dashboard runs at `http://localhost:3000`.