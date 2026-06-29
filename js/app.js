const HMS_KEYS = {
  patients: "smartcare_patients",
  doctors: "smartcare_doctors",
  appointments: "smartcare_appointments",
  records: "smartcare_records",
  bills: "smartcare_bills",
  users: "smartcare_users",
  session: "smartcare_session"
};

const defaultData = {
  patients: [
    { id: "P-1001", name: "Aarav Mehta", age: 32, gender: "Male", phone: "+1 555 210 4411", address: "San Jose, CA", status: "Active" },
    { id: "P-1002", name: "Maya Johnson", age: 28, gender: "Female", phone: "+1 555 842 3901", address: "Fremont, CA", status: "Active" },
    { id: "P-1003", name: "Omar Khan", age: 47, gender: "Male", phone: "+1 555 611 7302", address: "Oakland, CA", status: "Review" },
    { id: "P-1004", name: "Elena Garcia", age: 39, gender: "Female", phone: "+1 555 906 1120", address: "Palo Alto, CA", status: "Active" }
  ],
  doctors: [
    { id: "D-201", name: "Dr. Anika Rao", department: "Cardiology", specialization: "Heart Care", experience: "12 years", rating: 4.9, availability: "Mon, Wed, Fri", image: "assets/images/doctor-female.svg" },
    { id: "D-202", name: "Dr. Daniel Lee", department: "Neurology", specialization: "Brain & Nerve", experience: "10 years", rating: 4.8, availability: "Tue, Thu, Sat", image: "assets/images/doctor-male.svg" },
    { id: "D-203", name: "Dr. Sofia Patel", department: "Pediatrics", specialization: "Child Health", experience: "9 years", rating: 4.9, availability: "Daily", image: "assets/images/doctor-female.svg" },
    { id: "D-204", name: "Dr. Marcus Chen", department: "Orthopedics", specialization: "Bone & Joint", experience: "14 years", rating: 4.7, availability: "Mon to Thu", image: "assets/images/doctor-male.svg" }
  ],
  appointments: [
    { id: "A-3001", patientName: "Aarav Mehta", doctorId: "D-201", doctorName: "Dr. Anika Rao", department: "Cardiology", date: "2026-07-02", time: "10:00", status: "Approved", reason: "Routine heart checkup" },
    { id: "A-3002", patientName: "Maya Johnson", doctorId: "D-203", doctorName: "Dr. Sofia Patel", department: "Pediatrics", date: "2026-07-03", time: "12:30", status: "Pending", reason: "Child vaccination" },
    { id: "A-3003", patientName: "Omar Khan", doctorId: "D-202", doctorName: "Dr. Daniel Lee", department: "Neurology", date: "2026-07-04", time: "09:30", status: "Completed", reason: "Migraine follow-up" }
  ],
  records: [
    { id: "R-901", patientName: "Aarav Mehta", diagnosis: "Hypertension controlled", prescription: "Amlodipine 5mg, low sodium diet", report: "Cardiology report ready" },
    { id: "R-902", patientName: "Maya Johnson", diagnosis: "Seasonal allergy", prescription: "Cetirizine 10mg for 5 days", report: "Blood panel uploaded" },
    { id: "R-903", patientName: "Omar Khan", diagnosis: "Recurring migraine", prescription: "Sumatriptan as needed", report: "MRI scan attached" }
  ],
  bills: [
    { id: "B-701", patientName: "Aarav Mehta", amount: 240, status: "Paid", date: "2026-06-12" },
    { id: "B-702", patientName: "Maya Johnson", amount: 135, status: "Pending", date: "2026-06-18" },
    { id: "B-703", patientName: "Omar Khan", amount: 620, status: "Failed", date: "2026-06-21" }
  ],
  users: [
    { name: "Admin User", email: "admin@smartcare.local", password: "Admin123", role: "admin" },
    { name: "Dr. Anika Rao", email: "doctor@smartcare.local", password: "Doctor123", role: "doctor" },
    { name: "Aarav Mehta", email: "patient@smartcare.local", password: "Patient123", role: "patient" }
  ]
};

const Store = {
  get(key) {
    return JSON.parse(localStorage.getItem(HMS_KEYS[key]) || "null") || defaultData[key] || [];
  },
  set(key, value) {
    localStorage.setItem(HMS_KEYS[key], JSON.stringify(value));
  },
  add(key, item) {
    const items = this.get(key);
    items.unshift(item);
    this.set(key, items);
    return item;
  },
  update(key, id, patch) {
    const items = this.get(key).map((item) => (item.id === id ? { ...item, ...patch } : item));
    this.set(key, items);
    return items;
  }
};

function seedData() {
  Object.keys(defaultData).forEach((key) => {
    if (!localStorage.getItem(HMS_KEYS[key])) {
      Store.set(key, defaultData[key]);
    }
  });
}

function sanitize(value) {
  return String(value || "").replace(/[<>&"']/g, (char) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "\"": "&quot;",
    "'": "&#039;"
  }[char]));
}

function statusBadge(status) {
  const normalized = String(status || "").toLowerCase();
  const type = normalized.includes("paid") || normalized.includes("approved") || normalized.includes("completed") || normalized.includes("active")
    ? "success"
    : normalized.includes("pending") || normalized.includes("review")
      ? "warning"
      : "danger";
  return `<span class="badge ${type}">${sanitize(status)}</span>`;
}

function money(value) {
  return `$${Number(value || 0).toLocaleString()}`;
}

function setAlert(target, message) {
  if (!target) return;
  target.textContent = message;
  target.classList.add("show");
  window.setTimeout(() => target.classList.remove("show"), 4200);
}

function initNavigation() {
  document.querySelectorAll(".menu-toggle").forEach((button) => {
    button.addEventListener("click", () => document.body.classList.toggle("nav-open"));
  });

  document.querySelectorAll("[data-sidebar-toggle]").forEach((button) => {
    button.addEventListener("click", () => document.body.classList.toggle("sidebar-open"));
  });

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => document.body.classList.toggle("dark-mode"));
  });
}

function initCounters() {
  document.querySelectorAll("[data-count]").forEach((counter) => {
    const end = Number(counter.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(end / 48));
    const tick = () => {
      current = Math.min(end, current + step);
      counter.textContent = current.toLocaleString();
      if (current < end) requestAnimationFrame(tick);
    };
    tick();
  });
}

function populateDoctorSelects() {
  const doctors = Store.get("doctors");
  document.querySelectorAll("[data-doctor-select]").forEach((select) => {
    select.innerHTML = `<option value="">Select Doctor</option>` + doctors.map((doctor) =>
      `<option value="${doctor.id}">${sanitize(doctor.name)} - ${sanitize(doctor.department)}</option>`
    ).join("");
  });
}

function renderDoctorCards(containerSelector = "[data-doctor-grid]", limit = null) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const query = (document.querySelector("[data-doctor-search]")?.value || "").toLowerCase();
  const department = document.querySelector("[data-department-filter]")?.value || "";
  const sourceDoctors = limit ? Store.get("doctors").slice(0, limit) : Store.get("doctors");
  const doctors = sourceDoctors
    .filter((doctor) => {
      const matchesText = `${doctor.name} ${doctor.department} ${doctor.specialization}`.toLowerCase().includes(query);
      const matchesDepartment = !department || doctor.department === department;
      return matchesText && matchesDepartment;
    });

  container.innerHTML = doctors.map((doctor) => `
    <article class="card doctor-card fade-in">
      <img class="doctor-photo" src="${sanitize(doctor.image)}" alt="${sanitize(doctor.name)}">
      <h3>${sanitize(doctor.name)}</h3>
      <div class="doctor-meta">
        <span><i class="fa-solid fa-stethoscope"></i> ${sanitize(doctor.specialization)}</span>
        <span><i class="fa-solid fa-building-user"></i> ${sanitize(doctor.department)}</span>
        <span><i class="fa-solid fa-clock"></i> ${sanitize(doctor.experience)} experience</span>
      </div>
      <p class="rating">★★★★★ <span>${sanitize(doctor.rating)}</span></p>
      <a class="btn" href="appointment.html?doctor=${encodeURIComponent(doctor.id)}"><i class="fa-solid fa-calendar-check"></i> Book</a>
    </article>
  `).join("");
}

function initAuthForms() {
  const loginForm = document.querySelector("[data-login-form]");
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(loginForm);
      const users = Store.get("users");
      const user = users.find((item) => item.email === form.get("email") && item.password === form.get("password") && item.role === form.get("role"));
      if (!user) {
        setAlert(document.querySelector("[data-login-alert]"), "Please check your email, password, and role.");
        return;
      }
      localStorage.setItem(HMS_KEYS.session, JSON.stringify({ name: user.name, role: user.role, email: user.email }));
      const routes = { admin: "admin-dashboard.html", doctor: "doctor-dashboard.html", patient: "patient-dashboard.html" };
      window.location.href = routes[user.role] || "index.html";
    });
  }

  const registerForm = document.querySelector("[data-register-form]");
  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(registerForm);
      const password = String(form.get("password") || "");
      if (password.length < 6) {
        setAlert(document.querySelector("[data-register-alert]"), "Password must be at least 6 characters.");
        return;
      }
      const user = {
        name: sanitize(form.get("name")),
        email: sanitize(form.get("email")),
        password,
        role: "patient"
      };
      Store.add("users", user);
      Store.add("patients", {
        id: `P-${Date.now().toString().slice(-5)}`,
        name: user.name,
        age: Number(form.get("age")),
        gender: sanitize(form.get("gender")),
        phone: sanitize(form.get("phone")),
        address: sanitize(form.get("address")),
        status: "Active"
      });
      setAlert(document.querySelector("[data-register-alert]"), "Registration completed. You can now log in as a patient.");
      registerForm.reset();
    });
  }
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    setAlert(document.querySelector("[data-contact-alert]"), "Thank you. SmartCare will contact you shortly.");
    form.reset();
  });
}

function initSearchControls() {
  document.querySelectorAll("[data-doctor-search], [data-department-filter]").forEach((control) => {
    control.addEventListener("input", () => renderDoctorCards());
  });
}

document.addEventListener("DOMContentLoaded", () => {
  seedData();
  initNavigation();
  initCounters();
  populateDoctorSelects();
  renderDoctorCards("[data-home-doctors]", 4);
  renderDoctorCards();
  initAuthForms();
  initContactForm();
  initSearchControls();
});
