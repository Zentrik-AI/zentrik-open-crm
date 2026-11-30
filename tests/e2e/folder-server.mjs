// Starts the app on a fresh demo workspace folder for the "folder" e2e project.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { serveUi } from "../../cli/server.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const port = process.argv[2] ?? "5178";
export const workspaceDir = path.join(root, "test-results", "folder-workspace");

fs.rmSync(workspaceDir, { recursive: true, force: true });
execFileSync(process.execPath, [path.join(root, "bin", "open-crm.js"), "init", workspaceDir, "--demo", "--name", "Folder workspace"], { stdio: "inherit" });

// Exercise the shipped folder server, not a second Vite process for the same
// project (which Vite 8.4 correctly refuses while the browser edition runs).
await serveUi(workspaceDir, { port: Number(port), open: false });
