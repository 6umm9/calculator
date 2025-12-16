function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) return "undefined";
    return a / b;
}

function operate(op, num1, num2) {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    let result;

    switch (op) {
        case "+":
            result = add(n1, n2);
            break;
        case "-":
            result = subtract(n1, n2);
            break;
        case "*":
            result = multiply(n1, n2);
            break;
        case "/":
            result = divide(n1, n2);
            break;
        default:
            return null;
    }

    if (typeof result === 'number') {
        return Math.round(result * 1000) / 1000;
    }
    return result;
}

let displayValue = '0';
let firstOperand = null;
let currentOperator = null;
let waitingForSecondOperand = false;

const display = document.querySelector('#display');
const buttons = document.querySelectorAll('button');

function updateDisplay() {
    display.textContent = displayValue;
}

function inputDigit(digit) {
    if (waitingForSecondOperand) {
        displayValue = digit;
        waitingForSecondOperand = false;
    } else {
        displayValue = displayValue === '0' ? digit : displayValue + digit;
    }
}

function handleOperator(nextOperator) {
    const inputValue = parseFloat(displayValue);

    if (currentOperator && waitingForSecondOperand) {
        currentOperator = nextOperator;
        return;
    }

    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (currentOperator) {
        const result = operate(currentOperator, firstOperand, inputValue);
        displayValue = `${result}`;
        firstOperand = result;
    }

    waitingForSecondOperand = true;
    currentOperator = nextOperator;
}

function handleEquals() {
    if (currentOperator === null || waitingForSecondOperand) return;

    const inputValue = parseFloat(displayValue);
    const result = operate(currentOperator, firstOperand, inputValue);
    displayValue = `${result}`;
    firstOperand = null;
    currentOperator = null;
    waitingForSecondOperand = true;
}

function resetCalculator() {
    displayValue = '0';
    firstOperand = null;
    currentOperator = null;
    waitingForSecondOperand = false;
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.classList.contains('digit')) {
            inputDigit(button.textContent);
            updateDisplay();
        } else if (button.classList.contains('operator')) {
            const op = button.textContent;
            if (op === '=') {
                handleEquals();
            } else {
                handleOperator(op);
            }
            updateDisplay();
        } else if (button.classList.contains('clear')) {
            resetCalculator();
            updateDisplay();
        }
    });
});
