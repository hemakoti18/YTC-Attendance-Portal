// ==========================================================================
// EduAttend - Student Attendance Portal JavaScript
// ==========================================================================

// Teacher Demo Credentials
const DEMO_USERNAME = "Admin@ytc";
const DEMO_PASSWORD = "ytc123";

// Default Student Roster (Total 46 Students - YTC ID Format)
const students = [
    { id: "YTC01", roll: "YTC01", name: "Ch. SHIVA RAJ", joiningDate: "05/10/2026", color: "#E43D12" },
    { id: "YTC02", roll: "YTC02", name: "B. MANOJ KUMAR", joiningDate: "05/10/2026", color: "#D6536D" },
    { id: "YTC03", roll: "YTC03", name: "K. H. JANARDAN PADAL", joiningDate: "06/10/2026", color: "#EFB11D" },
    { id: "YTC04", roll: "YTC04", name: "V. PUNDARIKAKSHA", joiningDate: "05/10/2026", color: "#059669" },
    { id: "YTC05", roll: "YTC05", name: "M. RAMU", joiningDate: "05/10/2026", color: "#2563eb" },
    { id: "YTC06", roll: "YTC06", name: "A. VENKATA RAMANA", joiningDate: "05/10/2026", color: "#7c3aed" },
    { id: "YTC07", roll: "YTC07", name: "K. LOKESH KUMAR", joiningDate: "06/10/2026", color: "#ea580c" },
    { id: "YTC08", roll: "YTC08", name: "M. JOHAN", joiningDate: "06/10/2026", color: "#0891b2" },
    { id: "YTC09", roll: "YTC09", name: "J. DILIP KUMAR", joiningDate: "05/10/2026", color: "#E43D12" },
    { id: "YTC10", roll: "YTC10", name: "Ch. NAGENDRA", joiningDate: "06/10/2026", color: "#D6536D" },
    { id: "YTC11", roll: "YTC11", name: "M. GIRI PRASAD", joiningDate: "06/10/2026", color: "#EFB11D" },
    { id: "YTC12", roll: "YTC12", name: "V. BUCHI RAJU", joiningDate: "06/10/2026", color: "#059669" },
    { id: "YTC13", roll: "YTC13", name: "M. H. PRASAD", joiningDate: "06/10/2026", color: "#2563eb" },
    { id: "YTC14", roll: "YTC14", name: "K. SHIVAJI", joiningDate: "05/10/2026", color: "#7c3aed" },
    { id: "YTC15", roll: "YTC15", name: "T. SIVA KUMAR", joiningDate: "05/10/2026", color: "#ea580c" },
    { id: "YTC16", roll: "YTC16", name: "P. V. RAMESH", joiningDate: "05/10/2026", color: "#0891b2" },
    { id: "YTC17", roll: "YTC17", name: "S. DEVI CHARAN", joiningDate: "06/10/2026", color: "#E43D12" },
    { id: "YTC18", roll: "YTC18", name: "P. RAM BABU", joiningDate: "05/10/2026", color: "#D6536D" },
    { id: "YTC19", roll: "YTC19", name: "V. SIMHADRI BABU", joiningDate: "05/10/2026", color: "#EFB11D" },
    { id: "YTC20", roll: "YTC20", name: "M. S. MADHU KUMAR", joiningDate: "05/10/2026", color: "#059669" },
    { id: "YTC21", roll: "YTC21", name: "G. SOMESH KUMAR", joiningDate: "05/10/2026", color: "#2563eb" },
    { id: "YTC22", roll: "YTC22", name: "T. TIRUPATI KUMAR", joiningDate: "05/10/2026", color: "#7c3aed" },
    { id: "YTC23", roll: "YTC23", name: "P. SRAVAN", joiningDate: "05/10/2026", color: "#ea580c" },
    { id: "YTC24", roll: "YTC24", name: "V. SANTOSH KUMAR", joiningDate: "05/10/2026", color: "#0891b2" },
    { id: "YTC25", roll: "YTC25", name: "P. GANESH", joiningDate: "05/10/2026", color: "#E43D12" },
    { id: "YTC26", roll: "YTC26", name: "G. JAMAN DORA", joiningDate: "06/10/2026", color: "#D6536D" },
    { id: "YTC27", roll: "YTC27", name: "K. BALASUBRAMANYAM", joiningDate: "05/10/2026", color: "#EFB11D" },
    { id: "YTC28", roll: "YTC28", name: "M. VARAPRASAD", joiningDate: "06/10/2026", color: "#059669" },
    { id: "YTC29", roll: "YTC29", name: "K. KRISHNA BABU", joiningDate: "07/10/2026", color: "#2563eb" },
    { id: "YTC30", roll: "YTC30", name: "V. Santosh kumar", joiningDate: "08/10/2026", color: "#7c3aed" },
    { id: "YTC31", roll: "YTC31", name: "K. Bhanu prasad", joiningDate: "08/10/2026", color: "#ea580c" },
    { id: "YTC32", roll: "YTC32", name: "P. Deva Prathap", joiningDate: "08/10/2026", color: "#0891b2" },
    { id: "YTC33", roll: "YTC33", name: "S. Ganesh", joiningDate: "09/10/2026", color: "#E43D12" },
    { id: "YTC34", roll: "YTC34", name: "K. Harshan kumar", joiningDate: "13/10/2026", color: "#D6536D" },
    { id: "YTC35", roll: "YTC35", name: "K. Srinu", joiningDate: "13/10/2026", color: "#EFB11D" },
    { id: "YTC36", roll: "YTC36", name: "M. Sankara Rao", joiningDate: "16/10/2026", color: "#059669" },
    { id: "YTC37", roll: "YTC37", name: "Ch. Gowri prasad Babu", joiningDate: "21/10/2026", color: "#2563eb" },
    { id: "YTC38", roll: "YTC38", name: "K. Muddu krishna", joiningDate: "22/10/2026", color: "#7c3aed" },
    { id: "YTC39", roll: "YTC39", name: "G. Arunachalam", joiningDate: "22/10/2026", color: "#ea580c" },
    { id: "YTC40", roll: "YTC40", name: "S. Suri Babu", joiningDate: "23/10/2026", color: "#0891b2" },
    { id: "YTC41", roll: "YTC41", name: "V. Mahesh babu", joiningDate: "23/10/2026", color: "#E43D12" },
    { id: "YTC42", roll: "YTC42", name: "P. Adivasu", joiningDate: "24/10/2026", color: "#D6536D" },
    { id: "YTC43", roll: "YTC43", name: "K. Satya Sagar", joiningDate: "26/10/2026", color: "#EFB11D" },
    { id: "YTC44", roll: "YTC44", name: "T. Dhamesh", joiningDate: "26/10/2026", color: "#059669" },
    { id: "YTC45", roll: "YTC45", name: "B. Balaraju", joiningDate: "26/10/2026", color: "#2563eb" },
    { id: "YTC46", roll: "YTC46", name: "P. Jayaram", joiningDate: "26/10/2026", color: "#7c3aed" }
];

const STORAGE_KEY = "ytc_attendance_records_v2";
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
    const parts = name.replace(/\./g, " ").trim().split(/\s+/);
    if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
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
                            <div class="student-info-group">
                                <span class="student-name">${student.name}</span>
                                ${student.joiningDate ? `<span class="student-joining-date">Joined: ${student.joiningDate}</span>` : ""}
                            </div>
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
        showToast("Welcome back, Instructor!", "success");
        renderTable();
    } else {
        loginError.textContent = "Invalid username or password. Please try again.";
        passwordInput.focus();
    }
});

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

        return [date, student.roll, student.name, student.joiningDate || "-", status];
    });

    const rate = students.length > 0 ? Math.round((presentCount / students.length) * 100) : 0;

    const rows = [
        ["Portal", "YTC Attendance Portal - Pedabayalu", "Date", formatDate(date)],
        ["Student ID", "Student Name", "Joining Date", "Attendance Status", "Date"],
        ...dataRows.map(r => [r[1], r[2], r[3], r[4], r[0]]),
        [],
        ["SUMMARY METRICS", "", "", "", ""],
        ["Total Students", students.length, "", "", ""],
        ["Total Present", presentCount, "", "", ""],
        ["Total Absent", absentCount, "", "", ""],
        ["Pending Unmarked", unmarkedCount, "", "", ""],
        ["Attendance Rate", `${rate}%`, "", "", ""]
    ];

    const csvContent = "\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `attendance-YTC-Pedabayalu-${date}.csv`;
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
    
    // If no records at all exist, seed a realistic demonstration for today and yesterday
    if (Object.keys(records).length === 0) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yestStr = localDateString(yesterday);

        records[todayStr] = {};
        records[yestStr] = {};

        students.forEach((student, index) => {
            // Seed today: 38 present, 5 absent, 3 pending unmarked
            if (index < 38) {
                records[todayStr][student.roll] = "present";
            } else if (index < 43) {
                records[todayStr][student.roll] = "absent";
            }
            // Seed yesterday: 41 present, 5 absent
            if (index < 41) {
                records[yestStr][student.roll] = "present";
            } else {
                records[yestStr][student.roll] = "absent";
            }
        });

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
