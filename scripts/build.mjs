// Copies the site into dist. %BASE% in the HTML becomes the base path, such as / or /beaver-creek/.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
const arg = process.argv.find((a) => a.startsWith("--base="));
const base = arg ? arg.slice(7) : "/";
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });
cpSync("src/js", "dist/assets/js", { recursive: true });
for (const page of ["index.html", "404.html"]) {
  writeFileSync(`dist/${page}`, readFileSync(`src/${page}`, "utf8").replaceAll("%BASE%", base));
}
