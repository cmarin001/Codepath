#!/bin/bash
# Checks the decisions of update.sh with a pretended docker: install, stay, replace, return to the old version.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
box=$(mktemp -d)
trap 'rm -rf "$box"' EXIT
mkdir "$box/bin" "$box/srv"
cat > "$box/bin/docker" <<'X'
#!/bin/bash
cd "$BOX"
echo "$*" >> calls
case "$1 $2" in
  "image inspect") [[ $4 == *Labels* ]] && { echo commit; exit; }; case "$5" in codepath:live) cat live 2>/dev/null;; *) cat hub;; esac ;;
  "image rm") rm -f live ;;
  "compose up") [ "$(cat live)" != bad ]; exit ;;
  "run --rm") [ ! -e nobackup ]; exit ;;
esac
[ "$1" != tag ] || echo "$2" > live
X
printf '#!/bin/bash\n[ "${@: -1}" != 9 ] || exit 0\n' > "$box/bin/flock"
chmod +x "$box/bin/"*
export BOX=$box CODEPATH_DIR=$box/srv PATH="$box/bin:$PATH"
go(){ : > "$box/calls"; echo "$1" > "$box/hub"; bash "$here/update.sh" > "$box/out" 2>&1 && code=0 || code=$?; }
is(){ [ "$1" = "$2" ] || { echo "FAIL line ${BASH_LINENO[0]}: '$1' is not '$2'"; cat "$box/calls" "$box/out"; exit 1; }; }
ups(){ grep -c '^compose up' "$box/calls" || true; }
go bad;  is "$code" 1; is "$(ls "$box/live" 2>/dev/null || true)" ""       # first install fails: nothing is kept, it will try again
go one;  is "$code" 0; is "$(cat "$box/live")" one
go one;  is "$code" 0; is "$(ups)" 0; is "$(grep -c '^run' "$box/calls")" 1  # the daily copy
go one;  is "$(grep -c '^run' "$box/calls" || true)" 0                      # only once a day
go two;  is "$code" 0; is "$(cat "$box/live")" two; grep -q before-update "$box/calls"
go bad;  is "$code" 1; is "$(cat "$box/live")" two; is "$(ups)" 2           # back to the old version
go bad;  is "$code" 0; is "$(ups)" 0                                        # and the bad one is not tried again
touch "$box/nobackup"
go four; is "$(cat "$box/live")" two; is "$(ups)" 0                         # without a copy of the accounts there is no update
rm "$box/nobackup"
go four; is "$code" 0; is "$(cat "$box/live")" four
echo "update.sh: 9 situations passed."
