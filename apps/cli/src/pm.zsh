# pm — project manager shell wrapper
# Load via: eval "$(pm init zsh)"
#
# Optional:
#   export PM_CONFIG="$HOME/path/to/projects.json"

pm() {
  local output
  output="$(command pm "$@")" || return
  case "${1:-}" in
    init|ls|create-workspace|--help)
      printf '%s\n' "$output"
      ;;
    *)
      [[ -d "$output" ]] && cd "$output" || printf '%s\n' "$output"
      ;;
  esac
}

_pm() {
  local -a names
  names=("${(@f)$(command pm ls 2>/dev/null)}")
  compadd -a names
}

if (( $+functions[compdef] )); then
  compdef _pm pm
fi
