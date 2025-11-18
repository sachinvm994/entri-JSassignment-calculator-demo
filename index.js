const display = document.getElementById("display");

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        const val = btn.value;

        if (!isNaN(val) || val === ".") return appendNumber(val);
        if (["+", "-", "*", "/"].includes(val)) return appendOperator(val);

        if (val === "clear") return clearDisplay();
        if (val === "=") return calculate();
        if (val === "square") return square();
        if (val === "cube") return cube();
        if (val === "backspace") return backspace();
        if (val === "%") return percentage();
    });
});


function appendNumber(num) {
    const value = display.value;
    if (num === ".") {
        const parts = value.split(/[\+\-\*\/]/);
        const lastNumber = parts[parts.length - 1];
        if (lastNumber.includes(".")) {
            return;
        }
    }
    display.value += num;
}

function appendOperator(op) {
    const value = display.value;
    if (value === "") return;

    const lastChar = value.slice(-1);

    if ("+-*/".includes(lastChar)) return;

    display.value += op;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function percentage() {
    if (display.value !== "" && isFinite(display.value)) {
        display.value = display.value / 100;
    }
}

function calculate() {
    const expr = display.value;

    if (expr === "") return;

    const lastChar = expr.slice(-1);
    if ("+-*/".includes(lastChar)) return;
    const tokens = expr.split(/([+\-*/])/);

    let result = parseFloat(tokens[0]);

    for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const num = parseFloat(tokens[i + 1]);

        switch (operator) {
            case "+":
                result += num;
                break;
            case "-":
                result -= num;
                break;
            case "*":
                result *= num;
                break;
            case "/":
                result /= num;
                break;
        }
    }

    display.value = result;
}


function square() {
    if (display.value !== "" && isFinite(display.value)) {
        display.value = display.value ** 2;
    }
}

function cube() {
    if (display.value !== "" && isFinite(display.value)) {
        display.value = display.value ** 3;
    }
}
