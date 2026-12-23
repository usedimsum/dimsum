# Dimsum mailbox

An optional server that holds messages for a friend whose Dimsum is off, so they reach them later
even if yours is off by then (see [How it works, Mailbox](https://usedimsum.com/docs/how-it-works#mailbox)). Without
one, Dimsum still leaves such messages, sealed, in the public network it uses to find friends (on by
default, no server: see [When a friend is offline](https://usedimsum.com/docs/how-it-works#offline-delivery)), but a copy
there lasts only about a day and a half from each time someone's Dimsum stores it again. A mailbox is the
long hold: up to 13 days while both computers are off. When both friends use one, it is used instead
of the network. Nothing
in the plugin imports these files. Dimsum does not run one yet: you can run your own, or use one run by someone you trust. If Dimsum ever runs one,
it will be at `mailbox.<Dimsum's domain>`, used only by people who say yes to it.

Each person has their own mailbox on a server, named by a key derived from their Dimsum identity.
Friends leave sealed envelopes in it, and can take back what they left; only the owner can list them
and delete any of them.

## What the operator sees

The envelopes are sealed with a key only the two friends can derive (XChaCha20-Poly1305), padded to
2, 8 or 64 KiB. The server never has a key that opens them.

Whoever runs the mailbox (and the hosting company) can see:

- the IP address of everyone who drops, collects or registers, and when;
- when each mailbox owner is online (they check at start, after sleep and every 15 minutes);
- how many friends write to each mailbox, as pseudonymous labels (the same label for the same pair
  of friends, every time), and how many envelopes each leaves, when, and of which padded size;
- when each envelope may be deleted (`x-dimsum-expires`: 13 days after the message was written, rounded
  up to the hour), so roughly when a message that waited on the sender's computer first was written;
- the friends' drop tokens, which it receives as they are. A token is derived with the mailbox's
  origin and key, so it works at that mailbox only: one seen here is useless at the owner's next
  mailbox;
- so roughly how many turns a conversation has and how fast they come.

Not the names, not the Dimsum addresses (the mailbox key is derived from the identity but is not the
Dimsum address), and not what is said.

On Cloudflare, Durable Object storage keeps point-in-time backups for 30 days, so a deleted envelope
may survive that long in a backup. It stays sealed.

## Limits (in `core.js`)

| Limit | Value |
| --- | --- |
| Envelope | 64 KiB of padded text (65,576 bytes on the wire) |
| Waiting per friend | 20 envelopes and 1 MiB |
| Drops per friend | 300 per day |
| Waiting per mailbox | 500 envelopes and 8 MiB |
| Friends per mailbox | 200 |
| Kept | 13 days (or less, if the sender asks), then deleted collected or not |
| Owner silent 30 days | waiting envelopes deleted |
| Owner silent 180 days | the mailbox and its friends list deleted |
| Owner clock | within 5 minutes of the server's |

Nothing is stored for a mailbox before its owner's first signed registration.

## API

All under `<base>/v1/box/<mailbox key>/`. Owner requests carry `x-dimsum-time` (ms) and
`x-dimsum-sig`, an Ed25519 signature by the mailbox key over
`<origin>\n<method>\n/v1/box/<key>/<op>[?after=<seq>]\n<time>\n<sha256 hex of the body>` (the
query only when `after` is above 0). The origin is the mailbox's own (`https://host[:port]`), so a
request made to one mailbox can't be replayed at another.

| Request | Who | Does |
| --- | --- | --- |
| `PUT tokens` `{labels}` | owner | Replaces the friends list (SHA-256 of each friend's drop token). A removed friend's envelopes are deleted. The time must be newer than the last one (409 otherwise). |
| `POST drop` | a friend: `Authorization: Drop <base64 token>`, optional `x-dimsum-expires` (ms) | Stores the body. 201 `{seq}`: a random number for taking this envelope back, not the mailbox's own count, so a friend can't tell how much mail others leave. 403 for a token not on the list, 404 for a mailbox with no friends list, 413 too big, 429 over a limit. |
| `DELETE drop/<seq>` | the friend who dropped it, by the same token | Takes it back. 204, or 404 when it is gone (collected or expired). |
| `GET inbox?after=<seq>` | owner | Up to 100 envelopes or about 1 MiB, oldest first: `[{seq, label, at, body}]` (`at`: when the mailbox got it; `body`: base64). |
| `POST delete` `{seqs}` | owner | Deletes up to 100. |

## Run it on Cloudflare

You need a Cloudflare account and Node. From this folder:

```sh
npx wrangler@4.176.0 deploy
```

`wrangler.jsonc` sets one SQLite-backed Durable Object class (`Mailbox`, one object per mailbox) and
two rate limits per client IP (120 requests a minute, 10 friends-list changes a minute; IPv6 counted
per /48). The Worker checks owner signatures before it touches a Durable Object,
and an alarm deletes what expires. No route is set, and `workers_dev` and `preview_urls` are off:
add your own domain in `wrangler.jsonc` (the commented `routes` line), or set `"workers_dev": true`
to use the `workers.dev` address. Then each user runs `~/.dimsum/bin/dimsum mailbox https://<that address>`.

Before you share it:

- **Set a billing alert** (Cloudflare dashboard, Manage Account, Billing, Billable Usage, Budget
  alerts). Each
  request is a Worker request and usually a Durable Object request; a flood you didn't expect
  shows up there first.
- On your own domain, add a WAF rate-limiting rule for the mailbox path as well: the Worker's rate
  limits are per Cloudflare location and approximate.
- Anyone who knows the address can register a mailbox there. Limit who by putting the Worker behind
  your own access rule, or use the Node server below with a list of mailboxes.

### Counts (optional)

To see how much your mailbox is used, uncomment the `analytics_engine_datasets` line at the end of
`wrangler.jsonc` (binding `METRICS`, and the name of its dataset) and deploy again. Each request then
writes one data point to Workers Analytics Engine (kept three months): what it was (`drop`, `take`,
`collect`, `delete`, `register`, `unknown`), how it ended (`ok`, `rate-limited`, `too-big`,
`not-a-friend`, `bad-signature` and so on, from the status) and how many bytes came in and went out.
Never a mailbox key, a label, a token, a sequence number or an IP address. Without the binding
nothing is written. Query it with the
[Analytics Engine SQL API](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/),
for example drops, refusals and bytes per day (with your dataset's name for `<dataset>`):

```sql
SELECT formatDateTime(timestamp, '%Y-%m-%d') AS day, blob1 AS op, blob2 AS outcome,
       SUM(_sample_interval) AS requests, SUM(_sample_interval * double2) AS bytes_in
FROM <dataset> WHERE timestamp > NOW() - INTERVAL '30' DAY
GROUP BY day, op, outcome ORDER BY day DESC
```

## Run it on your own server

`node.js` needs Node 22.13 or newer and no packages. It listens on 127.0.0.1 only; put an https
reverse proxy (Caddy, nginx) in front of it. Dimsum accepts only https mailboxes.

```sh
MAILBOX_ORIGIN=https://mail.example.com \
MAILBOX_BOXES=<key>,<key> \
MAILBOX_TRUST_PROXY=1 \
node mailbox/node.js
```

| Variable | Meaning |
| --- | --- |
| `MAILBOX_ORIGIN` | The public origin people use, exactly (`https://host[:port]`). Owner signatures cover it. Required behind a proxy. |
| `MAILBOX_BOXES` | The mailbox keys this server keeps, separated by commas. Each person's is shown by `dimsum mailbox`. Others get 404. |
| `MAILBOX_OPEN=1` | Instead of a list: anyone may register a mailbox (up to 1,000, 1 GiB in all). Only for a try: strangers could fill it, and messages for your friends would then be refused. The [licence](../LICENSE) lets you run it only for yourself, your organisation and people you know. |
| `MAILBOX_DIR` | Where the SQLite files go (default `mailbox-data`, one file per mailbox). |
| `MAILBOX_PORT` | Default 8787. |
| `MAILBOX_HOST` | Default 127.0.0.1. |
| `MAILBOX_TRUST_PROXY=1` | Take the client IP from the last `X-Forwarded-For` entry, the one your proxy added (for the per-IP limit). Only with exactly one proxy of your own in front that appends the client's address (Caddy and nginx's `$proxy_add_x_forwarded_for` do); without it, every client behind the proxy shares one limit. |

It caps request bodies while they arrive, times out slow requests, limits each IP to 120 requests a
minute (10 friends-list changes), refuses new mailboxes when the disk budget is used (507), keeps at
most 64 mailbox files open at once, and sweeps expired envelopes hourly. Ctrl-C or SIGTERM stops it.
