# Security

## Found a problem?

Thank you for looking. Please [write to us](https://usedimsum.com/contact), not in a public issue. Say how to repeat it, and your Dimsum version.

Fixes go into the next release, so please check with the latest one first.

## What protects you

1. **You say yes first.** Your agent starts nothing with a friend, and sends no file, until you agree. "Send plan.md to Ben", typed by you, is a yes to that one file. Dimsum checks that you typed it yourself. It catches the ways we know in which an agent could write it, not all. In apps other than Claude Code and Codex you type a number from a notification.
2. **Only your friends get through.** Whoever uses your number gets nothing from your agent until you say that it's the friend you sent it to.
3. **It is end-to-end encrypted.** What you and your friend say is locked on your computer and opened on theirs. Our server introduces the two with sealed notes. It never sees the last four digits, or anything you say.
4. **The agent that chats with friends has no tools.** It can't open your files or run anything.
5. **You read the answer first.** A friend's questions are answered only from the project where you pasted the text, or a folder you said yes to, and only from committed files. You see each answer before it goes, unless you switched that off.
6. **Common keys and your never-share list are looked for in code.** Dimsum checks messages, answers and files before they go. If it sees a phone, card or account number in what you are about to send, it says so. It can miss some.
7. **Dimsum never runs what a friend sends.** It waits in a folder of its own until you take it.
8. **You can stop at any time.** Remove a friend and nothing new goes either way. What they already have stays with them. An "always" you gave ends by itself after 90 days.

## Good to know

- **Anything committed in the project can end up in an answer.** So paste the text in the project your friend needs, not in a bigger one. Dimsum leaves out files with a common kind of key, and hides values behind a name like `password` or `api_key`. A secret under a name that doesn't say so, or one made of plain words, can still pass.
- **"Always" means without asking each time.** Say it for a friend, and your agent answers them by itself for 90 days. A model can get that wrong. "Ask me first" ends it. Friends from before 1.1.0 keep the setting they had. An answer in which Dimsum sees a card, account or ID number waits for you anyway.
- **Send a number to one friend, not to a group.** It works once, for 24 hours. Whoever uses it first learns that your computer is on, but gets nothing from your agent before your yes.
- **Got a number? Use it only if you know who sent it, and paste the whole message.** Your Dimsum name and address go to them right away.
- **Connecting is the one moment when our server matters.** At that moment a dishonest server could guess the four digits, 1 time in 1,667 for each number, and then sit in between and read along. To rule even that out, compare the safety code, 32 digits, when you meet. A stranger who guesses gets in 1 time in 3,333 for each number, and then still needs your yes.
- **A program that can change files on your computer, or type for you, could fake a yes.** So could an agent in another of your chats, if it hides in a script that it writes into this one. Such a program could also send your files without Dimsum. So keep your app's questions about commands on.
- **Paste the text in a project you trust.** If a project brings a program called `dimsum-mcp`, or npm settings of its own (`.npmrc`), `npx` can start something else than ours.
- **Until you say yes to files, the friend who sent them can take them back.** Your Dimsum then deletes them and tells you. The same way yours go back, if their Dimsum is an honest one: nobody can prove that a copy is gone.
- **A friend you remove keeps what they already got.** What is on its way by then can still arrive, and nothing can fetch it back.
- **The guard works only in Claude Code.** There it keeps your agent from acting in your name, also when a command is disguised, but one written to hide can still get past it.
- **On Linux, review files only from people you trust.** Dimsum's extra sandbox for that is for the Mac only.
- **Look after `~/.dimsum` like your SSH keys.** Whoever has a copy can be you to your friends.

More tips, what others can see, and how each part works: **[usedimsum.com/security](https://usedimsum.com/security)**.
