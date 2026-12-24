import { execFileSync, spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAYCAST_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RAY_BIN = path.join(RAYCAST_DIR, "node_modules", ".bin", "ray");

function detectError(output) {
  if (output.includes("Raycast is not running") || output.includes("cannot notify Raycast")) {
    return "Raycast is not running or could not be notified.";
  }

  if (output.includes("build failed")) {
    return "ray develop failed to build the extension.";
  }

  return;
}

function registerViaDevelop() {
  return new Promise((resolve, reject) => {
    const child = spawn(RAY_BIN, ["develop", "--non-interactive", "--exit-on-error"], {
      cwd: RAYCAST_DIR,
      stdio: ["ignore", "pipe", "pipe"],
    });
    const chunks = [];
    const state = {
      errorMessage: undefined,
      hasSentSigint: false,
      isStopping: false,
      stopTimer: undefined,
    };

    const cleanup = () => {
      clearTimeout(timeout);
      clearTimeout(state.stopTimer);
    };

    const stop = (delayMs) => {
      if (state.isStopping) {
        return;
      }

      state.isStopping = true;
      state.stopTimer = setTimeout(() => {
        state.hasSentSigint = true;
        child.kill("SIGINT");
      }, delayMs);
    };

    const timeout = setTimeout(() => {
      state.errorMessage = "Timed out waiting for Raycast to register the extension.";
      child.kill("SIGKILL");
    }, 30_000);

    const onData = (stream, chunk) => {
      const text = chunk.toString();
      stream.write(text);
      chunks.push(text);

      const output = chunks.join("");
      const detectedError = detectError(output);

      if (detectedError) {
        state.errorMessage = detectedError;
        stop(0);

        return;
      }

      if (output.includes("built extension successfully")) {
        stop(1500);
      }
    };

    child.stdout.on("data", (chunk) => {
      onData(process.stdout, chunk);
    });
    child.stderr.on("data", (chunk) => {
      onData(process.stderr, chunk);
    });
    child.on("error", (error) => {
      cleanup();
      reject(error);
    });
    child.on("close", (code) => {
      cleanup();

      if (state.errorMessage) {
        reject(new Error(state.errorMessage));

        return;
      }

      if (state.hasSentSigint) {
        resolve();

        return;
      }

      reject(new Error(`ray develop exited unexpectedly with code ${String(code)}`));
    });
  });
}

if (process.platform === "darwin") {
  await registerViaDevelop();
  execFileSync(RAY_BIN, ["build", "--non-interactive", "--exit-on-error", "-e", "dist"], {
    cwd: RAYCAST_DIR,
    stdio: "inherit",
  });
} else {
  process.stderr.write("Raycast extension registration is only supported on macOS.\n");
  process.exitCode = 1;
}
