
from transformers import pipeline
from functools import lru_cache

# Load the AI model only once and reuse it
@lru_cache(maxsize=1)
def load_model():

    print("Loading Plant Disease AI Model...")

    classifier = pipeline(
        "image-classification",
        model="neghani/plantvillage-mobilenetv2",
        revision="v1.0",
        device=-1
    )

    print("Plant Disease AI Model Loaded Successfully!")

    return classifier


# Analyze the uploaded plant image
def predict_disease(image):

    classifier = load_model()

    predictions = classifier(image, top_k=3)

    best = predictions[0]

    label = best["label"]
    confidence = best["score"] * 100

    if "___" in label:
        crop, disease = label.split("___", 1)
    else:
        crop = "Unknown crop"
        disease = label

    crop = crop.replace("_", " ")
    disease = disease.replace("_", " ")

    return {
        "crop": crop.title(),
        "disease": disease.title(),
        "confidence": round(confidence, 2),
        "predictions": predictions
    }
