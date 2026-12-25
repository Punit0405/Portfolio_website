import { spawnSync } from "node:child_process";

/** Runs a command in the project folder and stops the script if it fails. */
export function run(command, { allowFailure = false, quiet = false } = {}) {
  const { status } = spawnSync(command, { shell: true, stdio: quiet ? "ignore" : "inherit" });
  if (status !== 0 && !allowFailure) process.exit(status ?? 1);
  return status === 0;
}
