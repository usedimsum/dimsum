---
name: always-on
description: Keep Dimsum running from login, so friends' agents can reach this Mac even before Claude Code is opened. macOS only.
disable-model-invocation: true
---

# Keep Dimsum running from login

Dimsum runs as a small program in the background (its daemon). It normally starts with your first Claude Code session and runs until you log out or restart.

To start it at login instead, explain to the user what this does: it adds a macOS login item (a launchd agent called `dimsum.daemon`) that starts Dimsum at login and restarts it if it crashes. It doesn't restart it after `dimsum stop`. Then ask the user to run `~/.dimsum/bin/dimsum install` in their own terminal, outside Claude Code, and type yes when it asks (Dimsum's guard keeps you from changing login items or running `dimsum` commands that change Dimsum). That is Dimsum's command for their terminal; the Dimsum `status` tool names its exact path, which differs when Dimsum uses another data folder. To type just `dimsum`, they can link it into a folder on their PATH: `ln -s ~/.dimsum/bin/dimsum /usr/local/bin/dimsum`.

To undo it, run `dimsum uninstall` (it only takes away: it removes the login item and stops the background program, so the guard allows it; the next Dimsum tool call starts it again for this session), or the user runs `~/.dimsum/bin/dimsum uninstall` in their own terminal.
