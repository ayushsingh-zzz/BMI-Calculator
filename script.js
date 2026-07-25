const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const bmiValue = document.getElementById("bmiValue");
const status = document.getElementById("status");
const pointer = document.getElementById("pointer");
const tip = document.getElementById("tip");

calculateBtn.addEventListener("click", calculateBMI);
resetBtn.addEventListener("click", resetCalculator);

// Calculate BMI when Enter is pressed
document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        calculateBMI();
    }
});

function calculateBMI() {

    const height = Number(heightInput.value);
    const weight = Number(weightInput.value);

    if (!height || !weight || height <= 0 || weight <= 0) {
        alert("Please enter valid height and weight.");
        return;
    }

    const heightInMeter = height / 100;
    const bmi = weight / (heightInMeter * heightInMeter);

    bmiValue.textContent = bmi.toFixed(2);

    status.className = "";

    if (bmi < 18.5) {

        status.textContent = "Underweight";
        status.classList.add("underweight");
        tip.textContent = "Try eating a balanced diet and consult a nutritionist if needed.";

    } 
    else if (bmi < 25) {

        status.textContent = "Normal Weight";
        status.classList.add("normal");
        tip.textContent = "Great! Maintain your healthy lifestyle with regular exercise.";

    } 
    else if (bmi < 30) {

        status.textContent = "Overweight";
        status.classList.add("overweight");
        tip.textContent = "Regular exercise and a balanced diet can help improve your BMI.";

    } 
    else {

        status.textContent = "Obese";
        status.classList.add("obese");
        tip.textContent = "Consider consulting a healthcare professional for proper guidance.";

    }

    // Move BMI pointer
    let position = (bmi / 40) * 100;

    if (position > 100) {
        position = 100;
    }

    pointer.style.left = `calc(${position}% - 8px)`;

}

function resetCalculator() {

    heightInput.value = "";
    weightInput.value = "";

    bmiValue.textContent = "--";
    status.textContent = "Enter your details";
    status.className = "";

    tip.textContent = "";
    pointer.style.left = "0";

    heightInput.focus();

}