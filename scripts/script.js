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
    } else {
        firstOperand = digit;
        secondOperand = "";
        display.value = firstOperand;
    }
};

const getOperatorInput = (event) => {
    /*
    const operator = event.target.textContent;
    console.log("State:", state, "Num1:", firstOperand, "Num2:", secondOperand, "Operator:", operator);

    if (state === "FIRSTOPERAND" && operator === "-") {
        firstOperand = "-";
        display.value = firstOperand;
    } else if (state === "OPERATOR" && secondOperand === "" && operator === "-") {
        secondOperand = "-";
        display.value = secondOperand;
    } else if (state === "OPERATOR" && operator !== "-") {
        currentOperator = operator;
        return;
    } else if (state === "FIRSTOPERAND") {
        state = "OPERATOR";
        display.value = operator;
    } else if (state === "SECONDOPERAND") {
        firstOperand = compute(firstOperand, secondOperand, currentOperator);
        secondOperand = "";
        display.value = firstOperand;
    } else {
        state = "RESULT";
    }
    */

    const operator = event.target.textContent;
    // 1. GATEKEEPER: If no number exists yet, only allow a minus sign.;
    // Prevents "+++", "***", etc. from breaking the start of the app.
    if (firstOperand === "" && operator !== "-") return;

    // 2. LEADING NEGATIVE: Handle starting the first number with a minus.
    if (state === "FIRSTOPERAND" && firstOperand === "" && operator === "-") {
        firstOperand = "-";
        display.value = firstOperand;
        return;
    }

    // 3. MINUS SHIELD: If we have a lonely "-" as either operand, 
    // don't allow any more operators until a digit is typed.
    if (firstOperand === "-" || secondOperand === "-") return;

    // 4. CHAINING: If we already have two numbers, calculate the previous operation
    // before saving the new operator (e.g., 2 + 2 then clicking *).
    if (state === "SECONDOPERAND" && secondOperand !== "") {
        // Use the OLD operator to find the intermediate result
        firstOperand = compute(firstOperand, secondOperand, currentOperator);
        secondOperand = "";
        display.value = firstOperand;
        // We do NOT return here, because we want the code to continue
        // and save the NEW operator below.
    }

    // 5. NEGATIVE SECOND NUMBER: Handle the first minus sign after an operator (e.g., 5 + -).
    if (state === "OPERATOR" && secondOperand === "" && operator === "-") {
        secondOperand = "-";
        display.value = secondOperand;
        state = "SECONDOPERAND";
        return;
    }

    // 6. OPERATOR SWAP: If user is in the "OPERATOR" state and hits a non-minus key,
    // just change the operator (e.g., changing 5 + to 5 *).
    if (state === "OPERATOR") {
        currentOperator = operator;
        return;
    }

    // 7. FINAL DESTINATION: The standard path.
    // Moves from FIRSTOPERAND or RESULT into the OPERATOR state.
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



