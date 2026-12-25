import qdrantClient from "./qdrant.js";
import { EMBEDDING_DIMENSIONS } from "../services/embeddingService.js";

const COLLECTION_NAME =
  process.env.QDRANT_COLLECTION || "codesense_code_chunks";

const initializeQdrant = async () => {
  try {
    const collections = await qdrantClient.getCollections();

    const collectionExists = collections.collections.some(
      (collection) => collection.name === COLLECTION_NAME,
    );

    if (!collectionExists) {
      await qdrantClient.createCollection(COLLECTION_NAME, {
        vectors: {
          size: EMBEDDING_DIMENSIONS,
          distance: "Cosine",
        },
      });

      console.log(`Qdrant collection created: ${COLLECTION_NAME}`);
    } else {
      console.log(`Qdrant collection already exists: ${COLLECTION_NAME}`);
    }

    // Create payload indexes for filtering.
    await qdrantClient.createPayloadIndex(COLLECTION_NAME, {
      field_name: "userId",
      field_schema: "keyword",
      wait: true,
    });

    await qdrantClient.createPayloadIndex(COLLECTION_NAME, {
      field_name: "projectId",
      field_schema: "keyword",
      wait: true,
    });

    await qdrantClient.createPayloadIndex(COLLECTION_NAME, {
      field_name: "fileId",
      field_schema: "keyword",
      wait: true,
    });

    console.log("Qdrant payload indexes verified.");
  } catch (error) {
    console.error("Qdrant initialization failed:", error.message);
    throw error;
  }
};

export default initializeQdrant;
