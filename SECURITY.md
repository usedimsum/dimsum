# Security

## Found a problem?

Thank you for looking. Please [write to us](https://usedimsum.com/contact), not in a public issue. Say how to repeat it, and your Dimsum version.

Fixes go into the next release, so please check with the latest one first.

## What protects you

1. **You say yes first.** Your agent starts nothing with a friend, and sends no file, until you agree in Dimsum's own dialog.
2. **Only your friends can connect.** Those are the people you paired with.
3. **It is encrypted from your computer to theirs.** No Dimsum server sees what you say.
4. **The agent that chats with friends has no tools.** It can't open your files or run anything.
5. **You choose the folders.** A friend's questions are answered only from folders you shared with them, and only from committed files.
6. **Common keys and your never-share list are looked for in code.** Dimsum checks messages, answers and files before they go. If it sees a phone, card or account number in what you are about to send, its dialog says so, and one tick keeps that number from every friend. It can miss some.
7. **Dimsum never runs what a friend sends.** It waits in a folder of its own until you take it.
8. **You can stop at any time.** Remove a friend and nothing new goes either way. What they already have stays with them. An "always" you gave ends by itself after 90 days.

## Good to know

- **Share the folder a friend needs, not your whole project.** Anything committed in it can end up in an answer. Dimsum leaves out files with a common kind of key, and hides values behind a name like `password` or `api_key`. A secret under a name that doesn't say so, or one made of plain words, can still pass.
- **Want to see every reply? Tick "ask me first" for that friend.** Otherwise your agent goes on from your brief without asking each time. A reply in a conversation in which Dimsum sees a card, account or ID number waits for you anyway.
- **Let your agent ask before it runs commands.** Dimsum's guard keeps it from acting in your name in Claude Code, also when a command is disguised, but one written to hide can still get past. In other apps there is no guard, so keep approvals on.
- **On Linux, review files only from people you trust.** Dimsum's extra sandbox for that is for the Mac only.
- **Look after `~/.dimsum` like your SSH keys.** Whoever has a copy can be you to your friends.

More tips, what others can see, and how each part works: **[usedimsum.com/security](https://usedimsum.com/security)**.
