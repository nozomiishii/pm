# Repository Guidelines

`apps/cli/src/pm.zsh` がバイナリ出力をうけて現在のシェルで `cd` する（バイナリ単体では親シェルを移動できないため）。

## セットアップ

```sh
mise run setup
```

## デモ（VHS）

VHS はシェル起動時にプロンプト（PS1/PROMPT）をハードコードで上書きする。Dockerfile や `Env` では変更できず、`Hide` + `clear` が唯一の回避策。参照: [vhs#419](https://github.com/charmbracelet/vhs/issues/419), [vhs#130](https://github.com/charmbracelet/vhs/issues/130)。GIF 再生成は `bun run demo:all`。

## install.sh

- XDG Base Directory に準拠する。フォールバックは常に書く: `${XDG_CONFIG_HOME:-$HOME/.config}`。
- `.zshrc` への重複追記防止は `source` 行をマーカーにする（コメントはユーザーに削除されうる）。

## README

CLI のオプション・サブコマンドを変えたら `README.ja.md` と `README.md` の `pm --help` ブロックを更新し、`bun run demo:all` で GIF を再生成する。
