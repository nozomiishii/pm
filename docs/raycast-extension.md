---
tags:
  - raycast
  - macos
aliases:
  - Raycast Extension
  - raycast:register
  - grok-build --classic
---

# Raycast 拡張機能

`projects.json` のうち `enabled: true` のプロジェクトを Raycast から検索し、`grok-build --classic` で開くローカル拡張機能。

```text
pnpm raycast:register
  → ray develop で Raycast へ拡張を自動登録し終了
  → ray build -e dist で ~/.config/raycast/extensions/pm へ本番バンドルを配置
```

## 登録と更新（macOS）

Raycast を起動した状態で実行する。

```sh
pnpm install
pnpm raycast:register
```

ローカル拡張は `.rayconfig`（`Import Settings & Data`）に含まれないため、新しい Mac では上記を 1 回実行する。

## 設定項目

| 設定名 | 既定値 | 用途 |
| --- | --- | --- |
| Projects File | `projectManager.projectsLocation`（VS Code `settings.json`）または既定パス | `projects.json` のパスまたは親ディレクトリ（`~` 対応）。未指定時は VS Code 設定を自動で参照する |

## 設計判断

- CLI 経由で起動する: macOS のアプリ起動では `--classic` を渡せないため、`execFile` で `grok-build --classic <path>` を直接実行する。
- 先頭絵文字を `icon` へ分離する: `List.Item` に `fileIcon` を付けると絵文字の左にブランクアイコンが重複するため、`Intl.Segmenter` で先頭絵文字だけを切り出して `icon` に渡す。

## 参考資料

- [Raycast Developers 公式ドキュメント](https://developers.raycast.com)
- [Import & Export (Raycast Manual)](https://manual.raycast.com/import-export)
