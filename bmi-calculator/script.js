const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.querySelector("#name").value;
    const height = parseFloat(document.querySelector("#height").value);
    const weight = parseFloat(document.querySelector("#weight").value);
    const result = document.querySelector("#results");

    if (isNaN(height) || height <= 0) {
        result.innerHTML = `<span>Give a valid height.</span>`;
    } else if (isNaN(weight) || weight <= 0) {
        result.innerHTML = `<span>Give a valid weight.</span>`;
    } else {
        const bmi = (weight / (height * height)).toFixed(2);
        result.innerHTML = `<span>${name}, your BMI is ${bmi}</span>`;
    }
});
