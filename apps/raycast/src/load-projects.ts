import { existsSync, readFileSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { splitEmojiTitle } from "./split-emoji-title.js";

const DEFAULT_PROJECTS_SUFFIX =
  "Library/Application Support/Code/User/globalStorage/alefragnani.project-manager/projects.json";
const VSCODE_SETTINGS_SUFFIX = "Library/Application Support/Code/User/settings.json";
const PROJECTS_LOCATION_REGEX = /^\s*"projectManager\.projectsLocation"\s*:\s*("(?:\\.|[^"\\])*")/m;

export interface ProjectItem {
  emoji: string | undefined;
  expandedPath: string;
  id: string;
  subtitle: string;
  title: string;
}

interface RawProject {
  enabled?: boolean;
  name?: string;
  rootPath?: string;
}

export function loadProjects(configuredPath: string | undefined): {
  error?: string;
  projects: ProjectItem[];
} {
  const homeDir = os.homedir();

  try {
    const filePath = resolveProjectsFilePath(configuredPath, homeDir);
    const rawList: unknown = JSON.parse(readFileSync(filePath, "utf-8"));

    if (!Array.isArray(rawList)) {
      return { error: "projects.json must contain a JSON array", projects: [] };
    }

    const projects = rawList
      .filter(
        (item): item is RawProject & Required<Pick<RawProject, "name" | "rootPath">> =>
          typeof item === "object" &&
          item !== null &&
          (item as RawProject).enabled === true &&
          typeof (item as RawProject).name === "string" &&
          typeof (item as RawProject).rootPath === "string",
      )
      .map((item, index) => {
        const expandedPath = expandHome(item.rootPath.trim(), homeDir);
        const { emoji, title } = splitEmojiTitle(item.name);

        return {
          emoji,
          expandedPath,
          id: `${expandedPath}::${String(index)}`,
          subtitle: formatSubtitle(expandedPath, homeDir),
          title,
        };
      });

    return { projects };
  } catch (error: unknown) {
    return {
      error: error instanceof Error ? error.message : String(error),
      projects: [],
    };
  }
}

function expandHome(inputPath: string, homeDir: string): string {
  if (inputPath === "~") {
    return homeDir;
  }

  return inputPath.startsWith("~/") ? path.join(homeDir, inputPath.slice(2)) : inputPath;
}

function formatSubtitle(expandedPath: string, homeDir: string): string {
  const parentDir = path.dirname(expandedPath);

  if (parentDir === homeDir) {
    return "~";
  }

  return parentDir.startsWith(`${homeDir}/`) ? `~${parentDir.slice(homeDir.length)}` : parentDir;
}

function readVscodeProjectsLocation(homeDir: string): string | undefined {
  const settingsPath = path.join(homeDir, VSCODE_SETTINGS_SUFFIX);

  if (!existsSync(settingsPath)) {
    return;
  }

  const match = PROJECTS_LOCATION_REGEX.exec(readFileSync(settingsPath, "utf-8"));
  const rawValue = match?.[1];

  if (!rawValue) {
    return;
  }

  const parsed: unknown = JSON.parse(rawValue);

  return typeof parsed === "string" ? parsed.trim() : undefined;
}

function resolveProjectsFilePath(configuredPath: string | undefined, homeDir: string): string {
  const candidates = [
    configuredPath?.trim(),
    process.env.PM_CONFIG?.trim(),
    readVscodeProjectsLocation(homeDir),
  ];
  const rawPath = candidates.find((candidate) => Boolean(candidate && candidate.length > 0));
  const basePath = rawPath
    ? expandHome(rawPath, homeDir)
    : path.join(homeDir, DEFAULT_PROJECTS_SUFFIX);

  return existsSync(basePath) && statSync(basePath).isDirectory()
    ? path.join(basePath, "projects.json")
    : basePath;
}
