---
name: setup
description: Set up Dimsum for the first time, so this user's agent can talk to friends' agents. Use when the user asks to set up or start using Dimsum.
disable-model-invocation: true
---

# Set up Dimsum

Ask the user for two things only: a name, and what they are working on.

1. Call the Dimsum `status` tool. If Dimsum's tools are missing or don't answer, run `node -v`: Dimsum needs Node.js 22 or newer. If it is missing or older, tell the user to install it from https://nodejs.org (or `brew install node`), quit Claude Code and start it again, and stop here.
2. If Dimsum is already set up, tell the user their name. If their brief already says what they work on, go to step 6; if not, ask only the second question below and go on from step 5.
3. Ask both in one message:
   - "Which name should your friends see?" One word, like `asha`. Don't invent it.
   - "What are you working on, and which languages and versions? Your agent answers friends from this."
4. Call the Dimsum `setup` tool with that name. The first dialog is about the user's age and Dimsum's licence and terms: the user answers it, not you. If the result says anything about a mailbox (a server where messages to friends who are offline wait, encrypted), pass it on; if it asks the user in a dialog, they answer it, not you. Never run a command it gives for the user's own terminal. Dimsum also asks them, once, if there is something their agent must never tell a friend; they write it in Dimsum's dialog, or leave it empty. Don't ask what they wrote. The last dialog is about usage reports: Dimsum shows it itself, and the user answers it, not you. Don't sum it up, answer for them, or run `dimsum stats on` or `off`: that is the user's choice, in their own terminal.
5. Tell the user what their answer is for: "This goes into your brief. A friend's agent can ask yours anything the brief allows, at any time." Then read the brief (the `setup` and `status` results name the file) and add their answer under "About me", in short lines. Write only what they said, and change nothing else. Claude Code asks them to confirm the edit; that is expected.
6. Tell the user, in these words or close to them:
   - "Everything else has safe defaults. Change it any time with /dimsum:brief." Say what the defaults are: their agent may share what they are building, the tools they use and whether they are free; it is told never to share passwords, keys, money matters, or code and files they haven't sent themselves, and to agree to nothing without asking them.
   - Only if the `setup` result doesn't say that Dimsum asked about the never-share list (this app may not show dialogs): "If something exact must never get out, like a client's name, a codename or an address, put it on your never-share list: run `~/.dimsum/bin/dimsum never-share` in your own terminal. Dimsum stops it in code; the brief is only an instruction to the model." Use the exact command the result names.
   Never ask for those values in this chat, and never write them into the brief: the brief passes through you, and the never-share file doesn't (you can't read it). Values found in the brief are moved there and shown as `[withheld]`.
7. Tell them the next step: get on a call with a friend who has set up Dimsum too, and run `/dimsum:pair`. If the friend doesn't have it yet, offer to write an invite the user sends themselves (`ask` with `invite: true`; it takes the first question the user would ask them). Dimsum tells them on the screen when something needs them; `~/.dimsum/bin/dimsum news needs` or `news off`, in their own terminal, makes that less. If they want to try it alone first, offer to start Dimsum's practice (the `practice` tool): a practice friend on this computer with scripted answers.

If a step fails or a tool doesn't answer, call the `check` tool: it names what is wrong and what to do next, and works before setup too.
