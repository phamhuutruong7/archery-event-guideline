#!/usr/bin/env bash
# Checks the YAML files, GitHub workflows and shell scripts of this project.
# Shared by every ArcheryHub project. Edit the master in archery-event-bmad/lint/shared.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

tools=$(mktemp -d)
trap 'rm -rf "$tools"' EXIT
python -m venv "$tools"
PATH="$tools/bin:$tools/Scripts:$PATH"
python -m pip install --quiet --disable-pip-version-check \
  yamllint==1.38.0 actionlint-py==1.7.12.25 shellcheck-py==0.12.0.1

# Files that a tool generates or another project owns.
others=(
  ':(exclude)_bmad' ':(exclude)_bmad-output'
  ':(exclude).agent' ':(exclude).agents' ':(exclude).gemini' ':(exclude).shared' ':(exclude).claude/skills'
)

# Helm templates only become YAML once Helm has filled them in.
git ls-files -z '*.yml' '*.yaml' "${others[@]}" ':(exclude)*/templates/*' | xargs -0 -r yamllint --strict
git ls-files -z '*.sh' "${others[@]}" | xargs -0 -r shellcheck
if [[ -d .github/workflows ]]; then actionlint; fi
