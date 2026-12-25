
import { Play, Trash2, Code2 } from "lucide-react";
import LanguageSelector from "./LanguageSelector";

function ReviewToolbar({
  language,
  setLanguage,
  onReview,
  onClear,
  isLoading,
  hasCode,
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-gray-800 p-3 sm:p-4">

      {/* Toolbar Heading */}
      <div className="flex items-center gap-2">
        <Code2 size={19} className="shrink-0 text-indigo-400" />

        <span className="text-sm font-medium text-white">
          Code Editor
        </span>
      </div>

      {/* Toolbar Actions */}
      <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">

        <div className="min-w-0 flex-1 sm:flex-none">
          <LanguageSelector
            language={language}
            setLanguage={setLanguage}
          />
        </div>

        <button
          type="button"
          onClick={onClear}
          disabled={!hasCode || isLoading}
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-400 transition hover:bg-gray-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trash2 size={16} />
          Clear
        </button>

        <button
          type="button"
          onClick={onReview}
          disabled={!hasCode || isLoading}
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4"
        >
          <Play size={16} />

          {isLoading ? "Reviewing..." : "Review Code"}
        </button>

      </div>
    </div>
  );
}

export default ReviewToolbar;
