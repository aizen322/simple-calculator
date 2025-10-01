const input = document.getElementById("input");
const placeholder = document.getElementById("placeholder");

// Select all buttons with id="digitBtn" (note: duplicated IDs are invalid HTML; consider using classes)
const digitBtns = document.querySelectorAll("button[id='digitBtn']");
const operatorBtns = document.querySelectorAll("button[id='operatorBtn']");

// State variables for calculator logic
let firstOperand = null;
let currentOperator = null;
let waitingForOperand = false;

// Operator mapping for symbols and calculations
const opMap = {
  add: '+',
  minus: '-',
  multiply: '*',
  divide: '/'
};

function performCalculation(a, op, b) {
  switch (op) {
    case 'add': return a + b;
    case 'minus': return a - b;
    case 'multiply': return a * b;
    case 'divide': return b === 0 ? 0 : a / b; // Avoid division by zero
    default: return b;
  }
}

// Function to update display (simplified for expression handling)
function updateDisplay() {
  // For now, placeholder is managed explicitly by operators/equals; this handles basic empty state
  if (input.textContent.trim() === '' || input.textContent.trim() === '0') {
    input.textContent = '0';
  }
}

// Initialize display
input.textContent = '0';
placeholder.textContent = '';
updateDisplay();

// Digit button logic (updated to handle waitingForOperand)
digitBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let digit = btn.textContent.trim();
    if (!digit || isNaN(parseFloat(digit))) {
      digit = btn.value || "";
    }
    if (waitingForOperand || input.textContent === '0') {
      input.textContent = digit;
      waitingForOperand = false;
    } else {
      input.textContent += digit;
    }
    updateDisplay();
  });
});

// Operator button logic (updated to prevent auto-calculation on repeated clicks)
operatorBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const inputValue = parseFloat(input.textContent);
    if (isNaN(inputValue)) {
      return; // Invalid input
    }

    if (waitingForOperand) {
     
      currentOperator = btn.value;
    } else {
      if (firstOperand !== null && currentOperator !== null) {
        // Chain operations: compute previous result
        const result = performCalculation(firstOperand, currentOperator, inputValue);
        firstOperand = result;
        input.textContent = result.toString();
      } else {
        firstOperand = inputValue;
      }
      currentOperator = btn.value;
    }

    waitingForOperand = true;

    // Update placeholder to show pending expression
    const symbol = opMap[currentOperator];
    placeholder.textContent = `${firstOperand} ${symbol}`;

    // Reset current input
    input.textContent = '0';
    updateDisplay();
  });
});

// Equals button logic (to complete operator flow)
const equalsBtn = document.getElementById('equalsBtn');
equalsBtn.addEventListener('click', () => {
  const inputValue = parseFloat(input.textContent);
  if (isNaN(inputValue) || firstOperand === null || currentOperator === null) {
    // If no operation pending, do nothing or reset
    return;
  }

  const result = performCalculation(firstOperand, currentOperator, inputValue);
  input.textContent = result.toString();

  // Update placeholder to show full expression
  const symbol = opMap[currentOperator];
  placeholder.textContent = `${firstOperand} ${symbol} ${inputValue} = `;

  // Reset state
  firstOperand = null;
  currentOperator = null;
  waitingForOperand = false;
  updateDisplay();
});

// Clear button logic
const clearBtn = document.getElementById('clearBtn');
clearBtn.addEventListener('click', () => {
  input.textContent = '0';
  placeholder.textContent = '';
  firstOperand = null;
  currentOperator = null;
  waitingForOperand = false;
  updateDisplay();
});

// Decimal point button logic
const pointBtn = document.getElementById('pointBtn');
pointBtn.addEventListener('click', () => {
  if (waitingForOperand) {
    input.textContent = '0.';
    waitingForOperand = false;
  } else if (!input.textContent.includes('.')) {
    input.textContent += '.';
  }
  updateDisplay();
});