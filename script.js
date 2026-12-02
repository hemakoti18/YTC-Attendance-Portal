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
const REMOVED_STUDENTS_KEY = "ytc_removed_students_v1";
const STUDENT_DASHBOARDS_KEY = "ytc_student_dashboards_v1";

function loadStudentDashboards() {
    try {
        const stored = JSON.parse(localStorage.getItem(STUDENT_DASHBOARDS_KEY) || "{}");
        return stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
    } catch (error) {
        console.warn("Could not read student dashboard details:", error);
        return {};
    }
}
function saveStudentDashboards() {
    try {
        localStorage.setItem(STUDENT_DASHBOARDS_KEY, JSON.stringify(studentDashboards));
        return true;
    } catch (error) {
        console.error("Error saving student dashboard details", error);
        return false;
    }
}

const studentDashboards = loadStudentDashboards();

function loadRemovedStudentIds() {
    try {
        const stored = JSON.parse(localStorage.getItem(REMOVED_STUDENTS_KEY) || "[]");
        return Array.isArray(stored)
            ? stored.filter(id => typeof id === "string").map(id => id.trim().toUpperCase())
            : [];
    } catch (error) {
        console.warn("Could not read removed students:", error);
        return [];
    }
}

function saveRemovedStudentIds() {
    try {
        localStorage.setItem(REMOVED_STUDENTS_KEY, JSON.stringify([...removedStudentIds]));
        return true;
    } catch (error) {
        console.error("Error saving removed students", error);
        return false;
    }
}

const removedStudentIds = new Set(loadRemovedStudentIds());

for (let index = students.length - 1; index >= 0; index--) {
    const student = students[index];
    if (removedStudentIds.has(student.id.toUpperCase()) || removedStudentIds.has(student.roll.toUpperCase())) {
        students.splice(index, 1);
    }
}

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
        return true;
    } catch (e) {
        console.error("Error saving custom students", e);
        return false;
    }
}

// Merge saved new joiners into student roster
const storedCustomStudents = loadCustomStudents();
const savedCustomStudents = Array.isArray(storedCustomStudents)
    ? storedCustomStudents.filter(student =>
        !removedStudentIds.has((student.id || "").toUpperCase()) &&
        !removedStudentIds.has((student.roll || "").toUpperCase())
    )
    : [];
if (Array.isArray(storedCustomStudents) && savedCustomStudents.length !== storedCustomStudents.length) {
    saveCustomStudents(savedCustomStudents);
}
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
const sessionDropdown = document.querySelector(".session-dropdown");
const sessionOptions = document.querySelectorAll(".session-option");
const activeSessionLabel = document.getElementById("activeSessionLabel");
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
const printMenuToggle = document.getElementById("printMenuToggle");
const printMenu = document.getElementById("printMenu");
const attendancePrintSheet = document.getElementById("attendancePrintSheet");

// History Modal Elements
const historyButton = document.getElementById("historyButton");
const historyModal = document.getElementById("historyModal");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const closeHistoryFooterBtn = document.getElementById("closeHistoryFooterBtn");
const historyTableBody = document.getElementById("historyTableBody");
const historyEmptyState = document.getElementById("historyEmptyState");
const toastContainer = document.getElementById("toastContainer");

// In-memory records loaded from localStorage
// Shadow Walk State Variables (Initialized before renderTable)
let isShadowWalkActive = false;
let shadowWalkPaused = false;
let isShadowWalkAnimating = false;
let shadowWalkIndex = 0;
let currentShadowWalkRoll = "YTC01";
let activeTimers = [];

let records = loadRecords();
let removedAttendanceRecords = false;
Object.values(records).forEach(dayRecords => {
    if (!dayRecords || typeof dayRecords !== "object") return;
    Object.keys(dayRecords).forEach(studentId => {
        if (removedStudentIds.has(studentId.toUpperCase())) {
            delete dayRecords[studentId];
            removedAttendanceRecords = true;
        }
    });
});
if (removedAttendanceRecords) saveRecords();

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

                const isTarget = isShadowWalkActive && currentShadowWalkRoll === student.roll;
                return `
                <tr id="studentRow-${student.roll}" data-roll="${student.roll}" class="student-row ${isTarget ? "shadow-walk-target" : ""}">
                    <td class="roll-number">${student.roll}</td>
                    <td class="student-name-cell">
                        <div class="student-info-group">
                            <button type="button" class="student-name student-name-button" data-action="student-dashboard" data-roll="${student.roll}" aria-label="View ${student.name}'s dashboard">${student.name}</button>
                            ${student.joiningDate ? `<span class="student-joining-date">Joined: ${student.joiningDate}</span>` : ""}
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
                            <button
                                type="button"
                                class="delete-student-button"
                                data-action="delete-student"
                                data-roll="${student.roll}"
                                aria-label="Delete ${student.name}"
                                title="Delete ${student.name}"
                            >
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M3 6h18"/>
                                    <path d="M8 6V4h8v2"/>
                                    <path d="m19 6-1 14H6L5 6"/>
                                    <path d="M10 11v5M14 11v5"/>
                                </svg>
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
// Authentication Handling & Smart Verification Loader
// ==========================================================================
const loginCard = document.getElementById("loginCard");
let isVerifying = false;

function runSmartVerificationLoader() {
    if (isVerifying) return;
    isVerifying = true;

    const overlay = document.getElementById("loginVerificationOverlay");
    const statusTitle = document.getElementById("verifyStatusTitle");
    const statusStep = document.getElementById("verifyStatusStep");
    const progressFill = document.getElementById("verifyProgressFill");
    const centerIcon = document.getElementById("verifyCenterIcon");
    const pill1 = document.getElementById("stepPill1");
    const pill2 = document.getElementById("stepPill2");
    const pill3 = document.getElementById("stepPill3");

    // Reveal Smart Verification Overlay
    if (overlay) {
        overlay.classList.remove("hidden");
    }

    if (progressFill) {
        progressFill.style.width = "0%";
        progressFill.classList.remove("success");
    }
    if (centerIcon) {
        centerIcon.classList.remove("success");
        centerIcon.innerHTML = `
            <svg class="icon-scan" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2a10 10 0 0 0-7.07 17.07L12 22l7.07-2.93A10 10 0 0 0 12 2z"/>
                <circle cx="12" cy="11" r="3"/>
                <path d="M12 14v3"/>
            </svg>
        `;
    }

    // Phase 1: Authenticating Instructor Credentials (0 - 450ms)
    if (statusTitle) statusTitle.textContent = "Smart Attendance Verification";
    if (statusStep) statusStep.textContent = "Authenticating instructor credentials...";
    if (progressFill) progressFill.style.width = "35%";
    if (pill1) pill1.className = "step-pill active";
    if (pill2) pill2.className = "step-pill";
    if (pill3) pill3.className = "step-pill";

    // Phase 2: Verifying Pedabayalu YTC 46-Student Roster Registry (450ms - 950ms)
    setTimeout(() => {
        if (statusStep) statusStep.textContent = "Verifying Pedabayalu YTC 46-student roster...";
        if (progressFill) progressFill.style.width = "75%";
        if (pill1) pill1.className = "step-pill completed";
        if (pill2) pill2.className = "step-pill active";
        if (centerIcon) {
            centerIcon.innerHTML = `
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
            `;
        }
    }, 450);

    // Phase 3: Access Verified & Attendance Registry Synchronized (950ms - 1450ms)
    setTimeout(() => {
        if (statusTitle) statusTitle.textContent = "Access Verified!";
        if (statusStep) statusStep.textContent = "46 Student profiles loaded • Launching portal...";
        if (progressFill) {
            progressFill.style.width = "100%";
            progressFill.classList.add("success");
        }
        if (pill2) pill2.className = "step-pill completed";
        if (pill3) pill3.className = "step-pill completed";
        if (centerIcon) {
            centerIcon.classList.add("success");
            centerIcon.innerHTML = `
                <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#10b981" stroke-width="2.5">
                    <circle cx="12" cy="12" r="10" fill="rgba(16, 185, 129, 0.12)"/>
                    <polyline points="8 12 11 15 16 9" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `;
        }
    }, 950);

    // Phase 4: Transition to Attendance Dashboard (1450ms)
    setTimeout(() => {
        loginPage.classList.add("hidden");
        if (overlay) overlay.classList.add("hidden");
        app.classList.remove("hidden");
        sessionStorage.setItem(SESSION_KEY, "true");
        showToast("Welcome back, Instructor! Pedabayalu YTC records loaded.", "success");
        renderTable();
        startShadowWalk();
        isVerifying = false;
    }, 1450);
}

loginForm.addEventListener("submit", event => {
    event.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
        loginError.textContent = "";
        runSmartVerificationLoader();
    } else {
        loginError.textContent = "Invalid username or password. Please try again.";
        if (loginCard) {
            loginCard.classList.remove("shake");
            void loginCard.offsetWidth; // Force DOM reflow
            loginCard.classList.add("shake");
        }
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
        
        // Reset verification overlay & replay card entrance
        const overlay = document.getElementById("loginVerificationOverlay");
        if (overlay) overlay.classList.add("hidden");
        if (loginCard) {
            loginCard.classList.remove("shake");
            loginCard.style.animation = 'none';
            void loginCard.offsetWidth;
            loginCard.style.animation = '';
        }
        showToast("Logged out successfully.", "info");
    }
});

// ==========================================================================
// Attendance Marking
// ==========================================================================
tableBody.addEventListener("click", event => {
    const dashboardButton = event.target.closest("button[data-action='student-dashboard']");
    if (dashboardButton) {
        openStudentDashboardModal(dashboardButton.dataset.roll, dashboardButton);
        return;
    }

    const deleteButton = event.target.closest("button[data-action='delete-student']");
    if (deleteButton) {
        openDeleteStudentModal(deleteButton.dataset.roll, deleteButton);
        return;
    }

    const button = event.target.closest("button[data-roll][data-status]");
    if (!button) return;

    const roll = button.dataset.roll;
    const status = button.dataset.status;

    // Route through Shadow Walk Live Engine when active
    if (isShadowWalkActive) {
        handleShadowWalkAttendanceAction(roll, status);
        return;
    }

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
sessionOptions.forEach(option => {
    option.addEventListener("click", () => {
        sessionOptions.forEach(sessionOption => {
            const isSelected = sessionOption === option;
            sessionOption.classList.toggle("selected", isSelected);
            sessionOption.setAttribute("aria-pressed", String(isSelected));
        });

        if (activeSessionLabel) {
            activeSessionLabel.textContent = option.textContent.trim();
        }

        if (sessionDropdown) {
            sessionDropdown.dataset.session = option.dataset.session;
            sessionDropdown.open = false;
        }
    });
});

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

if (resetButton) {
    resetButton.addEventListener("click", () => {
        const date = dateInput.value;
        const count = Object.keys(records[date] || {}).length;

        if (count > 0 && !confirm(`Are you sure you want to reset all ${count} attendance records for ${formatDate(date)}?`)) {
            return;
        }

        if (count > 0) {
            delete records[date];
            saveRecords();
        }
        searchInput.value = "";
        currentFilter = "all";
        filterChips.forEach(chip => {
            chip.classList.toggle("active", chip.dataset.filter === "all");
        });
        renderTable();

        if (isShadowWalkActive) {
            resetShadowWalk(false);
        } else {
            startShadowWalk();
        }

        showToast(
            count > 0
                ? `Attendance reset for ${formatDate(date)}. Walker returned to the first student.`
                : "Walker returned to the first student. No attendance marks needed resetting.",
            "info"
        );
    });
}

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
        ["Portal", "YTC Attendance Portal - Pedabayalu", "Date", formatDate(date)],
        ["Student ID", "Student Name", "Attendance Status", "Date"],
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
    link.download = `attendance-YTC-Pedabayalu-${date}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Attendance CSV downloaded!", "success");
});

function closePrintMenu() {
    if (!printMenu || !printMenuToggle) return;
    printMenu.classList.add("hidden");
    printMenuToggle.setAttribute("aria-expanded", "false");
    printMenuToggle.focus();
}

if (printMenuToggle && printMenu) {
    const printMenuClose = printMenu.querySelector(".print-modal-close");

    printMenuToggle.addEventListener("click", () => {
        const isOpen = !printMenu.classList.contains("hidden");
        printMenu.classList.toggle("hidden", isOpen);
        printMenuToggle.setAttribute("aria-expanded", String(!isOpen));
        if (!isOpen) {
            printMenu.querySelector("[data-print-filter]")?.focus();
        }
    });

    if (printMenuClose) {
        printMenuClose.addEventListener("click", closePrintMenu);
    }

    printMenu.addEventListener("click", event => {
        if (event.target === printMenu) {
            closePrintMenu();
            return;
        }

        const option = event.target.closest("[data-print-filter]");
        if (!option || !attendancePrintSheet) return;

        const date = dateInput.value;
        const dayRecords = records[date] || {};
        const filter = option.dataset.printFilter;
        const printableStudents = students.filter(student => {
            const status = dayRecords[student.roll];
            if (filter === "present") return status === "present";
            if (filter === "absent") return status === "absent";
            return status === "present" || status === "absent";
        });

        closePrintMenu();
        if (printableStudents.length === 0) {
            showToast("There are no attendance records in this print selection.", "warning");
            return;
        }

        const title = filter === "present"
            ? "Present Students"
            : filter === "absent"
                ? "Absent Students"
                : "Present & Absent Students";
        attendancePrintSheet.replaceChildren();

        const heading = document.createElement("h1");
        heading.textContent = "YTC Attendance Portal";
        const reportTitle = document.createElement("h2");
        reportTitle.textContent = title;
        const reportDate = document.createElement("p");
        reportDate.className = "print-report-date";
        reportDate.textContent = `Pedabayalu | ${formatDate(date)} | ${printableStudents.length} students`;

        const table = document.createElement("table");
        table.className = "attendance-print-table";
        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");
        ["Student ID", "Student Name", "Attendance"].forEach(label => {
            const th = document.createElement("th");
            th.textContent = label;
            headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");
        printableStudents.forEach(student => {
            const row = document.createElement("tr");
            [student.roll, student.name, dayRecords[student.roll] === "present" ? "Present" : "Absent"].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });
            tbody.appendChild(row);
        });
        table.appendChild(tbody);

        attendancePrintSheet.append(heading, reportTitle, reportDate, table);
        attendancePrintSheet.classList.remove("hidden");
        document.body.classList.add("printing-attendance");
        window.print();
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && printMenu && !printMenu.classList.contains("hidden")) {
        closePrintMenu();
    }
});

window.addEventListener("afterprint", () => {
    document.body.classList.remove("printing-attendance");
    if (attendancePrintSheet) attendancePrintSheet.classList.add("hidden");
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
const studentLeaderboardBtn = document.getElementById("studentLeaderboardBtn");
const studentLeaderboardModal = document.getElementById("studentLeaderboardModal");
const closeStudentLeaderboardBtn = document.getElementById("closeStudentLeaderboardBtn");
const closeStudentLeaderboardFooterBtn = document.getElementById("closeStudentLeaderboardFooterBtn");
const leaderboardSearchInput = document.getElementById("leaderboardSearchInput");
const studentLeaderboardTableBody = document.getElementById("studentLeaderboardTableBody");
const studentLeaderboardEmpty = document.getElementById("studentLeaderboardEmpty");
const leaderboardStudentCount = document.getElementById("leaderboardStudentCount");
const leaderboardAssessedCount = document.getElementById("leaderboardAssessedCount");
const leaderboardAverageScore = document.getElementById("leaderboardAverageScore");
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
        const isPresent = currentBreakdownStatus === "present";
        return `
            <tr>
                <td class="roll-number">${student.id || student.roll}</td>
                <td>
                    <span class="student-name">${student.name}</span>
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
        return `
            <tr>
                <td class="roll-number">${item.student.id || item.student.roll}</td>
                <td>
                    <div class="student-info-group">
                        <span class="student-name">${item.student.name}</span>
                        <span class="student-joining-date">Joined: ${item.student.joiningDate || "—"}</span>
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

function getLeaderboardEntries() {
    const performanceScores = {
        Excellent: 100,
        Good: 80,
        "Needs improvement": 55,
        "Needs attention": 25
    };
    const activityScores = { Active: 100, "On hold": 50, Inactive: 0 };
    const projectScores = { Completed: 100, "In progress": 60, "Not started": 0 };
    const weights = { performance: 40, attendance: 30, projects: 20, activity: 10 };

    return students.map(student => {
        const profile = studentDashboards[student.roll] || {};
        const attendance = calculateStudentStats(student.id || student.roll);
        const projects = Array.isArray(profile.projects) ? profile.projects : [];
        const performanceStatus = profile.performanceStatus || "Not assessed";
        const activityStatus = profile.activityStatus || "Not set";
        const projectStatus = projects.length > 0
            ? (profile.projectStatus || "Not started")
            : "No projects";
        const components = [];

        if (Object.prototype.hasOwnProperty.call(performanceScores, performanceStatus)) {
            components.push({ value: performanceScores[performanceStatus], weight: weights.performance });
        }
        if (attendance.totalDays > 0) {
            components.push({ value: attendance.percentage, weight: weights.attendance });
        }
        if (projects.length > 0 && Object.prototype.hasOwnProperty.call(projectScores, projectStatus)) {
            components.push({ value: projectScores[projectStatus], weight: weights.projects });
        }
        if (Object.prototype.hasOwnProperty.call(activityScores, activityStatus)) {
            components.push({ value: activityScores[activityStatus], weight: weights.activity });
        }

        const totalWeight = components.reduce((total, component) => total + component.weight, 0);
        const score = totalWeight > 0
            ? Math.round(components.reduce((total, component) => total + component.value * component.weight, 0) / totalWeight)
            : null;

        return {
            student,
            score,
            performanceStatus,
            activityStatus,
            projectStatus,
            projectCount: projects.length,
            attendance
        };
    }).sort((a, b) => {
        if (a.score === null && b.score !== null) return 1;
        if (a.score !== null && b.score === null) return -1;
        if (a.score !== b.score) return (b.score || 0) - (a.score || 0);
        if (a.attendance.percentage !== b.attendance.percentage) {
            return b.attendance.percentage - a.attendance.percentage;
        }
        return a.student.name.localeCompare(b.student.name);
    });
}

function renderStudentLeaderboard() {
    const entries = getLeaderboardEntries();
    const query = leaderboardSearchInput.value.trim().toLowerCase();
    const assessedEntries = entries.filter(entry => entry.score !== null);
    const averageScore = assessedEntries.length > 0
        ? Math.round(assessedEntries.reduce((total, entry) => total + entry.score, 0) / assessedEntries.length)
        : null;

    leaderboardStudentCount.textContent = String(entries.length);
    leaderboardAssessedCount.textContent = String(assessedEntries.length);
    leaderboardAverageScore.textContent = averageScore === null ? "—" : `${averageScore}%`;

    const filteredEntries = entries
        .map((entry, index) => ({ ...entry, rank: index + 1 }))
        .filter(entry =>
            !query ||
            entry.student.name.toLowerCase().includes(query) ||
            (entry.student.id || entry.student.roll).toLowerCase().includes(query)
        );

    studentLeaderboardTableBody.replaceChildren();
    studentLeaderboardEmpty.classList.toggle("hidden", filteredEntries.length > 0);

    filteredEntries.forEach(entry => {
        const row = document.createElement("tr");
        if (entry.rank <= 3 && entry.score !== null) row.classList.add(`leaderboard-rank-${entry.rank}`);

        const rankCell = document.createElement("td");
        rankCell.className = "leaderboard-rank-cell";
        rankCell.textContent = String(entry.rank).padStart(2, "0");

        const studentCell = document.createElement("td");
        const studentInfo = document.createElement("div");
        studentInfo.className = "student-info-group";
        const name = document.createElement("span");
        name.className = "student-name";
        name.textContent = entry.student.name;
        const id = document.createElement("span");
        id.className = "student-joining-date";
        id.textContent = entry.student.id || entry.student.roll;
        studentInfo.append(name, id);
        studentCell.append(studentInfo);

        const scoreCell = document.createElement("td");
        const score = document.createElement("span");
        score.className = `leaderboard-score${entry.score === null ? " unassessed" : ""}`;
        score.textContent = entry.score === null ? "Not assessed" : `${entry.score}%`;
        scoreCell.append(score);

        const performanceCell = document.createElement("td");
        const performance = document.createElement("span");
        performance.className = `leaderboard-status-badge ${entry.performanceStatus === "Excellent" || entry.performanceStatus === "Good" ? "positive" : entry.performanceStatus === "Needs attention" || entry.performanceStatus === "Needs improvement" ? "warning" : "neutral"}`;
        performance.textContent = entry.performanceStatus;
        performanceCell.append(performance);

        const activityCell = document.createElement("td");
        activityCell.textContent = entry.activityStatus;

        const attendanceCell = document.createElement("td");
        attendanceCell.textContent = entry.attendance.totalDays > 0
            ? `${entry.attendance.percentage}%`
            : "No records";

        const projectsCell = document.createElement("td");
        projectsCell.textContent = entry.projectCount > 0
            ? `${entry.projectStatus} (${entry.projectCount})`
            : "No projects";

        row.append(rankCell, studentCell, scoreCell, performanceCell, activityCell, attendanceCell, projectsCell);
        studentLeaderboardTableBody.append(row);
    });
}

function openStudentLeaderboard() {
    leaderboardSearchInput.value = "";
    renderStudentLeaderboard();
    studentLeaderboardModal.classList.remove("hidden");
    closeStudentLeaderboardBtn.focus();
}

function closeStudentLeaderboard() {
    studentLeaderboardModal.classList.add("hidden");
    studentLeaderboardBtn.focus();
}

studentLeaderboardBtn.addEventListener("click", openStudentLeaderboard);
closeStudentLeaderboardBtn.addEventListener("click", closeStudentLeaderboard);
closeStudentLeaderboardFooterBtn.addEventListener("click", closeStudentLeaderboard);
leaderboardSearchInput.addEventListener("input", renderStudentLeaderboard);
studentLeaderboardModal.addEventListener("click", event => {
    if (event.target === studentLeaderboardModal) closeStudentLeaderboard();
});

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
                `${stats.presentDays}/${stats.totalDays}`,
                `${stats.percentage}%`,
                stats.levelLabel
            ];
        });

        const rows = [
            ["Portal", "YTC Attendance Portal - Pedabayalu", "Report", "Student Attendance Performance Levels"],
            ["Grading Criteria", "0-25% Poor | 26-50% Below Average | 51-75% Above Average | 76-100% Good"],
            [],
            ["Student ID", "Student Name", "Present / Total Days", "Attendance %", "Performance Level"],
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
        if (studentLeaderboardModal && !studentLeaderboardModal.classList.contains("hidden")) closeStudentLeaderboard();
        if (newJoinerModal && !newJoinerModal.classList.contains("hidden")) closeNewJoinerModal();
        if (deleteStudentModal && !deleteStudentModal.classList.contains("hidden")) closeDeleteStudentModal();
        if (newJoinerSuccessModal && !newJoinerSuccessModal.classList.contains("hidden")) closeNewJoinerSuccessModal();
        if (assignedProjectsModal && !assignedProjectsModal.classList.contains("hidden")) {
            closeAssignedProjectsModal();
        } else if (studentDashboardModal && !studentDashboardModal.classList.contains("hidden")) {
            closeStudentDashboardModal();
        }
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
const deleteStudentModal = document.getElementById("deleteStudentModal");
const deleteStudentAuthForm = document.getElementById("deleteStudentAuthForm");
const deleteAdminUsernameInput = document.getElementById("deleteAdminUsername");
const deleteAdminPasswordInput = document.getElementById("deleteAdminPassword");
const deleteStudentAuthError = document.getElementById("deleteStudentAuthError");
const deleteStudentConfirmation = document.getElementById("deleteStudentConfirmation");
const deleteStudentConfirmText = document.getElementById("deleteStudentConfirmText");
const confirmDeleteStudentBtn = document.getElementById("confirmDeleteStudentBtn");
const closeDeleteStudentBtn = document.getElementById("closeDeleteStudentBtn");
const cancelDeleteStudentBtn = document.getElementById("cancelDeleteStudentBtn");
const keepStudentBtn = document.getElementById("keepStudentBtn");
let pendingDeleteStudentRoll = null;
let deleteStudentTrigger = null;
const studentDashboardModal = document.getElementById("studentDashboardModal");
const studentDashboardForm = document.getElementById("studentDashboardForm");
const studentDashboardName = document.getElementById("studentDashboardName");
const studentDashboardAvatar = document.getElementById("studentDashboardAvatar");
const studentDashboardId = document.getElementById("studentDashboardId");
const studentDashboardJoinDate = document.getElementById("studentDashboardJoinDate");
const studentProjectStatus = document.getElementById("studentProjectStatus");
const studentActivityStatus = document.getElementById("studentActivityStatus");
const studentPerformanceStatus = document.getElementById("studentPerformanceStatus");
const studentRemarks = document.getElementById("studentRemarks");
const studentDashboardSaveError = document.getElementById("studentDashboardSaveError");
const closeStudentDashboardBtn = document.getElementById("closeStudentDashboardBtn");
const cancelStudentDashboardBtn = document.getElementById("cancelStudentDashboardBtn");
const openAssignedProjectsBtn = document.getElementById("openAssignedProjectsBtn");
const assignedProjectsCount = document.getElementById("assignedProjectsCount");
const assignedProjectsModal = document.getElementById("assignedProjectsModal");
const assignedProjectsStudentName = document.getElementById("assignedProjectsStudentName");
const assignedProjectsList = document.getElementById("assignedProjectsList");
const assignedProjectsListCount = document.getElementById("assignedProjectsListCount");
const assignedProjectsEmpty = document.getElementById("assignedProjectsEmpty");
const assignedProjectForm = document.getElementById("assignedProjectForm");
const assignedProjectTitle = document.getElementById("assignedProjectTitle");
const assignedProjectDate = document.getElementById("assignedProjectDate");
const assignedProjectDueDate = document.getElementById("assignedProjectDueDate");
const assignedProjectError = document.getElementById("assignedProjectError");
const closeAssignedProjectsBtn = document.getElementById("closeAssignedProjectsBtn");
const backToStudentDashboardBtn = document.getElementById("backToStudentDashboardBtn");
const assignedProjectFormTitle = document.getElementById("assignedProjectFormTitle");
const saveAssignedProjectBtn = document.getElementById("saveAssignedProjectBtn");
const cancelEditAssignedProjectBtn = document.getElementById("cancelEditAssignedProjectBtn");
const deleteAssignedProjectBtn = document.getElementById("deleteAssignedProjectBtn");
let activeStudentDashboardRoll = null;
let studentDashboardTrigger = null;
let editingAssignedProjectIndex = null;

function getStudentProjects(roll) {
    const projects = studentDashboards[roll]?.projects;
    return Array.isArray(projects) ? projects : [];
}

function updateAssignedProjectsCount(roll) {
    if (roll === activeStudentDashboardRoll) {
        assignedProjectsCount.textContent = getStudentProjects(roll).length;
    }
}

function renderAssignedProjects(roll) {
    const projects = getStudentProjects(roll);
    assignedProjectsList.replaceChildren();
    assignedProjectsListCount.textContent = `${projects.length} ${projects.length === 1 ? "project" : "projects"}`;
    assignedProjectsEmpty.classList.toggle("hidden", projects.length > 0);

    projects.forEach((project, index) => {
        const item = document.createElement("li");
        item.className = "assigned-project-item";

        const number = document.createElement("span");
        number.className = "assigned-project-number";
        number.textContent = String(index + 1).padStart(2, "0");

        const details = document.createElement("div");
        details.className = "assigned-project-details";

        const title = document.createElement("h4");
        title.textContent = project.title;
        const dates = document.createElement("div");
        dates.className = "assigned-project-dates";

        const assigned = document.createElement("p");
        assigned.innerHTML = "<span>Assigned</span>";
        assigned.append(document.createTextNode(formatDate(project.assignedDate)));

        const due = document.createElement("p");
        due.innerHTML = "<span>Due date</span>";
        due.append(document.createTextNode(formatDate(project.dueDate)));

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "assigned-project-edit-button";
        editButton.dataset.projectIndex = index;
        editButton.setAttribute("aria-label", `Edit ${project.title}`);
        editButton.title = `Edit ${project.title}`;
        editButton.innerHTML = `
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>
            </svg>
            <span>Edit</span>
        `;

        dates.append(assigned, due);
        details.append(title, dates);
        item.append(number, details, editButton);
        assignedProjectsList.append(item);
    });
}

function openStudentDashboardModal(roll, trigger) {
    const student = students.find(item => item.roll === roll);
    if (!student) return;

    activeStudentDashboardRoll = student.roll;
    studentDashboardTrigger = trigger;
    const profile = studentDashboards[student.roll] || {};

    studentDashboardName.textContent = student.name;
    studentDashboardAvatar.textContent = getInitials(student.name);
    studentDashboardAvatar.style.backgroundColor = student.color || "#0f766e";
    studentDashboardId.textContent = student.id || student.roll;
    studentDashboardJoinDate.textContent = student.joiningDate || "Not recorded";
    studentProjectStatus.value = profile.projectStatus || "Not started";
    if (!studentProjectStatus.value) studentProjectStatus.value = "Not started";
    studentActivityStatus.value = profile.activityStatus || "Active";
    if (!studentActivityStatus.value) studentActivityStatus.value = "Active";
    studentPerformanceStatus.value = profile.performanceStatus || "Not assessed";
    if (!studentPerformanceStatus.value) studentPerformanceStatus.value = "Not assessed";
    studentRemarks.value = profile.remarks || "";
    updateAssignedProjectsCount(student.roll);
    studentDashboardSaveError.textContent = "";
    studentDashboardSaveError.classList.add("hidden");
    studentDashboardModal.classList.remove("hidden");
    studentProjectStatus.focus();
}

function closeStudentDashboardModal() {
    studentDashboardModal.classList.add("hidden");
    activeStudentDashboardRoll = null;
    if (studentDashboardTrigger && studentDashboardTrigger.isConnected) {
        studentDashboardTrigger.focus();
    }
}

function openAssignedProjectsModal() {
    const student = students.find(item => item.roll === activeStudentDashboardRoll);
    if (!student) return;

    assignedProjectsStudentName.textContent = `${student.name} · ${student.id || student.roll}`;
    resetAssignedProjectForm();
    renderAssignedProjects(student.roll);
    assignedProjectsModal.classList.remove("hidden");
    assignedProjectTitle.focus();
}

function resetAssignedProjectForm() {
    editingAssignedProjectIndex = null;
    assignedProjectForm.reset();
    assignedProjectDate.value = localDateString();
    assignedProjectDueDate.value = "";
    assignedProjectFormTitle.textContent = "Assign a project";
    saveAssignedProjectBtn.textContent = "Add Project";
    cancelEditAssignedProjectBtn.classList.add("hidden");
    deleteAssignedProjectBtn.classList.add("hidden");
    assignedProjectError.textContent = "";
    assignedProjectError.classList.add("hidden");
}

function editAssignedProject(index) {
    const project = getStudentProjects(activeStudentDashboardRoll)[index];
    if (!project) return;

    editingAssignedProjectIndex = index;
    assignedProjectTitle.value = project.title;
    assignedProjectDate.value = project.assignedDate;
    assignedProjectDueDate.value = project.dueDate;
    assignedProjectFormTitle.textContent = "Edit project";
    saveAssignedProjectBtn.textContent = "Save Changes";
    cancelEditAssignedProjectBtn.classList.remove("hidden");
    deleteAssignedProjectBtn.classList.remove("hidden");
    assignedProjectError.textContent = "";
    assignedProjectError.classList.add("hidden");
    assignedProjectTitle.focus();
    assignedProjectForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeAssignedProjectsModal() {
    assignedProjectsModal.classList.add("hidden");
    resetAssignedProjectForm();
    if (!studentDashboardModal.classList.contains("hidden")) {
        openAssignedProjectsBtn.focus();
    }
}

openAssignedProjectsBtn.addEventListener("click", openAssignedProjectsModal);
closeAssignedProjectsBtn.addEventListener("click", closeAssignedProjectsModal);
backToStudentDashboardBtn.addEventListener("click", closeAssignedProjectsModal);
cancelEditAssignedProjectBtn.addEventListener("click", resetAssignedProjectForm);
deleteAssignedProjectBtn.addEventListener("click", () => {
    if (editingAssignedProjectIndex === null) return;

    const student = students.find(item => item.roll === activeStudentDashboardRoll);
    const existingProfile = student ? studentDashboards[student.roll] : null;
    const existingProjects = existingProfile && Array.isArray(existingProfile.projects)
        ? existingProfile.projects
        : [];
    const project = existingProjects[editingAssignedProjectIndex];
    if (!student || !project) {
        resetAssignedProjectForm();
        if (student) renderAssignedProjects(student.roll);
        return;
    }

    if (!confirm(`Are you sure you want to delete the project "${project.title}"?`)) return;

    const previousProfile = studentDashboards[student.roll];
    const projects = [...existingProjects];
    projects.splice(editingAssignedProjectIndex, 1);
    studentDashboards[student.roll] = { ...existingProfile, projects };
    if (!saveStudentDashboards()) {
        studentDashboards[student.roll] = previousProfile;
        assignedProjectError.textContent = "Could not delete this project. Please check browser storage and try again.";
        assignedProjectError.classList.remove("hidden");
        return;
    }

    resetAssignedProjectForm();
    renderAssignedProjects(student.roll);
    updateAssignedProjectsCount(student.roll);
    showToast(`Project deleted for ${student.name}.`, "success");
});
assignedProjectsList.addEventListener("click", event => {
    const editButton = event.target.closest("button[data-project-index]");
    if (!editButton) return;
    editAssignedProject(Number(editButton.dataset.projectIndex));
});
assignedProjectsModal.addEventListener("click", event => {
    if (event.target === assignedProjectsModal) closeAssignedProjectsModal();
});

assignedProjectForm.addEventListener("submit", event => {
    event.preventDefault();

    const student = students.find(item => item.roll === activeStudentDashboardRoll);
    if (!student) {
        closeAssignedProjectsModal();
        showToast("This student is no longer in the roster.", "danger");
        return;
    }

    const title = assignedProjectTitle.value.trim();
    const assignedDate = assignedProjectDate.value;
    const dueDate = assignedProjectDueDate.value;
    if (!title || !assignedDate || !dueDate) {
        assignedProjectError.textContent = "Enter a project title, assigned date, and due date.";
        assignedProjectError.classList.remove("hidden");
        return;
    }
    if (dueDate < assignedDate) {
        assignedProjectError.textContent = "The due date cannot be earlier than the assigned date.";
        assignedProjectError.classList.remove("hidden");
        return;
    }

    const existingProfile = studentDashboards[student.roll] || {};
    const previousProfile = studentDashboards[student.roll];
    const projects = [...(Array.isArray(existingProfile.projects) ? existingProfile.projects : [])];
    const isEditing = editingAssignedProjectIndex !== null;
    const project = { title, assignedDate, dueDate };
    if (isEditing) {
        if (!projects[editingAssignedProjectIndex]) {
            resetAssignedProjectForm();
            renderAssignedProjects(student.roll);
            return;
        }
        projects[editingAssignedProjectIndex] = project;
    } else {
        projects.push(project);
    }

    studentDashboards[student.roll] = {
        ...existingProfile,
        projects
    };

    if (!saveStudentDashboards()) {
        if (previousProfile) {
            studentDashboards[student.roll] = previousProfile;
        } else {
            delete studentDashboards[student.roll];
        }
        assignedProjectError.textContent = "Could not save this project. Please check browser storage and try again.";
        assignedProjectError.classList.remove("hidden");
        return;
    }

    resetAssignedProjectForm();
    renderAssignedProjects(student.roll);
    updateAssignedProjectsCount(student.roll);
    showToast(
        isEditing ? `Project updated for ${student.name}.` : `Project assigned to ${student.name}.`,
        "success"
    );
});

studentDashboardForm.addEventListener("submit", event => {
    event.preventDefault();

    const student = students.find(item => item.roll === activeStudentDashboardRoll);
    if (!student) {
        closeStudentDashboardModal();
        showToast("This student is no longer in the roster.", "danger");
        return;
    }

    const previousProfile = studentDashboards[student.roll];
    studentDashboards[student.roll] = {
        ...(previousProfile || {}),
        projectStatus: studentProjectStatus.value,
        activityStatus: studentActivityStatus.value,
        performanceStatus: studentPerformanceStatus.value,
        remarks: studentRemarks.value.trim()
    };

    if (!saveStudentDashboards()) {
        if (previousProfile) {
            studentDashboards[student.roll] = previousProfile;
        } else {
            delete studentDashboards[student.roll];
        }
        studentDashboardSaveError.textContent = "Could not save these details. Please check browser storage and try again.";
        studentDashboardSaveError.classList.remove("hidden");
        return;
    }

    closeStudentDashboardModal();
    showToast(`${student.name}'s dashboard details saved.`, "success");
});

closeStudentDashboardBtn.addEventListener("click", closeStudentDashboardModal);
cancelStudentDashboardBtn.addEventListener("click", closeStudentDashboardModal);
studentDashboardModal.addEventListener("click", event => {
    if (event.target === studentDashboardModal) closeStudentDashboardModal();
});

function openDeleteStudentModal(roll, trigger) {
    const student = students.find(item => item.roll === roll);
    if (!student) return;

    pendingDeleteStudentRoll = student.roll;
    deleteStudentTrigger = trigger;
    deleteStudentAuthForm.reset();
    deleteStudentAuthError.textContent = "";
    deleteStudentAuthError.classList.add("hidden");
    deleteStudentConfirmation.classList.add("hidden");
    deleteStudentAuthForm.classList.remove("hidden");
    deleteStudentModal.classList.remove("hidden");
    setTimeout(() => deleteAdminUsernameInput.focus(), 0);
}

function closeDeleteStudentModal() {
    deleteStudentModal.classList.add("hidden");
    deleteStudentAuthForm.reset();
    deleteStudentAuthForm.classList.remove("hidden");
    deleteStudentConfirmation.classList.add("hidden");
    deleteStudentAuthError.textContent = "";
    deleteStudentAuthError.classList.add("hidden");
    pendingDeleteStudentRoll = null;

    if (deleteStudentTrigger && deleteStudentTrigger.isConnected) {
        deleteStudentTrigger.focus();
    }
}

deleteStudentAuthForm.addEventListener("submit", event => {
    event.preventDefault();

    if (
        deleteAdminUsernameInput.value.trim() !== DEMO_USERNAME ||
        deleteAdminPasswordInput.value !== DEMO_PASSWORD
    ) {
        deleteStudentAuthError.textContent = "Invalid admin username or password. Please try again.";
        deleteStudentAuthError.classList.remove("hidden");
        deleteAdminPasswordInput.value = "";
        deleteAdminPasswordInput.focus();
        return;
    }

    const student = students.find(item => item.roll === pendingDeleteStudentRoll);
    if (!student) {
        closeDeleteStudentModal();
        showToast("This student is no longer in the roster.", "danger");
        return;
    }

    deleteStudentConfirmText.textContent = `Are you sure you want to delete ${student.name} (${student.roll})?`;
    deleteStudentAuthError.classList.add("hidden");
    deleteStudentAuthForm.classList.add("hidden");
    deleteStudentConfirmation.classList.remove("hidden");
    confirmDeleteStudentBtn.focus();
});

function deletePendingStudent() {
    const studentIndex = students.findIndex(item => item.roll === pendingDeleteStudentRoll);
    if (studentIndex === -1) {
        closeDeleteStudentModal();
        showToast("This student is no longer in the roster.", "danger");
        return;
    }

    const student = students[studentIndex];
    const removedId = (student.id || student.roll).toUpperCase();
    removedStudentIds.add(removedId);
    if (!saveRemovedStudentIds()) {
        removedStudentIds.delete(removedId);
        showToast("Could not save the deletion. Please try again.", "danger");
        return;
    }

    students.splice(studentIndex, 1);
    let rosterCleanupFailed = false;
    const customStudents = loadCustomStudents();
    if (Array.isArray(customStudents)) {
        const remainingCustomStudents = customStudents.filter(item =>
            (item.id || "").toUpperCase() !== removedId &&
            (item.roll || "").toUpperCase() !== removedId
        );
        if (!saveCustomStudents(remainingCustomStudents)) {
            rosterCleanupFailed = true;
        }
    }
    if (Object.prototype.hasOwnProperty.call(studentDashboards, student.roll)) {
        const savedProfile = studentDashboards[student.roll];
        delete studentDashboards[student.roll];
        if (!saveStudentDashboards()) {
            studentDashboards[student.roll] = savedProfile;
            rosterCleanupFailed = true;
        }
    }

    Object.values(records).forEach(dayRecords => {
        if (!dayRecords || typeof dayRecords !== "object") return;
        delete dayRecords[student.roll];
        if (student.id !== student.roll) delete dayRecords[student.id];
    });
    saveRecords();

    closeDeleteStudentModal();
    renderTable();
    showToast(
        rosterCleanupFailed
            ? `${student.name} was deleted, but the saved roster could not be cleaned up.`
            : `${student.name} (${student.roll}) deleted successfully.`,
        rosterCleanupFailed ? "danger" : "success"
    );
    searchInput.focus();
}

confirmDeleteStudentBtn.addEventListener("click", deletePendingStudent);
closeDeleteStudentBtn.addEventListener("click", closeDeleteStudentModal);
cancelDeleteStudentBtn.addEventListener("click", closeDeleteStudentModal);
keepStudentBtn.addEventListener("click", closeDeleteStudentModal);
deleteStudentModal.addEventListener("click", event => {
    if (event.target === deleteStudentModal) closeDeleteStudentModal();
});

const newJoinerBtn = document.getElementById("newJoinerBtn");
const newJoinerModal = document.getElementById("newJoinerModal");
const closeNewJoinerBtn = document.getElementById("closeNewJoinerBtn");
const cancelNewJoinerBtn = document.getElementById("cancelNewJoinerBtn");
const newJoinerForm = document.getElementById("newJoinerForm");
const newStudentIdInput = document.getElementById("newStudentId");
const newJoiningDateInput = document.getElementById("newJoiningDate");
const newStudentNameInput = document.getElementById("newStudentName");
const newJoinerError = document.getElementById("newJoinerError");
const newJoinerSuccessModal = document.getElementById("newJoinerSuccessModal");
const newJoinerSuccessMessage = document.getElementById("newJoinerSuccessMessage");
const newJoinerSuccessId = document.getElementById("newJoinerSuccessId");
const newJoinerSuccessName = document.getElementById("newJoinerSuccessName");
const newJoinerSuccessDate = document.getElementById("newJoinerSuccessDate");
const viewEnrolledStudentBtn = document.getElementById("viewEnrolledStudentBtn");
let enrolledStudentRoll = null;

function showNewJoinerSuccess(student) {
    enrolledStudentRoll = student.roll;
    newJoinerSuccessMessage.textContent = `${student.name} has been added to the student roster.`;
    newJoinerSuccessId.textContent = student.id;
    newJoinerSuccessName.textContent = student.name;
    newJoinerSuccessDate.textContent = student.joiningDate;
    newJoinerSuccessModal.classList.remove("hidden");
    viewEnrolledStudentBtn.focus();
}

function closeNewJoinerSuccessModal() {
    newJoinerSuccessModal.classList.add("hidden");
    const enrolledRow = document.getElementById(`studentRow-${enrolledStudentRoll}`);
    if (enrolledRow) {
        enrolledRow.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

viewEnrolledStudentBtn.addEventListener("click", closeNewJoinerSuccessModal);

function getNextStudentId() {
    let maxNum = 0;
    [...students.map(s => s.id || s.roll), ...removedStudentIds].forEach(id => {
        const match = id.match(/^YTC0*(\d+)$/i);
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
        if (
            students.some(s => (s.id || "").toUpperCase() === id || (s.roll || "").toUpperCase() === id) ||
            removedStudentIds.has(id)
        ) {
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

        const currentCustom = loadCustomStudents();
        if (!Array.isArray(currentCustom)) {
            showNewJoinerError("Could not load the saved student roster. Please try again.");
            return;
        }
        currentCustom.push(newStudent);
        if (!saveCustomStudents(currentCustom)) {
            showNewJoinerError("Could not save this student. Please check browser storage and try again.");
            return;
        }

        students.push(newStudent);

        searchInput.value = "";
        currentFilter = "all";
        filterChips.forEach(chip => {
            chip.classList.toggle("active", chip.dataset.filter === "all");
        });
        renderTable();
        renderTable();
        closeNewJoinerModal();
        showNewJoinerSuccess(newStudent);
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

if (requestedView === "verify") {
    // Demonstration & verification mode for smart attendance verification loader
    usernameInput.value = DEMO_USERNAME;
    passwordInput.value = DEMO_PASSWORD;
    runSmartVerificationLoader();
} else if (requestedView || sessionStorage.getItem(SESSION_KEY) === "true") {
    loginPage.classList.add("hidden");
    app.classList.remove("hidden");
    renderTable();

    if (requestedView === "shadowwalk") {
        setTimeout(() => {
            startShadowWalk();
        }, 150);
    } else if (requestedView === "shadowwalk-flow") {
        // Automated acceptance test sequence using actual button clicks
        setTimeout(() => {
            startShadowWalk();
        }, 150);
        // Step 1: Teacher clicks Present for YTC01 Ch. SHIVA RAJ
        setTimeout(() => {
            const btn = document.querySelector('button.mark-button.present[data-roll="YTC01"]');
            if (btn) btn.click();
        }, 800);
        // Step 2: Teacher clicks Absent for YTC02 B. MANOJ KUMAR
        setTimeout(() => {
            const btn = document.querySelector('button.mark-button.absent[data-roll="YTC02"]');
            if (btn) btn.click();
        }, 2800);
        // Step 3: Teacher clicks Present for YTC03 K. H. JANARDAN PADAL
        setTimeout(() => {
            const btn = document.querySelector('button.mark-button.present[data-roll="YTC03"]');
            if (btn) btn.click();
        }, 4800);
    } else if (requestedView === "shadowwalk-pause") {
        setTimeout(() => {
            startShadowWalk();
        }, 150);
        setTimeout(() => {
            const pauseBtn = document.getElementById("shadowWalkPauseBtn");
            if (pauseBtn) pauseBtn.click();
        }, 800);
    } else if (requestedView === "shadowwalk-reset") {
        setTimeout(() => {
            startShadowWalk();
        }, 150);
        setTimeout(() => {
            const btn = document.querySelector('button.mark-button.present[data-roll="YTC01"]');
            if (btn) btn.click();
        }, 800);
        setTimeout(() => {
            const resetBtn = document.getElementById("shadowWalkResetBtn");
            if (resetBtn) resetBtn.click();
        }, 2800);
    } else if (requestedView === "history") {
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

    if (!["shadowwalk", "shadowwalk-flow", "shadowwalk-pause", "shadowwalk-reset"].includes(requestedView)) {
        setTimeout(() => startShadowWalk(), 150);
    }
}


// ==========================================================================
// Shadow Walk — Present & Absent Live Animation Engine
// ==========================================================================
// (State variables initialized at top of script)

// DOM References for Shadow Walk
const shadowWalkBtn = document.getElementById("shadowWalkBtn");
const shadowWalkHUD = document.getElementById("shadowWalkHUD");
const hudLiveDot = document.getElementById("hudLiveDot");
const hudStatusLabel = document.getElementById("hudStatusLabel");
const hudTargetRoll = document.getElementById("hudTargetRoll");
const hudTargetName = document.getElementById("hudTargetName");
const hudStepText = document.getElementById("hudStepText");
const hudActionHint = document.getElementById("hudActionHint");
const hudProgressBar = document.getElementById("hudProgressBar");
const shadowWalkPauseBtn = document.getElementById("shadowWalkPauseBtn");
const hudPauseText = document.getElementById("hudPauseText");
const hudPauseIcon = document.getElementById("hudPauseIcon");
const shadowWalkResetBtn = document.getElementById("shadowWalkResetBtn");
const shadowWalkCloseBtn = document.getElementById("shadowWalkCloseBtn");

const shadowWalkTrack = document.getElementById("shadowWalkTrack");
const footprintsLayer = document.getElementById("footprintsLayer");
const particleLayer = document.getElementById("particleLayer");
const walkerAvatar = document.getElementById("walkerAvatar");
const floatingBadgeLayer = document.getElementById("floatingBadgeLayer");
const shadowWalkCompleteCard = document.getElementById("shadowWalkCompleteCard");
const completeSummaryText = document.getElementById("completeSummaryText");
const completeNextBtn = document.getElementById("completeNextBtn");
const completeResetBtn = document.getElementById("completeResetBtn");
const completeCloseBtn = document.getElementById("completeCloseBtn");

// Helper: wait for milliseconds with pause check
function shadowWalkSleep(ms) {
    return new Promise(resolve => {
        const timer = setTimeout(() => {
            resolve();
        }, ms);
        activeTimers.push(timer);
    });
}

function clearShadowWalkTimers() {
    activeTimers.forEach(t => clearTimeout(t));
    activeTimers = [];
}

// Coordinate calculation for avatar relative to table container
function getAvatarCoordinates(roll) {
    const row = document.getElementById(`studentRow-${roll}`);
    const container = document.getElementById("tableContainer");
    if (!row || !container) return null;

    const nameCell = row.querySelector(".student-name-cell");
    const rowRect = row.getBoundingClientRect();
    const nameCellRect = nameCell ? nameCell.getBoundingClientRect() : rowRect;
    const containerRect = container.getBoundingClientRect();

    // Vertically center avatar on the row
    const top = (rowRect.top - containerRect.top) + container.scrollTop + (rowRect.height / 2) - 37;
    // Keep the walker in the reserved space before the student name
    const left = (nameCellRect.left - containerRect.left) + container.scrollLeft + 12;

    return { top, left, rowRect, containerRect };
}

// Instant positioning without transition
function positionAvatarInstant(roll) {
    if (!walkerAvatar) return;
    const coords = getAvatarCoordinates(roll);
    if (!coords) return;

    walkerAvatar.style.transition = "none";
    walkerAvatar.style.top = `${coords.top}px`;
    walkerAvatar.style.left = `${coords.left}px`;
    walkerAvatar.classList.remove("hidden");
    // Trigger reflow
    void walkerAvatar.offsetWidth;
    walkerAvatar.style.transition = "";
}

// Highlight the current target row
function highlightTargetRow(roll) {
    document.querySelectorAll(".student-row").forEach(r => {
        r.classList.remove("shadow-walk-target");
    });
    const targetRow = document.getElementById(`studentRow-${roll}`);
    if (targetRow) {
        targetRow.classList.add("shadow-walk-target");
        targetRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

// Update HUD texts and progress bar
function updateShadowWalkHUD(roll) {
    if (!shadowWalkHUD) return;
    const student = students.find(s => s.roll === roll);
    const sName = student ? student.name : roll;
    const sIndex = students.findIndex(s => s.roll === roll);
    const displayIndex = sIndex >= 0 ? sIndex + 1 : 1;

    if (hudTargetRoll) hudTargetRoll.textContent = roll;
    if (hudTargetName) hudTargetName.textContent = sName;
    if (hudStepText) hudStepText.textContent = `Student ${displayIndex} of 3`;

    if (hudProgressBar) {
        const pct = Math.min(100, Math.round((displayIndex / 3) * 100));
        hudProgressBar.style.width = `${pct}%`;
    }

    if (hudActionHint) {
        hudActionHint.innerHTML = `Waiting for teacher: Click <strong>Present</strong> or <strong>Absent</strong> for ${roll}`;
    }
}

// Drop green footprints along the path between two Y coordinates
function dropGreenFootprintsPath(startY, endY, leftX) {
    if (!footprintsLayer) return;

    const distance = endY - startY;
    const steps = Math.max(2, Math.round(Math.abs(distance) / 22));
    const stepSize = distance / steps;

    for (let i = 1; i <= steps; i++) {
        const footY = startY + (stepSize * i);
        // Alternate left and right foot offset
        const isRightFoot = (i % 2 === 0);
        const footX = leftX + (isRightFoot ? 18 : 6);

        const footEl = document.createElement("div");
        footEl.className = "walker-footprint";
        footEl.style.top = `${footY + 44}px`;
        footEl.style.left = `${footX}px`;
        footEl.style.transform = `rotate(${distance >= 0 ? "180deg" : "0deg"})`;

        footEl.innerHTML = `
            <svg viewBox="0 0 14 24" width="12" height="18">
                <!-- Shoe Sole with Heel and Tread -->
                <ellipse cx="7" cy="17" rx="4.5" ry="5.5" fill="#10b981" />
                <ellipse cx="7" cy="7" rx="5.5" ry="6.5" fill="#10b981" />
                <path d="M4 11 Q7 13 10 11" fill="none" stroke="#059669" stroke-width="1.2" />
                <line x1="3" y1="6" x2="11" y2="6" stroke="#34d399" stroke-width="0.8" />
                <line x1="4" y1="16" x2="10" y2="16" stroke="#34d399" stroke-width="0.8" />
            </svg>
        `;

        footprintsLayer.appendChild(footEl);
        // Clean up when animation finishes
        setTimeout(() => {
            if (footEl.parentNode) footEl.remove();
        }, 3600);
    }
}

// Drop green footprints beside avatar when Present is clicked
function dropGreenFootprintsAtAvatar() {
    if (!walkerAvatar || !footprintsLayer) return;
    const top = parseFloat(walkerAvatar.style.top) || 0;
    const left = parseFloat(walkerAvatar.style.left) || 0;

    for (let i = 0; i < 2; i++) {
        const isRight = (i === 1);
        const footEl = document.createElement("div");
        footEl.className = "walker-footprint";
        footEl.style.top = `${top + 48}px`;
        footEl.style.left = `${left + (isRight ? 18 : 6)}px`;
        footEl.style.transform = "rotate(180deg)";

        footEl.innerHTML = `
            <svg viewBox="0 0 14 24" width="12" height="18">
                <ellipse cx="7" cy="17" rx="4.5" ry="5.5" fill="#10b981" />
                <ellipse cx="7" cy="7" rx="5.5" ry="6.5" fill="#10b981" />
                <path d="M4 11 Q7 13 10 11" fill="none" stroke="#059669" stroke-width="1.2" />
                <line x1="3" y1="6" x2="11" y2="6" stroke="#34d399" stroke-width="0.8" />
                <line x1="4" y1="16" x2="10" y2="16" stroke="#34d399" stroke-width="0.8" />
            </svg>
        `;

        footprintsLayer.appendChild(footEl);
        setTimeout(() => {
            if (footEl.parentNode) footEl.remove();
        }, 3600);
    }
}

// Spawn green particle burst for Present
function spawnGreenParticles(rowEl) {
    if (!particleLayer || !rowEl) return;
    const container = document.getElementById("tableContainer");
    const containerRect = container.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();

    const originX = (rowRect.left - containerRect.left) + container.scrollLeft + 160;
    const originY = (rowRect.top - containerRect.top) + container.scrollTop + (rowRect.height / 2);

    const colors = ["#10b981", "#34d399", "#6ee7b7", "#EFB11D", "#059669"];
    const count = 14;

    for (let i = 0; i < count; i++) {
        const angle = (i / count) * 2 * Math.PI;
        const dist = 28 + Math.random() * 38;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        const color = colors[i % colors.length];

        const p = document.createElement("div");
        p.className = "particle-dot";
        p.style.backgroundColor = color;
        p.style.boxShadow = `0 0 6px ${color}`;
        p.style.left = `${originX}px`;
        p.style.top = `${originY}px`;
        p.style.setProperty("--dx", `${dx}px`);
        p.style.setProperty("--dy", `${dy}px`);

        particleLayer.appendChild(p);
        setTimeout(() => {
            if (p.parentNode) p.remove();
        }, 800);
    }
}

// Spawn red subtle ripple and particles for Absent
function spawnAbsentParticles(rowEl) {
    if (!particleLayer || !rowEl) return;
    const container = document.getElementById("tableContainer");
    const containerRect = container.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();

    const originX = (rowRect.left - containerRect.left) + container.scrollLeft + 160;
    const originY = (rowRect.top - containerRect.top) + container.scrollTop + (rowRect.height / 2);

    // Subtle red expanding ripple ring
    const ring = document.createElement("div");
    ring.className = "absent-ripple-ring";
    ring.style.left = `${originX}px`;
    ring.style.top = `${originY}px`;
    particleLayer.appendChild(ring);
    setTimeout(() => {
        if (ring.parentNode) ring.remove();
    }, 900);

    // 6 subtle crimson sparkles
    for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * 2 * Math.PI;
        const dist = 16 + Math.random() * 20;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;

        const p = document.createElement("div");
        p.className = "particle-dot";
        p.style.backgroundColor = "#ef4444";
        p.style.boxShadow = "0 0 6px #ef4444";
        p.style.left = `${originX}px`;
        p.style.top = `${originY}px`;
        p.style.setProperty("--dx", `${dx}px`);
        p.style.setProperty("--dy", `${dy}px`);

        particleLayer.appendChild(p);
        setTimeout(() => {
            if (p.parentNode) p.remove();
        }, 800);
    }
}

// Show floating status badge (PRESENT ✓ or ABSENT ✕)
function showFloatingStatusBadge(type, rowEl) {
    if (!floatingBadgeLayer || !rowEl) return;
    const container = document.getElementById("tableContainer");
    const containerRect = container.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();

    // Center badge horizontally near status / name column
    const x = (rowRect.left - containerRect.left) + container.scrollLeft + (rowRect.width * 0.42);
    const y = (rowRect.top - containerRect.top) + container.scrollTop + (rowRect.height / 2);

    const badge = document.createElement("div");
    badge.className = `floating-badge badge-${type}`;
    if (type === "present") {
        badge.innerHTML = `<span class="badge-icon">✓</span><span>PRESENT</span>`;
    } else {
        badge.innerHTML = `<span class="badge-icon">✕</span><span>ABSENT</span>`;
    }

    badge.style.left = `${x}px`;
    badge.style.top = `${y}px`;

    floatingBadgeLayer.appendChild(badge);
    setTimeout(() => {
        if (badge.parentNode) badge.remove();
    }, 1500);
}

// Move avatar smoothly between rows
function walkAvatarBetweenRows(fromRoll, toRoll, dropFootprints = true) {
    return new Promise(resolve => {
        const fromCoords = getAvatarCoordinates(fromRoll);
        const toCoords = getAvatarCoordinates(toRoll);

        if (!toCoords || !walkerAvatar) {
            resolve();
            return;
        }

        const startY = fromCoords ? fromCoords.top : (parseFloat(walkerAvatar.style.top) || toCoords.top);
        const endY = toCoords.top;
        const leftX = toCoords.left;

        // Switch to walking animation
        walkerAvatar.classList.remove("is-idle");
        walkerAvatar.classList.add("is-walking");
        walkerAvatar.style.transition = "top 0.82s cubic-bezier(0.25, 1, 0.5, 1)";
        walkerAvatar.style.top = `${endY}px`;
        walkerAvatar.style.left = `${leftX}px`;

        if (dropFootprints && Math.abs(endY - startY) > 10) {
            dropGreenFootprintsPath(startY, endY, leftX);
        }

        const onTransitionEnd = () => {
            walkerAvatar.removeEventListener("transitionend", onTransitionEnd);
            walkerAvatar.classList.remove("is-walking");
            walkerAvatar.classList.add("is-idle");
            resolve();
        };

        walkerAvatar.addEventListener("transitionend", onTransitionEnd, { once: true });
        // Fallback safety timeout
        setTimeout(onTransitionEnd, 900);
    });
}

// Update row status visually in DOM without full innerHTML rebuild
function updateRowVisualStatus(roll, status) {
    const rowEl = document.getElementById(`studentRow-${roll}`);
    if (!rowEl) return;

    // Update status badge
    const badge = rowEl.querySelector(".status-badge");
    if (badge) {
        badge.className = `status-badge status-${status}`;
        badge.textContent = status === "present" ? "Present" : "Absent";
    }

    // Update button pressed/selected states
    const presentBtn = rowEl.querySelector('button.mark-button.present');
    const absentBtn = rowEl.querySelector('button.mark-button.absent');

    if (presentBtn) {
        presentBtn.classList.toggle("selected", status === "present");
        presentBtn.setAttribute("aria-pressed", status === "present" ? "true" : "false");
    }
    if (absentBtn) {
        absentBtn.classList.toggle("selected", status === "absent");
        absentBtn.setAttribute("aria-pressed", status === "absent" ? "true" : "false");
    }
}

// Show the completion card with summary of the 3 target students
function showShadowWalkCompletion() {
    if (!shadowWalkCompleteCard) return;
    const dayRecords = selectedRecords();

    const s1Status = dayRecords["YTC01"] === "present" ? "Present ✓" : (dayRecords["YTC01"] === "absent" ? "Absent ✕" : "Not Marked");
    const s2Status = dayRecords["YTC02"] === "present" ? "Present ✓" : (dayRecords["YTC02"] === "absent" ? "Absent ✕" : "Not Marked");
    const s3Status = dayRecords["YTC03"] === "present" ? "Present ✓" : (dayRecords["YTC03"] === "absent" ? "Absent ✕" : "Not Marked");

    if (completeSummaryText) {
        completeSummaryText.innerHTML = `
            Target flow finished:
            <strong>YTC01</strong> (${s1Status}),
            <strong>YTC02</strong> (${s2Status}),
            <strong>YTC03</strong> (${s3Status}).
            Dashboard metrics updated accurately.
        `;
    }

    shadowWalkCompleteCard.classList.remove("hidden");
}

// Advance avatar to the next student in sequence
async function advanceShadowWalkToNext() {
    // If Student 3 (index 2, YTC03) was just processed:
    // "Student 3 → Teacher clicks Present → Green Present animation → Show completion message."
    if (shadowWalkIndex === 2) {
        if (walkerAvatar) {
            walkerAvatar.classList.remove("is-walking");
            walkerAvatar.classList.add("is-idle");
        }
        updateShadowWalkHUD("YTC03");
        highlightTargetRow("YTC03");
        showShadowWalkCompletion();
        return;
    }

    const nextIndex = shadowWalkIndex + 1;
    if (nextIndex < students.length) {
        const nextStudent = students[nextIndex];
        const prevRoll = currentShadowWalkRoll;

        // Animate smooth walking toward next student row
        await walkAvatarBetweenRows(prevRoll, nextStudent.roll, true);

        shadowWalkIndex = nextIndex;
        currentShadowWalkRoll = nextStudent.roll;

        updateShadowWalkHUD(nextStudent.roll);
        highlightTargetRow(nextStudent.roll);
    } else {
        showShadowWalkCompletion();
    }
}

// Core Attendance Action Handler (Present or Absent)
async function handleShadowWalkAttendanceAction(roll, status) {
    if (!isShadowWalkActive || isShadowWalkAnimating || shadowWalkPaused) return;
    isShadowWalkAnimating = true;

    const student = students.find(s => s.roll === roll);
    const studentName = student ? student.name : roll;

    // If teacher clicked a row where avatar is not yet positioned, walk to it first
    if (currentShadowWalkRoll !== roll) {
        await walkAvatarBetweenRows(currentShadowWalkRoll, roll, true);
        currentShadowWalkRoll = roll;
        const foundIdx = students.findIndex(s => s.roll === roll);
        if (foundIdx !== -1) shadowWalkIndex = foundIdx;
        updateShadowWalkHUD(roll);
        highlightTargetRow(roll);
    }

    const rowEl = document.getElementById(`studentRow-${roll}`);
    const dayRecords = selectedRecords();

    if (status === "present") {
        // 1. Mark Present in data records
        dayRecords[roll] = "present";
        saveRecords();
        updateRowVisualStatus(roll, "present");
        updateSummary();

        // 2. Green Footprints behind avatar
        dropGreenFootprintsAtAvatar();

        // 3. Highlight student row with green glow
        if (rowEl) {
            rowEl.classList.remove("row-highlight-absent");
            rowEl.classList.add("row-highlight-present");
        }

        // 4. Green particle burst & floating PRESENT ✓ badge
        spawnGreenParticles(rowEl);
        showFloatingStatusBadge("present", rowEl);
        showToast(`${studentName} marked Present ✓`, "success");

        // Wait for present animation to complete
        await shadowWalkSleep(750);
        if (rowEl) rowEl.classList.remove("row-highlight-present");

        // 5. Move avatar toward next student row
        await advanceShadowWalkToNext();

    } else if (status === "absent") {
        // 1. Stop avatar beside the student row
        if (walkerAvatar) {
            walkerAvatar.classList.remove("is-walking");
            walkerAvatar.classList.add("is-idle");
        }

        // 2. Mark Absent in data records
        dayRecords[roll] = "absent";
        saveRecords();
        updateRowVisualStatus(roll, "absent");
        updateSummary();

        // 3. Display clear red ABSENT ✕ badge (NO green Present badge!)
        showFloatingStatusBadge("absent", rowEl);

        // 4. Red absence symbol / subtle particle effect / brief red row highlight
        if (rowEl) {
            rowEl.classList.remove("row-highlight-present");
            rowEl.classList.add("row-highlight-absent");
        }
        spawnAbsentParticles(rowEl);
        showToast(`${studentName} marked Absent ✕`, "danger");

        // 5. Keep avatar stopped at that row briefly to make the absence visually clear
        await shadowWalkSleep(950);
        if (rowEl) rowEl.classList.remove("row-highlight-absent");

        // 6. Move avatar toward next student row
        await advanceShadowWalkToNext();
    }

    isShadowWalkAnimating = false;
}

// Start Shadow Walk Live Mode
function startShadowWalk() {
    isShadowWalkActive = true;
    shadowWalkPaused = false;
    isShadowWalkAnimating = false;
    shadowWalkIndex = 0;
    currentShadowWalkRoll = "YTC01";

    if (shadowWalkBtn) shadowWalkBtn.classList.add("active");
    const container = document.getElementById("tableContainer");
    if (container) container.classList.add("shadow-walk-mode");

    renderTable();

    if (shadowWalkHUD) shadowWalkHUD.classList.remove("hidden");
    if (shadowWalkCompleteCard) shadowWalkCompleteCard.classList.add("hidden");

    updateShadowWalkHUD("YTC01");
    highlightTargetRow("YTC01");
    positionAvatarInstant("YTC01");

    if (walkerAvatar) {
        walkerAvatar.classList.remove("hidden", "is-walking", "is-paused");
        walkerAvatar.classList.add("is-idle");
    }

}

// Exit Shadow Walk Live Mode
function exitShadowWalk() {
    isShadowWalkActive = false;
    shadowWalkPaused = false;
    isShadowWalkAnimating = false;
    clearShadowWalkTimers();

    if (shadowWalkBtn) shadowWalkBtn.classList.remove("active");
    const container = document.getElementById("tableContainer");
    if (container) container.classList.remove("shadow-walk-mode");

    renderTable();

    if (shadowWalkHUD) shadowWalkHUD.classList.add("hidden");
    if (shadowWalkCompleteCard) shadowWalkCompleteCard.classList.add("hidden");
    if (walkerAvatar) walkerAvatar.classList.add("hidden");

    document.querySelectorAll(".student-row").forEach(r => {
        r.classList.remove("shadow-walk-target", "row-highlight-present", "row-highlight-absent");
    });

    if (footprintsLayer) footprintsLayer.innerHTML = "";
    if (particleLayer) particleLayer.innerHTML = "";
    if (floatingBadgeLayer) floatingBadgeLayer.innerHTML = "";

    showToast("Exited Shadow Walk Mode.", "info");
}

// Pause / Resume Toggle
function toggleShadowWalkPause() {
    if (!isShadowWalkActive) return;
    shadowWalkPaused = !shadowWalkPaused;

    const chip = document.querySelector(".hud-status-chip");
    if (shadowWalkPaused) {
        if (walkerAvatar) walkerAvatar.classList.add("is-paused");
        if (hudPauseText) hudPauseText.textContent = "Resume";
        if (hudStatusLabel) hudStatusLabel.textContent = "PAUSED";
        if (chip) chip.classList.add("is-paused");
        if (hudPauseIcon) {
            hudPauseIcon.innerHTML = `<polygon points="5 3 19 12 5 21 5 3"/>`;
        }
        showToast("Shadow Walk Paused.", "warning");
    } else {
        if (walkerAvatar) walkerAvatar.classList.remove("is-paused");
        if (hudPauseText) hudPauseText.textContent = "Pause";
        if (hudStatusLabel) hudStatusLabel.textContent = "LIVE SHADOW WALK";
        if (chip) chip.classList.remove("is-paused");
        if (hudPauseIcon) {
            hudPauseIcon.innerHTML = `<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>`;
        }
        showToast("Shadow Walk Resumed.", "info");
    }
}

// Reset Avatar to first student (without wiping saved records)
function resetShadowWalk(showNotification = true) {
    if (!isShadowWalkActive) return;
    isShadowWalkAnimating = false;
    clearShadowWalkTimers();

    shadowWalkIndex = 0;
    currentShadowWalkRoll = "YTC01";

    if (shadowWalkCompleteCard) shadowWalkCompleteCard.classList.add("hidden");
    updateShadowWalkHUD("YTC01");
    highlightTargetRow("YTC01");
    positionAvatarInstant("YTC01");

    if (walkerAvatar) {
        walkerAvatar.classList.remove("is-walking", "is-paused");
        walkerAvatar.classList.add("is-idle");
    }

    if (showNotification) {
        showToast("Reset Shadow Walk avatar to YTC01 (records preserved).", "info");
    }
}

// Attach Event Listeners for Shadow Walk Controls
if (shadowWalkBtn) {
    shadowWalkBtn.addEventListener("click", () => {
        if (isShadowWalkActive) {
            exitShadowWalk();
        } else {
            startShadowWalk();
        }
    });
}

if (shadowWalkPauseBtn) {
    shadowWalkPauseBtn.addEventListener("click", toggleShadowWalkPause);
}

if (shadowWalkResetBtn) {
    shadowWalkResetBtn.addEventListener("click", () => resetShadowWalk());
}

if (shadowWalkCloseBtn) {
    shadowWalkCloseBtn.addEventListener("click", exitShadowWalk);
}

// Completion banner actions
if (completeCloseBtn) {
    completeCloseBtn.addEventListener("click", () => {
        if (shadowWalkCompleteCard) shadowWalkCompleteCard.classList.add("hidden");
    });
}

if (completeResetBtn) {
    completeResetBtn.addEventListener("click", () => resetShadowWalk());
}

if (completeNextBtn) {
    completeNextBtn.addEventListener("click", async () => {
        if (shadowWalkCompleteCard) shadowWalkCompleteCard.classList.add("hidden");
        const nextIdx = shadowWalkIndex + 1;
        if (nextIdx < students.length) {
            const nextStudent = students[nextIdx];
            await walkAvatarBetweenRows(currentShadowWalkRoll, nextStudent.roll, true);
            shadowWalkIndex = nextIdx;
            currentShadowWalkRoll = nextStudent.roll;
            updateShadowWalkHUD(nextStudent.roll);
            highlightTargetRow(nextStudent.roll);
        }
    });
}

// Window resize repositioning
window.addEventListener("resize", () => {
    if (isShadowWalkActive && currentShadowWalkRoll) {
        positionAvatarInstant(currentShadowWalkRoll);
    }
});
