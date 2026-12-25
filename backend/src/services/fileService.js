
import path from "path";

const languageMap = {
  js: "javascript",
  jsx: "javascript",
  ts: "typescript",
  tsx: "typescript",
  py: "python",
  java: "java",
  cpp: "cpp",
  h: "cpp",
  html: "html",
  css: "css",
  json: "json",
  md: "markdown",
  txt: "plaintext",
};

export const getFileExtension = (filename) => {
  return path.extname(filename).slice(1).toLowerCase();
};

export const getLanguageFromExtension = (extension) => {
  return languageMap[extension] || "plaintext";
};

export const SUPPORTED_EXTENSIONS = Object.keys(languageMap);

export const MAX_FILE_SIZE = 2 * 1024 * 1024;
