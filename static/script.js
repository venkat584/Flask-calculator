const display = document.getElementById("display");
let expression = "";

document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        // Clear
        if (value === "AC") {
            expression = "";
            display.innerText = "0";
            return;
        }

        // Equals
        if (value === "=") {
            try {
                expression = expression.replace(/÷/g, "/").replace(/×/g, "*");
                let result = eval(expression);
                display.innerText = result;
                expression = result.toString();
            } catch {
                display.innerText = "Error";
                expression = "";
            }
            return;
        }

        // Percentage
        if (value === "%") {
            expression = (parseFloat(expression) / 100).toString();
            display.innerText = expression;
            return;
        }

        // Plus/Minus
        if (value === "±") {
            expression = (parseFloat(expression) * -1).toString();
            display.innerText = expression;
            return;
        }

        // Numbers & operators
        expression += value;
        display.innerText = expression;
    });
});