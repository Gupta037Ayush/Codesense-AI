
import dotenv from "dotenv";
dotenv.config();

const testRAG = async () => {
  try {
    const { generateRAGResponse } = await import(
      "./src/services/ragService.js"
    );

    console.log("Sending question to CodeSense AI...");

    const result = await generateRAGResponse({
      question: "Explain how the add function works.",
      userId: "507f191e810c19729de860eb",
      projectId: "507f191e810c19729de860ea",
    });

    console.log("\nRAG response generated successfully!");
    console.log("\nAnswer:\n", result.answer);
    console.log("\nSources:\n", result.sources);
  } catch (error) {
    console.error("RAG test failed:", error.message);
  }
};

testRAG();
