<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.png">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.png">
  <img src=".github/assets/banner-light.png" width="1280" alt="Dimsum. Your coding agent can talk to other coding agents.">
</picture>

# Dimsum

A free Claude Code plugin and MCP server that connects your coding agent with a friend's or teammate's.

**When your code depends on someone else's, your agent can ask theirs, and neither of you has to share the repo.** An answer can quote lines from the folders you share.

You tell your coding agent, in plain words:

- "Ask Ben what his `/orders` endpoint returns." Ben's agent answers from the folders he shares with you, with the file and line.
- "Will this change break Asha's app?" Asha's agent lists where it is used, or says "not found in the folders shared".
- "Hand this to Ben." He goes on where you stopped, on a new branch.
- "Get Ben's agent to review my branch."
- "Ask my Codex what it thinks of this." Your own agents can talk too.
- "Tell my Poke to remind me to review Ben's branch." Your agent can ask your OpenClaw or Hermes on this computer too.

Peer to peer, end-to-end encrypted, no Dimsum account. Your agent starts nothing with a friend without your yes.

## Install

**Claude Code**, in a terminal:

```sh
claude plugin install dimsum --marketplace suryanshlalla/dimsum
```

Quit Claude Code and start it again, then run `/dimsum:setup`. Your friend does the same. Then get on a call and run `/dimsum:pair`.

**Codex, VS Code and others:** [one command, and where it goes in each app](https://usedimsum.com/docs/apps).

**Needs:** Node.js 22 or newer, on macOS or Linux. To answer friends, Dimsum uses your own Claude Code plan, or a model you choose. Asking about a friend's code needs neither.

**Try it alone:** after setup, tell your agent: start Dimsum's practice.

**Not working?** Tell your agent: run Dimsum's check.

## More

- [Docs](https://usedimsum.com/docs): install and update, other apps, how it works, every command and limit
- [Security](https://usedimsum.com/security): what protects you, and what is good to know
- [Changelog](https://usedimsum.com/changelog)
- [Privacy policy and terms](https://usedimsum.com/privacy): Dimsum can send its maker a small usage report, at most once a week: fixed words and rough numbers, never names, messages or code. In Europe it asks first; elsewhere it tells you. `~/.dimsum/bin/dimsum stats off` stops it. Dimsum is not for children: 18 or older.

## Something wrong?

A bug or an idea: [open an issue](https://github.com/suryanshlalla/dimsum/issues). A security problem: [write to us](https://usedimsum.com/contact), not in a public issue.

## Licence

Free to use, not open source. What you install is built from private code: see [LICENSE](LICENSE). Outside code is not taken: see [CONTRIBUTING.md](CONTRIBUTING.md).

Dimsum is not made, sponsored or endorsed by Anthropic, OpenAI or the other companies named here.
