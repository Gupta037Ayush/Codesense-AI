
import { Send, LoaderCircle } from "lucide-react";

function ChatInput({ value, onChange, onSubmit, loading }) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();

      if (value.trim() && !loading) {
        onSubmit();
      }
    }
  };

  const handleSubmit = () => {
    if (!value.trim() || loading) return;

    onSubmit();
  };

  return (
    <div className="w-full min-w-0 rounded-xl border border-gray-700 bg-gray-900 p-3 sm:p-4 focus-within:border-indigo-500/60 transition">

      {/* Textarea */}
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask a question about your codebase..."
        rows={3}
        disabled={loading}
        aria-label="Ask a question about your codebase"
        className="w-full min-w-0 resize-none bg-transparent text-sm leading-6 text-gray-200 outline-none placeholder:text-gray-500 disabled:opacity-60"
      />

      {/* Footer */}
      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-gray-800 pt-3">

        <p className="text-[11px] sm:text-xs text-gray-500">
          Enter to send · Shift + Enter for a new line
        </p>

        {/* Send Button */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!value.trim() || loading}
          aria-label={loading ? "AI is thinking" : "Send message"}
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? (
            <>
              <LoaderCircle
                size={15}
                className="animate-spin"
              />
              Thinking...
            </>
          ) : (
            <>
              Send
              <Send size={15} />
            </>
          )}
        </button>

      </div>
    </div>
  );
}

export default ChatInput;
