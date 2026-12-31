
import { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  ChartNoAxesColumnIncreasing,
  Settings,
  LogOut,
  Menu,
  Bell,
  Search,
  GraduationCap,
  Users,
  ClipboardList,
  BrainCircuit,
} from "lucide-react";

import StudentAssignmentPage from "../pages/student/StudentAssignmentPage";
import StudentUploadPage from "../pages/student/StudentUploadPage";
import StudentResultsPage from "../pages/student/StudentResultsPage";
import StudentProfilePage from "../pages/student/StudentProfilePage";

import TeacherClassesPage from "../pages/teacher/TeacherClassesPage";
import TeacherSubjectsPage from "../pages/teacher/TeacherSubjectsPage";
import TeacherAssignmentsPage from "../pages/teacher/TeacherAssignmentsPage";
import TeacherSubmissionsPage from "../pages/teacher/TeacherSubmissionsPage";
import TeacherReportsPage from "../pages/teacher/TeacherReportsPage";

const studentNavigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Assignments", icon: BookOpen },
  { name: "Submit Case Study", icon: FileText },
  { name: "My Submissions", icon: ClipboardList },
  { name: "Evaluation Results", icon: BrainCircuit },
  { name: "My Performance", icon: ChartNoAxesColumnIncreasing },
  { name: "My Profile", icon: Settings },
];

const teacherNavigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Classes", icon: GraduationCap },
  { name: "My Subjects", icon: BookOpen },
  { name: "Assignments", icon: ClipboardList },
  { name: "Student Submissions", icon: FileText },
  { name: "Reports", icon: ChartNoAxesColumnIncreasing },
  { name: "Settings", icon: Settings },
];

const adminNavigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Departments", icon: GraduationCap },
  { name: "Classes", icon: Users },
  { name: "Subjects", icon: BookOpen },
  { name: "Teachers", icon: Users },
  { name: "Students", icon: Users },
  { name: "Reports", icon: ChartNoAxesColumnIncreasing },
  { name: "Settings", icon: Settings },
];

function getRoleName(role) {
  if (typeof role === "object" && role !== null) {
    role = role.role || role.name;
  }

  const value = String(role || "Student").toLowerCase();

  if (value.includes("admin") || value.includes("hod")) return "Admin";
  if (value.includes("teacher")) return "Teacher";
  return "Student";
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
          <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

function OverviewPage({ role }) {
  const cards =
    role === "Student"
      ? [
          ["Total Assignments", "12", "Assigned to you", BookOpen, "bg-indigo-50 text-indigo-600"],
          ["Completed", "08", "Successfully submitted", FileText, "bg-green-50 text-green-600"],
          ["Pending", "03", "Awaiting submission", ClipboardList, "bg-amber-50 text-amber-600"],
          ["Average Score", "82%", "Current performance", BrainCircuit, "bg-purple-50 text-purple-600"],
        ]
      : role === "Teacher"
        ? [
            ["My Classes", "02", "Allocated classes", GraduationCap, "bg-indigo-50 text-indigo-600"],
            ["My Subjects", "03", "Allocated subjects", BookOpen, "bg-purple-50 text-purple-600"],
            ["Assignments", "12", "Published assignments", ClipboardList, "bg-blue-50 text-blue-600"],
            ["Submissions", "36", "Waiting for review", FileText, "bg-amber-50 text-amber-600"],
          ]
        : [
            ["Departments", "01", "Active departments", GraduationCap, "bg-indigo-50 text-indigo-600"],
            ["Classes", "02", "Registered classes", Users, "bg-purple-50 text-purple-600"],
            ["Teachers", "08", "Registered teachers", Users, "bg-blue-50 text-blue-600"],
            ["Students", "87", "Registered students", GraduationCap, "bg-green-50 text-green-600"],
          ];

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-indigo-600">Welcome back!</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">
          {role} Dashboard
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Here is an overview of your academic activities.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([title, value, subtitle, icon, color]) => (
          <StatCard
            key={title}
            title={title}
            value={value}
            subtitle={subtitle}
            icon={icon}
            color={color}
          />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
          <h3 className="font-bold text-slate-900">Recent Activity</h3>
          <p className="mt-1 text-sm text-slate-500">
            Your latest academic updates.
          </p>
          <div className="mt-6 space-y-5">
            {[
              "Assignment activity updated",
              "Academic workspace available",
              "Keep track of deadlines",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-50 p-2 text-indigo-600">
                  <BookOpen size={19} />
                </div>
                <p className="text-sm font-semibold text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white">
          <BrainCircuit size={30} />
          <h3 className="mt-5 text-xl font-bold">AI-Powered Learning</h3>
          <p className="mt-3 text-sm leading-6 text-indigo-100">
            CASEFLOW AI helps manage case-study assignments and supports
            structured academic evaluation.
          </p>
        </div>
      </div>
    </div>
  );
}

function StudentSubmissionsPage() {
  const submissions = [
    {
      title: "Database Management in Hospital",
      date: "28 Dec 2026",
      status: "Under Review",
      score: "Pending",
    },
    {
      title: "Python Programming Concepts",
      date: "24 Dec 2026",
      status: "Completed",
      score: "85/100",
    },
    {
      title: "Software Engineering Models",
      date: "20 Dec 2026",
      status: "Completed",
      score: "90/100",
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">My Submissions</h2>
      <p className="text-sm text-slate-500">
        Track your submitted case studies and evaluation status.
      </p>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="p-4">Assignment</th>
              <th className="p-4">Submitted</th>
              <th className="p-4">Status</th>
              <th className="p-4">Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {submissions.map((item) => (
              <tr key={item.title}>
                <td className="p-4 font-medium text-slate-800">{item.title}</td>
                <td className="p-4 text-slate-500">{item.date}</td>
                <td className="p-4">{item.status}</td>
                <td className="p-4 font-semibold">{item.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StudentPerformancePage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">My Performance</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <StatCard
          title="Average Score"
          value="82%"
          subtitle="Across evaluated assignments"
          icon={BrainCircuit}
          color="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          title="Completed Assignments"
          value="08"
          subtitle="Out of 12 assignments"
          icon={FileText}
          color="bg-green-50 text-green-600"
        />
      </div>
    </div>
  );
}

function PlaceholderPage({ page }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
      <ClipboardList size={32} className="mx-auto text-indigo-600" />
      <h2 className="mt-5 text-xl font-bold text-slate-900">{page}</h2>
      <p className="mt-2 text-sm text-slate-500">
        This section will be developed in the next frontend stage.
      </p>
    </div>
  );
}

function ContentPage({ activePage, role }) {
  if (activePage === "Overview") return <OverviewPage role={role} />;

  if (activePage === "My Assignments" && role === "Student") {
    return <StudentAssignmentPage />;
  }

  if (activePage === "Submit Case Study" && role === "Student") {
    return <StudentUploadPage />;
  }

  if (activePage === "My Submissions" && role === "Student") {
    return <StudentSubmissionsPage />;
  }

  if (activePage === "Evaluation Results" && role === "Student") {
    return <StudentResultsPage />;
  }

  if (activePage === "My Performance" && role === "Student") {
    return <StudentPerformancePage />;
  }

  if (activePage === "My Profile" && role === "Student") {
    return <StudentProfilePage />;
  }

  if (activePage === "My Classes" && role === "Teacher") {
    return <TeacherClassesPage />;
  }

  if (activePage === "My Subjects" && role === "Teacher") {
    return <TeacherSubjectsPage />;
  }

  if (activePage === "Assignments" && role === "Teacher") {
    return <TeacherAssignmentsPage />;
  }

  if (activePage === "Student Submissions" && role === "Teacher") {
    return <TeacherSubmissionsPage />;
  }

  if (activePage === "Reports" && role === "Teacher") {
    return <TeacherReportsPage />;
  }

  return <PlaceholderPage page={activePage} />;
}

function DashboardLayout({ role, user, onLogout, onSignOut }) {
  const currentRole = getRoleName(role || user?.role);

  const navigation =
    currentRole === "Teacher"
      ? teacherNavigation
      : currentRole === "Admin"
        ? adminNavigation
        : studentNavigation;

  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const displayName =
    user?.name ||
    user?.fullName ||
    (currentRole === "Student"
      ? "Student"
      : currentRole === "Teacher"
        ? "Teacher"
        : "Administrator");

  const handleLogout = onLogout || onSignOut;

  return (
    <div className="flex h-screen min-h-0 overflow-hidden bg-slate-50">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 shrink-0 items-center gap-3 border-b border-slate-100 px-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <BrainCircuit size={25} />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-900">CASEFLOW</h1>
            <p className="text-[10px] font-semibold tracking-widest text-indigo-600">
              AI ACADEMIC SYSTEM
            </p>
          </div>
        </div>

        <div className="shrink-0 px-5 pt-6">
          <div className="rounded-xl bg-indigo-50 p-4">
            <p className="text-xs font-medium text-indigo-500">Logged in as</p>
            <p className="mt-1 font-bold text-indigo-900">{currentRole}</p>
          </div>
        </div>

        <div className="sidebar-scrollbar-hidden min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.name;

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setActivePage(item.name);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                      : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="shrink-0 border-t border-slate-100 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                {displayName}
              </p>
              <p className="text-xs text-slate-500">{currentRole}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut size={19} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden lg:ml-64">
        <header className="z-30 flex h-20 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={23} />
            </button>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{activePage}</h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                CASEFLOW AI / {currentRole} Workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 md:flex">
              <Search size={17} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-32 bg-transparent text-sm outline-none"
              />
            </div>
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100"
            >
              <Bell size={21} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>
          </div>
        </header>

        <main className="sidebar-scrollbar-hidden min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8">
          <div className="mx-auto w-full max-w-7xl">
            <ContentPage activePage={activePage} role={currentRole} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
