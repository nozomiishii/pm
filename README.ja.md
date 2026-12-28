# pm - VS Code Project Manager CLI

[English](./README.md) | 日本語

<br>
<div align="center">
  <img src="demo/logo.gif" alt="logo" width="480" />
</div>
<br>

[VS Code Project Manager](https://marketplace.visualstudio.com/items?itemName=alefragnani.project-manager) をターミナルでも使いたい！

`pm`コマンドだったらVS Code Project Managerに登録されたプロジェクトへ移動できます。

## Prerequisites

`pm`はインタラクティブなプロジェクト選択に[fzf](https://github.com/junegunn/fzf) を使用します。pm をセットアップする前にインストールしてください。

```sh
# macOS
brew install fzf

# Debian / Ubuntu
sudo apt install fzf

# Fedora
sudo dnf install fzf

# Arch Linux
sudo pacman -S fzf
```

## Install

### macOS/Linux (推奨)

```sh
curl -fsSL https://raw.githubusercontent.com/nozomiishii/pm/main/install.sh | bash
```

`pm` のバイナリが `${XDG_BIN_HOME:-$HOME/.local/bin}/pm` にダウンロードされ、シェルラッパーが `${XDG_CONFIG_HOME:-$HOME/.config}/pm/pm.zsh` に配置されます。`.zshrc` への設定も自動で追加されます。

ターミナルを再起動するか、`source ~/.zshrc` を実行すると `pm` が使えるようになります。

### mise

```sh
mise use -g github:nozomiishii/pm
```

`~/.zshrc` の `mise activate zsh` と `compinit` の後に次を追加してください。

```sh
eval "$(pm init zsh)"
```

### npm

```sh
npm install -g @nozomiishii/pm
```

`~/.zshrc` の `compinit` の後に次を追加してください。

```sh
eval "$(pm init zsh)"
```

## Uninstall

```sh
pm uninstall
```

`install.sh` で導入したバイナリ・設定ファイル・`.zshrc` への追記を削除します。`mise` や `npm` で導入した場合は各ツールでアンインストールし、`~/.zshrc` の `eval "$(pm init zsh)"` を削除してください。

## Usage

| コマンド | 説明 |
| --- | --- |
| `pm` | fzf ピッカーを開いて選択したプロジェクトへ移動する |
| `pm cd <name>` | プロジェクト名を指定して移動する |
| `pm ls` | プロジェクト名を一覧表示する |

すべてのコマンドとオプションは `pm --help` で確認できます。

### pm

fzf ピッカーを開いて、選択したプロジェクトへ移動します。

```sh
pm
```

![pm](demo/pm.gif)

### pm cd

プロジェクト名を指定して移動します。名前を省略すると fzf が開きます。

```sh
pm cd <name>
```

![pm cd](demo/pm-cd.gif)

### pm ls

プロジェクト名を一覧表示します。

```sh
pm ls
```

![pm ls](demo/pm-ls.gif)

## Configuration

インストーラーが `.zshrc` を自動で設定しますが、手動でセットアップする場合は以下を追加してください。

```sh
# (任意) projects.json のパスを指定。省略すると VS Code Project Manager のデフォルトパスを使用
export PM_CONFIG="$HOME/path/to/projects.json"

# 必須設定
export PATH="${XDG_BIN_HOME:-$HOME/.local/bin}:$PATH"
source "${XDG_CONFIG_HOME:-$HOME/.config}/pm/pm.zsh"
```

### PM_CONFIG

pm は `projects.json` ファイルからプロジェクト情報を読み込みます。`PM_CONFIG` を省略した場合は [VS Code Project Manager](https://marketplace.visualstudio.com/items?itemName=alefragnani.project-manager) のデフォルトパスを参照します。

| OS      | デフォルトパス                                                                                    |
| ------- | ------------------------------------------------------------------------------------------------- |
| macOS   | `~/Library/Application Support/Code/User/globalStorage/alefragnani.project-manager/projects.json` |
| Linux   | `~/.config/Code/User/globalStorage/alefragnani.project-manager/projects.json`                     |
| Windows | `%APPDATA%/Code/User/globalStorage/alefragnani.project-manager/projects.json`                     |

`--config` フラグで一時的にパスを指定することもできます。

```sh
pm --config ./projects.json ls
```

### シェルラッパー（`pm init zsh` / `pm.zsh`）

`pm` バイナリは別プロセスで実行されるため、バイナリ内で `cd` しても呼び出し元のシェルのディレクトリは変わりません。`eval "$(pm init zsh)"` または `source "${XDG_CONFIG_HOME:-$HOME/.config}/pm/pm.zsh"` で読み込まれるシェル関数が、バイナリの出力がディレクトリだった場合に現在のシェルで `cd` を実行します。

```sh
# pm.zsh がやっていること (簡略版)
pm() {
  local output
  output="$(command pm "$@")"       # バイナリを実行
  [[ -d "$output" ]] && cd "$output"  # 出力がディレクトリなら cd
}
```

この仕組みにより、プロジェクト名のタブ補完もサポートしています。

## Tips

### Raycast 拡張機能（macOS）

`projects.json` からプロジェクトを検索し `grok-build --classic` で開くローカル拡張を同梱しており、導入手順と設定は [apps/raycast/README.md](apps/raycast/README.md) を参照してください。

### Ghostty のキーバインドで一発起動

[Ghostty](https://ghostty.org) を使っている場合、設定ファイルに次の行を追加するとキーバインド一発で `pm` を起動できます。

```ini
keybind = super+alt+j=text:pm\n
```

`super+alt+j` を押すと現在のターミナルへ `pm` + Enter が送信され、fzf ピッカーが即座に開きます。

設定ファイルのパスは OS によって異なるので、[Ghostty 公式ドキュメントの Configuration](https://ghostty.org/docs/config) を参照してください。

## 謝辞

pm は以下のプロジェクトから大きな影響を受けています。僕の生産性を上げてくれて本当にありがとうございます

- [VS Code Project Manager](https://marketplace.visualstudio.com/items?itemName=alefragnani.project-manager)
  - `projects.json` ベースのプロジェクト切り替えを切り開いた拡張機能です。最高で最高です。
- [Raycast VSCode Project Manager](https://www.raycast.com/MarkusLanger/vscode-project-manager)
  - Raycast から VS Code Project Manager が使えます。アメージングです。

## License

[MIT](LICENSE)
