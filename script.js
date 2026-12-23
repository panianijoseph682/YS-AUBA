const search = document.querySelector("#search");
const rows = [...document.querySelectorAll("#plan-table tbody tr")];
const empty = document.querySelector("#empty");
search.addEventListener("input", () => {
  const q = search.value.trim().toLowerCase();
  let visible = 0;
  rows.forEach(row => {
    const match = (row.dataset.search || row.textContent).toLowerCase().includes(q);
    row.hidden = !match;
    if (match) visible++;
  });
  empty.hidden = visible !== 0;
});
document.querySelector("#year").textContent = new Date().getFullYear();

// Calculator values mirror the product figures displayed in the supplied plan graphic.
const plans = [
  {name:"New User Gift Pack", amount:100, cycle:3, total:125.94, income:25.94},
  {name:"YS - Gloves", amount:100, cycle:5, total:115.25, income:15.25},
  {name:"YS - Glasses", amount:320, cycle:10, total:389.88, income:69.88},
  {name:"YS - Helmet", amount:700, cycle:15, total:858.70, income:158.70},
  {name:"YS - Bike Computer", amount:900, cycle:20, total:1160.20, income:260.20},
  {name:"YS - Heart Rate Strap", amount:1550, cycle:32, total:2260.32, income:710.32},
  {name:"YS - Action Camera", amount:2200, cycle:45, total:3528.70, income:1328.70},
  {name:"YS - Shared Power Bank", amount:4000, cycle:60, total:7446.00, income:3446.00},
  {name:"YS - Shared Wheelchair", amount:7500, cycle:80, total:15400.00, income:7900.00},
  {name:"YS - Shared Massage Chair", amount:12000, cycle:100, total:29110.00, income:17110.00},
  {name:"YS - Shared EV Charging Pile", amount:16400, cycle:155, total:48638.20, income:32238.20},
  {name:"YS - Shared Car", amount:28700, cycle:220, total:114013.40, income:85313.40}
];
const productSelect = document.querySelector("#calc-product");
const quantityInput = document.querySelector("#calc-quantity");
const money = value => new Intl.NumberFormat("en-US", {style:"currency",currency:"USD"}).format(value);
function updateCalculator() {
  const plan = plans[Number(productSelect.value)] || plans[0];
  const quantity = Math.max(1, Math.min(1000, Math.floor(Number(quantityInput.value) || 1)));
  quantityInput.value = quantity;
  const principal = plan.amount * quantity;
  const gross = plan.total * quantity;
  const income = plan.income * quantity;
  const fee = gross * 0.05;
  const net = gross - fee;
  const daily = income / plan.cycle;
  document.querySelector("#calc-plan-facts").textContent = `Cycle: ${plan.cycle} days · Listed amount: ${money(plan.amount)} per unit · Quantity: ${quantity}`;
  document.querySelector("#calc-principal").textContent = money(principal);
  document.querySelector("#calc-gross").textContent = money(gross);
  document.querySelector("#calc-fee").textContent = money(fee);
  document.querySelector("#calc-net").textContent = money(net);
  document.querySelector("#calc-income").textContent = money(income);
  document.querySelector("#calc-daily").textContent = money(daily);
  document.querySelector("#calc-monthly").textContent = money(daily * 30);
  document.querySelector("#calc-yearly").textContent = money(daily * 365);
}
productSelect.addEventListener("change", updateCalculator);
quantityInput.addEventListener("input", updateCalculator);
updateCalculator();
