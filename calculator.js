// ─── DOM elements
const displayElement = document.getElementById("display");
const expressionElement = document.getElementById("expression");

// ─── State
let currentInput = "0";
let historyTokens = [];
let justCalculated = false;
let hasError = false;

// ─── Helpers
const formatNumber = value => {
    const rounded = +Number(value).toPrecision(12);
    return isFinite(rounded) ? String(rounded) : "Error";
};

const isOperator = character => "+-*/".includes(character);

const updateDisplay = () => {
    displayElement.textContent = currentInput;
    expressionElement.textContent = historyTokens.join(" ") || "\u00A0";
};

// ─── Number & decimal input
function handleDigitInput(character) {
    if (hasError || justCalculated) {
        currentInput = "0";
        historyTokens = [];
        justCalculated = false;
        hasError = false;
        expressionElement.textContent = "\u00A0";
    }
    if (character === "." && currentInput.includes(".")) return;

    if (currentInput === "0" && character !== ".") {
        currentInput = character;
    } else if (currentInput.length < 12) {
        currentInput = currentInput + character;
    }

    displayElement.textContent = currentInput;
}

// ─── Operator input
function handleOperatorInput(operatorCharacter) {
    if (hasError) return;
    if (justCalculated) { historyTokens = []; justCalculated = false; }

    const lastToken = historyTokens[historyTokens.length - 1];

    if (isOperator(lastToken)) {
        historyTokens[historyTokens.length - 1] = operatorCharacter;
    } else {
        historyTokens.push(currentInput, operatorCharacter);
        currentInput = "0";
    }

    updateDisplay();
}

// ─── Delete last character
function deleteLastCharacter() {
    if (hasError) { clearAll(); return; }
    if (justCalculated) return;

    currentInput = currentInput.slice(0, -1) || "0";
    displayElement.textContent = currentInput;
}

// ─── Toggle sign
function toggleSign() {
    if (hasError || justCalculated || currentInput === "0") return;

    currentInput = currentInput[0] === "-"
        ? currentInput.slice(1)
        : "-" + currentInput;

    displayElement.textContent = currentInput;
}

// ─── Percent
function applyPercent() {
    if (hasError) return;

    currentInput = formatNumber(parseFloat(currentInput) / 100);
    displayElement.textContent = currentInput;
}

// ─── Equals
function calculateResult() {
    if (hasError) return;

    if (historyTokens.length === 0) {
        expressionElement.textContent = currentInput + " =";
        justCalculated = true;
        return;
    }

    const fullExpression = [...historyTokens, currentInput].join(" ");

    try {
        currentInput = formatNumber(Function("return " + fullExpression)());
        if (currentInput === "Error") throw 0;
    } catch {
        currentInput = "Error";
        hasError = true;
    }

    displayElement.textContent = currentInput;
    expressionElement.textContent = fullExpression + " =";
    historyTokens = [];
    justCalculated = true;
}

// ─── All clear
function clearAll() {
    currentInput = "0";
    historyTokens = [];
    justCalculated = false;
    hasError = false;

    displayElement.textContent = "0";
    expressionElement.textContent = "\u00A0";
}

// ─── Dispatch buttons
const actionHandlers = {
    clear: clearAll,
    delete: deleteLastCharacter,
    sign: toggleSign,
    percent: applyPercent,
    decimal: () => handleDigitInput("."),
    equals: calculateResult,
};

document.querySelectorAll("button").forEach(button => {
    button.onclick = () => {
        const dataset = button.dataset;

        if (dataset.number !== undefined) return handleDigitInput(dataset.number);
        if (dataset.operator !== undefined) return handleOperatorInput(dataset.operator);

        actionHandlers[dataset.action]?.();
    };
});

// ─── Keyboard support
document.onkeydown = event => {
    const key = event.key;

    if (/^\d$/.test(key)) {
        handleDigitInput(key);
    } else if ("+-*/.".includes(key)) {
        key === "." ? handleDigitInput(".") : handleOperatorInput(key);
    } else if (key === "Enter" || key === "=") {
        calculateResult();
    } else if (key === "Escape") {
        clearAll();
    } else if (key === "Backspace") {
        deleteLastCharacter();
    } else if (key === "%") {
        applyPercent();
    } else {
        return;
    }

    event.preventDefault();
};
