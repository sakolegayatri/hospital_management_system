function renderPatientDashboard() {
  const sessionName = document.querySelector("[data-session-name]");
  const session = JSON.parse(localStorage.getItem(HMS_KEYS.session) || "null");
  if (sessionName && session) sessionName.textContent = session.name;

  const patientRows = document.querySelector("[data-patient-table]");
  if (patientRows) {
    const query = (document.querySelector("[data-patient-search]")?.value || "").toLowerCase();
    patientRows.innerHTML = Store.get("patients")
      .filter((patient) => `${patient.name} ${patient.phone} ${patient.status}`.toLowerCase().includes(query))
      .map((patient) => `
        <tr>
          <td>${sanitize(patient.id)}</td>
          <td>${sanitize(patient.name)}</td>
          <td>${sanitize(patient.age)}</td>
          <td>${sanitize(patient.phone)}</td>
          <td>${statusBadge(patient.status)}</td>
        </tr>
      `).join("");
  }

  const recordRows = document.querySelector("[data-record-table]");
  if (recordRows) {
    recordRows.innerHTML = Store.get("records").map((record) => `
      <tr>
        <td>${sanitize(record.id)}</td>
        <td>${sanitize(record.patientName)}</td>
        <td>${sanitize(record.diagnosis)}</td>
        <td>${sanitize(record.prescription)}</td>
        <td><button class="btn ghost small-btn"><i class="fa-solid fa-download"></i> Download</button></td>
      </tr>
    `).join("");
  }
}

function initPatientSearch() {
  document.querySelectorAll("[data-patient-search]").forEach((input) => {
    input.addEventListener("input", renderPatientDashboard);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderPatientDashboard();
  initPatientSearch();
});
