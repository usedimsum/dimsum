# Dimsum relay

An optional server for friends whose networks both block direct connections (see
[How it works, Relay](https://usedimsum.com/docs/how-it-works#relay)). It forwards encrypted packets between two
friends' computers. Dimsum never starts it, and nothing in the plugin depends on it: you run it yourself, on a
machine you control.

## What the operator sees

Whoever runs the relay sees both friends' IP addresses, when they connect and roughly how much they
send. They never see what is said: messages are encrypted between the two friends, and the relay
cannot decrypt them. A relay can refuse or slow a connection, nothing more.

So run it yourself, or let someone you trust run it. Anyone who knows its key can use it (it has no
accounts), so share the key only with the friends who need it. **One of the two friends setting it is
enough**: `~/.dimsum/bin/dimsum relay <key>` in your own terminal, then restart Dimsum. Dimsum follows a relay named
by the friend who connects to it, so setting it on both sides just makes it work whichever way they connect.

It is used after a direct attempt to that friend has failed (for that friend until restart), or for all connections when your own network is the strict kind.

## Run it

You need a server with a public IP address, Node 22 or newer, and inbound **UDP** open. Everything
here is UDP; there is no TCP port and no DNS name. A small VPS (1 vCPU, 512 MB to 1 GB of memory) is
plenty: chat-sized messages use almost no traffic.

```sh
cd relay
npm ci          # or: npm install  (installs hyperdht and blind-relay, pinned)
RELAY_PORT=49737 node server.js
```

It prints `relay key: <64 hex characters>`. That key is what friends give to `dimsum relay`.
It is kept stable: the secret behind it is saved in `relay-seed` next to `server.js` (mode 0600).
Keep that file private; delete it only if you want a new key (every friend then sets the new one).

`RELAY_PORT` is optional. Without it the server picks a random UDP port at each start, which works
but is awkward to open in a firewall. Pick one and allow it, for example `ufw allow 49737/udp`
(or the same rule in your provider's firewall page).

Every 10 minutes (`RELAY_STATS_MS` to change) it logs counts of sessions and pairings. Ctrl-C or
SIGTERM stops it cleanly.

## Keep it running (systemd)

`/etc/systemd/system/dimsum-relay.service`, with a user that owns the folder (not root):

```ini
[Unit]
Description=Dimsum blind relay
After=network-online.target
Wants=network-online.target

[Service]
User=dimsum-relay
WorkingDirectory=/opt/dimsum-relay/relay
Environment=RELAY_PORT=49737
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=5
MemoryMax=300M
NoNewPrivileges=true
ProtectSystem=strict
ReadWritePaths=/opt/dimsum-relay/relay
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

```sh
sudo systemctl daemon-reload
sudo systemctl enable --now dimsum-relay
journalctl -u dimsum-relay -f      # the key and the stats lines
```

Keep it up to date, because the relay is a public DHT node: `git pull`, `npm ci` inside `relay/`,
then restart it. If a seed file exists but is unreadable, the
server stops instead of making a new key.

## Limits

- No accounts or limits: anyone who learns the key can use your bandwidth. Set a traffic cap at
  your provider, and if it is abused, delete `relay-seed`, restart, and give friends the new key.
- It cannot see content, but it knows which two IP addresses talked and when. Say so to your
  friends before they use it.
