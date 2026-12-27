// @see https://eslint.org/
// @see https://github.com/nozomiishii/config
import { defineConfig, GLOB_SRC, node, react, reactHooks } from "@nozomiishii/config/eslint";

export default defineConfig([
  ...node({ typescript: { tsconfigRootDir: import.meta.dirname } }),
  {
    extends: [react(), reactHooks()],
    files: ["src/**/*.{ts,tsx}"],
  },

  // エラーの解決手順や、よくある対応パターンはこちらにまとめています:
  // [ESLint トラブルシューティング](https://github.com/nozomiishii/config/blob/main/docs/eslint-%E3%83%88%E3%83%A9%E3%83%96%E3%83%AB%E3%82%B7%E3%83%A5%E3%83%BC%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0.md)
  {
    files: [GLOB_SRC],
    ignores: ["**/env.ts", "**/env.*.ts"],
    name: "project/overrides",
    rules: {
      "n/no-process-env": ["error", { allowedVariables: ["HOME", "PATH", "PM_CONFIG"] }],
    },
  },
]);
