
import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

const testGemini = async () => {
  try {
    console.log("Checking Gemini configuration...");

    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Gemini API key is missing.");
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,

    });

    console.log("Sending test request to Gemini...");

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: "Reply with exactly: Gemini connection successful.",
      config: {
        maxOutputTokens: 100,
        temperature: 0.2,
      },
    });

    console.log("Gemini response:", response.text);
  } catch (error) {
    console.error("Gemini Test Failed:");
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    console.error("Error status:", error.status);
  }
};

testGemini();
