
import { useRef, useState } from "react";
import {
  UploadCloud,
  FilePlus2,
  X,
  FileCode2,
} from "lucide-react";

const ALLOWED_EXTENSIONS = [
  "js", "jsx", "ts", "tsx",
  "py", "java", "cpp", "h",
  "html", "css", "json", "md", "txt",
];

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB per file

function FileUpload({ onFilesSelected }) {
  const inputRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const validateFiles = (files) => {
    setError("");

    if (!files || files.length === 0) return;

    const validFiles = [];
    const rejectedFiles = [];

    Array.from(files).forEach((file) => {
      const extension = file.name.includes(".")
        ? file.name.split(".").pop().toLowerCase()
        : "";

      if (
        file.name.startsWith(".") ||
        !ALLOWED_EXTENSIONS.includes(extension)
      ) {
        rejectedFiles.push(
          `${file.name}: unsupported file type`
        );
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        rejectedFiles.push(
          `${file.name}: exceeds 2 MB`
        );
        return;
      }

      if (file.size === 0) {
        rejectedFiles.push(
          `${file.name}: empty file`
        );
        return;
      }

      validFiles.push(file);
    });

    if (rejectedFiles.length > 0) {
      setError(rejectedFiles.join(". "));
    }

    if (validFiles.length > 0) {
      onFilesSelected(validFiles);
    }

    // Reset input so the same file can be selected again.
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    validateFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragging(false);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`w-full min-w-0 rounded-xl border-2 border-dashed p-5 sm:p-8 text-center transition duration-200 ${
        isDragging
          ? "border-indigo-400 bg-indigo-500/10 scale-[1.01]"
          : "border-gray-700 hover:border-indigo-500/50 bg-[#111827]"
      }`}
    >
      {/* Hidden File Input */}
      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        accept=".js,.jsx,.ts,.tsx,.py,.java,.cpp,.h,.html,.css,.json,.md,.txt"
        onChange={(e) => validateFiles(e.target.files)}
        aria-label="Select source code files"
      />

      {/* Upload Icon */}
      <div className="flex justify-center">
        <div
          className={`rounded-full p-3 sm:p-4 transition ${
            isDragging
              ? "bg-indigo-500/20"
              : "bg-indigo-500/10"
          }`}
        >
          {isDragging ? (
            <FileCode2
              size={30}
              className="text-indigo-400"
            />
          ) : (
            <UploadCloud
              size={30}
              className="text-indigo-400"
            />
          )}
        </div>
      </div>

      {/* Heading */}
      <h3 className="mt-4 text-base sm:text-lg font-medium text-white">
        {isDragging
          ? "Drop your files here"
          : "Drag and drop your files here"}
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        or select files from your computer
      </p>

      {/* Browse Button */}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mt-5 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-[#111827] transition"
      >
        <FilePlus2 size={17} />
        Browse Files
      </button>

      {/* Supported Formats */}
      <div className="mt-5 space-y-2">
        <p className="text-xs text-gray-400">
          Supported file formats
        </p>

        <div className="flex flex-wrap justify-center gap-2">
          {["JS", "JSX", "TS", "PY", "JAVA", "CPP", "HTML", "CSS", "JSON", "MD", "TXT"].map(
            (format) => (
              <span
                key={format}
                className="rounded-md border border-gray-700 bg-gray-800/70 px-2 py-1 text-[10px] text-gray-400"
              >
                {format}
              </span>
            )
          )}
        </div>

        <p className="text-gray-600 text-xs">
          Maximum file size: 2 MB per file
        </p>
      </div>

      {/* Validation Error */}
      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start justify-between gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-left"
        >
          <p className="min-w-0 flex-1 text-xs leading-5 text-red-400">
            {error}
          </p>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss upload error"
            className="shrink-0 rounded p-1 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default FileUpload;
