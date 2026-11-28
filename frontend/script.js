
const imageInput = document.getElementById("leafImage");
const preview = document.getElementById("preview");
const analyzeBtn = document.getElementById("analyzeBtn");
const result = document.getElementById("result");

imageInput.addEventListener("change", function () {
    const file = imageInput.files[0];

    if (file) {
        preview.src = URL.createObjectURL(file);
        preview.style.display = "block";
        result.textContent = "Image uploaded successfully.";
    }
});

analyzeBtn.addEventListener("click", async function () {
    const file = imageInput.files[0];

    if (!file) {
        result.textContent = "Please upload an image first.";
        return;
    }

    const formData = new FormData();
    formData.append("image", file);

    analyzeBtn.disabled = true;
    result.textContent = "AI is analyzing your image...";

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
            throw new Error(data.error || "Prediction failed");
        }

        result.innerHTML = `
            <h3>Analysis Completed!</h3>
            <p>Detected Crop: ${data.crop}</p>
            <p>Predicted Condition: ${data.disease}</p>
            <p>Confidence: ${data.confidence}%</p>
        `;

    } catch (error) {
        console.error(error);
        result.textContent = "Error: " + error.message;

    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Plant with AI";
    }
});
