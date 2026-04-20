// math functions
const add = (a, b) => {
    return a + b;
};
const substact = (a, b) => {
    return a - b;
};
const multiply = (a, b) => {
    return a * b;
};
const divide = (a, b) => {
    if (b === 0) return "Error.";
    return a / b;
};

// variables
let firstOperand = "";
let secondOperand = "";
let currentOperator = "";
let state = "FIRSTOPERAND";
const display = document.querySelector(".current-computation");
const digits = document.querySelectorAll(".digit");
const operators = document.querySelectorAll(".operator");

const compute = (a, b, operator) => {
    a = parseFloat(a);
    b = parseFloat(b);

    switch (operator) {
        case "+":
            return add(a, b).toString();
        case "⨸":
            return divide(a, b).toString();
        case "-":
            return substact(a, b).toString();
        case "X":
            return multiply(a, b).toString();
    }
};


const getDigitInput = (event) => {
    const digit = event.target.textContent;
    if (state === "FIRSTOPERAND") {
        firstOperand += digit;
        display.value = firstOperand;
    } else if (state === "OPERATOR" || state === "SECONDOPERAND") {
        state = "SECONDOPERAND";
        secondOperand += digit;
        display.value = secondOperand;
    } else if (state === "DECIMAL" && secondOperand === "") {
        state = "FIRSTOPERAND";
        firstOperand += digit;
        display.value = firstOperand;
    } else if (state === "DECIMAL" && secondOperand !== "") {
        state = "SECONDOPERAND";
        secondOperand += digit;
        display.value = secondOperand;
    } else {
        firstOperand = digit;
        secondOperand = "";
        display.value = firstOperand;
    }
};

const getDecimalInput = () => {

    if (state === "FIRSTOPERAND" && (firstOperand === "" || firstOperand === "-")) {
        state = "DECIMAL";
        firstOperand += "0.";
        display.value = firstOperand;
        // event.target.disabled = true;
    } else if (state === "FIRSTOPERAND" && !(firstOperand === "" || firstOperand === "-")) {
        state = "DECIMAL";
        firstOperand += ".";
        display.value = firstOperand;
        // event.target.disabled = true;
    } else if (state === "OPERATOR" && (secondOperand === "" || secondOperand === "-")) {
        state = "DECIMAL";
        secondOperand += "0.";
        display.value = secondOperand;
        // event.target.disabled = true;
    } else if (state === "SECONDOPERAND" && !(secondOperand === "" || secondOperand === "-")) {
        state = "DECIMAL";
        secondOperand += ".";
        display.value = secondOperand;
        // event.target.disabled = true;
    } else {
        state = "DECIMAL";
        firstOperand = "0.";
        display.value = firstOperand;
        secondOperand = "";
    }
};

const getOperatorInput = (event) => {
    const operator = event.target.textContent;

    if (firstOperand === "" && operator !== "-") return;
    if (state === "FIRSTOPERAND" && firstOperand === "" && operator === "-") {
        firstOperand = "-";
        display.value = firstOperand;
        return;
    }
    if (firstOperand === "-" || secondOperand === "-") return;
    if (state === "SECONDOPERAND" && secondOperand !== "") {
        firstOperand = compute(firstOperand, secondOperand, currentOperator);
        secondOperand = "";
        display.value = firstOperand;
    }
    if (state === "OPERATOR" && secondOperand === "" && operator === "-") {
        secondOperand = "-";
        display.value = secondOperand;
        state = "SECONDOPERAND";
        return;
    }
    if (state === "OPERATOR") {
        currentOperator = operator;
        return;
    }
    currentOperator = operator;
    state = "OPERATOR";

};

digits.forEach(digit => {
    digit.addEventListener("click", getDigitInput);
});

operators.forEach(operator => {
    operator.addEventListener("click", getOperatorInput);
});

document.querySelector(".result").addEventListener("click", () => {
    if (state === "SECONDOPERAND") {
        firstOperand = compute(firstOperand, secondOperand, currentOperator);
        secondOperand = "";
        display.value = firstOperand;
        state = "RESULT";
    }
});

document.querySelector(".decimal").addEventListener("click", getDecimalInput);
document.querySelector(".clear").addEventListener("click", () => {
    firstOperand = "";
    secondOperand = "";
    currentOperator = "";
    state = "FIRSTOPERAND";
    display.value = "";
});


