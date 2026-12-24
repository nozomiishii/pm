import { closeMainWindow, showToast, Toast } from "@raycast/api";
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const EXTRA_BIN_DIRS = ["/opt/homebrew/bin", "/usr/local/bin"];

export async function openInGrokBuild(projectPath: string): Promise<void> {
  if (!existsSync(projectPath)) {
    await showToast({
      message: projectPath,
      style: Toast.Style.Failure,
      title: "Directory not found",
    });

    return;
  }

  const envPath = [...EXTRA_BIN_DIRS, ...(process.env.PATH?.split(path.delimiter) ?? [])]
    .filter(Boolean)
    .join(path.delimiter);

  try {
    await execFileAsync("/usr/bin/env", [
      `PATH=${envPath}`,
      "grok-build",
      "--classic",
      projectPath,
    ]);
    await closeMainWindow();
  } catch (error: unknown) {
    await showToast({
      message: error instanceof Error ? error.message : String(error),
      style: Toast.Style.Failure,
      title: "Failed to open in Grok Build",
    });
  }
}
