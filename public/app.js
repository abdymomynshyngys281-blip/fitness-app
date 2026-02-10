// ====== CONFIG ======
const API_BASE = ""; // если фронт раздаётся тем же сервером: "" (лучше так)
// если отдельный фронт: "http://localhost:5050"

const ENDPOINTS = {
  register: "/api/auth/register",
  login: "/api/auth/login",
  trainers: "/api/trainers",
  classes: "/api/classes",
  memberships: "/api/memberships", // если у тебя другой путь — поменяй тут
  bookings: "/api/bookings",
  myBookings: "/api/bookings/me",
  me: "/api/users/me",
};

// ====== HELPERS ======
const $ = (id) => document.getElementById(id);

function toast(msg) {
  $("toastBody").textContent = msg;
  new bootstrap.Toast($("toast"), { delay: 2500 }).show();
}

function setAuthMsg(msg, isError = false) {
  $("authMsg").textContent = msg;
  $("authMsg").className = "small " + (isError ? "text-danger" : "muted");
}

function getToken() {
  return localStorage.getItem("token");
}

function setToken(token) {
  localStorage.setItem("token", token);
}

function clearToken() {
  localStorage.removeItem("token");
  localStorage.removeItem("userEmail");
}

function setUserEmail(email) {
  localStorage.setItem("userEmail", email || "");
}

function getUserEmail() {
  return localStorage.getItem("userEmail") || "";
}

async function api(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(API_BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await res.json().catch(() => ({}))
    : await res.text().catch(() => "");

  if (!res.ok) {
    const message = (data && data.message) ? data.message : `HTTP ${res.status}`;
    throw new Error(message);
  }

  return data;
}

// ====== UI STATE ======
let currentTab = "classes";

function showToast(message) {
  const toastEl = document.getElementById("toast")
  const body = document.getElementById("toastBody")
  body.textContent = message
  new bootstrap.Toast(toastEl).show()
}

function showAuth() {
  $("authCard").classList.remove("d-none");
  $("dash").classList.add("d-none");
  $("btnLogout").classList.add("d-none");
  $("userBadge").classList.add("d-none");
}

function showDash() {
  $("authCard").classList.add("d-none");
  $("dash").classList.remove("d-none");
  $("btnLogout").classList.remove("d-none");
  $("userBadge").classList.remove("d-none");

  $("userEmail").textContent = getUserEmail() || "user";
}

function setPanel(title, subtitle, badgeText = "Ready") {
  $("panelTitle").textContent = title;
  $("panelSubtitle").textContent = subtitle;
  $("panelBadge").textContent = badgeText;
}

function setActiveDashTab(tab) {
  currentTab = tab;
  document.querySelectorAll("#dashTabs .nav-link").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
}

// ====== RENDERERS ======
function renderEmpty(title, hint) {
  $("content").innerHTML = `
    <div class="text-center py-5">
      <div class="display-6 mb-2">🫥</div>
      <div class="h5 mb-1">${title}</div>
      <div class="muted">${hint}</div>
    </div>
  `;
}

function renderTable(rows, headers) {
  const thead = headers.map(h => `<th>${h}</th>`).join("");
  const tbody = rows.join("");
  $("content").innerHTML = `
    <div class="table-responsive">
      <table class="table table-hover align-middle">
        <thead><tr>${thead}</tr></thead>
        <tbody>${tbody}</tbody>
      </table>
    </div>
  `;
}

function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleString();
}

// ====== LOAD DATA ======
async function loadClasses() {
  setPanel("Classes", "Browse classes and book with one click", "Loading...");
  $("content").innerHTML = `<div class="muted">Loading classes...</div>`;

  const items = await api(ENDPOINTS.classes);
  if (!Array.isArray(items) || items.length === 0) {
    renderEmpty("Нет занятий", "Добавь classes в базе или через API");
    setPanel("Classes", "No classes found", "Empty");
    return;
  }

  const rows = items.map((c) => {
    const trainerName = c?.trainer?.name || c?.trainer?.fullName || "—";
    const date = c?.date ? new Date(c.date).toLocaleString() : "—";
    const duration = c?.duration ? `${c.duration} min` : "—";
    const max = c?.maxParticipants ?? "—";

    return `
      <tr>
        <td class="fw-semibold">${c.title || c.name || "Class"}</td>
        <td><span class="badge badge-soft rounded-pill">${trainerName}</span></td>
        <td class="muted">${date}</td>
        <td class="muted">${duration}</td>
        <td class="muted">${max}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-accent" data-book="${c._id}">
            <i class="bi bi-plus-circle me-1"></i>Book
          </button>
        </td>
      </tr>
    `;
  });

  renderTable(rows, ["Title", "Trainer", "Date", "Duration", "Max", ""]);
  setPanel("Classes", "Browse classes and book with one click", "Loaded");

  // bind book buttons
  document.querySelectorAll("[data-book]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const classId = btn.dataset.book;
      try {
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner-border spinner-border-sm me-1"></span>Booking...`;

        // ВАЖНО: твой backend ждёт { class: classId }
        await api(ENDPOINTS.bookings, {
          method: "POST",
          body: { class: classId },
          auth: true,
        });

        toast("✅ Booking created!");
        await loadMyBookings(); // обновим список моих бронирований
      } catch (e) {
        toast("❌ " + e.message);
      } finally {
        btn.disabled = false;
        btn.innerHTML = `<i class="bi bi-plus-circle me-1"></i>Book`;
      }
    });
  });
}

async function loadMyBookings() {
  setPanel("My Bookings", "Only your bookings (auth required)", "Loading...");
  $("content").innerHTML = `<div class="muted">Loading your bookings...</div>`;

  const items = await api(ENDPOINTS.myBookings, { auth: true });
  if (!Array.isArray(items) || items.length === 0) {
    renderEmpty("Пока нет бронирований", "Зайди в Classes и нажми Book");
    setPanel("My Bookings", "No bookings yet", "Empty");
    return;
  }

  const rows = items.map((b) => {
    const title = b?.class?.title || b?.class?.name || "Class";
    const trainer = b?.class?.trainer?.name || "—";
    const date = b?.class?.date ? new Date(b.class.date).toLocaleString() : "—";
    const created = fmtDate(b.createdAt);

    return `
      <tr>
        <td class="fw-semibold">${title}</td>
        <td><span class="badge badge-soft rounded-pill">${trainer}</span></td>
        <td class="muted">${date}</td>
        <td class="muted">${created}</td>
      </tr>
    `;
  });

  renderTable(rows, ["Class", "Trainer", "Class date", "Booked at"]);
  setPanel("My Bookings", "Only your bookings (auth required)", "Loaded");
}

async function loadTrainers() {
  setPanel("Trainers", "Available trainers in the system", "Loading...");
  $("content").innerHTML = `<div class="muted">Loading trainers...</div>`;

  const items = await api(ENDPOINTS.trainers);
  if (!Array.isArray(items) || items.length === 0) {
    renderEmpty("Нет тренеров", "Добавь trainers в базе или через API");
    setPanel("Trainers", "No trainers found", "Empty");
    return;
  }

  const cards = items.map((t) => `
    <div class="col-md-6 col-lg-4">
      <div class="glass p-3 h-100">
        <div class="d-flex align-items-center justify-content-between">
          <div class="fw-bold">${t.name || "Trainer"}</div>
          <i class="bi bi-person-badge fs-4 text-info"></i>
        </div>
        <div class="muted small mt-1">Specialization</div>
        <div class="badge badge-soft rounded-pill mt-1">${t.specialization || "—"}</div>
        <div class="divider my-3"></div>
        <div class="small muted">ID</div>
        <div class="small text-break">${t._id}</div>
      </div>
    </div>
  `).join("");

  $("content").innerHTML = `<div class="row g-3">${cards}</div>`;
  setPanel("Trainers", "Available trainers in the system", "Loaded");
}

async function loadMemberships() {
  setPanel("Memberships", "Choose a plan and activate membership", "Loading...");
  $("content").innerHTML = `<div class="muted">Loading memberships...</div>`;

  const plans = await api(ENDPOINTS.memberships, { auth: true });

  if (!Array.isArray(plans) || plans.length === 0) {
    renderEmpty("Нет абонементов", "Добавь membership plans в базе");
    setPanel("Memberships", "No plans found", "Empty");
    return;
  }

  $("content").innerHTML = `
    <div class="row g-3">
      ${plans.map(plan => `
        <div class="col-md-4">
          <div class="glass p-3 h-100 d-flex flex-column">
            <h5 class="fw-bold">${plan.name}</h5>
            <div class="muted small mb-2">${plan.description || "Fitness membership plan"}</div>

            <div class="mb-2">
              <span class="badge badge-soft">${plan.durationInDays} days</span>
            </div>

            <div class="fs-4 fw-bold mb-3">$${plan.price}</div>

            <button class="btn btn-accent mt-auto" data-buy="${plan._id}">
              <i class="bi bi-cart-check me-1"></i> Activate
            </button>
          </div>
        </div>
      `).join("")}
    </div>
  `;

  setPanel("Memberships", "Choose a plan and activate membership", "Loaded");

  document.querySelectorAll("[data-buy]").forEach(btn => {
    btn.addEventListener("click", () => buyMembership(btn.dataset.buy));
  });
  await loadProfile();

}


async function buyMembership(planId) {
  try {
    await api("/api/users/membership", {
      method: "PUT",
      body: { membershipId: planId },
      auth: true
    });

    toast("🎉 Membership activated!");
    await loadMemberships();

  } catch (e) {
    toast("❌ " + e.message);
  }
}

async function loadProfile() {
  try {
    const user = await api(ENDPOINTS.me, { auth: true });

    const badge = document.getElementById("panelBadge");

    if (user.membership) {
      badge.textContent = "Membership Active";
      badge.classList.remove("badge-soft");
      badge.classList.add("bg-success");

      const membershipInfo = `
        <div class="alert alert-success mt-3">
          <div class="fw-bold">Your Membership</div>
          <div>${user.membership.name}</div>
          <div class="small muted">${user.membership.durationInDays} days access</div>
        </div>
      `;

      document.getElementById("content").insertAdjacentHTML("afterbegin", membershipInfo);
    } else {
      badge.textContent = "No Membership";
      badge.classList.add("badge-soft");
    }

  } catch (e) {
    console.error(e);
  }
}



// ====== NAVIGATION ======
async function loadCurrentTab() {
  try {
    if (currentTab === "classes") return await loadClasses();
    if (currentTab === "bookings") return await loadMyBookings();
    if (currentTab === "trainers") return await loadTrainers();
    if (currentTab === "memberships") return await loadMemberships();
  } catch (e) {
    toast("❌ " + e.message);
    $("content").innerHTML = `<div class="text-danger">Error: ${e.message}</div>`;
    $("panelBadge").textContent = "Error";
  }
}

// ====== AUTH TABS ======
document.querySelectorAll("#authTabs .nav-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#authTabs .nav-link").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const tab = btn.dataset.tab;
    $("loginForm").classList.toggle("d-none", tab !== "login");
    $("registerForm").classList.toggle("d-none", tab !== "register");
    setAuthMsg("");
  });
});

// ====== LOGIN / REGISTER ======
$("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  setAuthMsg("Logging in...");

  const form = new FormData(e.target);
  const email = form.get("email");
  const password = form.get("password");

  try {
    const data = await api(ENDPOINTS.login, { method: "POST", body: { email, password } });
    // твой backend возвращает { token }
    setToken(data.token);
    setUserEmail(email);

    toast("✅ Logged in!");
    showDash();
    setActiveDashTab("classes");
    await loadCurrentTab();
  } catch (err) {
    setAuthMsg("❌ " + err.message, true);
  }
});

$("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  setAuthMsg("Creating account...");

  const form = new FormData(e.target);
  const name = form.get("name");
  const email = form.get("email");
  const password = form.get("password");

  try {
    await api(ENDPOINTS.register, { method: "POST", body: { name, email, password } });
    setAuthMsg("✅ Account created! Now go to Login.", false);
    toast("✅ Registered!");
  } catch (err) {
    setAuthMsg("❌ " + err.message, true);
  }
});

// ====== DASH TABS ======
document.querySelectorAll("#dashTabs .nav-link").forEach((btn) => {
  btn.addEventListener("click", async () => {
    setActiveDashTab(btn.dataset.tab);
    await loadCurrentTab();
  });
});

$("btnRefresh").addEventListener("click", loadCurrentTab);

$("btnLogout").addEventListener("click", () => {
  clearToken();
  toast("Logged out");
  showAuth();
});

// ====== BOOT ======
(async function boot() {
  const token = getToken();
  if (token) {
    showDash();
    setActiveDashTab("classes");
    await loadCurrentTab();
  } else {
    showAuth();
  }
})();
