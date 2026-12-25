
import dotenv from "dotenv";
dotenv.config();

const testIndexing = async () => {
  try {
    const { indexFile } = await import(
      "./src/services/indexingService.js"
    );

    const sampleCode = `
function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}
`;

    const result = await indexFile({
      code: sampleCode,
      fileId: "507f1f77bcf86cd799439011",
      fileName: "math.js",
      language: "JavaScript",
      projectId: "507f191e810c19729de860ea",
      userId: "507f191e810c19729de860eb",
    });

    console.log("Indexing successful!");
    console.log(result);
  } catch (error) {
    console.error("Indexing failed:", error.message);
  }
};

testIndexing();
