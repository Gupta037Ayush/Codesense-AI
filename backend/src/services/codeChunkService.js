
const CHUNK_SIZE = 80;
const CHUNK_OVERLAP = 10;

export const chunkCode = (code) => {
  if (typeof code !== "string" || !code.trim()) {
    throw new Error("Code cannot be empty.");
  }

  const lines = code.split(/\r?\n/);
  const chunks = [];

  let start = 0;

  while (start < lines.length) {
    const end = Math.min(start + CHUNK_SIZE, lines.length);

    const chunkContent = lines.slice(start, end).join("\n");

    chunks.push({
      content: chunkContent,
      startLine: start + 1,
      endLine: end,
    });

    if (end === lines.length) break;

    start += CHUNK_SIZE - CHUNK_OVERLAP;
  }

  return chunks;
};

export const createCodeChunks = ({
  code,
  fileId,
  fileName,
  language,
  projectId,
  userId,
}) => {
  const chunks = chunkCode(code);

  return chunks.map((chunk, index) => ({
    ...chunk,
    chunkIndex: index,
    fileId: fileId.toString(),
    fileName,
    language,
    projectId: projectId.toString(),
    userId: userId.toString(),
  }));
};
