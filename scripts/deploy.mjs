// npm run deploy: checks the build locally, then publishes to Vercel production.
import { existsSync } from "node:fs";
import { run } from "./run.mjs";

const vercel = "npx --yes vercel@latest";

if (!existsSync("node_modules/next")) run("npm install");

console.log("\n1/3 Checking that the site builds...");
run("npm run build");

console.log("\n2/3 Checking your Vercel login...");
if (!run(`${vercel} whoami`, { allowFailure: true, quiet: true })) run(`${vercel} login`);

console.log("\n3/3 Deploying...");
run(`${vercel} deploy --prod`);
