# Smart Issue & Bug Tracker (MERN Stack)

A full-stack web application built with **MongoDB, Express.js, React.js, and Node.js** to help software development teams track, prioritize, filter, and resolve bugs and feature requests efficiently.

---

## 🎯 Problem Statement
During software development and testing, keeping track of reported bugs, their severity levels, and current resolution status across spreadsheets or notes becomes disorganized. **Smart Issue & Bug Tracker** solves this by providing a centralized, real-time dashboard to log issues, monitor workflow metrics, filter tasks by priority/status, and update resolution progress.

---

## ✨ Key Features
- **Real-Time Summary Dashboard:** Live counters for **Total**, **Open**, **In Progress**, and **Resolved** issues.
- **Create Issues with Validation:** Client-side and server-side validation ensuring required fields (`title`, `description`) and valid enums (`Low`, `Medium`, `High`).
- **Search & Multi-Criteria Filtering:** Instant search by title or description, combined with status and priority filters.
- **Quick Status Management:** One-click status updates (`Open` → `In Progress` → `Resolved`) persisted directly in MongoDB Atlas.
- **Delete with Confirmation:** Safe removal of resolved or duplicate issues with confirmation prompts.
- **Structured Error Handling:** Proper HTTP status codes (`200`, `201`, `400`, `404`, `500`) and user-friendly UI error banners.

---

## 🛠️ Tech Stack
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose ODM)
- **AI Development Tool:** CodeZero (`frigga.code0`) VS Code Extension

---

## 📁 Project Architecture
```text
smart-issue-tracker/
├── backend/
│   ├── controllers/
│   │   └── issueController.js   # CRUD business logic, search/filter & error handling
│   ├── models/
│   │   └── Issue.js             # Mongoose schema with field & enum validations
│   ├── routes/
│   │   └── issueRoutes.js       # RESTful API endpoints (/api/issues)
│   ├── .env                     # Environment variables (excluded from Git)
│   ├── package.json
│   └── server.js                # Express server & MongoDB Atlas connection
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js           # Axios API client functions
│   │   ├── App.jsx              # Main dashboard, state management & UI components
│   │   ├── App.css              # Responsive styling & status/priority badges
│   │   └── main.jsx
│   └── package.json
├── screenshots/
│   ├── dashboard-top.png
│   └── issues-list.png
├── .gitignore
└── README.md
```

---

## 🚀 Setup & Installation Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas account or local MongoDB instance

### 1. Clone the Repository
```bash
git clone https://github.com
cd smart-issue-tracker
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside the `backend/` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```
Start the backend server:
```bash
node server.js
```
*(The server will run on `http://localhost:5000`)*

### 3. Frontend Setup
Open a new terminal in the root folder:
```bash
cd frontend
npm install
npm run dev
```
*(Open `http://localhost:5173` in your browser)*

---

## 📸 Application Screenshots

### Summary Dashboard & Issue Creation Form
![Dashboard Top](screenshots/dashboard-top.png)

### Search, Filters & Issue Cards
![Issues List](screenshots/issues-list.png)

---

## 🤖 AI Development Experience with Code0 (CodeZero)

During development, I used the **CodeZero (`frigga.code0`)** VS Code extension as an AI pair-programming assistant. Below are 4 specific development activities, what I independently verified, and the final outcomes:

### 1. Backend Scaffolding & Planning Mode (`backend/`)
- **How Code0 Helped:** Used CodeZero's **Planned Mode** with OpenRouter (`Gemma 4 31B`) to generate a structured task plan and scaffold `Issue.js`, `issueController.js`, `issueRoutes.js`, and `server.js`.
- **Independent Verification:** While reviewing `server.js`, I noticed Code0 included deprecated Mongoose connection options (`useNewUrlParser` and `useUnifiedTopology`) which cause compatibility issues in Mongoose v9. I manually removed those options and verified the MongoDB Atlas connection string via `.env`.
- **Outcome:** A clean MVC backend structure that connected cleanly to MongoDB Atlas on port `5000`.

### 2. React Frontend Component & API Service Generation (`frontend/src/`)
- **How Code0 Helped:** Prompted CodeZero to generate the Axios service layer (`api.js`) and the main dashboard UI (`App.jsx` & `App.css`) with summary cards, form inputs, and filter dropdowns.
- **Independent Verification:** Reviewed the state hooks (`useState`, `useEffect`) and verified that API query parameters (`status`, `priority`, `search`) matched the backend endpoint structure.
- **Outcome:** Accelerated UI scaffolding while keeping API calls decoupled inside `src/services/api.js`.

### 3. Debugging API Contract & Regex Query Mismatches
- **How Code0 Helped:** Initial frontend and backend modules were generated across separate chat sessions.
- **Independent Verification:** During end-to-end browser testing via Chrome DevTools Console, I caught `500 Internal Server Error` and `400 Bad Request` responses. Inspecting `issueController.js` revealed two issues: passing a `RegExp` object inside MongoDB's `$regex` operator and case-sensitivity mismatches (`all` vs `All`, `high` vs `High`). I wrote a `formatEnum` helper and standardized the `$regex` query string.
- **Outcome:** Eliminated all console/API errors and achieved full CRUD functionality.

### 4. Repository Exploration & Structure Validation
- **How Code0 Helped:** Connected the local Git repository to CodeZero's workspace graph to inspect file relationships across `backend/` and `frontend/`.
- **Independent Verification:** Verified that sensitive credentials (`.env`) and heavy dependencies (`node_modules/`) were properly excluded via `.gitignore` before pushing to GitHub.
- **Outcome:** A clean, reproducible public GitHub repository ready for deployment and evaluation.

---

## ⚠️ Known Limitations
- **Single-User Session:** Currently does not include user authentication/login (all issues are shared in one workspace).
- **Pagination:** Displays all matching issues on a single scrollable list; pagination would be beneficial for datasets exceeding 100+ issues.
