const form = document.getElementById("converter-form");
const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("from-unit");
const errorMessage = document.getElementById("error");
const celsiusOutput = document.getElementById("celsius");
const fahrenheitOutput = document.getElementById("fahrenheit");
const kelvinOutput = document.getElementById("kelvin");
const resultNote = document.getElementById("result-note");

function formatTemperature(value) {
  // Avoid displaying negative zero after rounding.
  const rounded = Math.abs(value) < 0.005 ? 0 : value;
  return rounded.toFixed(2);
}

function convertToCelsius(value, unit) {
  if (unit === "C") return value;
  if (unit === "F") return (value - 32) * 5 / 9;
  return value - 273.15;
}

function showError(message) {
  errorMessage.textContent = message;
  celsiusOutput.textContent = "—";
  fahrenheitOutput.textContent = "—";
  kelvinOutput.textContent = "—";
  resultNote.textContent = "Please correct the input and try again.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.textContent = "";

  const rawValue = temperatureInput.value.trim();
  if (rawValue === "") {
    showError("Please enter a temperature value.");
    temperatureInput.focus();
    return;
  }

  const value = Number(rawValue);
  if (!Number.isFinite(value)) {
    showError("Please enter a valid numeric temperature.");
    temperatureInput.focus();
    return;
  }

  const celsius = convertToCelsius(value, fromUnit.value);
  const kelvin = celsius + 273.15;

  // Absolute zero is 0 K, equivalent to -273.15 °C and -459.67 °F.
  if (kelvin < -1e-10) {
    showError("This temperature is below absolute zero (0 K). Please enter a physically valid value.");
    temperatureInput.focus();
    return;
  }

  const safeKelvin = Math.max(0, kelvin);
  const fahrenheit = (celsius * 9 / 5) + 32;

  celsiusOutput.textContent = formatTemperature(celsius);
  fahrenheitOutput.textContent = formatTemperature(fahrenheit);
  kelvinOutput.textContent = formatTemperature(safeKelvin);
  resultNote.textContent = `Converted from ${fromUnit.options[fromUnit.selectedIndex].text}.`;
});

temperatureInput.addEventListener("input", () => {
  if (errorMessage.textContent) errorMessage.textContent = "";
});
