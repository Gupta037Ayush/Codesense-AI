
import { Search, Files, X } from "lucide-react";
import { useMemo, useState } from "react";
import FileItem from "./FileItem";

function FileExplorer({
  files,
  selectedFile,
  onSelect,
  onDelete,
  onReindex,
}) {
  const [search, setSearch] = useState("");

  const filteredFiles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return files.filter((file) =>
      file.name.toLowerCase().includes(query)
    );
  }, [files, search]);

  return (
    <div className="w-full min-w-0 rounded-xl border border-gray-800 bg-[#111827] p-4 sm:p-5">

      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-5">

        <div className="flex items-center gap-2 min-w-0">
          <Files
            size={19}
            className="shrink-0 text-indigo-400"
          />

          <h3 className="text-white font-semibold text-sm sm:text-base">
            File Explorer
          </h3>
        </div>

        <span className="shrink-0 rounded-full bg-gray-800 px-2.5 py-1 text-xs text-gray-400">
          {files.length} {files.length === 1 ? "file" : "files"}
        </span>

      </div>

      {/* Search */}
      <div className="relative mb-4 sm:mb-5">

        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search files..."
          aria-label="Search project files"
          className="w-full bg-[#1f2937] border border-gray-700 rounded-lg pl-10 pr-10 py-3 text-white text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear file search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition"
          >
            <X size={16} />
          </button>
        )}

      </div>

      {/* File Count */}
      {search && (
        <p className="text-xs text-gray-500 mb-3">
          Showing {filteredFiles.length} of {files.length} files
        </p>
      )}

      {/* File List */}
      <div className="space-y-2 min-w-0">

        {filteredFiles.length > 0 ? (

          filteredFiles.map((file) => (
            <FileItem
              key={file.id}
              file={file}
              isSelected={selectedFile?.id === file.id}
              onSelect={onSelect}
              onDelete={onDelete}
              onReindex={onReindex}
            />
          ))

        ) : (

          <div className="flex flex-col items-center justify-center text-center py-10 px-4">

            <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gray-800/70">
              <Files
                size={28}
                className="text-gray-500"
              />
            </div>

            <p className="text-gray-300 text-sm font-medium mt-4">
              {files.length === 0
                ? "No files uploaded yet"
                : "No matching files found"}
            </p>

            <p className="text-gray-500 text-xs mt-2 max-w-xs leading-5">
              {files.length === 0
                ? "Upload source code files to start exploring your project."
                : "Try searching with a different file name."}
            </p>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-4 text-sm text-indigo-400 hover:text-indigo-300 transition"
              >
                Clear search
              </button>
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default FileExplorer;
