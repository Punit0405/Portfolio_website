// npm start: installs packages when needed, then runs the site at http://localhost:3000
import { existsSync } from "node:fs";
import { run } from "./run.mjs";

if (!existsSync("node_modules/next")) {
  console.log("First run: installing packages...");
  run("npm install");
}
run("npx next dev");
