let display = document.getElementById("display");

let firstOperand = null;
let operator = null;
let waitingForSecond = false;

function updateDisplay(value) {
  display.textContent = value;
}

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    let value = btn.textContent;

    // Number buttons
    if (btn.classList.contains("num")) {
      if (waitingForSecond) {
        display.textContent = value;
        waitingForSecond = false;
      } else {
        if (display.textContent === "0" && value !== ".") {
          display.textContent = value;
        } else {
          if (value === "." && display.textContent.includes(".")) return;
          display.textContent += value;
        }
      }
    }

    // Operators
    if (btn.classList.contains("operator")) {
      let currentValue = parseFloat(display.textContent);

      if (firstOperand === null) {
        firstOperand = currentValue;
      } else if (operator) {
        firstOperand = compute(firstOperand, currentValue, operator);
        updateDisplay(firstOperand);
      }

      operator = btn.dataset.operator;
      waitingForSecond = true;
    }

    // Actions (clear, plus-minus, percent)
    let act = btn.dataset.action;

    if (act === "clear") {
      display.textContent = "0";
      firstOperand = null;
      operator = null;
      waitingForSecond = false;
    }

    if (act === "plusminus") {
      display.textContent = String(parseFloat(display.textContent) * -1);
    }

    if (act === "percent") {
      display.textContent = String(parseFloat(display.textContent) / 100);
    }

    if (act === "equal") {
      if (operator === null) return;

      let secondValue = parseFloat(display.textContent);
      let result = compute(firstOperand, secondValue, operator);

      updateDisplay(result);
      firstOperand = result;
      operator = null;
      waitingForSecond = true;
    }
  });
});

// Calculation logic
function compute(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "×": return a * b;
    case "÷": return b === 0 ? "Error" : a / b;
    default: return b;
  }
}
