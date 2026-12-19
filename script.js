const form = document.querySelector("form");
const answer = document.getElementById("answer");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const a = document.getElementById("a").valueAsNumber;
    const b = document.getElementById("b").valueAsNumber;
    let result;

    switch (document.getElementById("op").value) {
        case "+": result = a + b; break;
        case "−": result = a - b; break;
        case "×": result = a * b; break;
        case "÷":
            if (b === 0) {
                answer.textContent = "На ноль делить нельзя";
                return;
            }
            result = a / b;
    }
    answer.textContent = Number.isFinite(result)
        ? "Результат: " + Number(result.toPrecision(14))
        : "Слишком большое число";
});
