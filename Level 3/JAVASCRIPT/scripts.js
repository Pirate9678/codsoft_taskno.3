// Simple calculator: button handlers below build up an expression
// string and evaluate it when '=' is pressed.
//
// `display` is the read-out element; `currentInput` holds the
// expression being typed, which the display mirrors.
let display = document.getElementById('display');
let currentInput = '';

// Append a digit or symbol to the expression and show it.
function appendToDisplay(value) {
    currentInput += value;
    display.value = currentInput;
}

// Reset both the stored expression and the visible display.
function clearDisplay() {
    currentInput = '';
    display.value = '';
}

// Append an operator only when there is input and it is not already
// the last character, so expressions like "5++3" cannot be entered.
function operate(operator) {
    if (currentInput !== '' && currentInput.slice(-1) !== operator) {
        appendToDisplay(operator);
    }
}

// Evaluate the current expression; on a syntax error show 'Error'
// and clear the stored input so the next entry starts fresh.
function calculateResult() {
    try {
        let result = eval(currentInput);
        display.value = result;
        currentInput = result.toString();
    } catch (error) {
        display.value = 'Error';
        currentInput = '';
    }
}
// Remove the last character shown on the display (backspace key).
function deleteLast() {
    let display = document.getElementById('display');
    display.value = display.value.slice(0, -1);
}
