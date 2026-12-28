# pm - VS Code Project Manager CLI

English | [日本語](./README.ja.md)

<br>
<div align="center">
  <img src="demo/logo.gif" alt="logo" width="480" />
</div>
<br>

I wanted to use [VS Code Project Manager](https://marketplace.visualstudio.com/items?itemName=alefragnani.project-manager) from the terminal too!

With the `pm` command, you can jump to any project registered in VS Code Project Manager.

## Prerequisites

`pm` uses [fzf](https://github.com/junegunn/fzf) for interactive project selection. Install it before setting up pm.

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

### macOS/Linux (recommended)

```sh
curl -fsSL https://raw.githubusercontent.com/nozomiishii/pm/main/install.sh | bash
```

The `pm` binary is downloaded to `${XDG_BIN_HOME:-$HOME/.local/bin}/pm`, and the shell wrapper is placed at `${XDG_CONFIG_HOME:-$HOME/.config}/pm/pm.zsh`. The `.zshrc` configuration is added automatically.

Restart your terminal or run `source ~/.zshrc` to start using pm.

### mise

```sh
mise use -g github:nozomiishii/pm
```

Add the following to your `~/.zshrc` after `mise activate zsh` and `compinit`:

```sh
eval "$(pm init zsh)"
```

### npm

```sh
npm install -g @nozomiishii/pm
```

Add the following to your `~/.zshrc` after `compinit`:

```sh
eval "$(pm init zsh)"
```

## Uninstall

```sh
pm uninstall
```

Removes the binary, config files, and `.zshrc` entries added by `install.sh`. If you installed via `mise` or `npm`, uninstall with that tool and remove `eval "$(pm init zsh)"` from `~/.zshrc`.

## Usage

| Command | Description |
| --- | --- |
| `pm` | Open the fzf picker and jump to a project |
| `pm cd <name>` | Jump to a project by name |
| `pm ls` | List project names |

Run `pm --help` for all commands and options.

### pm

Opens the fzf picker and jumps to the selected project.

```sh
pm
```

![pm](demo/pm.gif)

### pm cd

Jumps to a project by name. Falls back to fzf if no name is given.

```sh
pm cd <name>
```

![pm cd](demo/pm-cd.gif)

### pm ls

Lists all project names.

```sh
pm ls
```

![pm ls](demo/pm-ls.gif)

## Configuration

The installer configures `.zshrc` automatically. For manual setup, add the following:

```sh
# (Optional) Path to projects.json. Defaults to the VS Code Project Manager path
export PM_CONFIG="$HOME/path/to/projects.json"

# Required
export PATH="${XDG_BIN_HOME:-$HOME/.local/bin}:$PATH"
source "${XDG_CONFIG_HOME:-$HOME/.config}/pm/pm.zsh"
```

### PM_CONFIG

pm reads project data from a `projects.json` file. If `PM_CONFIG` is omitted, it defaults to the [VS Code Project Manager](https://marketplace.visualstudio.com/items?itemName=alefragnani.project-manager) config path.

| OS      | Default path                                                                                      |
| ------- | ------------------------------------------------------------------------------------------------- |
| macOS   | `~/Library/Application Support/Code/User/globalStorage/alefragnani.project-manager/projects.json` |
| Linux   | `~/.config/Code/User/globalStorage/alefragnani.project-manager/projects.json`                     |
| Windows | `%APPDATA%/Code/User/globalStorage/alefragnani.project-manager/projects.json`                     |

You can also override the path temporarily with the `--config` flag:

```sh
pm --config ./projects.json ls
```

### Shell wrapper (`pm init zsh` / `pm.zsh`)

The `pm` binary runs as a separate process, so `cd` inside the binary cannot change the calling shell's directory. The shell function loaded by `eval "$(pm init zsh)"` or `source "${XDG_CONFIG_HOME:-$HOME/.config}/pm/pm.zsh"` runs `cd` in the current shell when the binary outputs a directory path.

```sh
# What pm.zsh does (simplified)
pm() {
  local output
  output="$(command pm "$@")"       # Run the binary
  [[ -d "$output" ]] && cd "$output"  # cd if output is a directory
}
```

This mechanism also provides tab completion for project names.

## Tips

### Raycast extension (macOS)

A local Raycast extension to search `projects.json` and open projects with `grok-build --classic` is included; see [apps/raycast/README.md](apps/raycast/README.md) (Japanese) for setup and preferences.

### Launch with a Ghostty keybind

If you use [Ghostty](https://ghostty.org), add the following line to your config to launch `pm` with a single keybind.

```ini
keybind = super+alt+j=text:pm\n
```

Pressing `super+alt+j` sends `pm` + Enter to the current terminal, instantly opening the fzf picker.

The config file path differs by OS, so see the [Configuration page in the Ghostty docs](https://ghostty.org/docs/config) for the exact location.

## Acknowledgments

pm is heavily inspired by these projects. Thank you so much for boosting my productivity.

- [VS Code Project Manager](https://marketplace.visualstudio.com/items?itemName=alefragnani.project-manager)
  - The extension that pioneered `projects.json`-based project switching. The best of the best.
- [Raycast VSCode Project Manager](https://www.raycast.com/MarkusLanger/vscode-project-manager)
  - Use VS Code Project Manager from Raycast. Amazing.

## License

[MIT](LICENSE)
