
import { useState } from "react";
import {
  UploadCloud,
  FileText,
  X,
  CheckCircle,
  BookOpen,
  CalendarDays,
  Send,
  AlertCircle,
} from "lucide-react";

const assignments = [
  {
    id: 1,
    title: "Database Management in Hospital",
    subject: "Database Management System",
    deadline: "05 January 2027",
    teacher: "Dr. G. Srinaganya",
  },
  {
    id: 2,
    title: "Python Applications in Real Life",
    subject: "Python Programming",
    deadline: "08 January 2027",
    teacher: "Department Faculty",
  },
  {
    id: 3,
    title: "Software Engineering Models",
    subject: "Software Engineering",
    deadline: "10 January 2027",
    teacher: "Department Faculty",
  },
  {
    id: 4,
    title: "Gender Equality and Society",
    subject: "Gender Studies",
    deadline: "12 January 2027",
    teacher: "Department Faculty",
  },
  {
    id: 5,
    title: "Operating System Concepts and Functions",
    subject: "Operating System",
    deadline: "15 January 2027",
    teacher: "Department Faculty",
  },
];

function StudentUploadPage() {
  const [selectedAssignment, setSelectedAssignment] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [studentNote, setStudentNote] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const currentAssignment = assignments.find(
    (assignment) => String(assignment.id) === selectedAssignment
  );

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    setError("");
    setSelectedFile(null);

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload only PDF, JPG or PNG files.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10 MB.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!selectedAssignment) {
      setError("Please select a subject and assignment.");
      return;
    }

    if (!selectedFile) {
      setError("Please upload your case study document.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  const resetForm = () => {
    setSelectedAssignment("");
    setSelectedFile(null);
    setStudentNote("");
    setError("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
          <CheckCircle size={42} />
        </div>

        <h2 className="mt-6 text-2xl font-bold text-slate-900">
          Submission Successful!
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Your case study has been submitted in this frontend demonstration.
          No file has been uploaded to a server.
        </p>

        <div className="mt-6 rounded-xl bg-slate-50 p-5 text-left">
          <p className="text-xs font-medium text-slate-500">Assignment</p>
          <p className="mt-1 font-semibold text-slate-900">
            {currentAssignment?.title}
          </p>

          <p className="mt-4 text-xs font-medium text-slate-500">Subject</p>
          <p className="mt-1 font-semibold text-slate-900">
            {currentAssignment?.subject}
          </p>

          <p className="mt-4 text-xs font-medium text-slate-500">Uploaded File</p>
          <p className="mt-1 break-all font-semibold text-slate-900">
            {selectedFile?.name}
          </p>
        </div>

        <button
          onClick={resetForm}
          className="mt-7 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Submit Another Case Study
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-indigo-600">
          Student Workspace
        </p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">
          Submit Case Study
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Select your assignment and upload your completed case study.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 font-bold text-slate-900">
            <BookOpen size={20} className="text-indigo-600" />
            Select Subject & Assignment
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Choose the assignment you want to submit.
          </p>

          <label className="mb-2 mt-5 block text-sm font-semibold text-slate-700">
            Subject and Assignment
          </label>

          <select
            value={selectedAssignment}
            onChange={(event) => {
              setSelectedAssignment(event.target.value);
              setError("");
            }}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="">Select a subject and assignment</option>
            {assignments.map((assignment) => (
              <option key={assignment.id} value={assignment.id}>
                {assignment.subject} — {assignment.title}
              </option>
            ))}
          </select>

          {currentAssignment && (
            <div className="mt-5 grid gap-4 rounded-xl bg-indigo-50 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-indigo-500">Assignment</p>
                <p className="mt-1 text-sm font-semibold text-indigo-900">
                  {currentAssignment.title}
                </p>
              </div>

              <div>
                <p className="text-xs text-indigo-500">Subject</p>
                <p className="mt-1 text-sm font-semibold text-indigo-900">
                  {currentAssignment.subject}
                </p>
              </div>

              <div>
                <p className="text-xs text-indigo-500">Deadline</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-indigo-900">
                  <CalendarDays size={16} />
                  {currentAssignment.deadline}
                </p>
              </div>

              <div>
                <p className="text-xs text-indigo-500">Assigned By</p>
                <p className="mt-1 text-sm font-semibold text-indigo-900">
                  {currentAssignment.teacher}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 font-bold text-slate-900">
            <UploadCloud size={20} className="text-indigo-600" />
            Upload Your Case Study
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Upload your handwritten scanned document or PDF.
          </p>

          <label className="mt-5 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 px-5 py-10 text-center transition hover:border-indigo-400 hover:bg-indigo-50">
            <UploadCloud size={36} className="text-indigo-600" />

            <span className="mt-4 font-semibold text-slate-800">
              Click to upload your document
            </span>

            <span className="mt-2 text-xs text-slate-500">
              PDF, JPG or PNG · Maximum 10 MB
            </span>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {selectedFile && (
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <FileText className="shrink-0 text-green-600" size={23} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-green-800">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-green-600">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedFile(null)}
                className="rounded-lg p-2 text-red-500 hover:bg-red-100"
                aria-label="Remove selected file"
              >
                <X size={19} />
              </button>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-900">
            Additional Note (Optional)
          </h3>

          <textarea
            value={studentNote}
            onChange={(event) => setStudentNote(event.target.value)}
            rows={4}
            placeholder="Add any additional information for your teacher..."
            className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 sm:w-auto"
        >
          <Send size={18} />
          Submit Case Study
        </button>
      </form>
    </div>
  );
}

export default StudentUploadPage;
