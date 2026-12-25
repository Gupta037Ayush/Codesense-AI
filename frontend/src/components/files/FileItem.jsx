
import {
  FileCode2,
  FileJson,
  FileText,
  Trash2,
  RefreshCw,
} from "lucide-react";

import IndexingStatus from "./IndexingStatus";

function FileItem({
  file,
  isSelected,
  onSelect,
  onDelete,
  onReindex,
}) {
  const getFileIcon = () => {
    if (file.extension === "json") {
      return (
        <FileJson
          size={19}
          className="shrink-0 text-yellow-400"
        />
      );
    }

    if (["md", "txt"].includes(file.extension)) {
      return (
        <FileText
          size={19}
          className="shrink-0 text-gray-400"
        />
      );
    }

    return (
      <FileCode2
        size={19}
        className="shrink-0 text-indigo-400"
      />
    );
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onClick={() => onSelect(file)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(file);
        }
      }}
      className={`group flex items-center justify-between gap-2 sm:gap-3 min-w-0 p-3 rounded-lg cursor-pointer transition ${
        isSelected
          ? "bg-indigo-500/10 border border-indigo-500/30"
          : "hover:bg-gray-800 border border-transparent"
      }`}
    >
      {/* File Information */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
        {getFileIcon()}

        <div className="min-w-0 flex-1">
          <p
            className="text-sm text-gray-200 truncate"
            title={file.name}
          >
            {file.name}
          </p>

          <p className="text-xs text-gray-500 mt-1">
            {file.size}
          </p>

          {/* Indexing status on mobile */}
          <div className="mt-2 sm:hidden">
            <IndexingStatus status={file.status} />
          </div>
        </div>
      </div>

      {/* Status and Actions */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">

        {/* Indexing status on desktop */}
        <div className="hidden sm:block">
          <IndexingStatus status={file.status} />
        </div>

        {/* Re-index Button */}
        <button
          type="button"
          title="Re-index file"
          aria-label={`Re-index ${file.name}`}
          onClick={(e) => {
            e.stopPropagation();
            onReindex(file.id);
          }}
          className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-400/10 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition"
        >
          <RefreshCw size={16} />
        </button>

        {/* Delete Button */}
        <button
          type="button"
          title="Delete file"
          aria-label={`Delete ${file.name}`}
          onClick={(e) => {
            e.stopPropagation();
            onDelete(file.id);
          }}
          className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition"
        >
          <Trash2 size={16} />
        </button>

      </div>
    </div>
  );
}

export default FileItem;
