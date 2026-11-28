
const imageInput = document.getElementById("leafImage");
const preview = document.getElementById("preview");
const analyzeBtn = document.getElementById("analyzeBtn");
const result = document.getElementById("result");

// Automatically select the correct backend
const API_URL =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
        ? "http://127.0.0.1:5000/predict"
        : "https://edition-reached-amazing-conduct.trycloudflare.com/predict";

// Preview uploaded image
imageInput.addEventListener("change", function () {
    const file = imageInput.files[0];

    if (file) {
        preview.src = URL.createObjectURL(file);
        preview.style.display = "block";
        result.textContent = "Image uploaded successfully.";
    }
});

// Analyze plant image
analyzeBtn.addEventListener("click", async function () {
    const file = imageInput.files[0];

    if (!file) {
        result.textContent = "Please upload an image first.";
        return;
    }

    const formData = new FormData();
    formData.append("image", file);

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";
    result.textContent = "AI is analyzing your image. Please wait...";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Prediction failed");
        }

        result.innerHTML = `
            <h3>Analysis Completed!</h3>
            <p>Detected Crop: ${data.crop}</p>
            <p>Predicted Condition: ${data.disease}</p>
            <p>Confidence: ${data.confidence}%</p>
        `;

    } catch (error) {
        console.error("Prediction Error:", error);

        result.textContent =
            "Unable to connect to the AI backend. Please try again.";

    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Plant with AI";
    }
});
