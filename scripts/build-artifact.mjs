// 앱 전체를 하나의 HTML 파일(dist-artifact/index.html)로 묶는 데모 빌드.
// 사용법: npm run build:demo
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const out = resolve(root, "dist-artifact");
mkdirSync(out, { recursive: true });

const js = await build({
  entryPoints: [resolve(root, "src/artifact/entry.tsx")],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  target: "es2020",
  jsx: "automatic",
  alias: { "@": resolve(root, "src") },
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "error",
});

execFileSync(
  "npx",
  ["@tailwindcss/cli", "-i", "src/app/globals.css", "-o", "dist-artifact/app.css", "--minify"],
  { cwd: root, stdio: "inherit" },
);
const css = readFileSync(resolve(out, "app.css"), "utf8");
const script = js.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

const html = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>GripFit 그립핏</title>
<meta name="claude:search" content="GripFit is a dark esports-lab web app that diagnoses which gaming mouse fits your hand. You pick a grip style, measure hand length and width on a palm diagram, choose discomforts, games, aim style and budget, then get ranked mouse matches, add up to three free mock-up shells to a trial kit, fill a shipping form and rate the mock-ups. It resembles a product quiz and recommendation funnel." />
<meta name="theme-color" content="#0B0D12" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${script}</script>
</body>
</html>
`;
writeFileSync(resolve(out, "index.html"), html);
console.log(`dist-artifact/index.html ${(html.length / 1024).toFixed(0)} KB`);
