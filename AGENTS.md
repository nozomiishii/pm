# Repository Guidelines

バイナリ単体では親シェルのディレクトリを移動できないため、`apps/cli/src/pm.zsh` がバイナリ出力を受けて現在のシェルで `cd` する。

## セットアップ

```sh
mise run setup
```

## デモ（VHS）

VHS はシェル起動時にプロンプト（PS1/PROMPT）をハードコードで上書きする。Dockerfile や `Env` では変更できず、`Hide` + `clear` が唯一の回避策。参照: [vhs#419](https://github.com/charmbracelet/vhs/issues/419), [vhs#130](https://github.com/charmbracelet/vhs/issues/130)。GIF 再生成は `pnpm demo:all`。

## install.sh / uninstall.sh

- XDG Base Directory に準拠する。フォールバックは常に書く: `${XDG_BIN_HOME:-$HOME/.local/bin}`・`${XDG_CONFIG_HOME:-$HOME/.config}`。
- コメント行はユーザーに削除されうるため、`.zshrc` への重複追記防止は `source` 行をマーカーにする。

## README

- `README.md` と `README.ja.md` は同じ構成を保つ。
- `pm --help` の出力全文は README に転記しない。主要コマンドや振る舞いが変わったときだけ一覧とデモ GIF（`pnpm demo:all`）を更新する。
