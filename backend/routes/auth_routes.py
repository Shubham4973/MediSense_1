from flask import Blueprint, request, jsonify
from controllers.auth_controller import signup_user, login_user

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()
    res, status = signup_user(data)
    return jsonify(res), status


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    res, status = login_user(data)
    return jsonify(res), status

