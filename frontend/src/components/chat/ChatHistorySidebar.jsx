
import {
  MessageSquare,
  Plus,
  Trash2,
  PanelLeftClose,
  Bot,
} from "lucide-react";

function ChatHistorySidebar({
  conversations,
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  onClose,
}) {
  const formatDate = (date) => {
    if (!date) return "Recently";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Recently";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
  };

  return (
    <aside className="flex h-full w-full min-w-0 flex-col bg-gray-950">

      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-gray-800 p-3 sm:p-4">

        <div className="flex min-w-0 items-center gap-2">
          <Bot
            size={21}
            className="shrink-0 text-indigo-400"
          />

          <h2 className="truncate font-semibold text-white">
            AI Assistant
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close conversation sidebar"
          title="Close sidebar"
          className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <PanelLeftClose size={18} />
        </button>

      </div>

      {/* New Chat */}
      <div className="p-3">
        <button
          type="button"
          onClick={onNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <Plus size={17} />
          New Conversation
        </button>
      </div>

      {/* Conversation History */}
      <div className="flex-1 min-h-0 overflow-y-auto px-3 pb-4">

        <div className="mb-3 flex items-center justify-between px-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Recent conversations
          </p>

          <span className="text-xs text-gray-600">
            {conversations.length}
          </span>
        </div>

        {conversations.length === 0 ? (

          /* Empty State */
          <div className="flex flex-col items-center py-10 px-3 text-center">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-800/70">
              <MessageSquare
                size={23}
                className="text-gray-500"
              />
            </div>

            <p className="mt-3 text-sm font-medium text-gray-400">
              No conversations yet
            </p>

            <p className="mt-2 max-w-[200px] text-xs leading-5 text-gray-600">
              Start a new conversation to explore your project codebase.
            </p>

          </div>

        ) : (

          /* Conversation List */
          <div className="space-y-2">

            {conversations.map((conversation) => {
              const isActive = activeChatId === conversation.id;

              return (
                <div
                  key={conversation.id}
                  className={`group flex min-w-0 items-center gap-2 rounded-lg border p-2 transition ${
                    isActive
                      ? "border-indigo-500/30 bg-indigo-500/10"
                      : "border-transparent hover:bg-gray-900"
                  }`}
                >

                  {/* Conversation Button */}
                  <button
                    type="button"
                    onClick={() => onSelectChat(conversation.id)}
                    aria-current={isActive ? "true" : undefined}
                    aria-label={`Open conversation: ${conversation.title}`}
                    className="flex min-w-0 flex-1 items-start gap-3 rounded-md p-1 text-left focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >

                    <MessageSquare
                      size={16}
                      className={`mt-1 shrink-0 ${
                        isActive
                          ? "text-indigo-400"
                          : "text-gray-500"
                      }`}
                    />

                    <span className="min-w-0 flex-1">

                      <span
                        className={`block truncate text-sm font-medium ${
                          isActive
                            ? "text-indigo-300"
                            : "text-gray-200"
                        }`}
                      >
                        {conversation.title}
                      </span>

                      <span className="mt-1 block text-xs text-gray-500">
                        {formatDate(conversation.updatedAt)}
                      </span>

                    </span>

                  </button>

                  {/* Delete Button */}
                  <button
                    type="button"
                    onClick={() => onDeleteChat(conversation.id)}
                    aria-label={`Delete conversation: ${conversation.title}`}
                    title="Delete conversation"
                    className="shrink-0 rounded-md p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <Trash2 size={15} />
                  </button>

                </div>
              );
            })}

          </div>

        )}

      </div>

      {/* Footer */}
      <div className="shrink-0 border-t border-gray-800 p-3 sm:p-4">
        <p className="text-center text-xs text-gray-600">
          CodeSense AI · Project Assistant
        </p>
      </div>

    </aside>
  );
}

export default ChatHistorySidebar;
