const categorySelect = document.querySelector("#category");
const inputValue = document.querySelector("#inputValue");
const fromUnit = document.querySelector("#fromUnit");
const toUnit = document.querySelector("#toUnit");
const result = document.querySelector("#result");
const errorMessage = document.querySelector("#errorMessage");

const units = {
  length: { m: "Mètre (m)", km: "Kilomètre (km)", cm: "Centimètre (cm)", mm: "Millimètre (mm)" },
  mass: { kg: "Kilogramme (kg)", g: "Gramme (g)", mg: "Milligramme (mg)", t: "Tonne (t)" },
  temperature: { C: "Celsius (°C)", F: "Fahrenheit (°F)", K: "Kelvin (K)" }
};

function fillUnits() {
  const selectedCategory = categorySelect.value;
  const previousFrom = fromUnit.value;
  const previousTo = toUnit.value;
  fromUnit.replaceChildren();
  toUnit.replaceChildren();

  Object.entries(units[selectedCategory]).forEach(([code, label]) => {
    fromUnit.add(new Option(label, code));
    toUnit.add(new Option(label, code));
  });

  if (units[selectedCategory][previousFrom]) fromUnit.value = previousFrom;
  if (units[selectedCategory][previousTo]) toUnit.value = previousTo;
  if (fromUnit.value === toUnit.value && toUnit.options.length > 1) toUnit.selectedIndex = 1;
  convertValue();
}

function convertTemperature(value, from, to) {
  let celsius;
  if (from === "C") celsius = value;
  if (from === "F") celsius = (value - 32) * 5 / 9;
  if (from === "K") celsius = value - 273.15;
  if (to === "C") return celsius;
  if (to === "F") return celsius * 9 / 5 + 32;
  return celsius + 273.15;
}

function convertValue() {
  errorMessage.textContent = "";
  const rawValue = inputValue.value;
  if (rawValue.trim() === "" || !Number.isFinite(Number(rawValue))) {
    result.textContent = "Saisissez une valeur numérique.";
    return;
  }

  const value = Number(rawValue);
  const from = fromUnit.value;
  const to = toUnit.value;
  let converted;

  if (categorySelect.value === "temperature") {
    if (from === "K" && value < 0) {
      errorMessage.textContent = "La température en Kelvin ne peut pas être négative.";
      result.textContent = "Conversion impossible.";
      return;
    }
    converted = convertTemperature(value, from, to);
  } else {
    const factors = categorySelect.value === "length"
      ? { m: 1, km: 1000, cm: 0.01, mm: 0.001 }
      : { kg: 1, g: 0.001, mg: 0.000001, t: 1000 };
    converted = value * factors[from] / factors[to];
  }

  result.textContent = `${Number(converted.toFixed(6))} ${to}`;
}

categorySelect.addEventListener("change", fillUnits);
document.querySelector("#convertButton").addEventListener("click", convertValue);
inputValue.addEventListener("input", convertValue);
fromUnit.addEventListener("change", convertValue);
toUnit.addEventListener("change", convertValue);

document.querySelector("#swapButton").addEventListener("click", () => {
  const oldFrom = fromUnit.value;
  fromUnit.value = toUnit.value;
  toUnit.value = oldFrom;
  convertValue();
});

fillUnits();
