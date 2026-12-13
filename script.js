const display = document.getElementById("display")

let currentNumber = ""
let previousNumber = ""
let operator = ""

updateDisplay = (value) => {
    display.value = value
}

appendNumber = (num) => {
    currentNumber += num
    updateDisplay(currentNumber)
}

chooseOperator = (op) => {
    operator = op
    previousNumber = currentNumber
    currentNumber = ""
}

calculate = () => {
    const prev = parseFloat(previousNumber)
    const curr = parseFloat(currentNumber)
    let result;

    if (operator === "+") {
        result = prev + curr
    }
    if (operator === "-") {
        result = prev - curr
    }
    if (operator === "*") {
        result = prev * curr
    }
    if (operator === "/") {
        result = prev / curr
    }

    currentNumber = result
    operator = ""
    updateDisplay(result)
}

clearDisplay = () => {
    currentNumber = ""
    previousNumber = ""
    operator = ""
    updateDisplay("")
}