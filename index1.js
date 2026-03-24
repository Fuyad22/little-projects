const number1 = document.getElementById("number1");
const number2 = document.getElementById("number2");
const result = document.getElementById("result");

if (result) {
    result.textContent = "The result of this is:";
}

function getNumbers() {
    const first = parseFloat(number1.value);
    const second = parseFloat(number2.value);

    if (Number.isNaN(first) || Number.isNaN(second)) {
        result.textContent = "The result of this is Please enter both numbers.";
        return null;
    }

    return { first, second };
}

function add() {
    if (!result) {
        return;
    }

    const numbers = getNumbers();
    if (!numbers) {
        return;
    }

    const sum = numbers.first + numbers.second;
    result.textContent = `The result of this is ${sum}`;
}

function subtract() {
    if (!result) {
        return;
    }

    const numbers = getNumbers();
    if (!numbers) {
        return;
    }

    const difference = numbers.first - numbers.second;
    result.textContent = `The result of this is ${difference}`;
}


