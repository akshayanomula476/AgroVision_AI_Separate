
from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
from io import BytesIO

from model import predict_disease
from database import init_db, save_analysis

app = Flask(__name__)

# Allow the Vercel frontend to access the Render backend
CORS(
    app,
    resources={
        r"/*": {
            "origins": [
                "https://agrovision-ai-separate-mia3663l-campus-coders1.vercel.app"
            ]
        }
    },
    methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"]
)

# Initialize the database
init_db()


@app.route("/")
def home():
    return "AgroVision AI Backend is Running!"


@app.route("/predict", methods=["POST"])
def predict():

    if "image" not in request.files:
        return jsonify({"error": "Please upload an image"}), 400

    file = request.files["image"]

    if file.filename == "":
        return jsonify({"error": "No image selected"}), 400

    try:
        image = Image.open(
            BytesIO(file.read())
        ).convert("RGB")

        result = predict_disease(image)

        # Save prediction in SQLite database
        save_analysis(
            file.filename,
            result["crop"],
            result["disease"],
            result["confidence"]
        )

        return jsonify({
            "crop": result["crop"],
            "disease": result["disease"],
            "confidence": result["confidence"]
        }), 200

    except Exception as error:
        app.logger.exception("Prediction failed")

        return jsonify({
            "error": str(error)
        }), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
