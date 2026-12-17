// src/lib/i18n-loader.ts
import fs from "fs";
import path from "path";

/**
 * Load i18n messages (server-side only)
 */
export async function loadMessages(locale: string) {
  const dir = path.join(process.cwd(), "src", "i18n", "messages", locale);
  const messages: Record<string, Record<string, string>> = {};

  if (!fs.existsSync(dir)) return {};

  fs.readdirSync(dir).forEach((file) => {
    const key = file.replace(".json", "");
    const filePath = path.join(dir, file);
    const raw = fs.readFileSync(filePath, "utf8");
    messages[key] = JSON.parse(raw || "{}");
  });

  return messages;
}
