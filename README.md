📱 Calculator Project

A clean, modern calculator built using HTML, CSS, and JavaScript.
This project was created to practice and strengthen core JavaScript skills such as DOM manipulation, event handling, function structuring, and implementing logical operations.

🎯 Project Purpose

The main goal of this project is to learn JavaScript through hands-on building.
Instead of just reading theory, this calculator helps understand:

How to interact with the DOM

How to store and update state (operand, operator, display value)

How event listeners work

How to structure logic inside functions

How arithmetic operations are computed in a real application

Handling edge cases (decimals, percent, division by zero, etc.)

✨ Features

✔️ Basic arithmetic operations: Add, Subtract, Multiply, Divide
✔️ Decimal support
✔️ Plus/Minus (±) toggle
✔️ Percentage (%) calculation
✔️ Clear (C) button
✔️ Smart input handling (no multiple decimals, clean reset behavior)
✔️ Error handling for division by zero
✔️ Smooth and minimal UI

🧠 How the Logic Works

The calculator uses three core variables:

let firstOperand = null;
let operator = null;
let waitingForSecond = false;


These help track:

The first number

The selected operator

When to start typing a new number

When to compute the result

The compute() function performs the actual calculation:

function compute(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "×": return a * b;
    case "÷": return b === 0 ? "Error" : a / b;
    default: return b;
  }
}

🛠️ Technologies Used

HTML5 – Structure

CSS3 – UI Design (soft colors, rounded layout)

JavaScript – Core logic and interactivity

📚 What I Learned

By building this project, I learned:

How to read button values and update the display

How to manage calculator state

How to handle multiple operations in sequence

How to break down logic into functions

How to create real-world projects with pure JavaScript

🚀 Future Improvements

Add keyboard support

Add scientific calculator functions

Add animations and sound

Add dark/light mode
