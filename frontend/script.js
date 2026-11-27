
const imageInput = document.getElementById("leafImage");
const preview = document.getElementById("preview");
const analyzeBtn = document.getElementById("analyzeBtn");
const result = document.getElementById("result");

// Check whether JavaScript is loaded
console.log("AgroVision AI JavaScript loaded successfully");

// Display uploaded image
imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    console.log("Image selected:", file);

    if (file) {
        preview.src = URL.createObjectURL(file);
        preview.style.display = "block";

        result.textContent =
            "Image uploaded successfully. Click Analyze Plant.";
    }
});

// Analyze plant image
analyzeBtn.addEventListener("click", async function () {

    console.log("ANALYZE BUTTON CLICKED");

    // Get selected image
    const file = imageInput.files[0];

    console.log("Selected image:", file);

    // Check whether image is selected
    if (!file) {

        console.log("No image selected!");

        result.textContent =
            "Please upload a plant leaf image first.";

        return;
    }

    // Prepare image for backend
    const formData = new FormData();
    formData.append("image", file);

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";

    result.textContent =
        "Please wait. AI is analyzing your image...";

    try {

        console.log("Sending image to Flask backend...");

        const response = await fetch(
            "http://127.0.0.1:5000/predict",
            {
                method: "POST",
                body: formData
            }
        );

        console.log("Backend response status:", response.status);

        const data = await response.json();

        console.log("AI prediction:", data);

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed");
        }

        // Display AI results
        result.innerHTML = `
            <h3>Analysis Completed!</h3>
            <p><strong>Detected Crop:</strong> ${data.crop}</p>
            <p><strong>Predicted Condition:</strong> ${data.disease}</p>
            <p><strong>Confidence:</strong> ${data.confidence}%</p>
        `;

        console.log("Results displayed successfully");

    } catch (error) {

        console.error("Prediction error:", error);

        result.textContent =
            "Error: " + error.message;

    } finally {

        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Plant with AI";

    }

});
