#!/bin/bash
# Runs inside WSL (or any Linux) as an ordinary user. Needs curl, tar, unshare. Nothing is installed on the host.
set -euo pipefail
out=$1; here=$(cd "$(dirname "$0")"; pwd)
work=${RANGE_WORK:-$HOME/.cache/codepath-range}; mkdir -p "$work"; cd "$work"
B=https://dl-cdn.alpinelinux.org/alpine/v3.23
get(){ [ -s "$2" ] || curl -fsSL -o "$2" "$1"; }
get $B/main/x86/apk-tools-static-3.0.15-r0.apk apk.apk
[ -x sbin/apk.static ] || tar xzf apk.apk sbin/apk.static 2>/dev/null
get $B/releases/x86/alpine-minirootfs-3.23.8-x86.tar.gz mini.tgz
get $B/releases/x86/alpine-minirootfs-3.23.8-x86.tar.gz.sha256 mini.sha
echo "$(cut -d' ' -f1 mini.sha)  mini.tgz" | sha256sum -c -
get $B/main/x86/linux-virt-6.18.71-r0.apk linux-virt.apk
rm -rf root kern; mkdir -p root kern "$out"
export out here
unshare -r bash -euo pipefail <<'IN'
tar xzf mini.tgz -C root --no-same-owner
printf '%s\n' https://dl-cdn.alpinelinux.org/alpine/v3.23/main https://dl-cdn.alpinelinux.org/alpine/v3.23/community > root/etc/apk/repositories
A="./sbin/apk.static --arch x86 --usermode --no-progress --no-scripts --cache-dir $PWD/cache"; mkdir -p cache
$A --root root add bash coreutils grep sed gawk findutils less openssl jq tcpdump curl iproute2-minimal nftables sudo acl attr busybox-extras tree nano iproute2-ss diffutils git tar util-linux-misc setpriv runuser 2>&1 | tail -5
mkdir -p kern && tar xzf linux-virt.apk -C kern 2>/dev/null
K=$(ls kern/lib/modules); M=root/lib/modules/$K; mkdir -p $M
# Only the drivers a lesson uses. No network card, no disk, no shared folder: the machine cannot reach anything.
want="bridge veth af_packet nf_tables nft_ct nft_counter nft_log nft_reject_inet nft_reject_ipv4 nf_conntrack nft_limit nf_log_syslog dummy"
: > list
for m in $want; do awk -v m="/$m.ko" 'index($1,m){print}' kern/lib/modules/$K/modules.dep | tr -d ':' | awk '{for(i=NF;i>0;i--)print $i}' >> list; done
awk '!s[$0]++' list | while read f; do mkdir -p $M/$(dirname $f); cp kern/lib/modules/$K/$f $M/$f; done
cp kern/lib/modules/$K/modules.{order,builtin,builtin.modinfo} $M/
cp -r $here/guest/. root/; find root/home/cadet/practice -type f -exec chmod 644 {} +; chmod 755 root/init root/usr/local/bin/* 2>/dev/null || true
rm -rf root/usr/share/{man,doc,info,locale,perl5} root/var/cache/apk/* root/usr/share/git-core/templates/hooks root/etc/apk/cache
rm -f root/usr/libexec/git-core/git-{daemon,http-backend,http-fetch,http-push,imap-send,shell,remote-http,remote-https,remote-ftp,remote-ftps}
chroot root /sbin/depmod $K || true
printf "cadet:x:1000:1000:Cadet:/home/cadet:/bin/bash\n" >> root/etc/passwd; printf "cadet:x:1000:\n" >> root/etc/group; printf "cadet:!::0:::::\n" >> root/etc/shadow; mkdir -p root/home/cadet; chown 1000:1000 root/home/cadet 2>/dev/null || true
chroot root /bin/busybox-extras --install -s 2>/dev/null || true
ln -sf /bin/busybox-extras root/usr/sbin/httpd
$PWD/sbin/apk.static --root root info -v 2>/dev/null | sort > $out/packages.txt
du -sh root; cp kern/boot/vmlinuz-virt $out/vmlinuz
rm -rf root/var/cache/apk/* root/usr/bin/git-shell root/usr/libexec/git-core/git-sh-i18n--envsubst root/usr/share/misc/magic*
(cd root && find . | chroot . /bin/busybox cpio -o -H newc) > $out/root.cpio
ls -la $out
IN
