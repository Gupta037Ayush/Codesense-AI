
import Editor from "@monaco-editor/react";

function CodeEditor({ code, setCode, language }) {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-gray-800">

      <Editor
        height="clamp(320px, 55vh, 550px)"
        width="100%"
        language={language}
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value || "")}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          automaticLayout: true,
          scrollBeyondLastLine: false,
          wordWrap: "on",
          padding: {
            top: 16,
            bottom: 16,
          },
          lineNumbers: "on",
          tabSize: 2,
          roundedSelection: true,
          scrollBeyondLastColumn: 2,
          renderLineHighlight: "all",
          contextmenu: true,
          folding: true,
          glyphMargin: false,
          overviewRulerBorder: false,
          scrollbar: {
            verticalScrollbarSize: 8,
            horizontalScrollbarSize: 8,
          },
        }}
      />

    </div>
  );
}

export default CodeEditor;
