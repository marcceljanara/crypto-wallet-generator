import fs from "fs-extra";

export function saveToFile(filename: string, data: string | object) {
  const content = typeof data === "string" ? data : JSON.stringify(data, null, 2);
  fs.writeFileSync(filename, content);
  console.log(`✅ Saved to ${filename}`);
}
