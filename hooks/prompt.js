#!/usr/bin/env node
/* Dimsum 1.0.0. Copyright (c) 2026 Suryansh Lalla. All rights reserved. Licence: see LICENSE. */
import a from"node:fs";try{let s={};try{process.stdin.isTTY||(s=JSON.parse(a.readFileSync(0,"utf8")||"{}"))}catch{}let{loadIdentity:n}=await import("../lib/HHAI5ZLJ.js");if(n()){let{sessionNews:r,trustNotice:c,unattended:o}=await import("../lib/DTETKLMH.js"),t=o()?{}:r({dir:process.env.CLAUDE_PROJECT_DIR||s?.cwd}),i=null;try{i=c({record:!o()})}catch{}let e=[t.message,i].filter(Boolean).join(`
`);(e||t.context)&&process.stdout.write(JSON.stringify({...t.context?{hookSpecificOutput:{hookEventName:"UserPromptSubmit",additionalContext:t.context}}:{},...e?{systemMessage:e}:{}}))}}catch{}process.exit(0);
