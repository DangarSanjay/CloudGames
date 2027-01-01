#!/bin/sh
# Run from your project root: sh test-hook.sh
# Tests .githooks/pre-commit in a temporary repo, which is deleted on exit.
hook="$PWD/.githooks/pre-commit"
[ -f "$hook" ] || { echo "ERROR: $hook not found"; exit 1; }

tmp=$(mktemp -d) || exit 1
trap 'rm -rf "$tmp"' EXIT
cd "$tmp" || exit 1

git init -q . || exit 1
git config user.email test@example.com
git config user.name "Hook Test"
git config commit.gpgsign false
mkdir .githooks
cp "$hook" .githooks/pre-commit
chmod +x .githooks/pre-commit
git config core.hooksPath .githooks
result=0

echo "=== PASSED TEST ==="
echo "hello" > test.txt
git add test.txt
if git commit -m "clean file"; then
  echo "OK: clean commit was allowed"
else
  echo "PROBLEM: clean commit was blocked"; result=1
fi

echo "=== ERROR TEST ==="
token=$(head -c 300 /dev/urandom | LC_ALL=C tr -dc 'A-Za-z0-9' | head -c 36)
echo "github_token = \"ghp_$token\"" > secret.txt
git add secret.txt
output=$(git commit -m "fake secret" 2>&1); status=$?
echo "$output"
if [ "$status" -ne 0 ] && echo "$output" | grep -q "leaks found"; then
  echo "OK: secret was blocked"
else
  echo "PROBLEM: secret test did not behave as expected"; result=1
fi

exit $result
