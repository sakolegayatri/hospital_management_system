function updateDashboardStats() {
  const patients = Store.get("patients");
  const doctors = Store.get("doctors");
  const appointments = Store.get("appointments");
  const bills = Store.get("bills");
  const revenue = bills.filter((bill) => bill.status === "Paid").reduce((sum, bill) => sum + Number(bill.amount), 0);

  const map = {
    totalPatients: patients.length,
    totalDoctors: doctors.length,
    totalAppointments: appointments.length,
    totalRevenue: money(revenue)
  };

  Object.entries(map).forEach(([key, value]) => {
    document.querySelectorAll(`[data-stat="${key}"]`).forEach((node) => {
      node.textContent = value;
    });
  });
}

function renderRecentLists() {
  const recentPatients = document.querySelector("[data-recent-patients]");
  if (recentPatients) {
    recentPatients.innerHTML = Store.get("patients").slice(0, 4).map((patient) => `
      <article class="mini-item">
        <div><strong>${sanitize(patient.name)}</strong><span>${sanitize(patient.phone)}</span></div>
        ${statusBadge(patient.status)}
      </article>
    `).join("");
  }

  const recentAppointments = document.querySelector("[data-recent-appointments]");
  if (recentAppointments) {
    recentAppointments.innerHTML = Store.get("appointments").slice(0, 4).map((appointment) => `
      <article class="mini-item">
        <div><strong>${sanitize(appointment.patientName)}</strong><span>${sanitize(appointment.doctorName)} · ${sanitize(appointment.date)}</span></div>
        ${statusBadge(appointment.status)}
      </article>
    `).join("");
  }
}

function createChart(canvas, type, labels, datasets) {
  if (!canvas || typeof Chart === "undefined") return;
  return new Chart(canvas, {
    type,
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } },
      scales: type === "doughnut" ? {} : { y: { beginAtZero: true } }
    }
  });
}

function initCharts() {
  createChart(document.querySelector("#revenueChart"), "line", ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], [{
    label: "Revenue",
    data: [7200, 9600, 11200, 13400, 15800, 18100],
    borderColor: "#2563EB",
    backgroundColor: "rgba(37, 99, 235, 0.12)",
    fill: true,
    tension: 0.4
  }]);

  createChart(document.querySelector("#appointmentChart"), "doughnut", ["Pending", "Approved", "Completed"], [{
    label: "Appointments",
    data: [
      Store.get("appointments").filter((item) => item.status === "Pending").length,
      Store.get("appointments").filter((item) => item.status === "Approved").length,
      Store.get("appointments").filter((item) => item.status === "Completed").length
    ],
    backgroundColor: ["#F59E0B", "#22C55E", "#2563EB"]
  }]);

  createChart(document.querySelector("#patientGrowthChart"), "bar", ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], [{
    label: "Patients",
    data: [210, 260, 330, 390, 450, 520],
    backgroundColor: "#10B981",
    borderRadius: 10
  }]);
}

document.addEventListener("DOMContentLoaded", () => {
  updateDashboardStats();
  renderRecentLists();
  initCharts();
});
