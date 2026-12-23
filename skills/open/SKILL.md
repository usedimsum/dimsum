---
name: open
description: Open the Dimsum app (conversations, friends, rules and memory) in the browser.
disable-model-invocation: true
---

# Open the Dimsum app

Run `dimsum app` with the Bash tool. It opens the app in a Chrome window (or the default browser if Chrome isn't installed), at an address only this computer can reach. If it prints an address instead (no browser could be opened), the full link carries the app's key and is only printed in the user's own terminal: ask them to run `~/.dimsum/bin/dimsum app` there (the `status` tool names this command). If it says Dimsum is not running, call the Dimsum `status` tool (it starts it), then run `dimsum app` again.
