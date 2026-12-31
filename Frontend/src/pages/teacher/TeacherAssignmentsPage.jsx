
import { useState } from "react";
import {
  Plus,
  ClipboardList,
  CalendarDays,
  BookOpen,
  Users,
  X,
  Eye,
  CheckCircle2,
  Clock,
  Search,
} from "lucide-react";

const initialAssignments = [
  {
    id: 1,
    title: "Database Management in Hospital",
    subject: "Database Management System",
    className: "III BCA - A",
    deadline: "2027-01-10",
    marks: 100,
    keywords: ["Hospital Database", "Patient Records", "SQL", "Normalization"],
    status: "Published",
  },
  {
    id: 2,
    title: "Python Applications in Real Life",
    subject: "Python Programming",
    className: "III BCA - B",
    deadline: "2027-01-15",
    marks: 100,
    keywords: ["Python", "Functions", "Applications", "Data Structures"],
    status: "Published",
  },
];

const emptyForm = {
  title: "",
  className: "III BCA - A",
  subject: "Database Management System",
  description: "",
  deadline: "",
  marks: "100",
  keywords: "",
};

export default function TeacherAssignmentsPage() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [showForm, setShowForm] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function publishAssignment(event) {
    event.preventDefault();

    const newAssignment = {
      id: Date.now(),
      title: form.title.trim(),
      className: form.className,
      subject: form.subject,
      description: form.description.trim(),
      deadline: form.deadline,
      marks: Number(form.marks),
      keywords: form.keywords
        .split(",")
        .map((keyword) => keyword.trim())
        .filter(Boolean),
      status: "Published",
    };

    setAssignments((previous) => [newAssignment, ...previous]);
    setForm(emptyForm);
    setShowForm(false);
    setMessage("Assignment published successfully!");
    setTimeout(() => setMessage(""), 3500);
  }

  const filteredAssignments = assignments.filter((assignment) =>
    `${assignment.title} ${assignment.subject} ${assignment.className}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-indigo-600">
            Teacher Workspace
          </p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            Assignments
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Create, manage and publish case-study assignments.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={19} />
          Create Assignment
        </button>
      </div>

      {message && (
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
          <CheckCircle2 size={20} />
          {message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ClipboardList className="text-indigo-600" size={23} />
          <p className="mt-3 text-2xl font-bold text-slate-900">
            {assignments.length}
          </p>
          <p className="mt-1 text-sm text-slate-500">Total Assignments</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <CheckCircle2 className="text-green-600" size={23} />
          <p className="mt-3 text-2xl font-bold text-slate-900">
            {assignments.filter((item) => item.status === "Published").length}
          </p>
          <p className="mt-1 text-sm text-slate-500">Published</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Clock className="text-amber-600" size={23} />
          <p className="mt-3 text-2xl font-bold text-slate-900">
            {assignments.filter((item) => item.status === "Draft").length}
          </p>
          <p className="mt-1 text-sm text-slate-500">Drafts</p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-bold text-slate-900">Assignment List</h3>

          <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
            <Search size={17} className="text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search assignments..."
              className="w-full bg-transparent text-sm outline-none sm:w-56"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredAssignments.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No assignments found.
            </div>
          ) : (
            filteredAssignments.map((assignment) => (
              <div
                key={assignment.id}
                className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex gap-3">
                    <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                      <BookOpen size={22} />
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {assignment.title}
                      </h4>
                      <p className="mt-1 text-sm text-slate-500">
                        {assignment.subject}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Users size={14} />
                          {assignment.className}
                        </span>
                        <span className="flex items-center gap-1">
                          <CalendarDays size={14} />
                          Due: {assignment.deadline}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      {assignment.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedAssignment(assignment)}
                      className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-6 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-indigo-600">
                  New Assignment
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">
                  Create Case Study
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={publishAssignment} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Assignment Title *
                </label>
                <input
                  required
                  name="title"
                  value={form.title}
                  onChange={updateField}
                  placeholder="Enter case-study title"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Select Class *
                  </label>
                  <select
                    name="className"
                    value={form.className}
                    onChange={updateField}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  >
                    <option>III BCA - A</option>
                    <option>III BCA - B</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Select Subject *
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={updateField}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  >
                    <option>Database Management System</option>
                    <option>Python Programming</option>
                    <option>Software Engineering</option>
                    <option>Operating System</option>
                    <option>Gender Studies</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Assignment Description *
                </label>
                <textarea
                  required
                  name="description"
                  value={form.description}
                  onChange={updateField}
                  rows={4}
                  placeholder="Explain what students should prepare and submit..."
                  className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Submission Deadline *
                  </label>
                  <input
                    required
                    type="date"
                    name="deadline"
                    value={form.deadline}
                    onChange={updateField}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Maximum Marks *
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    max="1000"
                    name="marks"
                    value={form.marks}
                    onChange={updateField}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Compulsory Keywords *
                </label>
                <textarea
                  required
                  name="keywords"
                  value={form.keywords}
                  onChange={updateField}
                  rows={3}
                  placeholder="Example: Hospital Database, Patient Records, SQL, Normalization"
                  className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
                <p className="mt-2 text-xs text-slate-500">
                  Separate each required keyword with a comma. These will
                  be used as demonstration evaluation criteria later.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Publish Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedAssignment && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-6 w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-indigo-600">
                  Assignment Details
                </p>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {selectedAssignment.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedAssignment(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <p><strong>Class:</strong> {selectedAssignment.className}</p>
              <p><strong>Subject:</strong> {selectedAssignment.subject}</p>
              <p><strong>Deadline:</strong> {selectedAssignment.deadline}</p>
              <p><strong>Maximum Marks:</strong> {selectedAssignment.marks}</p>
              <p><strong>Status:</strong> {selectedAssignment.status}</p>
              <p><strong>Description:</strong> {selectedAssignment.description || "No description provided."}</p>
            </div>

            <div className="mt-5">
              <h4 className="mb-3 font-semibold text-slate-800">
                Required Keywords
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedAssignment.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-700"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedAssignment(null)}
              className="mt-6 w-full rounded-xl bg-slate-100 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
