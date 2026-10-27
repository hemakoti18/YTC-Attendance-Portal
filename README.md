# 🎓 YTC Attendance Portal - Pedabayalu

A high-performance, modern, and intuitive web application designed for instructors at **Youth Training Center (YTC) Pedabayalu, ITDA** to record, manage, evaluate, and export student attendance. Built with vanilla **HTML5**, **CSS3**, and **JavaScript (ES6+)**.

The portal features an authentic design system inspired by the **Pedabayalu YTC Campus Architecture** and the **Loket Brand Color Palette**, complete with multi-theme support (**Campus Terracotta & Cream**, **Dark Charcoal**, and **Sky Light Blue**).

---

## 📸 Visual Previews

### 1. Teacher Authentication (Blended Campus Entrance Photo & Frosted Glass Card)
![Login Page](screenshot-login.png)

### 2. Main Attendance Dashboard (Campus Palette: Terracotta, Amber, Berry & Linen Cream)
![Main Dashboard](screenshot-dashboard.png)

### 3. Student Breakdown Modal (Present / Absent Students)
![Breakdown Modal](screenshot-breakdown-present.png)

### 4. Attendance Performance Levels Modal (4 Tiers: Good, Above Avg, Below Avg, Poor)
![Performance Modal](screenshot-performance.png)

### 5. Dark Charcoal Theme (Night Mode with Amber Accents)
![Dark Theme](screenshot-dark.png)

---

## 🎨 Official Brand Color Palette (Loket Design System)

The portal incorporates the signature 5-color palette derived from the **Pedabayalu YTC Campus Entrance Arch & Architecture**:

| Hex Code | Color Name | Role in Portal |
| :--- | :--- | :--- |
| `#E43D12` | **Pedabayalu Terracotta / Vermilion** | Arch Lettering, Brand Logo, Primary Action Buttons, Student IDs, Poor Tier, Attendance Rate Fill |
| `#D6536D` | **Rose Berry Mauve** | Absent Stat Card, Absent Badges & Action Buttons, Below Average Tier Accent |
| `#FFA2B6` | **Coral Peach / Blush Pink** | Soft Absent Card Tint, Pill Borders, Pillar Accent Highlights |
| `#EFB11D` | **Golden Amber / Marigold** | Total Students Card, Above Average Tier, Rate Fill Gradient, Glowing Campus Chips |
| `#EBE9E1` | **Linen Off-White / Alabaster Cream** | Editorial Canvas Background, Table Header Tint, Card Borders |

### 🌗 Multi-Theme Support
Instructors can switch themes on the fly from the navigation bar:
- 🎨 **Campus Theme (Default):** Warm terracotta, golden amber, rose berry on an editorial linen cream canvas.
- 🌙 **Dark Charcoal:** Deep obsidian `#121214` and slate `#1c1c20` with amber and orange accents.
- 🌊 **Sky Light Blue:** Crisp airy sky blue combinations across all cards and backgrounds.

---

## 🔑 Instructor Authentication

Instructor access credentials for portal login:

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin Instructor** | `Admin@ytc` | `ytc123` |

> *Note: In adherence to clean UI standards, credentials and hints are kept secure in memory and not rendered visibly on the page.*

---

## 👥 Student Directory (46 Students — YTC ID Format)

The portal comes pre-loaded with the official 46-student roster with strictly formatted **Student IDs (`YTC01` to `YTC46`)**, full names, and joining dates:

- `YTC01` — Ch. SHIVA RAJ (Joined: 05/10/2026)
- `YTC02` — B. MANOJ KUMAR (Joined: 05/10/2026)
- `YTC03` — K. H. JANARDAN PADAL (Joined: 06/10/2026)
- `YTC04` — V. PUNDARIKAKSHA (Joined: 05/10/2026)
- `... through YTC46` — P. Jayaram (Joined: 26/10/2026)

---

## 📊 Interactive Stat Cards & Modals

1. **Total Students Card (`46`):**
   - Click to reset all search/status filters and show the full 46-student roster.

2. **Present Students Card:**
   - Click to open the **Present Students Breakdown Modal** with instant search and student count.

3. **Absent Students Card:**
   - Click to open the **Absent Students Breakdown Modal** to quickly view all missing students.

4. **Attendance Rate Card:**
   - Click to open the **Student Attendance Performance Levels Modal**, featuring cumulative percentage metrics across 4 grading tiers:
     - 🟢 **76% – 100%:** **Good**
     - 🟡 **51% – 75%:** **Above Average**
     - 🟠 **26% – 50%:** **Below Average**
     - 🔴 **0% – 25%:** **Poor**
   - Includes real-time tier tabs, student search, and a one-click **Export Performance Report (CSV)** feature.

---

## ✨ Features & Requirements Checklist

### 📌 Core Requirements
- [x] **Instructor Login:** Blended campus entrance photo background, frosted glass card, secure form validation.
- [x] **Live Attendance Dashboard:** Total students, present count, absent count, attendance percentage bar.
- [x] **Student Roster Table:** Student ID (`YTC01` - `YTC46`), student name with avatar initials, joining date, status badge, action buttons.
- [x] **Real-Time Attendance Marking:** One-click Present/Absent buttons with immediate recalculation.
- [x] **Date Selection:** HTML5 date picker with Quick Today/Yesterday shortcut buttons and localized date header.
- [x] **Professional UI/UX:** Warm editorial aesthetic, distinct color combinations for every box, fully responsive.

### ⭐ All 5 Bonus Challenges
- [x] **1. Search Box:** Real-time search filter matching student name or Student ID with clear button.
- [x] **2. Reset Attendance:** Confirmation dialogue to reset attendance records for the selected date.
- [x] **3. LocalStorage Persistence:** Persistent multi-day attendance records stored under key `ytc_attendance_records_v3`.
- [x] **4. CSV Export:** Instant download of formatted attendance reports for any selected date.
- [x] **5. Attendance History Log:** Dedicated History modal displaying records across all previous dates with a "View / Edit" action.

---

## 📁 Project Architecture

```text
attendent portal/
├── index.html                    # Semantic HTML5 layout & accessible components
├── style.css                     # Loket Campus palette, multi-theme CSS variables, responsive design
├── script.js                     # 46-student roster, state persistence, theme switcher, modal controllers
├── login-bg.png                  # High-resolution Pedabayalu YTC campus entrance photo
├── README.md                     # Comprehensive project documentation
├── screenshot-login.png          # Preview of the Teacher Login Page
├── screenshot-dashboard.png      # Preview of the Main Dashboard
├── screenshot-breakdown-present.png # Preview of the Present Breakdown Modal
├── screenshot-performance.png    # Preview of the Performance Levels Modal
└── screenshot-dark.png           # Preview of the Dark Charcoal Theme
```
