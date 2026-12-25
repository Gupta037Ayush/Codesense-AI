
import { ChevronDown } from "lucide-react";

function LanguageSelector({ language, setLanguage }) {
  const languages = [
    { label: "JavaScript", value: "javascript" },
    { label: "Python", value: "python" },
    { label: "Java", value: "java" },
    { label: "C++", value: "cpp" },
    { label: "TypeScript", value: "typescript" },
    { label: "HTML", value: "html" },
    { label: "CSS", value: "css" },
    { label: "JSON", value: "json" },
  ];

  return (
    <div className="relative w-full min-w-0 sm:w-auto">

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        aria-label="Select programming language"
        className="w-full appearance-none rounded-lg border border-gray-700 bg-gray-800 py-2 pl-3 pr-9 text-sm text-gray-200 outline-none transition hover:border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 sm:w-auto sm:min-w-36 sm:pl-4 sm:pr-10"
      >
        {languages.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
      />

    </div>
  );
}

export default LanguageSelector;
