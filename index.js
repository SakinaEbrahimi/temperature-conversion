let toFahrenheit = document.getElementById("toFahrenheit");
let toCelsius = document.getElementById("toCelsius");
let textBox = document.getElementById("textBox");
let resultCal = document.getElementById("resultCal");

function convert() {
  let result;
  let temp = Number(textBox.value);
  if (toFahrenheit.checked) {
    result = temp * 1.8 + 32;
    resultCal.textContent = result.toFixed(1) + " F";
  } else {
    result = (temp - 32) / 1.8;
    resultCal.textContent = result.toFixed(1) + " C";
  }
}
