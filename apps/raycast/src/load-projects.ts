import { existsSync, readFileSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { z } from "zod";
import { splitEmojiTitle } from "./split-emoji-title.js";

const DEFAULT_PROJECTS_SUFFIX =
  "Library/Application Support/Code/User/globalStorage/alefragnani.project-manager/projects.json";
const VSCODE_SETTINGS_SUFFIX = "Library/Application Support/Code/User/settings.json";
// VS Code の settings.json はコメントや末尾カンマを含む JSONC のため、該当キーだけ抽出する
const PROJECTS_LOCATION_REGEX = /^\s*"projectManager\.projectsLocation"\s*:\s*("(?:\\.|[^"\\])*")/m;

const projectsFileSchema = z.array(z.unknown());
const enabledProjectSchema = z.object({
  enabled: z.literal(true),
  name: z.string(),
  rootPath: z.string(),
});

export interface ProjectItem {
  emoji: string | undefined;
  expandedPath: string;
  id: string;
  subtitle: string;
  title: string;
}

/**
projects.json を読み込み、enabled が true のプロジェクトだけを一覧表示用データへ変換する。
*/
export function loadProjects(configuredPath: string | undefined): {
  error?: string;
  projects: ProjectItem[];
} {
  const homeDir = os.homedir();

  try {
    const filePath = resolveProjectsFilePath(configuredPath, homeDir);
    const rawJson: unknown = JSON.parse(readFileSync(filePath, "utf-8"));
    const entries = projectsFileSchema.safeParse(rawJson);

    if (!entries.success) {
      return { error: "projects.json must contain a JSON array", projects: [] };
    }

    const projects = entries.data.flatMap((entry, index): ProjectItem[] => {
      const parsed = enabledProjectSchema.safeParse(entry);

      if (!parsed.success) {
        return [];
      }

      const expandedPath = expandHome(parsed.data.rootPath.trim(), homeDir);
      const { emoji, title } = splitEmojiTitle(parsed.data.name);

      return [
        {
          emoji,
          expandedPath,
          id: `${expandedPath}::${String(index)}`,
          subtitle: formatSubtitle(expandedPath, homeDir),
          title,
        },
      ];
    });

    return { projects };
  } catch (error: unknown) {
    return {
      error: error instanceof Error ? error.message : String(error),
      projects: [],
    };
  }
}

/**
先頭の `~` をホームディレクトリの絶対パスへ展開する。
*/
function expandHome(inputPath: string, homeDir: string): string {
  if (inputPath === "~") {
    return homeDir;
  }

  return inputPath.startsWith("~/") ? path.join(homeDir, inputPath.slice(2)) : inputPath;
}

/**
一覧のサブタイトル用に親ディレクトリを取得し、ホーム配下は `~` 表記へ縮める。
*/
function formatSubtitle(expandedPath: string, homeDir: string): string {
  const parentDir = path.dirname(expandedPath);

  if (parentDir === homeDir) {
    return "~";
  }

  return parentDir.startsWith(`${homeDir}/`) ? `~${parentDir.slice(homeDir.length)}` : parentDir;
}

/**
VS Code の settings.json から projectManager.projectsLocation の値を読み取る。
*/
function readVscodeProjectsLocation(homeDir: string): string | undefined {
  const settingsPath = path.join(homeDir, VSCODE_SETTINGS_SUFFIX);

  if (!existsSync(settingsPath)) {
    return;
  }

  const rawValue = PROJECTS_LOCATION_REGEX.exec(readFileSync(settingsPath, "utf-8"))?.[1];

  if (!rawValue) {
    return;
  }

  const parsed = z.string().safeParse(JSON.parse(rawValue));

  return parsed.success ? parsed.data.trim() : undefined;
}

/**
参照する projects.json のパスを次の優先順位で決定する。
1. Raycast 拡張の設定（Projects File）
2. 環境変数 PM_CONFIG
3. VS Code の projectManager.projectsLocation
4. Project Manager 拡張の既定パス
ディレクトリが指定された場合は配下の projects.json を補う。
*/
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
