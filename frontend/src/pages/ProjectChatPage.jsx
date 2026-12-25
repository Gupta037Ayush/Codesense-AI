import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Bot,
  FileCode2,
  PanelLeft,
  Plus,
  X,
  FolderOpen,
} from "lucide-react";

import api from "../api/axios";

import ChatMessage from "../components/chat/ChatMessage";
import ChatInput from "../components/chat/ChatInput";
import ChatWelcome from "../components/chat/ChatWelcome";
import ChatHistorySidebar from "../components/chat/ChatHistorySidebar";

// Create a new conversation.
function createConversation() {
  return {
    id: crypto.randomUUID(),
    title: "New conversation",
    messages: [],
    updatedAt: new Date().toISOString(),
  };
}

function ProjectChatPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const project = location.state?.project;
  const projectName = project?.name || "My Project";

  // Indexed project files.
  const [indexedFilesCount, setIndexedFilesCount] = useState(null);
  const [filesLoading, setFilesLoading] = useState(true);

  // Conversation state.
  const [conversations, setConversations] = useState(() => [
    createConversation(),
  ]);

  const [activeChatId, setActiveChatId] = useState(null);

  // Chat state.
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Sidebar and source panel state.
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sourcePanelOpen, setSourcePanelOpen] = useState(false);
  const [selectedSource, setSelectedSource] = useState(null);
  const [sourceLoading, setSourceLoading] = useState(false);

  // Refs.
  const messagesEndRef = useRef(null);
  const requestIdRef = useRef(0);

  // Active conversation.
  const activeConversation =
    conversations.find((chat) => chat.id === activeChatId) || null;

  const messages = activeConversation?.messages || [];

  // Fetch project files and count successfully indexed files.
  useEffect(() => {
    let cancelled = false;

    const fetchProjectFiles = async () => {
      try {
        setFilesLoading(true);

        const response = await api.get(`/projects/${id}/files`);

        if (cancelled) return;

        const files = response.data.files || [];

        const completedFiles = files.filter(
          (file) => file.status === "completed",
        );

        setIndexedFilesCount(completedFiles.length);
      } catch (error) {
        if (cancelled) return;

        console.error("Failed to fetch project files:", error);
        setIndexedFilesCount(0);
      } finally {
        if (!cancelled) {
          setFilesLoading(false);
        }
      }
    };

    fetchProjectFiles();

    return () => {
      cancelled = true;
    };
  }, [id]);

  // Select first conversation on initial render.
  useEffect(() => {
    if (!activeChatId && conversations.length > 0) {
      setActiveChatId(conversations[0].id);
    }
  }, [activeChatId, conversations]);

  // Automatically scroll to the latest message.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  // Create a new conversation.
  const handleNewChat = () => {
    requestIdRef.current += 1;
    setLoading(false);

    const newConversation = createConversation();

    setConversations((previous) => [newConversation, ...previous]);

    setActiveChatId(newConversation.id);
    setInput("");
    setSelectedSource(null);
    setSourcePanelOpen(false);
    setSidebarOpen(false);
  };

  // Switch conversation.
  const handleSelectChat = (chatId) => {
    requestIdRef.current += 1;
    setLoading(false);

    setActiveChatId(chatId);
    setInput("");
    setSelectedSource(null);
    setSourcePanelOpen(false);
    setSidebarOpen(false);
  };

  // Delete conversation.
  const handleDeleteChat = (chatId) => {
    const updatedConversations = conversations.filter(
      (chat) => chat.id !== chatId,
    );

    if (chatId === activeChatId) {
      requestIdRef.current += 1;
      setLoading(false);

      setActiveChatId(updatedConversations[0]?.id || null);

      setInput("");
      setSelectedSource(null);
      setSourcePanelOpen(false);
    }

    setConversations(updatedConversations);
  };

  // Update conversation messages.
  const updateMessages = (chatId, updater) => {
    setConversations((previous) =>
      previous.map((chat) => {
        if (chat.id !== chatId) return chat;

        return {
          ...chat,
          messages: updater(chat.messages),
          updatedAt: new Date().toISOString(),
        };
      }),
    );
  };

  // Generate actual AI response using backend RAG API.
  const generateAIResponse = async (question, chatId, userMessageId) => {
    const currentRequestId = ++requestIdRef.current;

    setLoading(true);

    try {
      const response = await api.post("/chat", {
        question,
        projectId: id,
      });

      // Ignore outdated requests.
      if (currentRequestId !== requestIdRef.current) return;

      const result = response.data.data;

      if (!result || typeof result.answer !== "string") {
        throw new Error("Invalid response received from the server.");
      }

      // Convert backend source references into frontend format.
      const sources = (result.sources || []).map((source) => ({
        fileId: source.fileId,
        fileName: source.fileName,
        startLine: source.startLine,
        endLine: source.endLine,
        score: source.score,
        lines: `Lines ${source.startLine}-${source.endLine}`,
        content: "Click to load source code...",
      }));

      updateMessages(chatId, (previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: result.answer,
          sources,
          status: "success",
          questionId: userMessageId,
        },
      ]);
    } catch (error) {
      if (currentRequestId !== requestIdRef.current) return;

      console.error("AI response error:", error);

      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Unable to generate an AI response.";

      updateMessages(chatId, (previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: errorMessage,
          sources: [],
          status: "error",
          questionId: userMessageId,
        },
      ]);
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  };

  // Send user message.
  const handleSendMessage = (question = input) => {
    const trimmedQuestion = question.trim();

    if (
      !trimmedQuestion ||
      loading ||
      indexedFilesCount === 0 ||
      filesLoading
    ) {
      return;
    }

    let chatId = activeChatId;

    // Create conversation if none is selected.
    if (!chatId) {
      const newConversation = createConversation();

      chatId = newConversation.id;

      setConversations((previous) => [newConversation, ...previous]);

      setActiveChatId(chatId);
    }

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedQuestion,
    };

    updateMessages(chatId, (previous) => [...previous, userMessage]);

    // Generate title from the first question.
    setConversations((previous) =>
      previous.map((chat) => {
        if (chat.id !== chatId) return chat;

        return {
          ...chat,
          title:
            chat.title === "New conversation"
              ? trimmedQuestion.slice(0, 35) +
                (trimmedQuestion.length > 35 ? "..." : "")
              : chat.title,
        };
      }),
    );

    setInput("");
    setSelectedSource(null);
    setSourcePanelOpen(false);

    generateAIResponse(trimmedQuestion, chatId, userMessage.id);
  };

  // Retry failed AI response.
  const handleRetry = (failedMessage) => {
    if (loading || !activeChatId) return;

    const originalMessage = messages.find(
      (message) => message.id === failedMessage.questionId,
    );

    if (!originalMessage) return;

    updateMessages(activeChatId, (previous) =>
      previous.filter((message) => message.id !== failedMessage.id),
    );

    generateAIResponse(
      originalMessage.content,
      activeChatId,
      originalMessage.id,
    );
  };

  // Open source preview and fetch actual file content.
  const handleSourceClick = async (source) => {
    setSelectedSource({
      ...source,
      content: "Loading source code...",
    });

    setSourcePanelOpen(true);
    setSourceLoading(true);

    try {
      const response = await api.get(`/projects/${id}/files/${source.fileId}`);

      const fileContent = response.data.file?.content || "";
      const lines = fileContent.split(/\r?\n/);

      const startLine = Math.max(1, source.startLine || 1);
      const endLine = Math.max(startLine, source.endLine || startLine);

      const sourceContent = lines
        .slice(startLine - 1, endLine)
        .map((line, index) => `${startLine + index}: ${line}`)
        .join("\n");

      setSelectedSource((previous) => {
        if (previous?.fileId !== source.fileId) {
          return previous;
        }

        return {
          ...previous,
          content: sourceContent || "No source content found.",
        };
      });
    } catch (error) {
      console.error("Failed to load source file:", error);

      setSelectedSource((previous) => {
        if (previous?.fileId !== source.fileId) {
          return previous;
        }

        return {
          ...previous,
          content: "Unable to load the source file.",
        };
      });
    } finally {
      setSourceLoading(false);
    }
  };

  // Close source preview.
  const handleCloseSource = () => {
    setSourcePanelOpen(false);
    setSelectedSource(null);
  };

  return (
    <div className="relative flex h-[calc(100dvh-80px)] min-h-0 w-full overflow-hidden bg-gray-950 text-white">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close chat history sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* Chat History Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-[280px]
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative lg:inset-auto lg:z-0 lg:h-full lg:shrink-0
          ${sidebarOpen ? "lg:w-[280px]" : "lg:w-0"}
          lg:translate-x-0
          ${sidebarOpen ? "lg:overflow-visible" : "lg:overflow-hidden"}
        `}
      >
        <div className="h-full w-[280px]">
          <ChatHistorySidebar
            conversations={conversations}
            activeChatId={activeChatId}
            onSelectChat={handleSelectChat}
            onNewChat={handleNewChat}
            onDeleteChat={handleDeleteChat}
            onClose={() => setSidebarOpen(false)}
          />
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-gray-800 px-3 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            {/* Sidebar Toggle */}
            <button
              type="button"
              onClick={() => setSidebarOpen((previous) => !previous)}
              aria-label={
                sidebarOpen ? "Close chat history" : "Open chat history"
              }
              title={sidebarOpen ? "Close chat history" : "Open chat history"}
              className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white"
            >
              <PanelLeft size={19} />
            </button>

            {/* Back to Project */}
            <button
              type="button"
              onClick={() =>
                navigate(`/projects/${id}`, {
                  state: { project },
                })
              }
              aria-label="Back to project"
              title="Back to project"
              className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white"
            >
              <ArrowLeft size={18} />
            </button>

            {/* AI Information */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <Bot size={21} />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold">CodeSense AI</h1>

              <p className="truncate text-xs text-gray-500">{projectName}</p>
            </div>
          </div>

          {/* New Chat */}
          <button
            type="button"
            onClick={handleNewChat}
            className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-700 px-3 py-2 text-xs font-medium text-gray-300 transition hover:bg-gray-800"
          >
            <Plus size={15} />

            <span className="hidden sm:inline">New Chat</span>
          </button>
        </div>

        {/* Chat Content */}
        {filesLoading ? (
          <>
            {/* Loading Project Files */}
            <div className="flex flex-1 items-center justify-center">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-700 border-t-indigo-400" />
                Checking indexed project files...
              </div>
            </div>
          </>
        ) : indexedFilesCount === 0 ? (
          <>
            {/* No Indexed Files State */}
            <div className="flex flex-1 items-center justify-center overflow-y-auto p-5 sm:p-6">
              <div className="max-w-md text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/10">
                  <FolderOpen size={30} className="text-indigo-400" />
                </div>

                <h2 className="text-xl font-semibold">
                  No indexed files found
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Upload your project files and index them before asking
                  questions about your codebase.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    navigate(`/projects/${id}/files`, {
                      state: { project },
                    })
                  }
                  className="mt-6 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium transition hover:bg-indigo-500"
                >
                  Manage Project Files
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Messages Area */}
            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-6 lg:px-8">
              {messages.length === 0 ? (
                <ChatWelcome onSuggestionClick={handleSendMessage} />
              ) : (
                <div className="mx-auto flex max-w-3xl flex-col gap-6 sm:gap-7">
                  {messages.map((message) => (
                    <ChatMessage
                      key={message.id}
                      message={message}
                      onSourceClick={handleSourceClick}
                      onRetry={handleRetry}
                    />
                  ))}

                  {/* Loading Indicator */}
                  {loading && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-800 text-indigo-400">
                        <Bot size={19} />
                      </div>

                      <div className="flex min-w-0 items-center gap-3 rounded-xl border border-gray-800 bg-gray-900 px-3 py-3 sm:px-4">
                        <div className="flex shrink-0 gap-1">
                          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:150ms]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:300ms]" />
                        </div>

                        <span className="text-xs text-gray-400">
                          Analyzing your codebase...
                        </span>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="shrink-0 border-t border-gray-800 bg-gray-950 px-3 py-3 sm:px-6 sm:py-4 lg:px-8">
              <div className="mx-auto max-w-3xl">
                <ChatInput
                  value={input}
                  onChange={setInput}
                  onSubmit={() => handleSendMessage()}
                  loading={loading}
                />

                <p className="mt-2 text-center text-[10px] sm:text-xs text-gray-600">
                  AI responses may be inaccurate. Verify important code changes.
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Source Preview Panel */}
      {selectedSource && sourcePanelOpen && (
        <>
          {/* Mobile Source Backdrop */}
          <button
            type="button"
            aria-label="Close source preview"
            onClick={handleCloseSource}
            className="absolute inset-0 z-40 bg-black/50 lg:hidden"
          />

          <aside
            aria-label="Source code preview"
            className="absolute inset-y-0 right-0 z-50 flex w-full min-w-0 flex-col border-l border-gray-800 bg-gray-900 sm:w-[380px] lg:relative lg:z-0"
          >
            {/* Source Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-800 px-4 py-4">
              <div className="flex min-w-0 items-center gap-2">
                <FileCode2 size={17} className="shrink-0 text-indigo-400" />

                <span className="truncate text-sm font-medium">
                  {selectedSource.fileName}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCloseSource}
                aria-label="Close source preview"
                title="Close preview"
                className="shrink-0 rounded-md p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white"
              >
                <X size={17} />
              </button>
            </div>

            {/* Referenced Location */}
            <div className="shrink-0 border-b border-gray-800 px-4 py-3">
              <p className="text-xs text-gray-500">
                Referenced location: {selectedSource.lines}
              </p>
            </div>

            {/* Source Content */}
            <pre className="min-h-0 flex-1 overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-xs leading-6 text-gray-300">
              {selectedSource.content}
            </pre>
          </aside>
        </>
      )}
    </div>
  );
}

export default ProjectChatPage;
