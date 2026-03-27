from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.timesheet_model import get_timesheets_by_employee

from models.timesheet_model import (
    create_timesheet,
    get_timesheets_by_manager,
    approve_timesheet,
    reject_timesheet
)

timesheet_bp = Blueprint("timesheet", __name__)


# ---------------- CREATE TIMESHEET ----------------

@timesheet_bp.route("/create", methods=["POST"])
@jwt_required()
def create_timesheet_api():

    employee_code = get_jwt_identity()

    data = request.get_json()

    if not data:
        return jsonify({"message": "Invalid request data"}), 400

    manager_code = data.get("manager_code")
    project_name = data.get("project_name")
    task_description = data.get("task_description")
    hours_worked = data.get("hours_worked")

    # Validation
    if manager_code is None or project_name is None or task_description is None or hours_worked is None:
        return jsonify({"message": "All fields are required"}), 400

    create_timesheet(employee_code, manager_code, project_name, task_description, hours_worked)

    return jsonify({
        "message": "Timesheet submitted successfully"
    }), 201

# ---------------- MANAGER VIEW TIMESHEETS ----------------

@timesheet_bp.route("/manager", methods=["GET"])
@jwt_required()
def view_manager_timesheets():

    manager_code = get_jwt_identity()

    timesheets = get_timesheets_by_manager(manager_code)

    return jsonify(timesheets)


# ---------------- APPROVE TIMESHEET ----------------

@timesheet_bp.route("/approve/<int:timesheet_id>", methods=["PUT"])
@jwt_required()
def approve_timesheet_api(timesheet_id):

    approve_timesheet(timesheet_id)

    return jsonify({
        "message": "Timesheet approved successfully"
    })


# ---------------- REJECT TIMESHEET ----------------

@timesheet_bp.route("/reject/<int:timesheet_id>", methods=["PUT"])
@jwt_required()
def reject_timesheet_api(timesheet_id):

    data = request.get_json()
    reason = data.get("reason")

    reject_timesheet(timesheet_id, reason)

    return jsonify({
        "message": "Timesheet rejected"
    })

@timesheet_bp.route("/my-timesheets", methods=["GET"])
@jwt_required()
def view_employee_timesheets():

    employee_code = get_jwt_identity()

    timesheets = get_timesheets_by_employee(employee_code)

    return jsonify(timesheets),200