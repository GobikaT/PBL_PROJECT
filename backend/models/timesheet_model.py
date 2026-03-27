from db import get_db_connection
import pymysql


# ---------------- CREATE TIMESHEET ----------------

def create_timesheet(employee_code, manager_code, project_name, task_description, hours_worked):

    connection = get_db_connection()
    cursor = connection.cursor()

    query = """
    INSERT INTO timesheets 
    (employee_code, manager_code, project_name, task_description, hours_worked)
    VALUES (%s,%s,%s,%s,%s)
    """

    cursor.execute(query, (employee_code, manager_code, project_name, task_description, hours_worked))
    connection.commit()

    cursor.close()
    connection.close()


# ---------------- GET TIMESHEETS FOR MANAGER ----------------

def get_timesheets_by_manager(manager_code):

    connection = get_db_connection()
    cursor = connection.cursor()

    query = """
    SELECT 
        timesheets.id,
        users.name,
        timesheets.employee_code,
        timesheets.project_name,
        timesheets.task_description,
        timesheets.hours_worked,
        timesheets.status,
        timesheets.rejection_reason
    FROM timesheets
    JOIN users ON timesheets.employee_code = users.employee_code
    WHERE timesheets.manager_code=%s
    """

    cursor.execute(query, (manager_code,))
    result = cursor.fetchall()

    cursor.close()
    connection.close()

    return result   

# ---------------- APPROVE TIMESHEET ----------------

def approve_timesheet(timesheet_id):

    connection = get_db_connection()
    cursor = connection.cursor()

    query = "UPDATE timesheets SET status='approved' WHERE id=%s"

    cursor.execute(query, (timesheet_id,))
    connection.commit()

    cursor.close()
    connection.close()


# ---------------- REJECT TIMESHEET ----------------

def reject_timesheet(timesheet_id, reason):

    connection = get_db_connection()
    cursor = connection.cursor()

    query = """
    UPDATE timesheets 
    SET status='rejected', rejection_reason=%s
    WHERE id=%s
    """

    cursor.execute(query, (reason, timesheet_id))
    connection.commit()

    cursor.close()
    connection.close()

def get_timesheets_by_employee(employee_code):

    connection = get_db_connection()
    cursor = connection.cursor(pymysql.cursors.DictCursor)

    query = """
    SELECT 
        id,
        project_name,
        hours_worked,
        status,
        rejection_reason,
        date
    FROM timesheets
    WHERE employee_code=%s
    """

    cursor.execute(query, (employee_code,))
    result = cursor.fetchall()

    cursor.close()
    connection.close()

    return result