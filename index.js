import fs from "fs";
import readline from "readline";
import dotenv from "dotenv";
import { CohereClient } from "cohere-ai";

dotenv.config();

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

async function getInput() {
  const arg = process.argv[2];

  if (arg === "") {
    throw new Error("No input provided. Empty string passed.");
  }

  if (!arg) {
    return new Promise((resolve, reject) => {
      let data = "";
      const rl = readline.createInterface({
        input: process.stdin,
        terminal: false,
      });

      rl.on("line", (line) => (data += line + "\n"));
      rl.on("close", () => {
        if (!data.trim()) {
          reject(new Error("No input provided. Pass text, file, or stdin."));
        } else {
          resolve(data.trim());
        }
      });

      setTimeout(() => rl.close(), 500);
    });
  }

  if (fs.existsSync(arg)) {
    return fs.readFileSync(arg, "utf-8");
  }

  if (arg.endsWith(".txt")) {
    throw new Error("File not found");
  }

  return arg;
}

function validateInput(text) {
  if (!text || text.trim().length === 0) {
    throw new Error("No input provided.");
  }

  if (text.length > 5000) {
    return text.slice(0, 5000);
  }

  return text;
}

function cleanJSON(text) {
  return text
    .replace(/```json|```/g, "")
    .replace(/^[^{]*/, "")
    .replace(/[^}]*$/, "")
    .trim();
}

function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function validateOutput(obj) {
  return (
    obj &&
    typeof obj.summary === "string" &&
    Array.isArray(obj.key_points) &&
    obj.key_points.length >= 3 &&
    typeof obj.sentiment === "string"
  );
}

async function callLLM(prompt) {
  const response = await cohere.chat({
    model: "command-nightly",
    message: prompt,
    temperature: 0.2,
  });

  return cleanJSON(response.text);
}

async function summarize(text) {
  const prompt = `
You are a strict JSON generator.

ONLY return valid JSON.

{
  "summary": "one sentence",
  "key_points": ["point1", "point2", "point3"],
  "sentiment": "positive | neutral | negative"
}

Text:
${text}
`;

  try {
    let content = await callLLM(prompt);
    let parsed = safeParse(content);

    // 🔥 Retry once if invalid
    if (!validateOutput(parsed)) {
      content = await callLLM(prompt);
      parsed = safeParse(content);
    }

    if (!validateOutput(parsed)) {
      throw new Error("Invalid structured output");
    }

    return parsed;
  } catch (err) {
    if (err.message.includes("401") || err.message.includes("api key")) {
      throw new Error("Invalid or missing API key");
    }
    throw new Error("LLM processing failed: " + err.message);
  }
}

function printOutput(result) {
  console.log("\n=== RESULT ===\n");

  console.log("Summary:");
  console.log(result.summary);

  console.log("\nKey Points:");
  result.key_points.slice(0, 3).forEach((p, i) => {
    console.log(`${i + 1}. ${p}`);
  });

  console.log("\nSentiment:");
  console.log(result.sentiment.toUpperCase());
}

(async () => {
  try {
    let text = await getInput();
    text = validateInput(text);

    const result = await summarize(text);
    printOutput(result);

  } catch (err) {
    console.error("\nError:", err.message);
  }
})();