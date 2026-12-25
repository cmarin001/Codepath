# Training computer

A complete Linux machine that runs inside the learner's browser tab. The security missions use it, so commands and their output are real.

- Emulator: [v86](https://github.com/copy/v86) 0.5.494, in a Web Worker.
- System: Alpine Linux 3.23.8 for x86, kernel 6.18.71, 192 MB of memory. Exact packages: [packages.txt](packages.txt).
- Terminal: [xterm.js](https://github.com/xtermjs/xterm.js) 6.0.0.

## What keeps it isolated

- The machine has no network card and no disk. Its practice network (10.7.0.0/24) exists only inside its memory.
- The worker gets the picture of the machine and nothing else: no page, account or progress. It removes its own `fetch`, `WebSocket`, storage and similar functions before the machine starts.
- Each start loads the same saved picture. Stopping ends the worker, so nothing survives.
- Limits: 40 seconds per check, 60 minutes per session. A hidden tab pauses the machine.

The learner may be `root` inside the machine. The verifier runs there too, so a determined learner can fool it. Treat the result as proof of learning, not as a certificate. Heavy server tools such as Suricata, Wazuh or Kubernetes do not fit here and need a separate server range, which does not exist yet.

## Files

| File | Job |
|---|---|
| `build.sh` | Downloads Alpine and makes `vmlinuz`, `root.cpio` and `packages.txt` |
| `guest/` | Our files inside the machine: first program, terminal, verifier (`agent`), mission vocabulary (`lab.sh`) and practice files |
| `snapshot.mjs` | Starts the image, saves its picture as `range-state-N.bin` and writes its version in `range.js` |
| `tools.mjs` | Runs the example of every command card |
| `play.mjs` | Plays the laboratories on the real machine without a browser |
| `real.mjs` | The same for the eight real laboratories of Designing the New Era |

`hosted/public/range.js` is the service the site calls. It knows machines, not missions. Nothing in it depends on the rest of the site, but browsers only start a worker from the page's own address. Hosting it elsewhere needs a small frame page there, which is not built.

## Build

Use Linux or WSL as an ordinary user, with `curl`, `tar` and `unshare`. Put `seabios.bin` and `vgabios.bin` from the v86 `bios/` folder in the output folder first.

```sh
bash range/build.sh /path/to/out     # in Linux or WSL
node range/snapshot.mjs /path/to/out # Node 22.15 or newer; LEVEL=3 is faster and larger
npm run sync:site
```

## Check

```sh
node range/play.mjs 1 all 6   # every laboratory of world 1, six at a time
node range/play.mjs 1 83      # one level
node range/real.mjs           # the real infrastructure laboratories, all at once
node range/real.mjs proxy     # one of them
```

For each laboratory it proves that the start is not already solved, that the written solution passes and that the listed wrong answers fail. Lower the number of processes if a slow computer reports time limits.

## Licences

- v86: BSD-2-Clause, [LICENSE-v86.txt](LICENSE-v86.txt). xterm.js: MIT, notice inside `range-term.js`.
- The picture contains Linux (GPL-2.0), BusyBox (GPL-2.0), GNU programs (GPL-3.0), SeaBIOS (LGPL-3.0) and other Alpine packages under their own licences. We do not modify them. Alpine keeps the source of each version in [aports](https://gitlab.alpinelinux.org/alpine/aports), branch `3.23-stable`.
