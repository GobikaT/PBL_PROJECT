from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

# enable CORS (frontend can talk to backend)
CORS(app)

@app.route("/")
def home():
    return jsonify({
        "message": "Timesheet Management Backend Running"
    })


if __name__ == "__main__":
    app.run(debug=True)