function renderBilling() {
  const billRows = document.querySelector("[data-billing-table]");
  if (!billRows) return;
  billRows.innerHTML = Store.get("bills").map((bill) => `
    <tr>
      <td>${sanitize(bill.id)}</td>
      <td>${sanitize(bill.patientName)}</td>
      <td>${money(bill.amount)}</td>
      <td>${sanitize(bill.date)}</td>
      <td>${statusBadge(bill.status)}</td>
      <td><button class="btn ghost small-btn"><i class="fa-solid fa-download"></i> Invoice</button></td>
    </tr>
  `).join("");
}

function initBillingForm() {
  const form = document.querySelector("[data-billing-form]");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    Store.add("bills", {
      id: `B-${Date.now().toString().slice(-4)}`,
      patientName: sanitize(values.patientName),
      amount: Number(values.amount),
      status: sanitize(values.status),
      date: values.date || new Date().toISOString().slice(0, 10)
    });
    setAlert(document.querySelector("[data-billing-alert]"), "Invoice generated and saved.");
    form.reset();
    renderBilling();
    updateDashboardStats();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderBilling();
  initBillingForm();
});
