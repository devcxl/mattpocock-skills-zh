#!/usr/bin/env bash
# 一次性迁移：把本仓库自行发布的 v1.3.3..v1.4.10 tag 改名为 archive/zh-<tag>
# 并删除旧 tag，避免占用上游未来的版本号。默认只打印计划，加 --apply 才执行。
#
# 用法：
#   bash scripts/upstream/migrate-legacy-tags.sh           # 预览
#   bash scripts/upstream/migrate-legacy-tags.sh --apply   # 执行并推送
set -euo pipefail

APPLY=false
if [ "${1:-}" = "--apply" ]; then
  APPLY=true
fi

KEEP_UP_TO="1.3.2"

is_newer() {
  local left="$1" right="$2"
  [ "$(printf '%s\n%s\n' "$left" "$right" | sort -V | tail -n 1)" = "$left" ] && [ "$left" != "$right" ]
}

tags=$(git tag --list 'v*' --sort=v:refname)
if [ -z "$tags" ]; then
  echo "没有本地 tag，先执行 git fetch --tags origin"
  exit 1
fi

planned=0
for tag in $tags; do
  version="${tag#v}"
  if [[ ! "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    continue
  fi
  if ! is_newer "$version" "$KEEP_UP_TO"; then
    continue
  fi
  archive="archive/zh-${tag}"
  planned=$((planned + 1))
  echo "归档 ${tag} -> ${archive}，然后删除 ${tag}"
  if [ "$APPLY" = true ]; then
    git tag -f "$archive" "$tag"
    git push origin "refs/tags/${archive}"
    git tag -d "$tag"
    git push origin ":refs/tags/${tag}"
  fi
done

if [ "$planned" -eq 0 ]; then
  echo "没有需要迁移的旧 tag"
elif [ "$APPLY" = false ]; then
  echo "预览完成，共 ${planned} 个 tag；确认后加 --apply 执行"
else
  echo "已迁移 ${planned} 个旧 tag"
fi
