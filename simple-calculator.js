let display = document.getElementById('display');
let buttons = document.querySelectorAll('.btn');
let displayValue1 = null;
let displayValue2 = null;
let currentOperator = '';

const Addition = (displayValue1, displayValue2) => {
    return displayValue1 + displayValue2;
}
const Subtraction = (displayValue1, displayValue2) => {
    return displayValue1 - displayValue2;
}   
const Multiplication = (displayValue1, displayValue2) => {
    return displayValue1 * displayValue2;
}
const Division = (displayValue1, displayValue2) => {
    return displayValue1 / displayValue2;
}
const Clear = () => {
    displayValue1 = null;
    displayValue2 = null;
    currentOperator = '';
    display.value = '';
}

function Calculate() {
    if (displayValue1 === null || display.value === '' || currentOperator === '') {
        return;
    }

    displayValue2 = parseFloat(display.value);
    let result = 0;

    if (currentOperator === '+') {
        result = Addition(displayValue1, displayValue2);
    }
    if (currentOperator === '-') {
        result = Subtraction(displayValue1, displayValue2);
    }
    if (currentOperator === '*') {
        result = Multiplication(displayValue1, displayValue2);
    }
    if (currentOperator === '/') {
        result = Division(displayValue1, displayValue2);
    }

    display.value = result;
    displayValue1 = result;
    displayValue2 = null;
}

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;

        if (value >= '0' && value <= '9') {
            display.value += value;
            return;
        }

        if (value === '.') {
            if (!display.value.includes('.')) {
                display.value += value;
            }
            return;
        }

        if (value === 'C') {
            Clear();
            return;
        }

        if (value === '=') {
            Calculate();
            currentOperator = '';
            return;
        }

        if (value === '+' || value === '-' || value === '*' || value === '/') {
            if (display.value === '' && displayValue1 !== null) {
                currentOperator = value;
                return;
            }

            if (display.value !== '' && displayValue1 === null) {
                displayValue1 = parseFloat(display.value);
                currentOperator = value;
                display.value = '';
                return;
            }

            if (display.value !== '' && displayValue1 !== null) {
                Calculate();
                currentOperator = value;
                display.value = '';
            }
        }
    });
});

