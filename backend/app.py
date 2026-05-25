
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config import Config
from routes.prediction_routes import prediction_bp
from routes.auth_routes import auth_bp
from routes.user_routes import user_bp
app = Flask(__name__)
app.config.from_object(Config)

app.register_blueprint(auth_bp, url_prefix="/auth")
app.register_blueprint(user_bp)
app.config["JWT_TOKEN_LOCATION"] = ["headers"]
app.config["JWT_HEADER_NAME"] = "Authorization"
app.config["JWT_HEADER_TYPE"] = "Bearer"


CORS(app, supports_credentials=True)
jwt = JWTManager(app)

app.register_blueprint(prediction_bp, url_prefix="/predict")


@app.route("/")
def home():
    return {"message": "MediSense Backend Running!"}    


if __name__ == "__main__":
    app.run(debug=True)