
import { AlertTriangle, Lightbulb } from "lucide-react";

function IssueCard({ issue }) {
  const severityStyles = {
    critical: "bg-red-500/10 text-red-400 border-red-500/20",
    high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    low: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  };

  const severity = (issue.severity || "low").toLowerCase();

  return (
    <div className="min-w-0 rounded-xl border border-gray-800 bg-[#111827] p-4 sm:p-5">

      {/* Header */}
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">

        <div className="flex min-w-0 items-start gap-2">
          <AlertTriangle
            size={17}
            className="mt-0.5 shrink-0 text-orange-400"
          />

          <h4 className="break-words text-sm font-semibold text-white">
            {issue.title}
          </h4>
        </div>

        <span
          className={`shrink-0 rounded-md border px-2 py-1 text-xs font-medium capitalize ${
            severityStyles[severity] || severityStyles.low
          }`}
        >
          {severity}
        </span>

      </div>

      {/* Description */}
      <p className="mt-3 break-words text-sm leading-relaxed text-gray-400">
        {issue.description}
      </p>

      {/* Metadata */}
      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
        <span>
          Category: {issue.category || "General"}
        </span>

        <span className="hidden sm:inline">·</span>

        <span>
          Line: {issue.lineNumber ?? "N/A"}
        </span>
      </div>

      {/* Suggested Improvement */}
      {issue.suggestion && (
        <div className="mt-4 rounded-lg border border-indigo-500/20 bg-indigo-500/5 p-3 sm:p-4">

          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-indigo-400">
            <Lightbulb size={15} className="shrink-0" />
            Suggested Improvement
          </div>

          <p className="break-words text-sm leading-relaxed text-gray-300">
            {issue.suggestion}
          </p>

        </div>
      )}

    </div>
  );
}

export default IssueCard;
