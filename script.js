/* =======================================================
   UnifiedMentor – Advanced Calculator
   Handles: arithmetic, keyboard, order‑of‑ops, √, memory
======================================================= */

const display = document.getElementById("result");
const history = document.getElementById("history");
let expression = "";       // running expression as string
let memory = 0;            // M+/M-/MR/MC
let lastKey = "";          // to support chaining
const keyMap = {};
/* -----------------------------------------
   BUTTON MAPPING
----------------------------------------- */
document.querySelectorAll("#buttons button").forEach((btn) => {
  btn.addEventListener("click", () => handleInput(btn));
  const key = btn.dataset.key;
  if (key) keyMap[key] = btn; // register keyboard shortcut
});

/* Keyboard support */

window.addEventListener("keydown", (e) => {
  const key = e.key;
  if (keyMap[key]) {
    e.preventDefault();
    keyMap[key].click();
  }
  // support numeric & operator keys directly
  else if (/^[0-9.]$/.test(key)) append(key);
  else if (/[+\-*/]/.test(key)) operator(convert(key));
  else if (key === "Enter") equals();
});

function convert(k) {
  return k === "*" ? "×" : k === "/" ? "÷" : k;
}

/* -----------------------------------------
   INPUT HANDLERS
----------------------------------------- */
function handleInput(btn) {
  if (btn.dataset.num !== undefined) append(btn.dataset.num);
  else if (btn.dataset.op) operator(btn.dataset.op);
  else if (btn.id === "equals") equals();
  else if (btn.classList.contains("fn")) {
    if (btn.textContent === "C") clearAll();
    else if (btn.textContent === "⌫") backspace();
    else if (btn.dataset.op === "√") squareRoot();
  } else if (btn.classList.contains("mem")) memoryFn(btn.dataset.mem);
}

function append(char) {
  // Prevent multiple decimals in one number
  if (char === "." && /(\.\d*)?$/.test(expression.split(/[-+×÷]/).pop()))
    return;
  // Replace leading zero
  if (/^0$/.test(expression.split(/[-+×÷]/).pop()) && char !== ".") {
    expression = expression.slice(0, -1);
  }
  expression += char;
  updateDisplay();
}

function operator(op) {
  if (!expression) return; // no leading operator
  // Prevent double operator
  if (/[+\-×÷]$/.test(expression)) {
    expression = expression.slice(0, -1) + op;
  } else {
    expression += op;
  }
  updateDisplay();
}

function squareRoot() {
  if (!expression) return;
  try {
    const val = evaluate(expression);
    if (val < 0) throw "√ of negative";
    expression = Math.sqrt(val).toString();
    updateDisplay(true);
  } catch (err) {
    showError(err);
  }
}

/* MEMORY (M+, M-, MR, MC) */
function memoryFn(action) {
  const current = evaluateSafe(expression || "0");
  switch (action) {
    case "MC":
      memory = 0;
      break;
    case "MR":
      expression += memory.toString();
      break;
    case "M+":
      memory += current;
      break;
    case "M-":
      memory -= current;
      break;
  }
  updateDisplay(action === "MR");
}

/* -----------------------------------------
   CORE EVALUATION
----------------------------------------- */
function equals() {
  if (!expression) return;
  try {
    const result = evaluate(expression);
    history.textContent = expression + " =";
    expression = result.toString();
    updateDisplay(true);
  } catch (err) {
    showError(err);
  }
}

function evaluate(expr) {
  // Replace human‑friendly ops to JS
  const jsExpr = expr.replace(/×/g, "*").replace(/÷/g, "/");
  const result = Function(`'use strict'; return (${jsExpr})`)();
  if (!isFinite(result)) throw "Math Error";
  return Number(result.toPrecision(12)); // trim float noise
}

function evaluateSafe(expr) {
  try {
    return evaluate(expr);
  } catch {
    return 0;
  }
}

/* -----------------------------------------
   UTILITIES
----------------------------------------- */
function clearAll() {
  expression = "";
  history.textContent = "";
  updateDisplay();
}

function backspace() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function updateDisplay(resetHistory = false) {
  display.value = expression || "0";
  if (resetHistory) history.textContent = "";
}

function showError(msg) {
  history.textContent = msg;
  expression = "";
  updateDisplay();
}
