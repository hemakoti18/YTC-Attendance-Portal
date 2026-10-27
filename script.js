// ==========================================================================
// EduAttend - Student Attendance Portal JavaScript
// ==========================================================================

// Teacher Demo Credentials
const DEMO_USERNAME = "Admin@ytc";
const DEMO_PASSWORD = "ytc123";

// Default Student Roster
const students = [
    { roll: "ST001", name: "Aarav Sharma", color: "#3b82f6" },
    { roll: "ST002", name: "Diya Reddy", color: "#ec4899" },
    { roll: "ST003", name: "Arjun Kumar", color: "#8b5cf6" },
    { roll: "ST004", name: "Ananya Patel", color: "#10b981" },
    { roll: "ST005", name: "Ishaan Rao", color: "#f59e0b" },
    { roll: "ST006", name: "Meera Nair", color: "#06b6d4" },
    { roll: "ST007", name: "Vihaan Gupta", color: "#6366f1" },
    { roll: "ST008", name: "Saanvi Das", color: "#14b8a6" },
    { roll: "ST009", name: "Aditya Verma", color: "#f97316" },
    { roll: "ST010", name: "Kavya Raju", color: "#84cc16" },
    { roll: "ST011", name: "Reyansh Singh", color: "#a855f7" },
    { roll: "ST012", name: "Pooja Menon", color: "#ef4444" }
];

const STORAGE_KEY = "attendease_records_v1";
const SESSION_KEY = "attendease_logged_in";

// Active filter state
let currentFilter = "all";

// DOM Elements
const loginPage = document.getElementById("loginPage");
const app = document.getElementById("app");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const fillDemoBtn = document.getElementById("fillDemoBtn");
const logoutButton = document.getElementById("logoutButton");

const dateInput = document.getElementById("attendanceDate");
const todayBtn = document.getElementById("todayBtn");
const yesterdayBtn = document.getElementById("yesterdayBtn");
const selectedDateLabel = document.getElementById("selectedDateLabel");
const saveIndicator = document.getElementById("saveIndicator");

const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const emptyState = document.getElementById("emptyState");
const resetFilterBtn = document.getElementById("resetFilterBtn");
const filterChips = document.querySelectorAll(".filter-chip");

const totalStudentsEl = document.getElementById("totalStudents");
const presentCountEl = document.getElementById("presentCount");
const absentCountEl = document.getElementById("absentCount");
const attendancePercentageEl = document.getElementById("attendancePercentage");
const attendanceProgressEl = document.getElementById("attendanceProgress");
const markedCountEl = document.getElementById("markedCount");

const markAllPresentBtn = document.getElementById("markAllPresentBtn");
const markAllAbsentBtn = document.getElementById("markAllAbsentBtn");
const resetButton = document.getElementById("resetButton");
const exportButton = document.getElementById("exportButton");

// History Modal Elements
const historyButton = document.getElementById("historyButton");
const historyModal = document.getElementById("historyModal");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const closeHistoryFooterBtn = document.getElementById("closeHistoryFooterBtn");
const historyTableBody = document.getElementById("historyTableBody");
const historyEmptyState = document.getElementById("historyEmptyState");
const toastContainer = document.getElementById("toastContainer");

// In-memory records loaded from localStorage
let records = loadRecords();

// ==========================================================================
// Toast Notification Utility
// ==========================================================================
function showToast(message, type = "info") {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let iconSvg = "";
    if (type === "success") {
        iconSvg = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#16a34a" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
    } else if (type === "danger") {
        iconSvg = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#dc2626" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
    } else {
        iconSvg = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#2563eb" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    }

    toast.innerHTML = `${iconSvg}<span>${message}</span>`;
    toastContainer.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add("show");
    });

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// ==========================================================================
// Helper Functions: Date & Storage
// ==========================================================================
function localDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function formatDate(dateString) {
    if (!dateString) return "No date selected";
    const dateObj = new Date(`${dateString}T12:00:00`);
    return dateObj.toLocaleDateString(undefined, {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric"
    });
}

function getInitials(name) {
    return name
        .split(" ")
        .map(part => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

function loadRecords() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch (error) {
        console.warn("Could not read saved attendance:", error);
        return {};
    }
}

function saveRecords() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
        if (saveIndicator) {
            saveIndicator.innerHTML = `
                <span class="status-dot"></span>
                <span class="status-text">Saved locally</span>
            `;
        }
    } catch (error) {
        if (saveIndicator) {
            saveIndicator.innerHTML = `
                <span class="status-dot" style="background-color: var(--danger)"></span>
                <span class="status-text" style="color: var(--danger)">Save failed</span>
            `;
        }
        alert("Unable to save attendance. Check browser storage permissions.");
    }
}

function selectedRecords() {
    const date = dateInput.value;
    if (!records[date]) {
        records[date] = {};
    }
    return records[date];
}

function getStatus(roll) {
    return selectedRecords()[roll] || "unmarked";
}

// ==========================================================================
// Render Student Table & Summary Statistics
// ==========================================================================
function renderTable() {
    const query = (searchInput.value || "").trim().toLowerCase();
    const dayRecords = selectedRecords();

    // Toggle clear search button visibility
    if (clearSearchBtn) {
        clearSearchBtn.classList.toggle("hidden", query.length === 0);
    }

    // Filter students by query and selected status tab
    const visibleStudents = students.filter(student => {
        const matchesQuery =
            student.name.toLowerCase().includes(query) ||
            student.roll.toLowerCase().includes(query);

        if (!matchesQuery) return false;

        const status = dayRecords[student.roll] || "unmarked";
        if (currentFilter === "all") return true;
        return status === currentFilter;
    });

    if (visibleStudents.length === 0) {
        tableBody.innerHTML = "";
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
        tableBody.innerHTML = visibleStudents
            .map(student => {
                const status = getStatus(student.roll);
                const isPresent = status === "present";
                const isAbsent = status === "absent";

                let statusBadgeText = "Not Marked";
                if (isPresent) statusBadgeText = "Present";
                if (isAbsent) statusBadgeText = "Absent";

                const initials = getInitials(student.name);

                return `
                <tr>
                    <td class="roll-number">${student.roll}</td>
                    <td class="student-name-cell">
                        <div class="student-profile-cell">
                            <div class="student-avatar" style="background-color: ${student.color}">
                                ${initials}
                            </div>
                            <span class="student-name">${student.name}</span>
                        </div>
                    </td>
                    <td>
                        <span class="status-badge status-${status}">
                            ${statusBadgeText}
                        </span>
                    </td>
                    <td>
                        <div class="action-buttons">
                            <button
                                type="button"
                                class="mark-button present ${isPresent ? "selected" : ""}"
                                data-roll="${student.roll}"
                                data-status="present"
                                aria-pressed="${isPresent}"
                                title="Mark ${student.name} as Present"
                            >
                                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5">
                                    <polyline points="20 6 9 17 4 12"/>
                                </svg>
                                <span>Present</span>
                            </button>
                            <button
                                type="button"
                                class="mark-button absent ${isAbsent ? "selected" : ""}"
                                data-roll="${student.roll}"
                                data-status="absent"
                                aria-pressed="${isAbsent}"
                                title="Mark ${student.name} as Absent"
                            >
                                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5">
                                    <line x1="18" y1="6" x2="6" y2="18"/>
                                    <line x1="6" y1="6" x2="18" y2="18"/>
                                </svg>
                                <span>Absent</span>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
            })
            .join("");
    }

    updateSummary();
}

function updateSummary() {
    const dayRecords = selectedRecords();

    const present = students.filter(student => dayRecords[student.roll] === "present").length;
    const absent = students.filter(student => dayRecords[student.roll] === "absent").length;
    const marked = present + absent;

    // Attendance percentage calculated based on total class roster
    const percentage = students.length > 0 ? Math.round((present / students.length) * 100) : 0;

    totalStudentsEl.textContent = students.length;
    presentCountEl.textContent = present;
    absentCountEl.textContent = absent;
    attendancePercentageEl.textContent = `${percentage}%`;
    attendanceProgressEl.style.width = `${percentage}%`;
    markedCountEl.textContent = `${marked} of ${students.length} marked (${students.length - marked} pending)`;

    const selectedDate = dateInput.value;
    const todayStr = localDateString();
    let displayTitle = formatDate(selectedDate);
    if (selectedDate === todayStr) {
        displayTitle += " (Today)";
    }
    selectedDateLabel.textContent = `Records for ${displayTitle}`;
}

// ==========================================================================
// Authentication Handling
// ==========================================================================
loginForm.addEventListener("submit", event => {
    event.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
        loginError.textContent = "";
        loginPage.classList.add("hidden");
        app.classList.remove("hidden");
        sessionStorage.setItem(SESSION_KEY, "true");
        showToast("Welcome back, Teacher!", "success");
        renderTable();
    } else {
        loginError.textContent = "Invalid username or password. Please use demo credentials.";
        passwordInput.focus();
    }
});

// Auto-fill demo credentials
if (fillDemoBtn) {
    fillDemoBtn.addEventListener("click", () => {
        usernameInput.value = DEMO_USERNAME;
        passwordInput.value = DEMO_PASSWORD;
        loginError.textContent = "";
        showToast("Credentials filled! Click 'Sign In'", "info");
    });
}

// Show/Hide password toggle
if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener("click", () => {
        const isPassword = passwordInput.type === "password";
        passwordInput.type = isPassword ? "text" : "password";
        togglePasswordBtn.innerHTML = isPassword
            ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
            : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
    });
}

// Logout handler
logoutButton.addEventListener("click", () => {
    if (confirm("Are you sure you want to log out?")) {
        sessionStorage.removeItem(SESSION_KEY);
        app.classList.add("hidden");
        loginPage.classList.remove("hidden");
        loginForm.reset();
        showToast("Logged out successfully.", "info");
    }
});

// ==========================================================================
// Attendance Marking
// ==========================================================================
tableBody.addEventListener("click", event => {
    const button = event.target.closest("button[data-roll][data-status]");
    if (!button) return;

    const roll = button.dataset.roll;
    const status = button.dataset.status;
    const dayRecords = selectedRecords();
    const student = students.find(s => s.roll === roll);
    const studentName = student ? student.name : roll;

    // Toggle: clicking same status unmarks it, otherwise marks it
    if (dayRecords[roll] === status) {
        delete dayRecords[roll];
        showToast(`Unmarked ${studentName}`, "info");
    } else {
        dayRecords[roll] = status;
        const statusText = status === "present" ? "Present" : "Absent";
        showToast(`${studentName} marked ${statusText}`, status === "present" ? "success" : "danger");
    }

    saveRecords();
    renderTable();
});

// Batch Actions: Mark All Present
if (markAllPresentBtn) {
    markAllPresentBtn.addEventListener("click", () => {
        const query = (searchInput.value || "").trim().toLowerCase();
        const targets = students.filter(student =>
            student.name.toLowerCase().includes(query) ||
            student.roll.toLowerCase().includes(query)
        );

        if (targets.length === 0) return;

        const dayRecords = selectedRecords();
        targets.forEach(student => {
            dayRecords[student.roll] = "present";
        });

        saveRecords();
        renderTable();
        showToast(`Marked ${targets.length} students Present`, "success");
    });
}

// Batch Actions: Mark All Absent
if (markAllAbsentBtn) {
    markAllAbsentBtn.addEventListener("click", () => {
        const query = (searchInput.value || "").trim().toLowerCase();
        const targets = students.filter(student =>
            student.name.toLowerCase().includes(query) ||
            student.roll.toLowerCase().includes(query)
        );

        if (targets.length === 0) return;

        const dayRecords = selectedRecords();
        targets.forEach(student => {
            dayRecords[student.roll] = "absent";
        });

        saveRecords();
        renderTable();
        showToast(`Marked ${targets.length} students Absent`, "danger");
    });
}

// ==========================================================================
// Date Selection & Quick Date Buttons
// ==========================================================================
dateInput.addEventListener("change", () => {
    if (!dateInput.value) {
        dateInput.value = localDateString();
    }
    renderTable();
});

if (todayBtn) {
    todayBtn.addEventListener("click", () => {
        dateInput.value = localDateString();
        renderTable();
        showToast("Switched to Today", "info");
    });
}

if (yesterdayBtn) {
    yesterdayBtn.addEventListener("click", () => {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        dateInput.value = localDateString(yesterday);
        renderTable();
        showToast("Switched to Yesterday", "info");
    });
}

// ==========================================================================
// Search & Filter Listeners
// ==========================================================================
searchInput.addEventListener("input", renderTable);

if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        renderTable();
        searchInput.focus();
    });
}

if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", () => {
        searchInput.value = "";
        currentFilter = "all";
        filterChips.forEach(chip => {
            chip.classList.toggle("active", chip.dataset.filter === "all");
        });
        renderTable();
    });
}

filterChips.forEach(chip => {
    chip.addEventListener("click", () => {
        filterChips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        currentFilter = chip.dataset.filter;
        renderTable();
    });
});

// ==========================================================================
// Reset Attendance (Bonus Challenge 2)
// ==========================================================================
resetButton.addEventListener("click", () => {
    const date = dateInput.value;
    const count = Object.keys(records[date] || {}).length;

    if (count === 0) {
        alert("No attendance marks to reset for " + formatDate(date) + ".");
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to reset all ${count} attendance records for ${formatDate(date)}?`
    );

    if (!confirmed) return;

    delete records[date];
    saveRecords();
    renderTable();
    showToast(`Attendance reset for ${formatDate(date)}`, "info");
});

// ==========================================================================
// Export CSV (Bonus Challenge 4)
// ==========================================================================
function csvCell(value) {
    return `"${String(value).replaceAll('"', '""')}"`;
}

exportButton.addEventListener("click", () => {
    const date = dateInput.value;
    const dayRecords = records[date] || {};

    let presentCount = 0;
    let absentCount = 0;
    let unmarkedCount = 0;

    const dataRows = students.map(student => {
        const rawStatus = dayRecords[student.roll];
        let status = "Not marked";
        if (rawStatus === "present") {
            status = "Present";
            presentCount++;
        } else if (rawStatus === "absent") {
            status = "Absent";
            absentCount++;
        } else {
            unmarkedCount++;
        }

        return [date, student.roll, student.name, status];
    });

    const rate = students.length > 0 ? Math.round((presentCount / students.length) * 100) : 0;

    const rows = [
        ["Class", "Grade 10-A", "Date", formatDate(date)],
        ["Roll Number", "Student Name", "Attendance Status", "Date"],
        ...dataRows.map(r => [r[1], r[2], r[3], r[0]]),
        [],
        ["SUMMARY METRICS", "", "", ""],
        ["Total Students", students.length, "", ""],
        ["Total Present", presentCount, "", ""],
        ["Total Absent", absentCount, "", ""],
        ["Pending Unmarked", unmarkedCount, "", ""],
        ["Attendance Rate", `${rate}%`, "", ""]
    ];

    const csvContent = "\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `attendance-Grade10A-${date}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    showToast("Attendance CSV downloaded!", "success");
});

// ==========================================================================
// Attendance History Modal (Bonus Challenge 5)
// ==========================================================================
function openHistoryModal() {
    renderHistoryTable();
    historyModal.classList.remove("hidden");
}

function closeHistoryModal() {
    historyModal.classList.add("hidden");
}

function renderHistoryTable() {
    const recordedDates = Object.keys(records).filter(date => {
        return Object.keys(records[date] || {}).length > 0;
    }).sort((a, b) => new Date(b) - new Date(a));

    if (recordedDates.length === 0) {
        historyTableBody.innerHTML = "";
        historyEmptyState.classList.remove("hidden");
        return;
    }

    historyEmptyState.classList.add("hidden");
    historyTableBody.innerHTML = recordedDates.map(dateKey => {
        const dayRecs = records[dateKey] || {};
        const present = students.filter(s => dayRecs[s.roll] === "present").length;
        const absent = students.filter(s => dayRecs[s.roll] === "absent").length;
        const marked = present + absent;
        const rate = students.length > 0 ? Math.round((present / students.length) * 100) : 0;

        return `
            <tr>
                <td><strong>${formatDate(dateKey)}</strong></td>
                <td><span class="status-badge status-present">${present}</span></td>
                <td><span class="status-badge status-absent">${absent}</span></td>
                <td><strong>${rate}%</strong> <small class="stat-subtext">(${marked}/${students.length})</small></td>
                <td>
                    <button type="button" class="btn btn-xs btn-primary load-date-btn" data-date="${dateKey}">
                        View / Edit
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}

historyTableBody.addEventListener("click", event => {
    const btn = event.target.closest(".load-date-btn");
    if (!btn) return;
    const targetDate = btn.dataset.date;
    dateInput.value = targetDate;
    closeHistoryModal();
    renderTable();
    showToast(`Loaded attendance for ${formatDate(targetDate)}`, "info");
});

historyButton.addEventListener("click", openHistoryModal);
closeHistoryBtn.addEventListener("click", closeHistoryModal);
closeHistoryFooterBtn.addEventListener("click", closeHistoryModal);

// Close modal when clicking outside backdrop
historyModal.addEventListener("click", event => {
    if (event.target === historyModal) {
        closeHistoryModal();
    }
});

// Close modal on Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !historyModal.classList.contains("hidden")) {
        closeHistoryModal();
    }
});

// ==========================================================================
// Pre-populate Sample Demo Records (if first visit)
// ==========================================================================
function seedInitialDataIfEmpty() {
    const todayStr = localDateString();
    
    // If no records at all exist, let's create a realistic demonstration for today and yesterday
    if (Object.keys(records).length === 0) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yestStr = localDateString(yesterday);

        records[todayStr] = {
            "ST001": "present",
            "ST002": "present",
            "ST003": "present",
            "ST004": "absent",
            "ST005": "present",
            "ST006": "present",
            "ST007": "absent",
            "ST008": "present",
            "ST009": "present",
            "ST010": "present"
        };

        records[yestStr] = {
            "ST001": "present",
            "ST002": "present",
            "ST003": "absent",
            "ST004": "present",
            "ST005": "present",
            "ST006": "present",
            "ST007": "present",
            "ST008": "present",
            "ST009": "absent",
            "ST010": "present",
            "ST011": "present",
            "ST012": "present"
        };

        saveRecords();
    }
}

// ==========================================================================
// Initialization
// ==========================================================================
dateInput.value = localDateString();
seedInitialDataIfEmpty();

// Check URL params for testing or direct view navigation
const urlParams = new URLSearchParams(window.location.search);
const requestedView = urlParams.get("view");

if (requestedView === "dashboard" || requestedView === "history" || sessionStorage.getItem(SESSION_KEY) === "true") {
    loginPage.classList.add("hidden");
    app.classList.remove("hidden");
    renderTable();

    if (requestedView === "history") {
        openHistoryModal();
    }
}
