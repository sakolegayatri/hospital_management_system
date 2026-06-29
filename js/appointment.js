function initAppointmentForm() {
  const form = document.querySelector("[data-appointment-form]");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const requestedDoctor = params.get("doctor");
  if (requestedDoctor) {
    const select = form.querySelector("[name='doctorId']");
    window.setTimeout(() => {
      select.value = requestedDoctor;
    }, 0);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    const doctors = Store.get("doctors");
    const doctor = doctors.find((item) => item.id === values.doctorId);
    const appointments = Store.get("appointments");
    const clash = appointments.some((item) => item.doctorId === values.doctorId && item.date === values.date && item.time === values.time && item.status !== "Cancelled");

    if (!doctor || clash) {
      setAlert(document.querySelector("[data-appointment-alert]"), clash ? "This doctor already has an appointment at that time." : "Please choose a doctor.");
      return;
    }

    Store.add("appointments", {
      id: `A-${Date.now().toString().slice(-5)}`,
      patientName: sanitize(values.patientName),
      doctorId: doctor.id,
      doctorName: doctor.name,
      department: doctor.department,
      date: values.date,
      time: values.time,
      status: "Pending",
      reason: sanitize(values.reason)
    });

    setAlert(document.querySelector("[data-appointment-alert]"), "Appointment request sent. Confirmation status is now pending.");
    form.reset();
    populateDoctorSelects();
    renderAppointmentTable();
  });
}

function renderAppointmentTable() {
  const table = document.querySelector("[data-appointment-table]");
  if (!table) return;
  const rows = Store.get("appointments");
  table.innerHTML = rows.map((item) => `
    <tr>
      <td>${sanitize(item.id)}</td>
      <td>${sanitize(item.patientName)}</td>
      <td>${sanitize(item.doctorName)}</td>
      <td>${sanitize(item.department)}</td>
      <td>${sanitize(item.date)} ${sanitize(item.time)}</td>
      <td>${statusBadge(item.status)}</td>
      <td>
        <div class="action-row">
          <button class="btn ghost small-btn" data-status-id="${sanitize(item.id)}" data-status="Approved">Approve</button>
          <button class="btn light small-btn" data-status-id="${sanitize(item.id)}" data-status="Completed">Complete</button>
          <button class="btn light small-btn" data-status-id="${sanitize(item.id)}" data-status="Cancelled">Cancel</button>
        </div>
      </td>
    </tr>
  `).join("");

  table.querySelectorAll("[data-status-id]").forEach((button) => {
    button.addEventListener("click", () => {
      Store.update("appointments", button.dataset.statusId, { status: button.dataset.status });
      renderAppointmentTable();
      updateDashboardStats();
    });
  });
}

function renderCalendarStrip() {
  const strip = document.querySelector("[data-calendar-strip]");
  if (!strip) return;
  const appointments = Store.get("appointments");
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);
    const iso = date.toISOString().slice(0, 10);
    return { iso, label: date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }) };
  });
  strip.innerHTML = days.map((day) => {
    const count = appointments.filter((item) => item.date === day.iso).length;
    return `<article class="calendar-day"><strong>${day.label}</strong><span>${count} appointments</span></article>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  initAppointmentForm();
  renderAppointmentTable();
  renderCalendarStrip();
});
