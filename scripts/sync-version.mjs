import fs from "node:fs";

const version = fs.readFileSync(".version", "utf-8").trim();

const packageJson = JSON.parse(fs.readFileSync("package.json", "utf-8"));

packageJson.version = version;

fs.writeFileSync("package.json", JSON.stringify(packageJson, null, 2) + "\n");
