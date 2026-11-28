
const imageInput = document.getElementById("leafImage");
const preview = document.getElementById("preview");
const analyzeBtn = document.getElementById("analyzeBtn");
const result = document.getElementById("result");

// Display uploaded image
imageInput.addEventListener("change", function () {
    const file = imageInput.files[0];

    if (file) {
        preview.src = URL.createObjectURL(file);
        preview.style.display = "block";
        result.textContent = "Image uploaded successfully. Click Analyze Plant.";
    }
});

// Analyze plant image
analyzeBtn.addEventListener("click", async function () {
    const file = imageInput.files[0];

    if (!file) {
        result.textContent = "Please upload a plant leaf image first.";
        return;
    }

    const formData = new FormData();
    formData.append("image", file);

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";
    result.textContent = "AI is analyzing your image. Please wait...";

    try {
        const response = await fetch(
            "https://agrovision-ai-separate.onrender.com/predict",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed");
        }

        result.innerHTML = `
            <h3>Analysis Completed!</h3>
            <p><strong>Detected Crop:</strong> ${data.crop}</p>
            <p><strong>Predicted Condition:</strong> ${data.disease}</p>
            <p><strong>Confidence:</strong> ${data.confidence}%</p>
        `;

    } catch (error) {
        console.error("Prediction error:", error);
        result.textContent = "Error: " + error.message;

    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Plant with AI";
    }
});
