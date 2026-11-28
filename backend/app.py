
from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
from io import BytesIO

from model import predict_disease
from database import init_db, save_analysis

app = Flask(__name__)

# Allow your actual Vercel frontend to connect
CORS(
    app,
    resources={
        r"/*": {
            "origins": [
                "https://agrovision-ai-separate-new-git-main-campus-coders1.vercel.app",
                "https://agrovision-ai-separate-mia366o3l-campus-coders1.vercel.app",
                "http://127.0.0.1:5501",
                "http://localhost:5501"
            ]
        }
    },
    methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"]
)

# Initialize database
init_db()


@app.route("/")
def home():
    return "AgroVision AI Backend is Running!"


@app.route("/predict", methods=["POST"])
def predict():

    if "image" not in request.files:
        return jsonify({
            "error": "Please upload an image"
        }), 400

    file = request.files["image"]

    if file.filename == "":
        return jsonify({
            "error": "No image selected"
        }), 400

    try:
        # Read uploaded image
        image = Image.open(
            BytesIO(file.read())
        ).convert("RGB")

        # Predict plant disease
        result = predict_disease(image)

        # Save result in SQLite database
        save_analysis(
            file.filename,
            result["crop"],
            result["disease"],
            result["confidence"]
        )

        # Return prediction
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
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=False
    )
