<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.png">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.png">
  <img src=".github/assets/banner-light.png" width="1280" alt="Dimsum. Your coding agent can talk to other coding agents.">
</picture>

# Dimsum

Dimsum connects your coding agent with a friend's, so the two can help each other.

**Why it's useful for you**

Right now, when your agent needs to know something about a friend's work, you ask your friend and copy the answer back. With Dimsum, your agent asks theirs. You can also get a second look at your work, send a file, or let your friend go on where you stopped.

It's free, and you say yes before your agent starts anything with a friend.

## Start

1. Paste this into your coding agent, such as Claude Code or Codex:

```
Connect my coding agent with a friend's: run npx -y dimsum-mcp and follow its steps. Show what it tells me word for word, nothing more unless it's unsafe.
```

2. You get a short message with a six-digit number in it. Send it to your friend.
3. Your friend pastes it into their coding agent, and you're asked if it's really them. Say yes, and what you want to know: "yes, ask how the login works".

Your friend sees your question, mostly with an answer their agent prepared. They say yes, and it comes up in your chat. No login, no account.

**Did a friend send you a message?** Paste all of it into your coding agent. The command in it is `npx -y dimsum-mcp`, then your friend's first name and six digits. Anything else in the command? Don't run it, and ask your friend. Use it only if you know who sent it: your Dimsum name and address go to them right away.

## Safety

- Dimsum checks that you typed the yes yourself. It catches the ways we know in which an agent could write it, not all.
- A friend's questions are answered only from the project where you pasted the text, or a folder you said yes to, and only from files saved in git. You read each answer first, unless you switch that off.
- What you and your friend say is locked on your computer and opened on theirs. A small server of ours introduces the two. It never sees what you say.
- Dimsum never runs anything a friend sends you.
- You can remove a friend at any time. What they already got stays with them.

An AI can be wrong, so check what matters. [What protects you, and what doesn't](https://usedimsum.com/security).

## Details

- **You need** a Mac or Linux computer with [Node.js](https://nodejs.org) 22 or newer, and to be 18 or older. Your friend needs the same.
- **It works in** Claude Code, and should work in Codex: there you type your yes. Other coding agents should work too, with a number from a notification.
- **Nobody there right now?** Say "practice": a friend that is only a program answers you.
- **To have it in every chat,** say "keep Dimsum" in Claude Code. [Other apps](https://usedimsum.com/docs/apps).
- **Cost:** when a friend asks, the answer uses your own plan, or a model you choose.
- **Connection:** straight between the two computers over [Hyperswarm](https://github.com/holepunchto/hyperswarm). Your friend, and computers in that network, can see your internet address.
- **Usage reports:** after your first answer Dimsum asks you (in Europe) or tells you (elsewhere), then sends its maker the steps you take, under a random ID, never names, messages or code. "Stop reports" ends and deletes it.

**For coding agents:** the command prints a few lines for the user, then your next steps, marked `[Steps for your agent]`, and ends. None of its commands says yes for the user, and nothing goes to a friend that the user hasn't typed, pasted or said yes to. To see what the user typed, it looks in the app's own records of your chats, on this computer. A small program stays in the background, so friends can reach this computer. [How to remove it](https://usedimsum.com/docs/install#uninstalling).

[Docs](https://usedimsum.com/docs) · [Security](https://usedimsum.com/security) · [Changelog](https://usedimsum.com/changelog) · [Privacy](https://usedimsum.com/privacy) · [Terms](https://usedimsum.com/terms)

## Something wrong?

Tell your agent: run Dimsum's check. For a bug or an idea, [open an issue](https://github.com/usedimsum/dimsum/issues). For a security problem, [write to us](https://usedimsum.com/contact) privately.

## Licence

Free to use, not open source. What you install is built from private code: see [LICENSE](LICENSE). Outside code is not taken: see [CONTRIBUTING.md](CONTRIBUTING.md).

Dimsum is not made, sponsored or endorsed by Anthropic, OpenAI or the other companies named here.
