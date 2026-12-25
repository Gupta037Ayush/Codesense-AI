
import dotenv from "dotenv";
dotenv.config();

const testInitQdrant = async () => {
  try {
    const { default: initializeQdrant } = await import(
      "./src/config/initQdrant.js"
    );

    await initializeQdrant();

    console.log("Qdrant initialization test successful!");
  } catch (error) {
    console.error("Test failed:", error.message);
  }
};

testInitQdrant();
