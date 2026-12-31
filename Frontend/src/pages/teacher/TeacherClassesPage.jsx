
import { useState } from "react";
import {
  Users,
  BookOpen,
  GraduationCap,
  ArrowRight,
  X,
  CalendarDays,
} from "lucide-react";

const classes = [
  {
    id: 1,
    name: "III BCA - A",
    year: "Third Year",
    students: 45,
    subjects: [
      "Python Programming",
      "Software Engineering",
      "Database Management System",
    ],
    description: "Third-year BCA Section A academic class.",
  },
  {
    id: 2,
    name: "III BCA - B",
    year: "Third Year",
    students: 42,
    subjects: [
      "Python Programming",
      "Software Engineering",
      "Database Management System",
    ],
    description: "Third-year BCA Section B academic class.",
  },
];

function TeacherClassesPage() {
  const [selectedClass, setSelectedClass] = useState(null);

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-indigo-600">
          Teacher Workspace
        </p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">
          My Classes
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          View your allocated classes, student strength and subjects.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {classes.map((classItem) => (
          <div
            key={classItem.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <GraduationCap size={25} />
              </div>

              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                Active
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              {classItem.name}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {classItem.year}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <Users size={19} className="text-indigo-600" />
                <p className="mt-2 text-xl font-bold text-slate-800">
                  {classItem.students}
                </p>
                <p className="text-xs text-slate-500">Students</p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <BookOpen size={19} className="text-purple-600" />
                <p className="mt-2 text-xl font-bold text-slate-800">
                  {classItem.subjects.length}
                </p>
                <p className="text-xs text-slate-500">Subjects</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedClass(classItem)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              View Class Details
              <ArrowRight size={17} />
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
        <div className="flex items-center gap-3">
          <CalendarDays size={22} className="text-indigo-600" />
          <div>
            <h3 className="font-semibold text-slate-800">
              Academic Information
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              These are demonstration class allocations. Actual class
              allocations will be managed through the admin module later.
            </p>
          </div>
        </div>
      </div>

      {selectedClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-indigo-600">
                  Class Information
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">
                  {selectedClass.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedClass(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close class details"
              >
                <X size={21} />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              {selectedClass.description}
            </p>

            <div className="mt-5 rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Total Students</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {selectedClass.students}
              </p>
            </div>

            <h4 className="mb-3 mt-6 font-semibold text-slate-800">
              Allocated Subjects
            </h4>

            <div className="space-y-2">
              {selectedClass.subjects.map((subject) => (
                <div
                  key={subject}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"
                >
                  <BookOpen size={18} className="text-indigo-600" />
                  <span className="text-sm text-slate-700">
                    {subject}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSelectedClass(null)}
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

export default TeacherClassesPage;
