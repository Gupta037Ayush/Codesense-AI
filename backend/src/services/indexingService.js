import crypto from "crypto";

import qdrantClient from "../config/qdrant.js";
import { chunkCode } from "./codeChunkService.js";
import { generateEmbedding } from "./embeddingService.js";

const COLLECTION_NAME =
  process.env.QDRANT_COLLECTION || "codesense_code_chunks";

export const indexFile = async ({
  code,
  fileId,
  fileName,
  language,
  projectId,
  userId,
}) => {
  if (!code || !code.trim()) {
    throw new Error("Cannot index an empty file.");
  }

  const chunks = chunkCode(code);

  const points = [];

  for (const chunk of chunks) {
    const embedding = await generateEmbedding(
      chunk.content,
      "RETRIEVAL_DOCUMENT",
    );

    points.push({
      id: crypto.randomUUID(),
      vector: embedding,
      payload: {
        userId: userId.toString(),
        projectId: projectId.toString(),
        fileId: fileId.toString(),
        fileName,
        language,
        content: chunk.content,
        startLine: chunk.startLine,
        endLine: chunk.endLine,
        chunkIndex: points.length,
      },
    });
  }

  await qdrantClient.upsert(COLLECTION_NAME, {
    wait: true,
    points,
  });

  return {
    fileId: fileId.toString(),
    totalChunks: points.length,
    status: "completed",
  };
};

export const deleteFileChunks = async ({ fileId, projectId, userId }) => {
  await qdrantClient.delete(COLLECTION_NAME, {
    wait: true,
    filter: {
      must: [
        {
          key: "fileId",
          match: { value: fileId.toString() },
        },
        {
          key: "projectId",
          match: { value: projectId.toString() },
        },
        {
          key: "userId",
          match: { value: userId.toString() },
        },
      ],
    },
  });

  return {
    success: true,
    message: "File vectors deleted successfully.",
  };
};
