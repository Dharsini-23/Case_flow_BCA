
import { useMemo, useState } from "react";
import {
  Download,
  FileSpreadsheet,
  TrendingUp,
  Users,
  CheckCircle2,
  Clock3,
  ClipboardList,
  Search,
} from "lucide-react";

const sampleSubmissions = [
  {
    id: 1,
    student: "Dharsini",
    registerNumber: "BCA23001",
    className: "III BCA - A",
    subject: "Database Management System",
    assignment: "Database Management in Hospital",
    score: 86,
    status: "Approved",
    submittedOn: "2026-12-28",
  },
  {
    id: 2,
    student: "Arun Kumar",
    registerNumber: "BCA23002",
    className: "III BCA - A",
    subject: "Python Programming",
    assignment: "Python Applications in Real Life",
    score: 78,
    status: "Pending Review",
    submittedOn: "2026-12-29",
  },
  {
    id: 3,
    student: "Priya",
    registerNumber: "BCA23003",
    className: "III BCA - B",
    subject: "Software Engineering",
    assignment: "Software Engineering Models",
    score: 91,
    status: "Approved",
    submittedOn: "2026-12-30",
  },
  {
    id: 4,
    student: "Karthik",
    registerNumber: "BCA23004",
    className: "III BCA - B",
    subject: "Database Management System",
    assignment: "Database Management in Hospital",
    score: 52,
    status: "Correction Required",
    submittedOn: "2026-12-30",
  },
  {
    id: 5,
    student: "Meena",
    registerNumber: "BCA23005",
    className: "III BCA - A",
    subject: "Python Programming",
    assignment: "Python Applications in Real Life",
    score: 82,
    status: "Approved",
    submittedOn: "2026-12-31",
  },
  {
    id: 6,
    student: "Rahul",
    registerNumber: "BCA23006",
    className: "III BCA - B",
    subject: "Software Engineering",
    assignment: "Software Engineering Models",
    score: 74,
    status: "Pending Review",
    submittedOn: "2026-12-31",
  },
];

const weeklyActivity = [
  { day: "Mon", count: 5 },
  { day: "Tue", count: 8 },
  { day: "Wed", count: 6 },
  { day: "Thu", count: 10 },
  { day: "Fri", count: 7 },
  { day: "Sat", count: 4 },
  { day: "Sun", count: 6 },
];

function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-4 text-3xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}

export default function TeacherReportsPage() {
  const [selectedClass, setSelectedClass] = useState("All Classes");
  const [selectedSubject, setSelectedSubject] = useState("All Subjects");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSubmissions = useMemo(() => {
    return sampleSubmissions.filter((submission) => {
      const matchesClass =
        selectedClass === "All Classes" ||
        submission.className === selectedClass;

      const matchesSubject =
        selectedSubject === "All Subjects" ||
        submission.subject === selectedSubject;

      const search = searchTerm.toLowerCase();
      const matchesSearch =
        submission.student.toLowerCase().includes(search) ||
        submission.registerNumber.toLowerCase().includes(search) ||
        submission.assignment.toLowerCase().includes(search);

      return matchesClass && matchesSubject && matchesSearch;
    });
  }, [selectedClass, selectedSubject, searchTerm]);

  const total = filteredSubmissions.length;
  const approved = filteredSubmissions.filter(
    (item) => item.status === "Approved"
  ).length;
  const pending = filteredSubmissions.filter(
    (item) => item.status === "Pending Review"
  ).length;
  const correction = filteredSubmissions.filter(
    (item) => item.status === "Correction Required"
  ).length;

  const averageScore = total
    ? Math.round(
        filteredSubmissions.reduce((sum, item) => sum + item.score, 0) / total
      )
    : 0;

  const downloadCSV = () => {
    const headers = [
      "Student Name",
      "Register Number",
      "Class",
      "Subject",
      "Assignment",
      "AI Score",
      "Status",
      "Submitted On",
    ];

    const rows = filteredSubmissions.map((item) => [
      item.student,
      item.registerNumber,
      item.className,
      item.subject,
      item.assignment,
      item.score,
      item.status,
      item.submittedOn,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "CASEFLOW_Weekly_Report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const maxActivity = Math.max(...weeklyActivity.map((item) => item.count));

  const statusClass = (status) => {
    if (status === "Approved") {
      return "bg-emerald-50 text-emerald-700";
    }
    if (status === "Pending Review") {
      return "bg-amber-50 text-amber-700";
    }
    return "bg-rose-50 text-rose-700";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Teacher Reports</h1>
          <p className="mt-1 text-sm text-slate-500">
            Track weekly case-study submissions and student performance.
          </p>
        </div>

        <button
          onClick={downloadCSV}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Download size={18} />
          Download CSV Report
        </button>
      </div>

      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white p-2.5 text-indigo-600">
            <FileSpreadsheet size={21} />
          </div>
          <div>
            <p className="font-semibold text-slate-800">Weekly report</p>
            <p className="text-sm text-slate-600">
              Sample reporting period: 25 December – 31 December 2026
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Submissions"
          value={total}
          description="Submissions in the selected view"
          icon={ClipboardList}
        />
        <StatCard
          title="Approved"
          value={approved}
          description="Reviewed and approved by teacher"
          icon={CheckCircle2}
        />
        <StatCard
          title="Pending Review"
          value={pending}
          description="Waiting for teacher review"
          icon={Clock3}
        />
        <StatCard
          title="Average AI Score"
          value={`${averageScore}/100`}
          description="Provisional AI evaluation average"
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-bold text-slate-900">Weekly Submission Activity</h2>
              <p className="mt-1 text-sm text-slate-500">
                Sample submission activity during the week
              </p>
            </div>
            <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
              Last 7 days
            </span>
          </div>

          <div className="mt-7 flex h-48 items-end justify-around gap-3 border-b border-slate-100 pb-2">
            {weeklyActivity.map((item) => (
              <div
                key={item.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs font-semibold text-slate-600">
                  {item.count}
                </span>
                <div className="flex h-36 w-full items-end justify-center">
                  <div
                    className="w-full max-w-10 rounded-t-lg bg-indigo-500 transition-all"
                    style={{
                      height: `${(item.count / maxActivity) * 100}%`,
                      minHeight: "8px",
                    }}
                  />
                </div>
                <span className="text-xs text-slate-500">{item.day}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-slate-900">Submission Status</h2>
          <p className="mt-1 text-sm text-slate-500">
            Current filtered submissions
          </p>

          <div className="mt-6 space-y-5">
            {[
              { label: "Approved", count: approved, color: "bg-emerald-500" },
              { label: "Pending Review", count: pending, color: "bg-amber-500" },
              {
                label: "Correction Required",
                count: correction,
                color: "bg-rose-500",
              },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-600">{item.label}</span>
                  <span className="font-semibold text-slate-900">
                    {item.count}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${total ? (item.count / total) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <Users size={17} />
              Report summary
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {approved} approved, {pending} awaiting review, and {correction}{" "}
              requiring correction.
            </p>
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-bold text-slate-900">Submission Details</h2>
          <p className="mt-1 text-sm text-slate-500">
            Filter student submissions and download the displayed report.
          </p>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search student or assignment"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <select
              value={selectedClass}
              onChange={(event) => setSelectedClass(event.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
            >
              <option>All Classes</option>
              <option>III BCA - A</option>
              <option>III BCA - B</option>
            </select>

            <select
              value={selectedSubject}
              onChange={(event) => setSelectedSubject(event.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
            >
              <option>All Subjects</option>
              <option>Database Management System</option>
              <option>Python Programming</option>
              <option>Software Engineering</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Class</th>
                <th className="px-5 py-4 font-semibold">Assignment</th>
                <th className="px-5 py-4 font-semibold">AI Score</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSubmissions.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">{item.student}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.registerNumber}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{item.className}</td>
                  <td className="max-w-56 px-5 py-4 text-slate-700">
                    {item.assignment}
                    <p className="mt-1 text-xs text-slate-400">{item.subject}</p>
                  </td>
                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {item.score}/100
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusClass(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-500">{item.submittedOn}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredSubmissions.length === 0 && (
            <div className="p-10 text-center text-sm text-slate-500">
              No submissions match your filters.
            </div>
          )}
        </div>

        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
          Showing {filteredSubmissions.length} submission(s). AI scores are
          provisional and do not replace teacher approval.
        </div>
      </section>
    </div>
  );
}
