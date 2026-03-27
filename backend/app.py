from flask import Flask
from flask_jwt_extended import JWTManager
from routes.auth_routes import auth_bp
from config import Config
from routes.timesheet_routes import timesheet_bp
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# JWT configuration
app.config["JWT_SECRET_KEY"] = Config.JWT_SECRET

jwt = JWTManager(app)

# Register blueprint
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(timesheet_bp, url_prefix="/api/timesheet")



@app.route("/")
def home():
    return {"message": "Timesheet Management Backend Running"}


if __name__ == "__main__":
    app.run(debug=True)