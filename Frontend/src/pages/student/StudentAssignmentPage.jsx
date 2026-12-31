
import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  UploadCloud,
  X,
  AlertCircle,
} from "lucide-react";

const assignments = [
  {
    id: 1,
    title: "Database Management in Hospital",
    subject: "Database Management System",
    teacher: "Dr. G. Srinaganya",
    deadline: "15 January 2027",
    status: "Pending",
    description:
      "Prepare a case study explaining how database management systems are used in hospitals. Explain the advantages, applications, challenges and importance of maintaining patient information securely.",
    keywords: [
      "Patient Records",
      "Database Management System",
      "Hospital Information System",
      "Data Security",
      "SQL",
      "Database Design",
    ],
  },
  {
    id: 2,
    title: "Python Applications in Real Life",
    subject: "Python Programming",
    teacher: "Assigned Teacher",
    deadline: "20 January 2027",
    status: "Pending",
    description:
      "Explain practical applications of Python programming with suitable real-world examples.",
    keywords: [
      "Python",
      "Applications",
      "Libraries",
      "Real-world Examples",
    ],
  },
  {
    id: 3,
    title: "Software Development Life Cycle",
    subject: "Software Engineering",
    teacher: "Assigned Teacher",
    deadline: "10 January 2027",
    status: "Submitted",
    description:
      "Describe the different stages of the Software Development Life Cycle with suitable examples.",
    keywords: [
      "SDLC",
      "Planning",
      "Analysis",
      "Design",
      "Testing",
    ],
  },
];

export default function StudentAssignmentPage() {
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/png",
      "image/jpeg",
    ];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Please select a PDF, PNG or JPG file.");
      setSelectedFile(null);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setMessage("File size must be less than 10 MB.");
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    setMessage("");
    setSubmitted(false);
  };

  const handleSubmit = () => {
    if (!selectedFile) {
      setMessage("Please select your case study file first.");
      return;
    }

    // Frontend demonstration only.
    // The actual file upload and AI evaluation will be added later.
    setSubmitted(true);
    setMessage(
      "Your demo submission has been recorded on this screen."
    );
  };

  const openAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    setSelectedFile(null);
    setSubmitted(false);
    setMessage("");
  };

  const closeAssignment = () => {
    setSelectedAssignment(null);
    setSelectedFile(null);
    setSubmitted(false);
    setMessage("");
  };

  if (selectedAssignment) {
    const assignment = selectedAssignment;

    return (
      <div className="space-y-6">
        <button
          onClick={closeAssignment}
          className="flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
        >
          <ArrowLeft size={17} />
          Back to assignments
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <div>
              <p className="mb-2 text-sm font-medium text-indigo-600">
                {assignment.subject}
              </p>

              <h2 className="text-2xl font-bold text-slate-900">
                {assignment.title}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Assigned by {assignment.teacher}
              </p>
            </div>

            <span
              className={`h-fit w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                assignment.status === "Submitted"
                  ? "bg-green-50 text-green-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {submitted ? "Demo Submitted" : assignment.status}
            </span>
          </div>

          <div className="my-6 flex items-center gap-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
            <CalendarDays size={18} className="text-indigo-600" />
            <span>
              Deadline: <strong>{assignment.deadline}</strong>
            </span>
          </div>

          <div className="mb-7">
            <h3 className="mb-3 font-bold text-slate-800">
              Assignment Instructions
            </h3>

            <p className="text-sm leading-7 text-slate-600">
              {assignment.description}
            </p>
          </div>

          <div className="mb-7">
            <h3 className="mb-3 font-bold text-slate-800">
              Compulsory Keywords
            </h3>

            <p className="mb-3 text-xs text-slate-500">
              Make sure you cover these important keywords in your
              case study.
            </p>

            <div className="flex flex-wrap gap-2">
              {assignment.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-700"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <h3 className="mb-2 font-bold text-slate-800">
              Submit Your Case Study
            </h3>

            <p className="mb-5 text-sm leading-6 text-slate-500">
              Upload your completed case study as a PDF or scanned
              image. Maximum file size is 10 MB.
            </p>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 px-5 py-10 text-center transition hover:border-indigo-400 hover:bg-indigo-50">
              <UploadCloud
                size={36}
                className="mb-3 text-indigo-600"
              />

              <span className="font-semibold text-slate-700">
                Click to upload your document
              </span>

              <span className="mt-2 text-xs text-slate-500">
                PDF, PNG or JPG
              </span>

              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {selectedFile && (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                    <FileText size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-700">
                      {selectedFile.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                  aria-label="Remove selected file"
                >
                  <X size={18} />
                </button>
              </div>
            )}

            {message && (
              <div
                className={`mt-4 flex items-start gap-2 text-sm ${
                  submitted ? "text-green-600" : "text-red-500"
                }`}
              >
                {submitted ? (
                  <CheckCircle2 size={18} className="shrink-0" />
                ) : (
                  <AlertCircle size={18} className="shrink-0" />
                )}

                <span>{message}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitted}
              className="mt-6 w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-green-600 sm:w-auto"
            >
              {submitted ? "Demo Submitted" : "Submit Case Study"}
            </button>

            <p className="mt-3 text-xs text-slate-400">
              This is currently a frontend demonstration. Your file
              is not uploaded to a server.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          My Assignments
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          View your assigned case studies, check deadlines and
          submit your work.
        </p>
      </div>

      <div className="grid gap-5">
        {assignments.map((assignment) => (
          <div
            key={assignment.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <BookOpen size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    {assignment.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {assignment.subject}
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    Assigned by {assignment.teacher}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    assignment.status === "Submitted"
                      ? "bg-green-50 text-green-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {assignment.status}
                </span>

                <button
                  onClick={() => openAssignment(assignment)}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  View Assignment
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
              <Clock size={15} />
              Deadline: {assignment.deadline}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
