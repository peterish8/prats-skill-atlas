#!/usr/bin/env bash
set -euo pipefail

repo_root="$(CDPATH= cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
mode="${1:-all}"
shift || true
installer="$repo_root/scripts/build_atlas.py"
args=(install)
case "$mode" in
  all) ;;
  claude) args+=(--runtime Claude) ;;
  codex) args+=(--runtime Codex) ;;
  grok) args+=(--runtime Grok) ;;
  antigravity|agy) args+=(--runtime Antigravity) ;;
  agents) args+=(--runtime Agents) ;;
  selection)
    manifest="${1:?Usage: $0 selection path/to/selection.json}"
    args+=(--manifest "$manifest")
    shift
    ;;
  preset)
    preset="${1:?Usage: $0 preset pratsusedskill <runtime>}"
    runtime="${2:?Usage: $0 preset pratsusedskill <runtime>}"
    args+=(--preset "$preset" --runtime "$runtime")
    shift 2
    ;;
  *)
    echo "Usage: $0 [all|claude|codex|grok|antigravity|agy|agents|selection manifest|preset name runtime] [--dry-run] [--force]" >&2
    exit 2
    ;;
esac
for option in "$@"; do
  case "$option" in
    --dry-run|--force) args+=("$option") ;;
    *) echo "Unknown option: $option" >&2; exit 2 ;;
  esac
done
python3 "$installer" "${args[@]}"