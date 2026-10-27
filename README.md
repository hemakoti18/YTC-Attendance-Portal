# 🎓 YTC Attendance Portal - Pedabayalu

A modern, responsive, and intuitive web application designed for instructors at **YTC Pedabayalu** to record, manage, track, and export student attendance seamlessly. Built with vanilla **HTML5**, **CSS3**, and **JavaScript (ES6+)** featuring a clean **light blue combination theme** and the official **Pedabayalu YTC campus photo** as the login background.

---

## 📸 Screenshots

### 1. Instructor Authentication Page (with Pedabayalu YTC Campus Entrance)
![Login Page](screenshot-login.png)

### 2. Main Attendance Dashboard (Light Blue Combination Theme)
![Main Dashboard](screenshot-dashboard.png)

---

## 🎨 Design & Color Palette

- **Theme Palette:** Soothing, professional **Light Blue Combinations** for every dashboard card and box:
  - **Total Students Box:** Ice Sky Blue (`#f0f9ff` / `#e0f2fe` with `#7dd3fc` border)
  - **Present Box:** Mint Aqua-Blue (`#ecfdf5` / `#e0f7fa` with `#80deea` border)
  - **Absent Box:** Soft Rose Sky (`#fef2f2` / `#f0f7ff` with `#fecaca` border)
  - **Attendance Rate Box:** Royal Ice-Blue (`#eff6ff` / `#dbeafe` with `#93c5fd` border)
  - **Page Canvas:** Airy soft light blue (`#f0f7ff`)
- **Typography & Readability:** Deep navy and slate (`#0f172a` / `#1e293b` / `#0369a1`) for optimal readability and contrast.
- **Login Experience:** Authentic high-resolution photo of the **Pedabayalu YTC campus entrance** with a frosted glassmorphism card.

---

## 🔑 Instructor Authentication

Instructor access credentials for portal login:

| Role | Username | Password |
| :--- | :--- | :--- |
| **Instructor / Admin** | `Admin@ytc` | `ytc123` |

> *Note: For production aesthetics and security, credentials are not displayed publicly on the login screen.*

---

## 👥 Student Directory (46 Students - YTC ID Format)

The portal comes pre-loaded with the official 46-student class roster with unique **Student IDs (`YTC01` to `YTC46`)**, full student names, and joining dates.

---

## ✨ Features & Requirements Checklist

### 📌 Core Requirements
- [x] **Instructor Login Page:** Minimalist, clean login form with username, password, password toggle visibility, and error validation.
- [x] **Live Attendance Dashboard:**
  - Total number of registered students (`46`).
  - Number of students present (dynamic emerald green badge).
  - Number of students absent (dynamic rose red badge).
  - Overall attendance percentage with an animated warm gradient progress bar.
- [x] **Student Roster Table:**
  - Student ID (`YTC01` - `YTC46`).
  - Student Full Name with avatar initials and Joining Date.
  - Current attendance status badge (*Present*, *Absent*, or *Not Marked*).
  - Interactive Action buttons.
- [x] **Real-Time Attendance Marking:**
  - One-click **✓ Present** and **× Absent** buttons for each student.
  - Instant dashboard recalculation without page reload.
  - Clicking the active status again clears/unmarks the record.
- [x] **Date Selection:**
  - Interactive HTML5 date picker to record or view attendance for any date.
  - Dynamic formatted display header (e.g., `Records for Tue, Oct 27, 2026 (Today)`).
  - Quick **Today** and **Yesterday** shortcut buttons.
- [x] **Professional UI/UX Design:**
  - Clean card-based layout, subtle elevation shadows, accessible contrast.
  - Emerald green for Present, crimson red for Absent, slate gray for Unmarked.
  - Fully responsive across mobile phones, tablets, and desktop displays.

### ⭐ All 5 Bonus Challenges Implemented
- [x] **1. Search Functionality:** Real-time search filter matching student name or roll number with an instant clear button.
- [x] **2. Reset Attendance:** Clean reset button with confirmation dialogue to clear marks for the selected date.
- [x] **3. LocalStorage Persistence:** All attendance records are automatically saved to `localStorage` per date (`attendease_records_v1`), persisting across browser sessions and refreshes.
- [x] **4. CSV Export Feature:** One-click download of attendance data into a UTF-8 encoded `.csv` file (complete with headers, student roster, date, and summary breakdown).
- [x] **5. Historical Attendance Log:** A dedicated **History** modal displaying all previous dates with total attendance, present/absent breakdown, percentage, and a **"View / Edit"** button to load any past date.
- [x] **Extra Perks:**
  - Batch **"All Present"** and **"All Absent"** action buttons.
  - Status filter tabs: `All`, `Present`, `Absent`, `Unmarked`.
  - Floating Toast Notifications for real-time feedback.

---

## 📁 Project Architecture

The project adheres strictly to separation of concerns:

```text
attendent portal/
├── index.html              # Clean semantic HTML5 layout & accessible components
├── style.css               # Modern CSS3 styling (CSS Variables, Flexbox, CSS Grid)
├── script.js               # Application logic, data persistence, event handlers
├── README.md               # Project documentation and guide
├── screenshot-login.png    # Preview of the Teacher Login Page
├── screenshot-dashboard.png# Preview of the Main Dashboard
└── screenshot-history.png  # Preview of the History Log Modal
```

---

## 🛠️ Technologies Used

- **HTML5:** Semantic markup, accessibility attributes (`aria-*`, `role`), forms, tables.
- **CSS3:** Custom properties (CSS variables), Grid & Flexbox, micro-animations, responsive media queries.
- **JavaScript (ES6+):** Modular event handling, DOM manipulation, `localStorage` API, Blob API for file download.

---

## 📤 Step-by-Step GitHub Upload Guide

To upload this project to your GitHub repository:

1. **Initialize Git repository in this folder:**
   ```bash
   git init
   git branch -M main
   ```

2. **Stage and commit all project files:**
   ```bash
   git add index.html style.css script.js README.md screenshot-login.png screenshot-dashboard.png screenshot-history.png
   git commit -m "Initial commit: Student Attendance Portal with all core features and bonus challenges"
   ```

3. **Link to your GitHub repository:**
   - Create a new repository on [GitHub](https://github.com/new) named `student-attendance-portal`.
   - Run the following commands (replace `<YOUR-USERNAME>` with your GitHub username):
   ```bash
   git remote add origin https://github.com/<YOUR-USERNAME>/student-attendance-portal.git
   git push -u origin main
   ```

---

## 👨‍🏫 Author & License

Developed for the **Student Attendance Portal** project assignment.  
Licensed under the [MIT License](https://opensource.org/licenses/MIT).

