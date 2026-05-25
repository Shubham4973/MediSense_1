from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from numpy import record
from services.ml_service import (
    generate_insights,
    generate_recommendations,
    get_risk_level,
    predict_diabetes,
    predict_heart,
    get_heart_risk,
    generate_heart_insights,
    generate_heart_recommendations,
)
from database.mongo import predictions_collection
from datetime import datetime

prediction_bp = Blueprint("prediction", __name__)


# Diabetes Prediction Function
@prediction_bp.route("/diabetes", methods=["POST"])
@jwt_required()
def diabetes():
    data = request.json
    email = get_jwt_identity()

    result, prob = predict_diabetes(data)

    response = {
        "user_email": email,
        "type": "diabetes",
        "risk": get_risk_level(prob),
        "input": data,
        "probability": prob,
        "insights": generate_insights(data),
        "recommendations": generate_recommendations(data, prob),
        "created_at": datetime.utcnow()
    }

    predictions_collection.insert_one(response)

    return jsonify({
        "risk": response["risk"],
        "probability": response["probability"],
        "insights": response["insights"],
        "recommendations": response["recommendations"]
    }), 200


# Heart Disease Predction Function
@prediction_bp.route("/heart", methods=["POST"])
@jwt_required()
def heart():
    data = request.json
    email = get_jwt_identity()

    result, prob = predict_heart(data)

    response = {
        "user_email": email,
        "type": "heart",
        "risk": get_heart_risk(prob),
        "input": data,
        "probability": prob,
        "insights": generate_heart_insights(data),
        "recommendations": generate_heart_recommendations(data, prob),
        "created_at": datetime.utcnow()
    }

    predictions_collection.insert_one(response)

    return jsonify({
        "risk": response["risk"],
        "probability": response["probability"],
        "insights": response["insights"],
        "recommendations": response["recommendations"]
    }), 200


# ✅ LIVER
# @prediction_bp.route("/kidney", methods=["POST"])
# @jwt_required()
# def liver():
#     data = request.json
#     email = get_jwt_identity()

#     result = predict_liver(data)

#     record = {
#         "user_email": email,
#         "type": "liver",
#         "input": data,
#         "result": int(result),
#         "status": "Positive" if result == 1 else "Negative",
#         "created_at": datetime.utcnow()
#     }

#     predictions_collection.insert_one(record)

#     return jsonify(record), 200


@prediction_bp.route("/my-reports", methods=["GET"])
@jwt_required()
def get_reports():
    email = get_jwt_identity()

    reports = list(predictions_collection.find(
        {"user_email": email},
        {"_id": 0}
    ).sort("created_at", -1))

    return jsonify(reports), 200