#!/bin/bash
# Runs every minute on the droplet. Installs the newest image of main, and returns to the old one if the new one is not healthy.
set -euo pipefail
cd "${CODEPATH_DIR:-/opt/codepath}"
exec 9>.lock
flock -n 9 || exit 0
image=ghcr.io/cmarin001/codepath:main
id(){ docker image inspect -f '{{.Id}}' "$1" 2>/dev/null || true; }
# A copy of the accounts, made by SQLite itself, inside the same volume.
backup(){
  docker run --rm --network none -v codepath_accounts:/data codepath:live node -e '
    const fs=require("node:fs"),db="/data/codepath.sqlite",to="/data/backups/"+process.argv[1]+".sqlite"
    if(fs.existsSync(db)){
      fs.mkdirSync("/data/backups",{recursive:true});fs.rmSync(to+".new",{force:true})
      new (require("node:sqlite").DatabaseSync)(db).exec("VACUUM INTO \u0027"+to+".new\u0027")
      fs.renameSync(to+".new",to)
    }' "$1"
}

live=$(id codepath:live)
today=$(date +%F)
if [ -n "$live" ] && [ "$(cat .backup-day 2>/dev/null)" != "$today" ]; then
  if backup "day-$(date +%u)"; then echo "$today" > .backup-day; else echo "The daily copy of the accounts failed."; fi
fi

docker pull -q "$image" > /dev/null
new=$(id "$image")
[ "$new" != "$live" ] || exit 0
[ "$new" != "$(cat .failed 2>/dev/null)" ] || exit 0

if [ -n "$live" ]; then backup before-update; fi
docker tag "$new" codepath:live
if docker compose up -d --wait --wait-timeout 180; then
  rm -f .failed
  echo "Live: $(docker image inspect -f '{{index .Config.Labels "org.opencontainers.image.revision"}}' codepath:live)"
  docker image prune -f > /dev/null
  exit 0
fi

echo "The new version is not healthy."
docker compose logs --tail 40 || true
if [ -n "$live" ]; then
  echo "$new" > .failed
  docker tag "$live" codepath:live
  docker compose up -d --wait --wait-timeout 180
  echo "The previous version is live again. This image will not be tried twice."
else
  docker image rm -f codepath:live > /dev/null || true
fi
exit 1
