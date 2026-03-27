from db import get_db_connection

# Function to create a new user
def create_user(name, email, password, role , employee_code):
    connection = get_db_connection()
    cursor = connection.cursor()

    query = """
    INSERT INTO users (name, email, password, role, employee_code)
    VALUES (%s, %s, %s, %s ,%s)
    """

    cursor.execute(query, (name, email, password, role ,employee_code ))
    connection.commit()

    cursor.close()
    connection.close()


# Function to get user by email (used during login)
def get_user_by_email(email):
    connection = get_db_connection()
    cursor = connection.cursor()

    query = "SELECT * FROM users WHERE email = %s"

    cursor.execute(query, (email,))
    user = cursor.fetchone()

    cursor.close()
    connection.close()

    return user