import qdrantClient from "../config/qdrant.js";
import { generateEmbedding } from "./embeddingService.js";

const COLLECTION_NAME =
  process.env.QDRANT_COLLECTION || "codesense_code_chunks";

export const retrieveRelevantChunks = async ({
  query,
  userId,
  projectId,
  limit = 5,
}) => {
  if (!query || !query.trim()) {
    throw new Error("Search query cannot be empty.");
  }

  if (!userId || !projectId) {
    throw new Error("User ID and Project ID are required.");
  }

  const queryEmbedding = await generateEmbedding(query, "CODE_RETRIEVAL_QUERY");

  const response = await qdrantClient.query(COLLECTION_NAME, {
    query: queryEmbedding,
    limit,
    with_payload: true,
    filter: {
      must: [
        {
          key: "userId",
          match: { value: userId.toString() },
        },
        {
          key: "projectId",
          match: { value: projectId.toString() },
        },
      ],
    },
  });

  const results = response.points || [];
  
  return results.map((result) => ({
    score: result.score,
    fileId: result.payload.fileId,
    fileName: result.payload.fileName,
    language: result.payload.language,
    content: result.payload.content,
    startLine: result.payload.startLine,
    endLine: result.payload.endLine,
  }));
};
