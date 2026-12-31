
import { useState } from "react";
import {
  FileText,
  Search,
  Eye,
  X,
  CheckCircle2,
  AlertCircle,
  Clock,
  BrainCircuit,
  GraduationCap,
  MessageSquare,
} from "lucide-react";

const initialSubmissions = [
  {
    id: 1,
    student: "Dharsini",
    registerNumber: "BCA23001",
    className: "III BCA - A",
    subject: "Database Management System",
    assignment: "Database Management in Hospital",
    submittedDate: "30 Dec 2026",
    aiScore: 86,
    status: "Pending Review",
    feedback: "Good explanation of database concepts. Include more details about normalization and security.",
  },
  {
    id: 2,
    student: "Arun Kumar",
    registerNumber: "BCA23002",
    className: "III BCA - A",
    subject: "Python Programming",
    assignment: "Python Applications in Real Life",
    submittedDate: "29 Dec 2026",
    aiScore: 78,
    status: "Pending Review",
    feedback: "Good practical examples. Improve the explanation of functions and data structures.",
  },
  {
    id: 3,
    student: "Priya",
    registerNumber: "BCA23003",
    className: "III BCA - B",
    subject: "Software Engineering",
    assignment: "Software Engineering Models",
    submittedDate: "28 Dec 2026",
    aiScore: 91,
    status: "Approved",
    feedback: "Well-structured case study with relevant examples.",
  },
  {
    id: 4,
    student: "Karthik",
    registerNumber: "BCA23004",
    className: "III BCA - B",
    subject: "Database Management System",
    assignment: "Database Management in Hospital",
    submittedDate: "27 Dec 2026",
    aiScore: 52,
    status: "Correction Required",
    feedback: "Several compulsory keywords are missing. Please improve the case study.",
  },
];

export default function TeacherSubmissionsPage() {
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [classFilter, setClassFilter] = useState("All");
  const [teacherComment, setTeacherComment] = useState("");
  const [message, setMessage] = useState("");

  const filteredSubmissions = submissions.filter((item) => {
    const matchesSearch =
      `${item.student} ${item.registerNumber} ${item.assignment} ${item.subject}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    const matchesClass =
      classFilter === "All" || item.className === classFilter;

    return matchesSearch && matchesStatus && matchesClass;
  });

  function updateSubmission(status) {
    if (!selectedSubmission) return;

    setSubmissions((previous) =>
      previous.map((item) =>
        item.id === selectedSubmission.id
          ? {
              ...item,
              status,
              feedback: teacherComment.trim() || item.feedback,
            }
          : item
      )
    );

    setSelectedSubmission(null);
    setTeacherComment("");

    setMessage(
      status === "Approved"
        ? "Submission approved successfully."
        : "Correction request sent successfully."
    );

    setTimeout(() => setMessage(""), 3500);
  }

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-indigo-600">
          Teacher Workspace
        </p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">
          Student Submissions
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Review student case studies and approve AI-assisted evaluations.
        </p>
      </div>

      {message && (
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
          <CheckCircle2 size={20} />
          {message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-3">
        <SummaryCard
          title="Total Submissions"
          value={submissions.length}
          icon={FileText}
          color="bg-indigo-50 text-indigo-600"
        />
        <SummaryCard
          title="Pending Review"
          value={submissions.filter((item) => item.status === "Pending Review").length}
          icon={Clock}
          color="bg-amber-50 text-amber-600"
        />
        <SummaryCard
          title="Approved"
          value={submissions.filter((item) => item.status === "Approved").length}
          icon={CheckCircle2}
          color="bg-green-50 text-green-600"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-slate-50 px-3 py-3">
              <Search size={18} className="text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search student, register number or assignment..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <select
              value={classFilter}
              onChange={(event) => setClassFilter(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
            >
              <option value="All">All Classes</option>
              <option value="III BCA - A">III BCA - A</option>
              <option value="III BCA - B">III BCA - B</option>
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Approved">Approved</option>
              <option value="Correction Required">Correction Required</option>
            </select>
          </div>

          <div className="space-y-4">
            {filteredSubmissions.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500">
                No matching submissions found.
              </div>
            ) : (
              filteredSubmissions.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div className="flex min-w-0 gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                        <FileText size={23} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900">
                          {item.assignment}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">
                          {item.student} · {item.registerNumber}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.className} · {item.subject}
                        </p>
                        <p className="mt-2 text-xs text-slate-400">
                          Submitted: {item.submittedDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="rounded-xl bg-purple-50 px-4 py-2 text-center">
                        <p className="text-xs text-purple-600">AI Score</p>
                        <p className="text-xl font-bold text-purple-700">
                          {item.aiScore}/100
                        </p>
                      </div>

                      <StatusBadge status={item.status} />

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSubmission(item);
                          setTeacherComment("");
                        }}
                        className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                      >
                        <Eye size={17} />
                        Review
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {selectedSubmission && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-6 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-indigo-600">
                  Teacher Review
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">
                  {selectedSubmission.student}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedSubmission.registerNumber}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSubmission(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close review"
              >
                <X size={21} />
              </button>
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">
                ASSIGNMENT
              </p>
              <h4 className="mt-1 font-bold text-slate-900">
                {selectedSubmission.assignment}
              </h4>
              <p className="mt-2 text-sm text-slate-500">
                {selectedSubmission.subject} · {selectedSubmission.className}
              </p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <BrainCircuit size={18} />
                  <span className="text-sm">AI Provisional Score</span>
                </div>
                <p className="mt-2 text-3xl font-bold text-purple-700">
                  {selectedSubmission.aiScore}/100
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <GraduationCap size={18} />
                  <span className="text-sm">Student</span>
                </div>
                <p className="mt-2 font-bold text-slate-900">
                  {selectedSubmission.student}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedSubmission.registerNumber}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-purple-100 bg-purple-50/60 p-4">
              <h4 className="flex items-center gap-2 font-semibold text-purple-900">
                <BrainCircuit size={18} />
                AI Evaluation Feedback
              </h4>
              <p className="mt-2 text-sm leading-6 text-purple-800">
                {selectedSubmission.feedback}
              </p>
              <p className="mt-3 text-xs text-purple-600">
                AI score is provisional and must be reviewed by the teacher.
              </p>
            </div>

            <div className="mt-6">
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <MessageSquare size={17} />
                Teacher Comments
              </label>
              <textarea
                value={teacherComment}
                onChange={(event) => setTeacherComment(event.target.value)}
                rows={3}
                placeholder="Enter your review comments or suggestions..."
                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => updateSubmission("Correction Required")}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-100"
              >
                <AlertCircle size={18} />
                Request Correction
              </button>

              <button
                type="button"
                onClick={() => updateSubmission("Approved")}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                <CheckCircle2 size={18} />
                Approve Submission
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className={`inline-flex rounded-xl p-3 ${color}`}>
        <Icon size={23} />
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{title}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    "Pending Review": "bg-amber-50 text-amber-700",
    Approved: "bg-green-50 text-green-700",
    "Correction Required": "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-2 text-xs font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}
