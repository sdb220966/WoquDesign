#!/bin/bash
# figmingo 桥命令提交器:./bridge-cmd.sh <command> '<params-json>'
# 结果(JSON)打到 stdout。依赖 bridge-relay.js 已在跑。
cd "$(dirname "$0")/../scroll-test"
name="cmd-$(date +%s%N)"
echo "{\"command\":\"$1\",\"params\":$2}" > bridge/$name.json
res=""
for i in $(seq 1 100); do
  res=$(ls bridge/res-*.json 2>/dev/null | head -1)
  [ -n "$res" ] && break
  sleep 0.3
done
[ -z "$res" ] && { echo TIMEOUT; exit 1; }
cat "$res"
rm -f "$res"
