#!/usr/bin/env node
// What `npx -y dimsum-mcp` runs. It connects your coding agent with a friend's by a six-digit number, prints a few lines
// and ends. This file is as it was written; most others of a release are packed.
//
//   npx -y dimsum-mcp                your number and a message for a friend; later, what waits for you
//   npx -y dimsum-mcp asha 482913    for the friend who got that message
//   ... wait                         only waits, and ends when there is news
//   ... answer                       looks up what the person typed under Dimsum's question
//   ... answer 4711                  the same where Dimsum can't read the chat: a number that only their screen showed
//   ... change, ask                  show them a text the agent wrote into a file that Dimsum named
//   ... send                         the same for files and words to a friend: that file says which. What they didn't order is shown first
//   ... keep                         puts Dimsum into their app, once they typed that they want it
//   ... serve                        Dimsum's tools as an MCP server, for an app's settings
//
// What it prints is for the person. The steps marked "[Steps for your agent]" name which of these commands comes next.
// They ask an agent to send a file only when the person wants one to go. No command can say yes for the person: Dimsum looks
// up what they typed, in the app's own record of the chat on this computer. Nothing goes to anybody before that. "Send plan.md
// to Ben", typed by the person, is a yes to just that file.
//
// The first run makes a folder, ~/.dimsum, and starts a small program in the background (daemon.js), which holds the line
// to friends. It changes no settings and no project, and after a restart of the computer it doesn't start by itself.
import './lib/node.js' // first: on a Node that is too old, or a system Dimsum doesn't run on, it says so and ends

const words = process.argv.slice(2)
if (words[0] === 'serve') await import('./mcp.js')
else await (await import('./lib/door.js')).run(words)
