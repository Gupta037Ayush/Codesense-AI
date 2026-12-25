
import { chunkCode } from "./src/services/codeChunkService.js";

const sampleCode = Array.from(
  { length: 200 },
  (_, index) => `console.log("Line ${index + 1}");`
).join("\n");

const chunks = chunkCode(sampleCode);

console.log("Total chunks:", chunks.length);

chunks.forEach((chunk, index) => {
  console.log(`Chunk ${index + 1}:`);
  console.log("Start line:", chunk.startLine);
  console.log("End line:", chunk.endLine);
  console.log("Total lines:", chunk.content.split("\n").length);
});
