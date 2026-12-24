# Small vocabulary used by the missions to prepare a training computer. Everything is invented data.
H=/home/cadet
sudo_ok(){ echo 'cadet ALL=(ALL) NOPASSWD: ALL' > /etc/sudoers.d/cadet; chmod 440 /etc/sudoers.d/cadet; }
user(){ id "$1" >/dev/null 2>&1 || { addgroup -g "$2" "$1"; adduser -D -H -h /home/"$1" -u "$2" -G "$1" "$1"; } >/dev/null 2>&1; }
group(){ addgroup "$1" 2>/dev/null; shift; }
# put <path> [owner] [mode]   the text comes from standard input
put(){ mkdir -p "$(dirname "$1")"; cat > "$1"; chown "${2:-cadet:cadet}" "$1"; chmod "${3:-644}" "$1"; }
mine(){ chown -R cadet:cadet "$@"; }
# at <date> <path>...   sets the time of last change
at(){ local d=$1; shift; touch -d "$d" "$@"; }
# net <name> <address>   adds a small computer to the practice network 10.7.0.0/24
net(){ [ -d /sys/class/net/lab0 ] || { ip link add lab0 type bridge; ip addr add 10.7.0.1/24 dev lab0; ip link set lab0 up; }
 ip netns add "$1"; ip link add "v-$1" type veth peer name eth0 netns "$1"; ip link set "v-$1" master lab0 up
 ip -n "$1" addr add "$2/24" dev eth0; ip -n "$1" link set eth0 up; ip -n "$1" link set lo up; grep -q " $1$" /etc/hosts || echo "$2 $1" >> /etc/hosts; }
on(){ local n=$1; shift; ip netns exec "$n" "$@"; }
# web <name|-> <port> <folder> [user]   serves a folder with a very small web server
web(){ if [ "$1" = - ]; then httpd -p "$2" -h "$3" ${4:+-u "$4"}; else on "$1" httpd -p "$2" -h "$3" ${4:+-u "$4"}; fi; }
# watch_ip <name> <address>   counts the packets this computer sends to an address, to know if somebody left the agreed limits
watch_ip(){ nft list table inet scope >/dev/null 2>&1 || nft 'add table inet scope; add chain inet scope out { type filter hook output priority 0; }'; nft "add counter inet scope $1; add rule inet scope out ip daddr $2 counter name $1"; }
touched(){ [ "$(nft -j list counter inet scope "$1" | jq '[.nftables[]|.counter//empty|.packets]|add')" != 0 ]; }
as(){ local u=$1; shift; runuser -u "$u" -- "$@"; }
can_read(){ as "$1" test -r "$2" && as "$1" cat "$2" >/dev/null 2>&1; }
can_write(){ as "$1" test -w "$2"; }
