
import Editor from "@monaco-editor/react";
import { Code2, Copy, Check } from "lucide-react";
import { useState } from "react";
import IndexingStatus from "./IndexingStatus";

function FilePreview({ file }) {
  const [copied, setCopied] = useState(false);

  if (!file) {
    return (
      <div className="flex min-h-[350px] sm:min-h-[450px] items-center justify-center rounded-xl border border-gray-800 bg-[#111827] p-6 text-center">

        <div>
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-gray-800/70">
            <Code2 size={30} className="text-gray-500" />
          </div>

          <h3 className="text-white font-medium mt-4">
            Select a file to preview
          </h3>

          <p className="text-gray-500 text-sm mt-2 max-w-xs leading-6">
            Choose a source file from the explorer to view its contents.
          </p>
        </div>

      </div>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(file.content || "");
      setCopied(true);

      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Failed to copy file content:", error);
      setCopied(false);
    }
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-gray-800 bg-[#111827]">

      {/* File Header */}
      <div className="flex flex-col gap-3 border-b border-gray-800 p-3 sm:p-4">

        {/* File Information */}
        <div className="flex items-start gap-2 min-w-0">
          <Code2
            size={18}
            className="shrink-0 text-indigo-400 mt-0.5"
          />

          <div className="min-w-0 flex-1">
            <h3
              className="text-white text-sm font-medium break-all"
              title={file.name}
            >
              {file.name}
            </h3>

            <p className="text-gray-500 text-xs mt-1">
              {file.size}
            </p>
          </div>
        </div>

        {/* Status and Copy Button */}
        <div className="flex items-center justify-between gap-3">

          <IndexingStatus status={file.status} />

          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "File content copied" : "Copy file content"}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs transition ${
              copied
                ? "bg-green-500/10 text-green-400"
                : "bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
          >
            {copied ? (
              <Check size={16} />
            ) : (
              <Copy size={16} />
            )}

            {copied ? "Copied" : "Copy"}
          </button>

        </div>
      </div>

      {/* Code Preview */}
      <div className="w-full min-w-0 overflow-hidden">

        <Editor
          height="clamp(350px, 60vh, 550px)"
          width="100%"
          language={file.language || "plaintext"}
          theme="vs-dark"
          value={file.content || ""}
          options={{
            readOnly: true,
            minimap: { enabled: false },
            fontSize: 13,
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: "on",
            padding: {
              top: 15,
              bottom: 15,
            },
            lineNumbers: "on",
            folding: true,
            renderLineHighlight: "none",
            scrollbar: {
              verticalScrollbarSize: 8,
              horizontalScrollbarSize: 8,
            },
          }}
        />

      </div>

    </div>
  );
}

export default FilePreview;
