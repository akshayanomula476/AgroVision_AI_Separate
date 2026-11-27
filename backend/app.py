
from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
from io import BytesIO

from model import predict_disease
from database import init_db, save_analysis

app = Flask(__name__)
CORS(app)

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

        # Save the prediction in SQLite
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
        })

    except Exception as error:
        return jsonify({"error": str(error)}), 500

if __name__ == "__main__":
    app.run(debug=False, port=5000)
