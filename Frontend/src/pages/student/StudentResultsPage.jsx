
import {
  BrainCircuit,
  CheckCircle2,
  Clock3,
  AlertCircle,
  Award,
  BookOpen,
  FileText,
  Target,
  TrendingUp,
} from "lucide-react";

const evaluation = {
  assignment: "Database Management in Hospital",
  subject: "Database Management System",
  submittedDate: "28 December 2026",
  aiScore: 86,
  finalScore: null,
  teacherStatus: "Pending Review",
  keywords: [
    { name: "Hospital Database", matched: true },
    { name: "Patient Records", matched: true },
    { name: "Database Security", matched: true },
    { name: "SQL Queries", matched: true },
    { name: "Data Backup", matched: false },
    { name: "Normalization", matched: true },
  ],
  criteria: [
    { name: "Topic Relevance", score: 23, total: 25 },
    { name: "Required Keywords", score: 22, total: 25 },
    { name: "Explanation and Examples", score: 21, total: 25 },
    { name: "Structure and Completeness", score: 20, total: 25 },
  ],
};

export default function StudentResultsPage() {
  const matched = evaluation.keywords.filter(
    (keyword) => keyword.matched
  ).length;

  const percentage = Math.round(
    (matched / evaluation.keywords.length) * 100
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Evaluation Results
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Review your case-study evaluation, feedback and teacher approval.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-indigo-600">
              <BookOpen size={18} />
              <span className="text-xs font-bold uppercase tracking-wider">
                Assignment Result
              </span>
            </div>

            <h2 className="mt-3 text-xl font-bold text-slate-900">
              {evaluation.assignment}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {evaluation.subject}
            </p>

            <p className="mt-3 text-xs text-slate-400">
              Submitted on {evaluation.submittedDate}
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-indigo-50 p-5">
            <div className="rounded-xl bg-white p-3 text-indigo-600">
              <BrainCircuit size={27} />
            </div>
            <div>
              <p className="text-xs font-medium text-indigo-600">
                AI Evaluation Score
              </p>
              <p className="text-3xl font-extrabold text-indigo-900">
                {evaluation.aiScore}
                <span className="text-base font-semibold">/100</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 sm:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Target size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                Keyword Matching
              </h3>
              <p className="text-xs text-slate-500">
                Compulsory content coverage
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-end justify-between">
            <p className="text-3xl font-bold text-slate-900">
              {matched}/{evaluation.keywords.length}
            </p>
            <p className="text-sm font-semibold text-emerald-600">
              {percentage}% matched
            </p>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="mt-5 space-y-3">
            {evaluation.keywords.map((keyword) => (
              <div
                key={keyword.name}
                className="flex items-center justify-between gap-3"
              >
                <span className="text-sm text-slate-700">
                  {keyword.name}
                </span>

                {keyword.matched ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                    <CheckCircle2 size={15} />
                    Matched
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-rose-600">
                    <AlertCircle size={15} />
                    Missing
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <TrendingUp size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                Evaluation Breakdown
              </h3>
              <p className="text-xs text-slate-500">
                Sample assessment criteria
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-6">
            {evaluation.criteria.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex justify-between gap-3">
                  <span className="text-sm text-slate-600">
                    {item.name}
                  </span>
                  <span className="whitespace-nowrap text-sm font-bold text-slate-800">
                    {item.score}/{item.total}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{
                      width: `${(item.score / item.total) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Total AI Score</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {evaluation.aiScore}/100
            </p>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
            <Award size={22} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">AI Feedback</h3>
            <p className="text-xs text-slate-500">
              Suggested improvements based on the sample evaluation
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-emerald-50 p-4">
            <h4 className="font-semibold text-emerald-800">
              Strengths
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-emerald-900">
              <li>• Relevant explanation of hospital databases.</li>
              <li>• Good coverage of patient record management.</li>
              <li>• Database security concepts are explained.</li>
            </ul>
          </div>

          <div className="rounded-xl bg-amber-50 p-4">
            <h4 className="font-semibold text-amber-800">
              Areas to Improve
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-amber-900">
              <li>• Include a detailed data backup explanation.</li>
              <li>• Add more practical SQL query examples.</li>
              <li>• Include a real-world hospital case example.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="font-bold text-slate-900">Teacher Approval</h3>

        <div className="mt-4 flex flex-col gap-4 rounded-xl bg-amber-50 p-4 sm:flex-row sm:items-center">
          <div className="rounded-xl bg-white p-3 text-amber-600">
            <Clock3 size={23} />
          </div>

          <div className="flex-1">
            <p className="font-semibold text-amber-900">
              {evaluation.teacherStatus}
            </p>
            <p className="mt-1 text-sm text-amber-800">
              Your AI evaluation is provisional. Your teacher must review it
              before your final marks are confirmed.
            </p>
          </div>

          <span className="w-fit rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800">
            Awaiting Approval
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">AI provisional marks</p>
            <p className="mt-1 text-xl font-bold text-indigo-600">
              {evaluation.aiScore}/100
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">Final teacher-approved marks</p>
            <p className="mt-1 text-xl font-bold text-slate-400">
              {evaluation.finalScore ?? "Not published"}
            </p>
          </div>
        </div>
      </section>

      <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
        <div className="flex items-start gap-3">
          <FileText size={20} className="mt-0.5 shrink-0 text-indigo-600" />
          <p className="text-sm leading-6 text-indigo-900">
            <strong>Important:</strong> AI evaluation is intended to support
            assessment. Final marks and approval remain the responsibility
            of the teacher.
          </p>
        </div>
      </div>
    </div>
  );
}
