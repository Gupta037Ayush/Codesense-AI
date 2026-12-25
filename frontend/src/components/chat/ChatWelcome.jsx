
import {
  Bot,
  Search,
  Bug,
  Workflow,
  Code2,
  ArrowUpRight,
} from "lucide-react";

const suggestions = [
  {
    icon: Search,
    title: "Understand the codebase",
    question: "Explain the overall architecture of this project.",
  },
  {
    icon: Bug,
    title: "Find potential bugs",
    question: "Identify potential bugs in this project.",
  },
  {
    icon: Workflow,
    title: "Understand a workflow",
    question: "Explain how user authentication works.",
  },
  {
    icon: Code2,
    title: "Explore a function",
    question: "Explain the main functions in this project.",
  },
];

function ChatWelcome({ onSuggestionClick }) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-3 sm:px-4 py-8 sm:py-12 text-center">

      {/* AI Icon */}
      <div className="mb-5 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/10">
        <Bot
          size={30}
          className="text-indigo-400"
        />
      </div>

      {/* Heading */}
      <h2 className="text-xl sm:text-2xl font-semibold text-white">
        Ask anything about your code
      </h2>

      <p className="mt-3 max-w-lg text-sm leading-6 text-gray-400">
        CodeSense AI uses your project's indexed files to answer
        questions and show relevant source references.
      </p>

      {/* Suggested Questions */}
      <div className="mt-7 sm:mt-8 grid w-full grid-cols-1 sm:grid-cols-2 gap-3">

        {suggestions.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              type="button"
              onClick={() => onSuggestionClick(item.question)}
              className="group flex min-w-0 flex-col rounded-xl border border-gray-800 bg-gray-900 p-4 text-left transition duration-200 hover:border-indigo-500/50 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 active:scale-[0.98]"
            >
              {/* Card Header */}
              <div className="flex w-full items-center justify-between">

                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10">
                  <Icon
                    size={19}
                    className="text-indigo-400"
                  />
                </div>

                <ArrowUpRight
                  size={16}
                  className="text-gray-600 transition group-hover:text-indigo-400"
                />

              </div>

              {/* Card Content */}
              <h3 className="mt-4 text-sm font-medium text-gray-200">
                {item.title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-gray-500">
                {item.question}
              </p>

            </button>
          );
        })}

      </div>

      {/* Footer Note */}
      <p className="mt-6 text-xs text-gray-600">
        Select a suggestion or type your own question below.
      </p>

    </div>
  );
}

export default ChatWelcome;
