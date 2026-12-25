
import dotenv from "dotenv";
dotenv.config();

const testEmbedding = async () => {
  try {
    const { generateEmbedding } = await import(
      "./src/services/embeddingService.js"
    );

    console.log("Generating test embedding...");

    const embedding = await generateEmbedding(
      "function add(a, b) { return a + b; }"
    );

    console.log("Embedding generated successfully!");
    console.log("Vector dimensions:", embedding.length);
    console.log("First five values:", embedding.slice(0, 5));
  } catch (error) {
    console.error("Embedding test failed:", error.message);
  }
};

testEmbedding();
