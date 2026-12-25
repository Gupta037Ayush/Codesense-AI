
import { FileCode2, ChevronRight } from "lucide-react";

function SourceReference({ source, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(source)}
      title={`Open ${source.fileName}`}
      aria-label={`Open source file ${source.fileName}, ${source.lines}`}
      className="flex min-w-0 max-w-full items-center gap-2 rounded-lg border border-gray-700 bg-gray-800/70 px-3 py-2.5 text-left transition hover:border-indigo-500 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      {/* File Icon */}
      <FileCode2
        size={16}
        className="shrink-0 text-indigo-400"
      />

      {/* File Information */}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-medium text-gray-200">
          {source.fileName}
        </span>

        <span className="mt-0.5 block text-[10px] sm:text-xs text-gray-500">
          {source.lines}
        </span>
      </span>

      {/* Navigation Icon */}
      <ChevronRight
        size={15}
        className="shrink-0 text-gray-500 transition group-hover:text-indigo-400"
      />
    </button>
  );
}

export default SourceReference;
