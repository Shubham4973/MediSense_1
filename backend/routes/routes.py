from flask import Blueprint, jsonify,request
from flask_jwt_extended import jwt_required, get_jwt_identity, create_access_token,set_access_cookies, unset_jwt_cookies

from werkzeug.security import generate_password_hash, check_password_hash


api = Blueprint('api', __name__)


#----------------REGISTRERATION----------------
@api.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    if not name or not email or not password:
        return jsonify({'message': 'Missing required fields'}), 400
    user = User.query.filter_by(email = email).first()
    if user:
        return jsonify({'message': 'User already exists'}), 400
    hashed_password = generate_password_hash(password)
    new_user = User(name=name, email=email, password=hashed_password)
    db.session.add(new_user)
    db.session.commit()
    return jsonify({'message': 'User created successfully'}), 201


#----------------LOGIN----------------
@api.route('/login',methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'message': 'Missing required fields'}), 400
    user = User.query.filter_by(email=email).first()
    if not user or not check_password_hash(user.password, password):
        return jsonify({'message': 'Invalid email or password'}), 401
    access_token = create_access_token(identity=user.id)
    response = jsonify({
        'message': 'Login successful',
        'user': {
            'id': user.id,
            'name': user.name,
            'email': user.email
        }

    })
    set_access_cookies(response, access_token)
    return response, 200

#----------------LOGOUT----------------
@api.route('/logout',methods=['POST'])
@jwt_required()
def logout():
    response = jsonify({'message':'Logout successful'})
    unset_jwt_cookies(response)
    return response, 200


#----------------PROFILE----------------
@api.route('/profile', methods=['GET'])
@jwt_required()
def profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user:
        return jsonify({'message': 'User not found'}), 404

    return jsonify({
        'id': user.id,
        'name': user.name,
        'email': user.email
    }), 200