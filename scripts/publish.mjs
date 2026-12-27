import { execFileSync } from "node:child_process";
import fs from "node:fs";

const version = fs.readFileSync(".version", "utf-8").trim();
const tag = `v${version}`;

function git(args) {
  execFileSync("git", args, {
    stdio: "inherit",
    env: {
      ...process.env,
      GIT_CONFIG_COUNT: "1",
      GIT_CONFIG_KEY_0: "http.version",
      GIT_CONFIG_VALUE_0: "HTTP/1.1",
    },
  });
}

function gitOutput(args) {
  return execFileSync("git", args, {
    encoding: "utf-8",
  }).trim();
}

// 현재 브랜치 확인
const branch = gitOutput(["branch", "--show-current"]);

if (!branch) {
  throw new Error("현재 브랜치를 확인할 수 없습니다.");
}

// 태그 중복 검사
try {
  gitOutput(["rev-parse", "--verify", `refs/tags/${tag}`]);
  throw new Error(`이미 존재하는 태그입니다: ${tag}`);
} catch (error) {
  if (error.message.includes("이미 존재하는 태그")) throw error;
}

// 커밋 및 태그 생성
git(["add", "-A"]);
git(["commit", "-m", `Release ${tag}`]);
git(["tag", tag]);

// GitHub Push
git(["push", "origin", branch]);
git(["push", "origin", tag]);

console.log(`Published: ${tag}`);
