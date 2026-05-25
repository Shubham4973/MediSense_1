from database.mongo import users_collection as users
from flask_bcrypt import Bcrypt
from flask_jwt_extended import create_access_token

bcrypt = Bcrypt()


# ---------------- SIGNUP ----------------
def signup_user(data):
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    # check if user exists
    if users.find_one({"email": email}):
        return {"error": "Email exists"}, 409

    # hash password
    hashed_pw = bcrypt.generate_password_hash(password).decode("utf-8")

    # insert into DB
    users.insert_one({
        "name": name,
        "email": email,
        "password": hashed_pw
    })

    # generate token
    token = create_access_token(identity=email)

    return {"token": token, "name": name}, 201


# ---------------- LOGIN ----------------
def login_user(data):
    email = data.get("email")
    password = data.get("password")

    user = users.find_one({"email": email})

    if not user:
        return {"error": "User not found"}, 404

    if not bcrypt.check_password_hash(user["password"], password):
        return {"error": "Invalid credentials"}, 401

    token = create_access_token(identity=user["email"])

    return {
        "token": token,
        "name": user["name"]
    }, 200