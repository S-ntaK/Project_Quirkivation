import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Get __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Correctly read the JSON file
const quotesData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../database/quirtyvation.json"), "utf-8")
);

export function fetchRandomQuotes(count = 1) {
  const values = [...Object.values(quotesData)];
  const result = [];

  while (result.length < count && values.length > 0) {
    const index = Math.floor(Math.random() * values.length);
    result.push(values.splice(index, 1)[0]["quote"]);
  }

  return result;
}