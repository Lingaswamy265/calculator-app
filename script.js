const display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        // Replace custom operators for calculation
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        // Use eval for calculation. Caution: not for production with user input.
        display.value = eval(expression);
    } catch (error) {
        display.value = 'Error';
    }
}