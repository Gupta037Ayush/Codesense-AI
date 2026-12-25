
import { useState } from "react";
import {
  Bot,
  User,
  Copy,
  Check,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import SourceReference from "./SourceReference";

function ChatMessage({ message, onSourceClick, onRetry }) {
  const [copied, setCopied] = useState(false);

  const isUser = message.role === "user";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content || "");
      setCopied(true);

      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Unable to copy message:", error);
      setCopied(false);
    }
  };

  return (
    <div
      className={`flex min-w-0 gap-2 sm:gap-3 ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      {/* Avatar */}
      <div
        className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full ${
          isUser
            ? "bg-indigo-600 text-white"
            : "bg-gray-800 text-indigo-400"
        }`}
      >
        {isUser ? (
          <User size={17} />
        ) : (
          <Bot size={19} />
        )}
      </div>

      {/* Message Content */}
      <div
        className={`min-w-0 w-fit max-w-[88%] sm:max-w-[85%] ${
          isUser ? "text-right" : "text-left"
        }`}
      >
        {/* Sender Name */}
        <div className="mb-1 text-xs font-medium text-gray-400">
          {isUser ? "You" : "CodeSense AI"}
        </div>

        {/* Message Bubble */}
        <div
          className={`rounded-2xl px-3 sm:px-4 py-3 text-sm leading-6 sm:leading-7 break-words ${
            isUser
              ? "rounded-tr-sm bg-indigo-600 text-white"
              : "rounded-tl-sm border border-gray-800 bg-gray-900 text-gray-200"
          }`}
        >
          <p className="whitespace-pre-wrap break-words">
            {message.content}
          </p>
        </div>

        {/* Error State */}
        {!isUser && message.status === "error" && (
          <div className="mt-3 flex flex-wrap items-center gap-3">

            <span className="flex items-center gap-1.5 text-xs text-red-400">
              <AlertCircle size={14} />
              Response failed
            </span>

            <button
              type="button"
              onClick={() => onRetry?.(message)}
              className="flex items-center gap-1.5 rounded-md text-xs text-indigo-400 hover:text-indigo-300 transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <RefreshCw size={13} />
              Try again
            </button>

          </div>
        )}

        {/* Sources and Actions */}
        {!isUser && message.status !== "error" && (
          <div className="mt-3 flex flex-col items-start gap-3">

            {/* Source References */}
            {message.sources?.length > 0 && (
              <div className="w-full min-w-0">

                <p className="mb-2 text-[10px] sm:text-xs font-semibold tracking-wider text-gray-500">
                  SOURCES
                </p>

                <div className="flex flex-wrap gap-2">
                  {message.sources.map((source, index) => (
                    <SourceReference
                      key={`${source.fileName}-${index}`}
                      source={source}
                      onClick={onSourceClick}
                    />
                  ))}
                </div>

              </div>
            )}

            {/* Copy Response */}
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Response copied" : "Copy AI response"}
              className={`flex items-center gap-1.5 rounded-md text-xs transition focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                copied
                  ? "text-green-400"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {copied ? (
                <Check size={13} />
              ) : (
                <Copy size={13} />
              )}

              {copied ? "Copied" : "Copy response"}
            </button>

          </div>
        )}
      </div>
    </div>  
  );
}

export default ChatMessage;
