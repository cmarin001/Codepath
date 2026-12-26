# Codepath on a DigitalOcean droplet

Every push or merge to `main` reaches the server without your help:

1. GitHub runs all the tests ([deploy.yml](../.github/workflows/deploy.yml)). If one fails, nothing is published.
2. GitHub builds the Docker image, starts it with HTTPS to check it, and publishes it.
3. The droplet looks for a new image every minute ([update.sh](update.sh)). It copies the accounts, starts the new version and checks its health.
4. If the new version is not healthy, the old one returns, and that image is not tried again.

The droplet asks GitHub. GitHub never enters the droplet, so it holds no key or password of your server.

## Prepare it once

You need a domain, because Google sign-in does not accept an IP address.

1. **Droplet.** Create one with Ubuntu LTS and 1 GB of memory or more. Turn on its weekly backups.
2. **Domain.** Create an `A` record that points to the IP of the droplet.
3. **Image.** Wait until the *Deploy* action finishes on GitHub. Check that the [package](https://github.com/users/cmarin001/packages/container/codepath/settings) is public. If it is not, use *Change visibility*. It holds only what this public repository already shows.
4. **Google.** Open your [Web client](https://console.cloud.google.com/auth/clients) and add `https://your-domain` to **Authorized JavaScript origins**. In [Audience](https://console.cloud.google.com/auth/audience), publish the app. In testing mode only your listed testers can enter.
5. **Server.** Enter the droplet with SSH and run:

```sh
curl -fsSLO https://raw.githubusercontent.com/cmarin001/Codepath/main/deploy/setup.sh
sudo bash setup.sh your-domain
```

Open `https://your-domain`. Anybody can look around; choose **Sign in with Google** to open your account.

## Settings

They are in `/opt/codepath/.env`. After a change, run `sudo bash setup.sh your-domain` again.

| Name | Meaning |
|---|---|
| `ALLOWED_EMAILS` | Emails that may sign in, separated by commas. Empty: anybody with a Google account. Everybody may visit without an account |
| `GOOGLE_CLIENT_ID` | The public ID of your Google client. It is not a secret |

Changes to `compose.yaml`, `Caddyfile` or `update.sh` do not travel inside the image. Run `setup.sh` again to install them.

## Look after it

```sh
journalctl -u codepath-update -n 50        # what the updates did
cd /opt/codepath && docker compose ps      # is it healthy?
docker compose logs --tail 50 codepath
sudo systemctl start codepath-update       # look for a new version now
sudo systemctl stop codepath-update.timer  # pause the updates; "start" continues
```

To return to an earlier version, revert the commit on `main`.

**Accounts.** They live in the Docker volume `codepath_accounts`. Never run `docker compose down -v`: it deletes them. A copy is made each day (the last seven stay) and before each update. The copies are on the same disk, so the backups of the droplet matter too. To restore Monday (`day-1`):

```sh
cd /opt/codepath && docker compose stop codepath
docker run --rm -v codepath_accounts:/data codepath:live node -e 'require("fs").copyFileSync("/data/backups/day-1.sqlite","/data/codepath.sqlite")'
docker compose start codepath
```

`bash deploy/test.sh` checks the decisions of `update.sh` without Docker.
