import pickle
import random
import numpy as np
import pandas as pd

# Model Loading
bundle = pickle.load(open("models/xgb_diabetes_best_model.sav", "rb"))

diabetes_model = bundle["model"]
scaler = bundle["scaler"]   # Only for the Diabetes Model
heart_model = pickle.load(open("models/heart_model.sav", "rb"))
liver_model = pickle.load(open("models/liver_model.sav", "rb"))


if isinstance(bundle, dict):
    diabetes_model = bundle.get("model")
    scaler = bundle.get("scaler", None)
else:
    diabetes_model = bundle
    scaler = None


# Diabetes Prediction Function
def predict_diabetes(data):
    ordered = [
        data["pregnancies"],
        data["glucose"],
        data["bloodPressure"],
        data["skinThickness"],
        data["insulin"],
        data["bmi"],
        data["diabetesPedigree"],
        data["age"]
    ]


    columns = [
        "Pregnancies", "Glucose", "BloodPressure",
        "SkinThickness", "Insulin", "BMI",
        "DiabetesPedigreeFunction", "Age"
    ]

    input_data = pd.DataFrame([ordered], columns=columns)

    if scaler:
        input_data = scaler.transform(input_data)

    proba = diabetes_model.predict_proba(input_data)[0][1]
    result = 1 if proba > 0.5 else 0

    return result, float(proba)

# Get the Risk Threshold
def get_risk_level(prob):
    if prob < 0.3:
        return "Low"
    elif prob < 0.7:
        return "Moderate"
    else:
        return "High"


def generate_insights(data):
    insights = []

    if data["glucose"] > 140:
        insights.append("Your glucose level is significantly high")

    if data["bmi"] > 30:
        insights.append("Your BMI indicates obesity")

    if data["age"] > 50:
        insights.append("Age increases diabetes risk")

    if data["bloodPressure"] > 90:
        insights.append("Blood pressure is slightly elevated")

    return insights



def generate_recommendations(data, probability):
    pool = []

    if data["glucose"] > 140:
        pool += [
            "Reduce sugar intake immediately",
            "Avoid high-carb meals at night",
            "Monitor blood glucose regularly"
        ]

    if data["bmi"] > 25:
        pool += [
            "Start a 30-minute daily walk",
            "Follow a calorie deficit diet",
            "Avoid processed foods"
        ]

    if data["bloodPressure"] > 90:
        pool += [
            "Reduce salt intake",
            "Practice stress management",
            "Check BP weekly"
        ]

    if probability > 0.7:
        pool += [
            "Consult a doctor within a week",
            "Get HbA1c test done",
            "Start structured lifestyle plan"
        ]

    # 🔥 RANDOMIZED OUTPUT (KEY FEATURE)
    if len(pool) == 0:
        pool = ["Maintain a healthy lifestyle", "Regular health checkups"]

    return random.sample(pool, min(3, len(pool)))


def predict_heart(data):
    ordered = [
        float(data.get("age", 0)),
        float(data.get("sex", 0)),
        float(data.get("cp", 0)),
        float(data.get("trestbps", 0)),
        float(data.get("chol", 0)),
        float(data.get("fbs", 0)),
        float(data.get("restecg", 0)),
        float(data.get("thalach", 0)),
        float(data.get("exang", 0)),
        float(data.get("oldpeak", 0)),
        float(data.get("slope", 0)),
        float(data.get("ca", 0)),
        float(data.get("thal", 0))
    ]

    input_data = np.array([ordered])

    try:
        if hasattr(heart_model, "predict_proba"):
            proba = heart_model.predict_proba(input_data)[0][1]
        else:
            proba = float(heart_model.predict(input_data)[0])

        result = 1 if proba > 0.5 else 0
        return result, float(proba)

    except Exception as e:
        print("HEART MODEL ERROR:", str(e))
        return 0, 0.0
    
    
# Heart Risk Prediction
def get_heart_risk(prob):
    if prob < 0.3:
        return "Low"
    elif prob < 0.7:
        return "Moderate"
    else:
        return "High"


# Heart Disease Insights
def generate_heart_insights(data):
    insights = []

    if data["chol"] > 240:
        insights.append("High cholesterol increases heart disease risk")

    if data["trestbps"] > 140:
        insights.append("High blood pressure detected")

    if data["thalach"] < 100:
        insights.append("Low maximum heart rate may indicate risk")

    if data["oldpeak"] > 2:
        insights.append("Significant ST depression detected")

    if data["exang"] == 1:
        insights.append("Exercise-induced angina is a risk factor")

    return insights


# Heart Recomendations
def generate_heart_recommendations(data, probability):
    pool = []

    if data["chol"] > 240:
        pool += [
            "Reduce saturated fats in diet",
            "Increase fiber intake",
            "Avoid fried foods"
        ]

    if data["trestbps"] > 140:
        pool += [
            "Reduce salt intake",
            "Monitor BP regularly",
            "Practice relaxation techniques"
        ]

    if data["thalach"] < 100:
        pool += [
            "Engage in moderate cardio exercise",
            "Improve stamina gradually"
        ]

    if probability > 0.7:
        pool += [
            "Consult a cardiologist immediately",
            "Schedule ECG/ECHO test",
            "Adopt strict lifestyle changes"
        ]

    if len(pool) == 0:
        pool = ["Maintain a healthy lifestyle", "Regular checkups"]

    return random.sample(pool, min(3, len(pool)))


# ------ Not Done Yet --------
def predict_liver(data):
    input_data = np.array([list(data.values())])
    result = liver_model.predict(input_data)
    return int(result[0])