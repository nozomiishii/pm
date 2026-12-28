---
tags:
  - npm
  - ci
aliases:
  - npm 配布
  - npm publish
---

# npm 配布フロー

`@nozomiishii/pm` は npm パッケージとしても配布している。Trusted Publishing（OIDC）の仕組みや初回パッケージ枠の作成・npmjs.com 側の共通手順は [ライブラリ公開（brain）](https://github.com/nozomiishii/brain/blob/main/brain/main/%E3%83%A9%E3%82%A4%E3%83%96%E3%83%A9%E3%83%AA%E5%85%AC%E9%96%8B.md) に合わせて運用し、ここには本リポジトリ固有の設定だけをまとめる。

```sh
npm install -g @nozomiishii/pm
# or
npx @nozomiishii/pm
```

## ビルド

`apps/cli/package.json` の `prepublishOnly` に記述しており、publish 時に自動実行される。

```sh
pnpm -F @nozomiishii/pm build
```

- TypeScript を単一の Node.js 互換 JS にバンドルする
- `.ascii`・`.zsh` のテキスト import も tsdown がバンドル時にインライン化するため、Node.js で動作する
- ソースにシバンはなく、tsdown の `lib` ビルドが `#!/usr/bin/env node` を先頭に付与する

## Trusted Publishers の設定値

[npmjs.com のアクセス設定](https://www.npmjs.com/package/@nozomiishii/pm/access) に登録する本リポジトリ固有の値は次の通り。

| 項目 | 値 |
| --- | --- |
| Organization or user | `nozomiishii` |
| Repository | `pm` |
| Workflow filename | `release.yaml` |

## CI ワークフロー（release.yaml）

```text
release-please → リリース作成 → npm-publish ジョブ実行 → pnpm --dir apps/cli publish --no-git-checks
```

- pnpm の OIDC は `ACTIONS_ID_TOKEN_REQUEST_*` のみ参照するため、`.npmrc` は用意しない
- `publishConfig`（`access: "public"`・`provenance: true`）は `apps/cli/package.json` に記述し、CI の publish コマンドで `--access` や `--provenance` を重複指定しない
