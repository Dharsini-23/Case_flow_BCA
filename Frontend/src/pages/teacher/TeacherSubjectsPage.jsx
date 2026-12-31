
import { useState } from "react";
import {
  BookOpen,
  GraduationCap,
  Users,
  X,
  ArrowRight,
  Layers3,
} from "lucide-react";

const subjects = [
  {
    id: 1,
    name: "Python Programming",
    code: "BCA301",
    classes: ["III BCA - A", "III BCA - B"],
    students: 87,
    description: "Programming fundamentals, Python concepts and practical applications.",
  },
  {
    id: 2,
    name: "Software Engineering",
    code: "BCA302",
    classes: ["III BCA - A", "III BCA - B"],
    students: 87,
    description: "Software development life cycle, design models and testing.",
  },
  {
    id: 3,
    name: "Database Management System",
    code: "BCA303",
    classes: ["III BCA - A", "III BCA - B"],
    students: 87,
    description: "Database concepts, SQL, normalization and database applications.",
  },
];

export default function TeacherSubjectsPage() {
  const [selectedSubject, setSelectedSubject] = useState(null);

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-indigo-600">
          Teacher Workspace
        </p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">
          My Subjects
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          View your allocated subjects and the classes you teach.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <BookOpen size={25} />
              </div>
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                Active
              </span>
            </div>

            <p className="mt-5 text-xs font-semibold tracking-wide text-indigo-600">
              {subject.code}
            </p>

            <h3 className="mt-2 text-lg font-bold text-slate-900">
              {subject.name}
            </h3>

            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
              {subject.description}
            </p>

            <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <GraduationCap size={18} className="text-indigo-600" />
                <span>{subject.classes.length} Allocated Classes</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Users size={18} className="text-indigo-600" />
                <span>{subject.students} Students</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedSubject(subject)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              View Subject Details
              <ArrowRight size={17} />
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
        <div className="flex items-center gap-3">
          <Layers3 size={23} className="text-indigo-600" />
          <div>
            <h3 className="font-semibold text-slate-800">
              Subject Allocation
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              These are sample subject allocations for the frontend.
              Actual allocations will be managed by the administrator later.
            </p>
          </div>
        </div>
      </div>

      {selectedSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-indigo-600">
                  Subject Information
                </p>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {selectedSubject.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Subject Code: {selectedSubject.code}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSubject(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close subject details"
              >
                <X size={21} />
              </button>
            </div>

            <p className="mt-5 text-sm leading-6 text-slate-600">
              {selectedSubject.description}
            </p>

            <div className="mt-5 rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Total Students</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {selectedSubject.students}
              </p>
            </div>

            <h4 className="mb-3 mt-6 font-semibold text-slate-800">
              Allocated Classes
            </h4>

            <div className="space-y-2">
              {selectedSubject.classes.map((className) => (
                <div
                  key={className}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"
                >
                  <GraduationCap size={19} className="text-indigo-600" />
                  <span className="text-sm font-medium text-slate-700">
                    {className}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSelectedSubject(null)}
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
