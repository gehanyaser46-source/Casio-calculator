let screen = document.getElementById("screen");
let expression = "";
let resultExp = "";

function append(val) {
  expression += val;
  resultExp += val;
  updateScreen();
}

function clearScreen() {
  expression = "";
  resultExp = "";
  screen.innerText = "0";
}

function deleteLast() {
  expression = expression.slice(0, -1);
  resultExp = resultExp.slice(0, -1);
  screen.innerText = expression || "0";
}

// 👇 الجذر (يظهر √ لكن يتحسب صح)
function sqrt() {
  expression += "√(";
  resultExp += "Math.sqrt(";
  updateScreen();
}

// 👇 التربيع
function square() {
  expression += "^2";
  resultExp += "**2";
  updateScreen();
}

// 👇 log
function log() {
  expression += "log(";
  resultExp += "Math.log10(";
  updateScreen();
}

function calculate() {
  try {
    let finalExp = resultExp + ")".repeat(countBrackets());
    let result = eval(finalExp);
    screen.innerText = result;

    expression = result.toString();
    resultExp = result.toString();
  } catch {
    screen.innerText = "Error";
    expression = "";
    resultExp = "";
  }
}

function updateScreen() {
  screen.innerText = expression;
}

function countBrackets() {
  let open = (resultExp.match(/\(/g) || []).length;
  let close = (resultExp.match(/\)/g) || []).length;
  return open - close;
}