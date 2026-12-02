# 🎓 Aarohan Institution - Student Attendance Portal

A high-performance, modern, and intuitive web application designed for instructors at **Aarohan Institution (Pedabayalu)** to record, manage, evaluate, enroll, and export student attendance. Built with vanilla **HTML5**, **CSS3**, and **JavaScript (ES6+)**.

---

## 📸 Visual Previews

### 1. Teacher Authentication (Aarohan Institution Emblem & Campus Hero)
![Login Page](screenshot-login.png)

### 2. Main Attendance Dashboard (Aarohan Institution Logo, Donut Chart, Custom Buttons)
![Main Dashboard](screenshot-dashboard.png)

### 3. New Joiner Admission Modal (Sequential Auto ID & Roster Persistence)
![New Joiner Modal](screenshot-new-joiner.png)

### 4. Student Breakdown Modal (Present / Absent Students)
![Breakdown Modal](screenshot-breakdown-present.png)

### 5. Attendance Performance Levels Modal (4 Tiers: Good, Above Avg, Below Avg, Poor)
![Performance Modal](screenshot-performance.png)

---

## 🎨 UI Controls & Color Scheme

| Element | Color / Styling | Description |
| :--- | :--- | :--- |
| **Institution Logo** | `aarohan-logo.png` | Official circular Aarohan Institution emblem with education wreath and sunrise figure. |
| **`+ New Join` Button** | **Terracotta Flame (`#E43D12`)** | Matches website interface. Opens modal to admit new students with automatic ID assignment (`YTC47`, etc.). |
| **`History` Button** | **Warm Khaki Cream (`#EBE2CC`)** | Exact color matched from the reference screenshot. Opens historical attendance logs. |
| **`Logout` Button** | **Light Sky Blue (`#e0f2fe` / `#0284c7`)** | Airy light blue with crisp blue outline and hover styling. |
| **Attendance Donut Box** | **Circular Donut Ring (`#EFB11D` $\rightarrow$ `#E43D12`)** | Replaced line bar with a clean SVG donut ring displaying the percentage in the center hole. |

---

## 🔑 Instructor Authentication

Instructor access credentials for portal login:

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin Instructor** | `Admin@ytc` | `ytc123` |

> *Note: For security and clean aesthetics, credentials are not displayed publicly on the login screen.*
>
> *The delete confirmation uses these same demo credentials. Because this app runs entirely in the browser, this prompt is an accidental-deletion safeguard—not server-side security.*

---

## 👥 Student Directory & New Admissions

1. **Pre-Loaded Roster (46 Students):**
   - Official 46-student class roster with unique **Student IDs (`YTC01` to `YTC46`)**, full names, and joining dates.
2. **Future Admissions (`+ New Join`):**
   - Click **`+ New Join`** in the header to open the admission form.
   - Automatically suggests the next sequential ID (e.g., `YTC47`, `YTC48`, etc.).
   - Saves new admissions persistently into `localStorage` (`ytc_custom_students_v1`).
   - Shows an **Enrolled Successfully** dialog with the student's details; choose **View Student on Dashboard** to return to the roster with the new student visible.
   - Automatically increments the total roster counter and re-renders the table.
3. **Student Dashboard:**
   - Click a student's name to open their dashboard with project, activity, and performance status fields plus remarks.
   - Click **Projects Assigned** to see the assignment count and project-by-project titles, assigned dates, and due dates; add assignments or use each project's **Edit** button to update or confirm deletion.
   - Project assignments and dashboard details persist per student in `localStorage` (`ytc_student_dashboards_v1`).
4. **Remove a Student:**
   - Click the trash icon in the student's attendance row.
   - Enter the admin username and password, then confirm with **Yes, delete**; choose **No, keep student** to cancel.
   - The removal is saved in `localStorage`, and that student's saved attendance records are removed.

---

## 📊 Interactive Stat Cards & Modals

1. **Student Leaderboard:**
   - Click **Student Leaderboard** in the attendance toolbar to rank all enrolled students by an overall score.
   - Scores combine available performance rating (40%), attendance (30%), project progress (20%), and activity (10%); missing data is excluded and the remaining weights are adjusted.
   - Search by student name or ID; the table shows each student's score and contributing status.

2. **Total Students Card:**
   - Displays real-time enrolled student count; clicking resets active filters to show all students.

3. **Present Students Card:**
   - Click to open the **Present Students Breakdown Modal** with instant search and student count.

4. **Absent Students Card:**
   - Click to open the **Absent Students Breakdown Modal** to quickly view all missing students.

5. **Attendance Donut Card:**
   - Displays animated circle shape donut chart percentage.
   - Clicking opens the **Student Attendance Performance Levels Modal** with the 4 grading tiers:
     - 🟢 **76% – 100%:** **Good**
     - 🟡 **51% – 75%:** **Above Average** (`#EFB11D`)
     - 🟠 **26% – 50%:** **Below Average** (`#FFA2B6` / `#D6536D`)
     - 🔴 **0% – 25%:** **Poor** (`#E43D12`)
     - Includes live search and one-click **Export Performance Report (CSV)**.

---

## 📁 Project Architecture

```text
attendent portal/
├── index.html                    # Semantic HTML5 layout & accessible modals
├── style.css                     # Brand styling, button themes, donut chart, responsive CSS
├── script.js                     # Attendance state, new joiner admissions, donut math, persistence
├── aarohan-logo.png              # Official Aarohan Institution circular emblem
├── login-bg.png                  # Pedabayalu YTC campus photo
├── README.md                     # Comprehensive project documentation
├── screenshot-login.png          # Teacher Login Page
├── screenshot-dashboard.png      # Main Dashboard
├── screenshot-new-joiner.png     # New Student Admission Modal
├── screenshot-breakdown-present.png # Present Breakdown Modal
└── screenshot-performance.png    # Performance Levels Modal
```
