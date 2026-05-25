from flask import Blueprint, request, jsonify
from database.mongo import users_collection as users
from flask_jwt_extended import jwt_required, get_jwt_identity

user_bp = Blueprint("user", __name__)


# Get the Profile Details
@user_bp.route("/profile", methods=["GET"])
@jwt_required()
def profile():

    email = get_jwt_identity()

    user = users.find_one({"email": email})

    if not user:
        return jsonify({
            "msg": "User not found"
        }), 404

    return jsonify({
        "name": user["name"],
        "email": user["email"]
    }), 200


# Update the Profile
@user_bp.route("/profile/update", methods=["PUT"])
@jwt_required()
def update_profile():

    current_email = get_jwt_identity()

    data = request.json

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()

    # Validation
    if not name or not email:
        return jsonify({
            "msg": "Name and email are required"
        }), 400

    # Check if already exists
    user = users.find_one({"email": current_email})

    if not user:
        return jsonify({
            "msg": "User not found"
        }), 404

    # Check if duplicate email 
    existing_user = users.find_one({
        "email": email,
        "_id": {"$ne": user["_id"]}
    })

    if existing_user:
        return jsonify({
            "msg": "Email already in use"
        }), 409

    # Update the User
    users.update_one(
        {"_id": user["_id"]},
        {
            "$set": {
                "name": name,
                "email": email
            }
        }
    )

    updated_user = users.find_one({"_id": user["_id"]})

    return jsonify({
        "msg": "Profile updated successfully",
        "user": {
            "name": updated_user["name"],
            "email": updated_user["email"]
        }
    }), 200