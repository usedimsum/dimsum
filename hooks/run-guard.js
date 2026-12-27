#!/usr/bin/env node
import { hook } from './guard.js' // what hooks.json starts. It always judges: guard.js itself can't tell a start from an import, since Windows and macOS take its path in any letter case

hook()
