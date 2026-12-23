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
