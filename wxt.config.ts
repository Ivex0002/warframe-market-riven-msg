import { defineConfig } from "wxt";
import { readFileSync } from "node:fs";

const version = readFileSync(".version", "utf-8").trim();

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  manifest: {
    name: "warframe-market-riven-msg",
    description: "Warframe Market Riven Message Helper",
    version,
  },
});
