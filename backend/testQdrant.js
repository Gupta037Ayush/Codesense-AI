
import dotenv from "dotenv";
dotenv.config();

const testQdrant = async () => {
  try {
    const { default: qdrantClient } = await import(
      "./src/config/qdrant.js"
    );

    const response = await qdrantClient.getCollections();

    console.log("Qdrant connection successful!");
    console.log("Collections:", response.collections);
  } catch (error) {
    console.error("Qdrant connection failed:", error.message);
  }
};

testQdrant();
