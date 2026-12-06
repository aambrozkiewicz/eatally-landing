import "../contact.js";

export function calculateAdditionalSales({ orders, basket, days }) {
  if (!Number.isInteger(orders) || orders < 0 || orders > 10000 ||
      !Number.isFinite(basket) || basket < 1 || basket > 100000 ||
      !Number.isInteger(days) || days < 1 || days > 31) return null;
  return Math.round(orders * Math.round(basket * 100) * days) / 100;
}

export function mountSalesCalculator(calculator) {
  const inputs = [...calculator.querySelectorAll("input")];
  const total = calculator.querySelector("[data-sales-total]");
  const formula = calculator.querySelector("[data-sales-formula]");
  const currency = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", maximumFractionDigits: 2 });
  const number = new Intl.NumberFormat("pl-PL");
  function update() {
    const values = Object.fromEntries(inputs.map(input => [input.name, input.valueAsNumber]));
    const result = calculateAdditionalSales(values);
    inputs.forEach(input => {
      input.setAttribute("aria-invalid", String(!input.validity.valid));
      const value = input.valueAsNumber;
      const label = input.name === "basket" ? `${number.format(value)} zł`
        : input.name === "days" ? `${number.format(value)} ${value === 1 ? "dzień" : "dni"}`
        : number.format(value);
      calculator.querySelector(`[data-value-for="${input.name}"]`).textContent = label;
      input.setAttribute("aria-valuetext", label);
    });
    if (result === null || inputs.some(input => !input.validity.valid)) {
      total.textContent = "Sprawdź wartości";
      formula.textContent = "Podaj pełną liczbę zamówień (0–10 000), wartość 1–100 000 zł i liczbę dni 1–31.";
      return;
    }
    total.textContent = currency.format(result);
    formula.textContent = `${number.format(values.orders)} × ${currency.format(values.basket)} × ${values.days} dni`;
  }
  inputs.forEach(input => input.addEventListener("input", update));
  update();
}

if (typeof document !== "undefined") {
  document.querySelectorAll("[data-sales-calculator]").forEach(mountSalesCalculator);
}
