from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.user_model import create_user, get_user_by_email
from utils.password_utils import hash_password, check_password

auth_bp = Blueprint('auth', __name__)

# ---------------- REGISTER ----------------

@auth_bp.route('/register', methods=['POST'])
def register():

    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")
    role = data.get("role", "employee")
    employee_code = data.get("employee_code")

    existing_user = get_user_by_email(email)

    if existing_user:
        return jsonify({"message": "User already exists"}), 400

    hashed_password = hash_password(password)

    create_user(name, email, hashed_password, role ,employee_code)

    return jsonify({"message": "User registered successfully"}), 201


# ---------------- LOGIN ----------------

@auth_bp.route('/login', methods=['POST'])
def login():

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    user = get_user_by_email(email)

    if not user:
        return jsonify({"message": "User not found"}), 404

    stored_password = user["password"]

    if not check_password(password, stored_password):
        return jsonify({"message": "Invalid credentials"}), 401

    token = create_access_token(identity=str(user["employee_code"]))

    return jsonify({
        "message": "Login successful",
        "access_token": token,
        "role": user["role"]
    }), 200

@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def profile():

    employee_code = get_jwt_identity()

    return jsonify({
        "message": "Profile accessed successfully",
        "employee_code": employee_code
    }), 200