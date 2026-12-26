#!/bin/sh
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null 2>&1; then
  echo '请先从 https://nodejs.org/ 安装 Node.js 的 LTS 版本，然后再打开。'
  read -r _
  exit 1
fi
exec node start.cjs
