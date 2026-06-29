function initPrescriptionForm() {
  const form = document.querySelector("[data-prescription-form]");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    Store.add("records", {
      id: `R-${Date.now().toString().slice(-4)}`,
      patientName: sanitize(values.patientName),
      diagnosis: sanitize(values.diagnosis),
      prescription: sanitize(values.prescription),
      report: sanitize(values.report || "Report uploaded")
    });
    setAlert(document.querySelector("[data-prescription-alert]"), "Prescription and report saved to medical records.");
    form.reset();
    renderDoctorTables();
  });
}

function renderDoctorTables() {
  const appointmentRows = document.querySelector("[data-doctor-appointment-table]");
  if (appointmentRows) {
    appointmentRows.innerHTML = Store.get("appointments").map((item) => `
      <tr>
        <td>${sanitize(item.id)}</td>
        <td>${sanitize(item.patientName)}</td>
        <td>${sanitize(item.date)} ${sanitize(item.time)}</td>
        <td>${sanitize(item.reason)}</td>
        <td>${statusBadge(item.status)}</td>
      </tr>
    `).join("");
  }

  const patientList = document.querySelector("[data-doctor-patient-list]");
  if (patientList) {
    patientList.innerHTML = Store.get("patients").slice(0, 5).map((patient) => `
      <article class="mini-item">
        <div><strong>${sanitize(patient.name)}</strong><span>${sanitize(patient.phone)}</span></div>
        ${statusBadge(patient.status)}
      </article>
    `).join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initPrescriptionForm();
  renderDoctorTables();
});
