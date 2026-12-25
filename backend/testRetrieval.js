
import dotenv from "dotenv";
dotenv.config();

const testRetrieval = async () => {
  try {
    const { retrieveRelevantChunks } = await import(
      "./src/services/retrievalService.js"
    );

    const results = await retrieveRelevantChunks({
      query: "How does the add function work?",
      userId: "507f191e810c19729de860eb",
      projectId: "507f191e810c19729de860ea",
      limit: 5,
    });

    console.log("Retrieval successful!");
    console.log("Results found:", results.length);

    results.forEach((result, index) => {
      console.log(`\nResult ${index + 1}`);
      console.log("File:", result.fileName);
      console.log("Lines:", result.startLine, "-", result.endLine);
      console.log("Similarity:", result.score);
      console.log("Code:\n", result.content);
    });
  } catch (error) {
        console.error("Retrieval failed:", error);
        console.error("Status:", error.status);
        console.error("Response:", error.data);
  }
};

testRetrieval();
