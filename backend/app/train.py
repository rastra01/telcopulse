import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import LabelEncoder
import joblib
import os

# 1. Baca data
df = pd.read_csv("../../data/telco_churn.csv")

# 2. Bersihin kolom yang ga penting
df = df.drop(columns=["customerID"], errors="ignore")
df["TotalCharges"] = pd.to_numeric(df["TotalCharges"], errors="coerce")
df = df.dropna()

# 3. Ubah teks jadi angka (Contract, InternetService, dll)
for col in df.select_dtypes(include=["object"]).columns:
    if col != "Churn":
        df[col] = LabelEncoder().fit_transform(df[col])

df["Churn"] = df["Churn"].map({"Yes": 1, "No": 0})

# 4. Pisah fitur vs target
X = df.drop(columns=["Churn"])
y = df["Churn"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 5. Latih
model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

print("Akurasi:", model.score(X_test, y_test))

# 6. Simpan
os.makedirs("../", exist_ok=True)
joblib.dump(model, "../model.pkl")
joblib.dump(list(X.columns), "../columns.pkl")
print("Model tersimpan!")