# CASEFLOW AI – AI-Powered Case Study Evaluation System

## About the Project

**CASEFLOW AI** is an AI-powered academic case study management and evaluation platform designed to simplify the process of assigning, submitting, evaluating, and monitoring student case studies.

The system provides separate dashboards for Students, Teachers, and HOD/Admin. Teachers can publish case study assignments with deadlines and compulsory keywords. Students can submit their case studies, and the system is designed to evaluate submissions using AI against teacher-provided requirements.

The goal is to make academic case study evaluation more structured, transparent, and efficient.

## Main Features

### Student Module
- Student dashboard.
- View assigned case studies.
- View subjects and assignment deadlines.
- Submit case studies as PDF or image files.
- View submission history.
- View AI evaluation results and feedback.
- View academic performance.
- Manage student profile.

### Teacher Module
- Teacher dashboard.
- View allocated classes.
- View allocated subjects.
- Create and publish case study assignments.
- Set assignment deadlines and marks.
- Specify compulsory keywords.
- View student submissions.
- Review AI evaluation results.
- Approve submissions or request corrections.
- View and download reports.

### HOD / Admin Module
- Admin dashboard.
- Manage departments.
- Manage classes.
- Manage subjects.
- Manage teachers.
- Manage students.
- View academic reports.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development server and build tool |
| JavaScript | Application functionality |
| Tailwind CSS | Styling and responsive design |
| Lucide React | Icons |
| React Router DOM | Navigation |
| Recharts | Charts and data visualisation |
| Supabase | Planned backend and database integration |
| Google Gemini AI | Planned AI evaluation integration |

## Software Requirements

Install the following software before setting up the project:

1. **Node.js** – https://nodejs.org/
2. **Visual Studio Code** – https://code.visualstudio.com/
3. **Git** – https://git-scm.com/
4. A web browser such as Google Chrome.

Check the installed versions using PowerShell:

```powershell
node --version
npm.cmd --version
git --version
```

## Installation and Setup

### Step 1: Clone the GitHub Repository

Open PowerShell or the VS Code terminal.

Navigate to the folder where you want to save the project.

Example:

```powershell
cd Documents
```

Clone the repository:

```powershell
git clone https://github.com/Dharsini-23/Case_flow_BCA.git
```

Navigate into the project folder:

```powershell
cd CASEFLOW
```

> Replace `YOUR_GITHUB_REPOSITORY_URL` with the actual URL of your CASEFLOW AI GitHub repository.

### Step 2: Open the Project in VS Code

Run:

```powershell
code .
```

Alternatively, open Visual Studio Code and select the CASEFLOW project folder.

### Step 3: Navigate to the Frontend Folder

```powershell
cd Frontend
```

### Step 4: Install the Required Packages

Run:

```powershell
npm.cmd install
```

This command reads `package.json` and installs all required project dependencies automatically.

You do not need to install each package separately.

### Step 5: Start the Development Server

Run:

```powershell
npm.cmd run dev
```

Vite will start the development server.

Open the URL displayed in your terminal. The current development address is:

```text
http://localhost:5173/
```

The CASEFLOW AI frontend should now be visible in your browser.

## Important Commands

Run these commands inside the `Frontend` folder.

| Command | Purpose |
|---|---|
| `npm.cmd install` | Install project dependencies |
| `npm.cmd run dev` | Start development server |
| `npm.cmd run build` | Build the frontend |
| `npm.cmd run preview` | Preview the production build |
| `npm.cmd list --depth=0` | View installed packages |

## Project Folder Structure

```text
CASEFLOW/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── student/
│   │   │   ├── teacher/
│   │   │   └── admin/
│   │   ├── services/
│   │   ├── context/
│   │   ├── routes/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── Backend/
│
├── Database/
│
├── Documentation/
│
├── .gitignore
└── README.md
```

## Current Development Status

**Frontend Development**

The frontend is being developed first, with separate dashboards and modules for students, teachers, and HOD/Admin.

Current frontend work includes:
- Login interface.
- Role-based dashboard layouts.
- Student assignment and submission pages.
- Student evaluation and profile pages.
- Teacher class and subject management.
- Teacher assignment creation.
- Student submission review.
- Teacher reports.
- Admin management pages.

The current interface uses demonstration data and frontend-only interactions where backend services are not yet connected.

**Planned Future Development**
- Backend development.
- Database integration.
- User authentication.
- Google Gemini AI integration.
- Automated case study evaluation.
- PDF and scanned document processing.
- Teacher approval workflow.
- Report generation and management.

## Troubleshooting

### Problem 1: npm command is not recognised or PowerShell blocks npm.ps1

On some Windows systems, PowerShell blocks the npm PowerShell script.

Use:

```powershell
npm.cmd install
```

Instead of:

```powershell
npm install
```

Use `npm.cmd` for the other npm commands as well.

### Problem 2: Missing packages

If you see an error indicating that a package is missing, navigate to the Frontend folder and run:

```powershell
npm.cmd install
```

### Problem 3: Development server does not start

Stop the existing server using:

```text
Ctrl + C
```

Then restart it:

```powershell
npm.cmd run dev
```

### Problem 4: Changes are not appearing

Save the modified files and refresh your browser.

If necessary, stop and restart the Vite development server.

## Important Notes

- Always run frontend commands from the `Frontend` directory.
- Do not upload your `node_modules` folder to GitHub.
- Do not upload `.env` files containing private API keys or credentials.
- The `package.json` and `package-lock.json` files must be included in GitHub.
- Run `npm.cmd install` after cloning the project on another computer.
- The current frontend demonstration data may reset when the browser is refreshed.
- Backend and database services will be connected in a later development phase.

## Institution

**National College**

## Project

**CASEFLOW AI – AI-Powered Case Study Evaluation System**

Developed as an academic project to improve case study assignment management, evaluation, and academic monitoring.
