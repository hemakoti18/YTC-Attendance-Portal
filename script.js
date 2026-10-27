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
    { id: "YTC06", roll: "YTC06", name: "A. VENKATA RAMANA", joiningDate: "05/10/2026", color: "#351cf1de" },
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
    { id: "YTC32", roll: "YTC32", name: "P. Deva Prathap", joiningDate: "08/10/2026", color: "#0d657be7" },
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

// Persistent Custom Joiners Storage
const CUSTOM_STUDENTS_KEY = "ytc_custom_students_v1";

function loadCustomStudents() {
    try {
        const raw = localStorage.getItem(CUSTOM_STUDENTS_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveCustomStudents(list) {
    try {
        localStorage.setItem(CUSTOM_STUDENTS_KEY, JSON.stringify(list));
    } catch (e) {
        console.error("Error saving custom students", e);
    }
}

// Merge saved new joiners into student roster
const savedCustomStudents = loadCustomStudents();
if (Array.isArray(savedCustomStudents) && savedCustomStudents.length > 0) {
    savedCustomStudents.forEach(cs => {
        if (!students.some(s => s.id === cs.id)) {
            students.push(cs);
        }
    });
}

const STORAGE_KEY = "ytc_attendance_records_v3";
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
    if (attendanceProgressEl) {
        attendanceProgressEl.style.width = `${percentage}%`;
    }
    const donutFill = document.getElementById("attendanceDonutFill");
    if (donutFill) {
        const circumference = 131.95;
        const offset = circumference - (percentage / 100) * circumference;
        donutFill.style.strokeDashoffset = offset;
    }
    const headerTotalCountEl = document.getElementById("headerTotalCount");
    if (headerTotalCountEl) {
        headerTotalCountEl.textContent = `${students.length} Students`;
    }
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

// Clickable Stat Cards (Requirements 2 & 3)
const cardTotal = document.getElementById("cardTotal");
const cardPresent = document.getElementById("cardPresent");
const cardAbsent = document.getElementById("cardAbsent");
const cardPercentage = document.getElementById("cardPercentage");

// Breakdown Modal Elements (Requirement 2)
const breakdownModal = document.getElementById("breakdownModal");
const closeBreakdownBtn = document.getElementById("closeBreakdownBtn");
const closeBreakdownFooterBtn = document.getElementById("closeBreakdownFooterBtn");
const breakdownModalTitle = document.getElementById("breakdownModalTitle");
const breakdownTableBody = document.getElementById("breakdownTableBody");
const breakdownSearchInput = document.getElementById("breakdownSearchInput");
const breakdownCountBadge = document.getElementById("breakdownCountBadge");
const breakdownIconWrapper = document.getElementById("breakdownIconWrapper");

// Performance Modal Elements (Requirement 3: 0-25 Poor, 26-50 Below Avg, 51-75 Above Avg, 76-100 Good)
const performanceModal = document.getElementById("performanceModal");
const closePerfBtn = document.getElementById("closePerfBtn");
const closePerfFooterBtn = document.getElementById("closePerfFooterBtn");
const perfTableBody = document.getElementById("perfTableBody");
const perfSearchInput = document.getElementById("perfSearchInput");
const exportPerfReportBtn = document.getElementById("exportPerfReportBtn");
const countGoodEl = document.getElementById("countGood");
const countAboveAvgEl = document.getElementById("countAboveAvg");
const countBelowAvgEl = document.getElementById("countBelowAvg");
const countPoorEl = document.getElementById("countPoor");
const perfFilterChips = document.querySelectorAll(".perf-tabs .filter-chip");
const legendCards = document.querySelectorAll(".legend-card");

let currentBreakdownStatus = "present";
let currentPerfFilter = "all";

// Close modal when clicking outside backdrop
historyModal.addEventListener("click", event => {
    if (event.target === historyModal) {
        closeHistoryModal();
    }
});

// ==========================================================================
// Requirement 2: Present & Absent Breakdown Modal
// ==========================================================================
function openBreakdownModal(status) {
    currentBreakdownStatus = status;
    if (breakdownSearchInput) breakdownSearchInput.value = "";

    // Sync table filter & scroll
    currentFilter = status;
    filterChips.forEach(chip => {
        chip.classList.toggle("active", chip.dataset.filter === status);
    });
    renderTable();

    const isPresent = status === "present";
    breakdownModalTitle.textContent = isPresent ? "Present Students Today" : "Absent Students Today";
    
    if (breakdownIconWrapper) {
        breakdownIconWrapper.className = `modal-badge-icon ${isPresent ? "green" : "red"}`;
        breakdownIconWrapper.innerHTML = isPresent
            ? `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`
            : `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
    }

    renderBreakdownTable();
    breakdownModal.classList.remove("hidden");
}

function closeBreakdownModal() {
    breakdownModal.classList.add("hidden");
}

function renderBreakdownTable() {
    const dayRecords = selectedRecords();
    const query = (breakdownSearchInput ? breakdownSearchInput.value : "").trim().toLowerCase();

    const filtered = students.filter(student => {
        const status = dayRecords[student.roll] || "unmarked";
        if (status !== currentBreakdownStatus) return false;

        if (query) {
            return student.name.toLowerCase().includes(query) || (student.id || student.roll).toLowerCase().includes(query);
        }
        return true;
    });

    if (breakdownCountBadge) {
        breakdownCountBadge.textContent = `${filtered.length} Students`;
    }

    if (filtered.length === 0) {
        breakdownTableBody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 28px; color: var(--slate-500);">
                    No students marked as ${currentBreakdownStatus} match this search.
                </td>
            </tr>
        `;
        return;
    }

    breakdownTableBody.innerHTML = filtered.map(student => {
        const initials = getInitials(student.name);
        const isPresent = currentBreakdownStatus === "present";
        return `
            <tr>
                <td class="roll-number">${student.id || student.roll}</td>
                <td>
                    <div class="student-profile-cell">
                        <div class="student-avatar" style="background-color: ${student.color}">
                            ${initials}
                        </div>
                        <span class="student-name">${student.name}</span>
                    </div>
                </td>
                <td style="color: var(--slate-500); font-size: 0.8125rem;">
                    ${student.joiningDate || "—"}
                </td>
                <td>
                    <span class="status-badge status-${currentBreakdownStatus}">
                        ${isPresent ? "Present" : "Absent"}
                    </span>
                </td>
            </tr>
        `;
    }).join("");
}

if (cardPresent) {
    cardPresent.addEventListener("click", () => openBreakdownModal("present"));
}
if (cardAbsent) {
    cardAbsent.addEventListener("click", () => openBreakdownModal("absent"));
}
if (cardTotal) {
    cardTotal.addEventListener("click", () => {
        currentFilter = "all";
        filterChips.forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "all"));
        renderTable();
        showToast("Showing all 46 students in roster", "info");
        const rosterSection = document.querySelector(".roster-section");
        if (rosterSection) {
            rosterSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
}

if (closeBreakdownBtn) closeBreakdownBtn.addEventListener("click", closeBreakdownModal);
if (closeBreakdownFooterBtn) closeBreakdownFooterBtn.addEventListener("click", closeBreakdownModal);
if (breakdownSearchInput) breakdownSearchInput.addEventListener("input", renderBreakdownTable);

breakdownModal.addEventListener("click", event => {
    if (event.target === breakdownModal) closeBreakdownModal();
});

// ==========================================================================
// Requirement 3: Student Attendance Percentage Levels (0-25 Poor, 26-50 Below Avg,
//                51-75 Above Avg, 76-100 Good)
// ==========================================================================
function calculateStudentStats(studentId) {
    const dates = Object.keys(records).filter(dateKey => {
        return records[dateKey] && records[dateKey][studentId] !== undefined;
    });

    let presentCount = 0;
    let absentCount = 0;

    dates.forEach(dateKey => {
        const st = records[dateKey][studentId];
        if (st === "present") presentCount++;
        if (st === "absent") absentCount++;
    });

    const totalMarked = presentCount + absentCount;
    const percentage = totalMarked > 0 ? Math.round((presentCount / totalMarked) * 100) : 0;

    let level = "poor";
    let levelLabel = "Poor";
    let levelClass = "perf-poor";
    let fillClass = "fill-poor";

    // Explicit Grading Criteria requested by user:
    // 0-25 poor, 26-50 below average, 51-75 Above average, 76-100 good
    if (percentage >= 76) {
        level = "good";
        levelLabel = "Good";
        levelClass = "perf-good";
        fillClass = "fill-good";
    } else if (percentage >= 51) {
        level = "above-avg";
        levelLabel = "Above Average";
        levelClass = "perf-above-avg";
        fillClass = "fill-above-avg";
    } else if (percentage >= 26) {
        level = "below-avg";
        levelLabel = "Below Average";
        levelClass = "perf-below-avg";
        fillClass = "fill-below-avg";
    } else {
        level = "poor";
        levelLabel = "Poor";
        levelClass = "perf-poor";
        fillClass = "fill-poor";
    }

    return {
        totalDays: totalMarked,
        presentDays: presentCount,
        absentDays: absentCount,
        percentage,
        level,
        levelLabel,
        levelClass,
        fillClass
    };
}

function openPerformanceModal() {
    currentPerfFilter = "all";
    if (perfSearchInput) perfSearchInput.value = "";
    perfFilterChips.forEach(chip => chip.classList.toggle("active", chip.dataset.perf === "all"));

    updatePerfSummaryCounts();
    renderPerformanceTable();
    performanceModal.classList.remove("hidden");
}

function closePerformanceModal() {
    performanceModal.classList.add("hidden");
}

function updatePerfSummaryCounts() {
    let good = 0, aboveAvg = 0, belowAvg = 0, poor = 0;

    students.forEach(student => {
        const stats = calculateStudentStats(student.id || student.roll);
        if (stats.level === "good") good++;
        else if (stats.level === "above-avg") aboveAvg++;
        else if (stats.level === "below-avg") belowAvg++;
        else poor++;
    });

    if (countGoodEl) countGoodEl.textContent = `${good} Students`;
    if (countAboveAvgEl) countAboveAvgEl.textContent = `${aboveAvg} Students`;
    if (countBelowAvgEl) countBelowAvgEl.textContent = `${belowAvg} Students`;
    if (countPoorEl) countPoorEl.textContent = `${poor} Students`;
}

function renderPerformanceTable() {
    const query = (perfSearchInput ? perfSearchInput.value : "").trim().toLowerCase();

    const studentStatsList = students.map(student => {
        const stats = calculateStudentStats(student.id || student.roll);
        return { student, ...stats };
    });

    const filtered = studentStatsList.filter(item => {
        if (currentPerfFilter !== "all" && item.level !== currentPerfFilter) {
            return false;
        }

        if (query) {
            const matchesName = item.student.name.toLowerCase().includes(query);
            const matchesId = (item.student.id || item.student.roll).toLowerCase().includes(query);
            return matchesName || matchesId;
        }

        return true;
    });

    if (filtered.length === 0) {
        perfTableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 28px; color: var(--slate-500);">
                    No students match the selected filter criteria.
                </td>
            </tr>
        `;
        return;
    }

    perfTableBody.innerHTML = filtered.map(item => {
        const initials = getInitials(item.student.name);
        return `
            <tr>
                <td class="roll-number">${item.student.id || item.student.roll}</td>
                <td>
                    <div class="student-profile-cell">
                        <div class="student-avatar" style="background-color: ${item.student.color}">
                            ${initials}
                        </div>
                        <div class="student-info-group">
                            <span class="student-name">${item.student.name}</span>
                            <span class="student-joining-date">Joined: ${item.student.joiningDate || "—"}</span>
                        </div>
                    </div>
                </td>
                <td>
                    <strong>${item.presentDays}</strong> / ${item.totalDays} days
                </td>
                <td>
                    <div class="perf-rate-cell">
                        <div class="perf-progress-track">
                            <div class="perf-progress-fill ${item.fillClass}" style="width: ${item.percentage}%;"></div>
                        </div>
                        <strong>${item.percentage}%</strong>
                    </div>
                </td>
                <td>
                    <span class="perf-badge ${item.levelClass}">
                        ${item.levelLabel}
                    </span>
                </td>
            </tr>
        `;
    }).join("");
}

if (cardPercentage) {
    cardPercentage.addEventListener("click", openPerformanceModal);
}

if (closePerfBtn) closePerfBtn.addEventListener("click", closePerformanceModal);
if (closePerfFooterBtn) closePerfFooterBtn.addEventListener("click", closePerformanceModal);
if (perfSearchInput) perfSearchInput.addEventListener("input", renderPerformanceTable);

perfFilterChips.forEach(chip => {
    chip.addEventListener("click", () => {
        perfFilterChips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        currentPerfFilter = chip.dataset.perf;
        renderPerformanceTable();
    });
});

legendCards.forEach(card => {
    card.addEventListener("click", () => {
        const tier = card.dataset.filterTier;
        perfFilterChips.forEach(c => c.classList.toggle("active", c.dataset.perf === tier));
        currentPerfFilter = tier;
        renderPerformanceTable();
    });
});

performanceModal.addEventListener("click", event => {
    if (event.target === performanceModal) closePerformanceModal();
});

// Export Performance Report CSV
if (exportPerfReportBtn) {
    exportPerfReportBtn.addEventListener("click", () => {
        const studentStatsList = students.map(student => {
            const stats = calculateStudentStats(student.id || student.roll);
            return [
                student.id || student.roll,
                student.name,
                student.joiningDate || "-",
                `${stats.presentDays}/${stats.totalDays}`,
                `${stats.percentage}%`,
                stats.levelLabel
            ];
        });

        const rows = [
            ["Portal", "YTC Attendance Portal - Pedabayalu", "Report", "Student Attendance Performance Levels"],
            ["Grading Criteria", "0-25% Poor | 26-50% Below Average | 51-75% Above Average | 76-100% Good"],
            [],
            ["Student ID", "Student Name", "Joining Date", "Present / Total Days", "Attendance %", "Performance Level"],
            ...studentStatsList
        ];

        const csvContent = "\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `attendance-performance-report-YTC-${localDateString()}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        showToast("Performance Report CSV downloaded!", "success");
    });
}

// Close modals on Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (!historyModal.classList.contains("hidden")) closeHistoryModal();
        if (!breakdownModal.classList.contains("hidden")) closeBreakdownModal();
        if (!performanceModal.classList.contains("hidden")) closePerformanceModal();
        if (newJoinerModal && !newJoinerModal.classList.contains("hidden")) closeNewJoinerModal();
    }
});

// ==========================================================================
// Pre-populate Sample Demo Records (if first visit)
// ==========================================================================
function seedInitialDataIfEmpty() {
    const today = new Date();
    const todayStr = localDateString(today);
    
    // If no records at all exist, seed a realistic multi-day demonstration
    // across all 4 performance tiers (Good, Above Average, Below Average, Poor)
    if (Object.keys(records).length === 0) {
        const sampleDates = [];
        for (let i = 12; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            if (d.getDay() !== 0 && d.getDay() !== 6) { // Weekdays only
                sampleDates.push(localDateString(d));
            }
        }

        sampleDates.forEach((dateStr, dateIdx) => {
            records[dateStr] = {};
            const isToday = (dateStr === todayStr);

            students.forEach((student, sIdx) => {
                const sId = student.id || student.roll;
                if (isToday) {
                    if (sIdx < 38) {
                        records[dateStr][sId] = "present";
                    } else if (sIdx < 43) {
                        records[dateStr][sId] = "absent";
                    }
                } else {
                    // Seed historical performance tiers:
                    // sIdx 0-33: Good (76% - 100%)
                    // sIdx 34-39: Above Average (51% - 75%)
                    // sIdx 40-43: Below Average (26% - 50%)
                    // sIdx 44-45: Poor (0% - 25%)
                    if (sIdx <= 33) {
                        records[dateStr][sId] = (dateIdx % 6 === 0 && sIdx % 3 === 0) ? "absent" : "present";
                    } else if (sIdx <= 39) {
                        records[dateStr][sId] = (dateIdx % 3 === 0) ? "absent" : "present";
                    } else if (sIdx <= 43) {
                        records[dateStr][sId] = (dateIdx % 2 === 0) ? "absent" : "present";
                    } else {
                        records[dateStr][sId] = (dateIdx % 4 === 0) ? "present" : "absent";
                    }
                }
            });
        });

        saveRecords();
    }
}

// ==========================================================================
// Theme Management (Defaults to Campus Theme)
// ==========================================================================
const THEME_STORAGE_KEY = "ytc_attendance_theme";

function applyTheme(themeName) {
    document.body.dataset.theme = themeName || "campus";
}
applyTheme("campus");

// ==========================================================================
// New Joiner Admission Modal & Controller (Request 3)
// ==========================================================================
const newJoinerBtn = document.getElementById("newJoinerBtn");
const newJoinerModal = document.getElementById("newJoinerModal");
const closeNewJoinerBtn = document.getElementById("closeNewJoinerBtn");
const cancelNewJoinerBtn = document.getElementById("cancelNewJoinerBtn");
const newJoinerForm = document.getElementById("newJoinerForm");
const newStudentIdInput = document.getElementById("newStudentId");
const newJoiningDateInput = document.getElementById("newJoiningDate");
const newStudentNameInput = document.getElementById("newStudentName");
const newJoinerError = document.getElementById("newJoinerError");

function getNextStudentId() {
    let maxNum = 0;
    students.forEach(s => {
        const match = (s.id || s.roll || "").match(/^YTC0*(\d+)$/i);
        if (match) {
            const num = parseInt(match[1], 10);
            if (num > maxNum) maxNum = num;
        }
    });
    const nextNum = maxNum + 1;
    return nextNum < 10 ? `YTC0${nextNum}` : `YTC${nextNum}`;
}

function openNewJoinerModal() {
    if (newStudentIdInput) newStudentIdInput.value = getNextStudentId();
    if (newJoiningDateInput) newJoiningDateInput.value = localDateString();
    if (newStudentNameInput) {
        newStudentNameInput.value = "";
        setTimeout(() => newStudentNameInput.focus(), 80);
    }
    if (newJoinerError) {
        newJoinerError.textContent = "";
        newJoinerError.classList.add("hidden");
    }
    if (newJoinerModal) newJoinerModal.classList.remove("hidden");
}

function closeNewJoinerModal() {
    if (newJoinerModal) newJoinerModal.classList.add("hidden");
}

if (newJoinerBtn) {
    newJoinerBtn.addEventListener("click", openNewJoinerModal);
}
if (closeNewJoinerBtn) {
    closeNewJoinerBtn.addEventListener("click", closeNewJoinerModal);
}
if (cancelNewJoinerBtn) {
    cancelNewJoinerBtn.addEventListener("click", closeNewJoinerModal);
}
if (newJoinerModal) {
    newJoinerModal.addEventListener("click", event => {
        if (event.target === newJoinerModal) {
            closeNewJoinerModal();
        }
    });
}

if (newJoinerForm) {
    newJoinerForm.addEventListener("submit", event => {
        event.preventDefault();

        const id = newStudentIdInput.value.trim().toUpperCase();
        const name = newStudentNameInput.value.trim();
        const rawDate = newJoiningDateInput.value;

        if (!id) {
            showNewJoinerError("Please enter a valid Student ID.");
            return;
        }
        if (students.some(s => (s.id || "").toUpperCase() === id || (s.roll || "").toUpperCase() === id)) {
            showNewJoinerError(`Student ID "${id}" is already registered! Please choose a unique ID.`);
            return;
        }
        if (!name) {
            showNewJoinerError("Please enter the student's full name.");
            return;
        }
        if (!rawDate) {
            showNewJoinerError("Please select a joining date.");
            return;
        }

        // Format date to DD/MM/YYYY
        const parts = rawDate.split("-");
        const formattedDate = parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : rawDate;

        const selectedColorRadio = document.querySelector('input[name="avatarColor"]:checked');
        const color = selectedColorRadio ? selectedColorRadio.value : "#E43D12";

        const newStudent = {
            id: id,
            roll: id,
            name: name,
            joiningDate: formattedDate,
            color: color
        };

        students.push(newStudent);

        // Persist to custom students
        const currentCustom = loadCustomStudents();
        currentCustom.push(newStudent);
        saveCustomStudents(currentCustom);

        // Update UI counters and tables
        totalStudentsEl.textContent = students.length;
        const headerTotalCountEl = document.getElementById("headerTotalCount");
        if (headerTotalCountEl) {
            headerTotalCountEl.textContent = `${students.length} Students`;
        }

        renderTable();
        updateSummaryStats();
        closeNewJoinerModal();
        showToast(`🎉 New joiner ${id} (${name}) enrolled successfully!`, "success");
    });
}

function showNewJoinerError(msg) {
    if (newJoinerError) {
        newJoinerError.textContent = msg;
        newJoinerError.classList.remove("hidden");
    }
}

// ==========================================================================
// Initialization
// ==========================================================================
dateInput.value = localDateString();
seedInitialDataIfEmpty();

// Check URL params for testing or direct view navigation
const urlParams = new URLSearchParams(window.location.search);
const requestedTheme = urlParams.get("theme");
if (requestedTheme) {
    applyTheme(requestedTheme);
}
const requestedView = urlParams.get("view");

if (requestedView || sessionStorage.getItem(SESSION_KEY) === "true") {
    loginPage.classList.add("hidden");
    app.classList.remove("hidden");
    renderTable();

    if (requestedView === "history") {
        openHistoryModal();
    } else if (requestedView === "present") {
        openBreakdownModal("present");
    } else if (requestedView === "absent") {
        openBreakdownModal("absent");
    } else if (requestedView === "perf") {
        openPerformanceModal();
    } else if (requestedView === "joiner") {
        openNewJoinerModal();
    }
}
