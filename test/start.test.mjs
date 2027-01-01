// Every way into Dimsum starts: the line people paste, the `dimsum` command, the MCP server, the three hooks, the always-on
// program and its app page. Small on purpose: it is the one test that also runs on what people install (scripts/build.mjs).
//   node --test test/start.test.mjs
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import createTestnet from './testnet.js' // no package by name in this file: a release has none to import

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version
const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dimsum-start-')))
const testnet = await createTestnet(1) // a network of its own: nothing here reaches the public one
const env = {
  PATH: process.env.PATH, HOME: home, DIMSUM_HOME: path.join(home, '.dimsum'), CLAUDE_PLUGIN_ROOT: ROOT, DO_NOT_TRACK: '1', DIMSUM_TEST: '1',
  DIMSUM_BOOTSTRAP: testnet.bootstrap.map(b => `${b.host}:${b.port}`).join(','), DIMSUM_TEST_NUMBER: 'ws://127.0.0.1:1/v1/', DIMSUM_TEST_NOTIFY: path.join(home, 'notified.txt') // no number server, and nothing on this screen
}
fs.writeFileSync(path.join(home, '.gitconfig'), '[user]\n\tname = Tester\n')
fs.mkdirSync(env.DIMSUM_HOME, { mode: 0o700 })
// Below the ports of the other tests (ports.mjs), which a release doesn't have.
fs.writeFileSync(path.join(env.DIMSUM_HOME, 'config.json'), JSON.stringify({ uiPort: 12000 + Math.floor(Math.random() * 8000), notify: false }))
// spawn, not spawnSync: the network above runs in this process, and the program may need it.
const run = (file, args = [], input = '') => start(process.execPath, [path.join(ROOT, file), ...args], input)
const start = (program, args, input = '') => new Promise(resolve => {
  const child = spawn(program, args, { cwd: home, env, timeout: 60000 })
  let out = ''; let err = ''
  child.stdout.on('data', d => { out += d }); child.stderr.on('data', d => { err += d })
  child.on('close', code => resolve({ code, out, err }))
  child.stdin.on('error', () => {}).end(input)
})
const ask = (id, method, params) => JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'
const HELLO = ask(1, 'initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1' } }) + ask(2, 'tools/list')
// An MCP server that answers, and has tools.
function serves (r) {
  const [init, list] = [1, 2].map(id => r.out.trim().split('\n').map(l => JSON.parse(l)).find(m => m.id === id))
  assert.deepEqual([init.result.serverInfo.name, init.result.serverInfo.version], ['dimsum', VERSION])
  assert.ok(list.result.tools.length > 4 && list.result.tools.every(t => t.description))
}
const status = () => { try { return JSON.parse(fs.readFileSync(path.join(env.DIMSUM_HOME, 'status.json'), 'utf8')) } catch { return null } }
after(async () => {
  await run('cli.js', ['stop'])
  await testnet.destroy()
  fs.rmSync(home, { recursive: true, force: true })
})

test('the command says its version, also through bin/dimsum', async () => {
  assert.deepEqual(await run('cli.js', ['version']), { code: 0, out: VERSION + '\n', err: '' })
  assert.equal(spawnSync(path.join(ROOT, 'bin', 'dimsum'), ['version'], { env, encoding: 'utf8' }).stdout, VERSION + '\n')
})

test('the hooks: a new session is told how to set up, a prompt says nothing, the guard refuses', async () => {
  const start = await run('hooks/session-start.js', [], '{}')
  assert.equal(start.code, 0, start.err)
  assert.equal((await run('hooks/prompt.js', [], '{}')).out, '')
  const guard = await run('hooks/run-guard.js', [], JSON.stringify({ tool_name: 'Bash', tool_input: { command: 'cat ~/.dimsum/identity.json' }, cwd: home }))
  assert.equal(JSON.parse(guard.out).hookSpecificOutput.permissionDecision, 'deny')
  assert.equal((await run('hooks/run-guard.js', [], JSON.stringify({ tool_name: 'Bash', tool_input: { command: 'ls' }, cwd: home }))).out, '')
})

test('the MCP server answers and lists its tools, from an app\'s settings too', async () => {
  serves(await run('mcp.js', [], HELLO)); serves(await run('start.js', ['serve'], HELLO))
})

test('a system without native parts: the app gets the reason', { skip: !fs.existsSync(path.join(ROOT, 'native')) && 'only in a release' }, () => {
  const windows = 'data:text/javascript,' + encodeURIComponent('Object.defineProperty(process, "platform", { value: "win32" })')
  const r = spawnSync(process.execPath, ['--import', windows, path.join(ROOT, 'mcp.js')], { cwd: home, env, input: ask(1, 'initialize', {}), encoding: 'utf8', timeout: 30000 })
  assert.match(JSON.parse(r.stdout).result.instructions, /^Dimsum runs on a Mac or on Linux .* and this is win32-/)
})

test('the line people paste: help reads nothing and starts nothing; from nothing it makes an address, starts Dimsum and prints its answer', async () => {
  assert.match((await run('start.js', ['--help'])).out, new RegExp(`^Dimsum ${VERSION.replaceAll('.', '\\.')}`)); assert.equal(status(), null)
  const r = await run('start.js', ['asha', '482913']); assert.deepEqual([r.code, r.err], [0, '']); assert.match(r.out, /^Connect with Asha\? [^]*\n\n\[Steps for your agent\]\n1\. /)
  const { name, setup } = JSON.parse(fs.readFileSync(path.join(env.DIMSUM_HOME, 'identity.json'), 'utf8')); assert.deepEqual([name, setup], ['Tester', undefined])
  assert.equal(status().version, VERSION); assert.match(fs.readFileSync(path.join(env.DIMSUM_HOME, 'bin', 'dimsum-daemon'), 'utf8'), new RegExp(`^# root ${ROOT.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm'))
  // What an app's settings name, so that it still starts when npx has cleaned up.
  serves(await start(path.join(env.DIMSUM_HOME, 'bin', 'dimsum-mcp'), [], HELLO))
  assert.equal((await run('cli.js', ['stop'])).code, 0); assert.equal(status(), null)
})

test('then the MCP server starts the always-on program by itself, and it serves the app', async () => {
  const server = spawn(process.execPath, [path.join(ROOT, 'mcp.js')], { cwd: home, env, stdio: ['pipe', 'ignore', 'ignore'] })
  // No tool call beside it: that starts a second one, which waits half a second for the first to be up, and
  // would take its place when the stop below comes sooner.
  server.stdin.write(ask(1, 'initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1' } }))
  for (let i = 0; i < 300 && (!status() || status().starting); i++) await new Promise(resolve => setTimeout(resolve, 100))
  server.kill()
  const st = status()
  assert.equal(st?.version, VERSION)
  const page = await (await fetch(st.app)).text()
  assert.match(page, /<title>.*Dimsum/i)
  assert.match(page, /<script>/)
  // Node's debugger, which this signal opens, would let another program run code inside it, next to the key.
  process.kill(st.pid, 'SIGUSR1')
  await new Promise(resolve => setTimeout(resolve, 500))
  assert.doesNotMatch(fs.readFileSync(path.join(env.DIMSUM_HOME, 'agent.out'), 'utf8'), /debugger|inspector/i)
  assert.equal((await run('cli.js', ['stop'])).code, 0)
  assert.equal(status(), null)
})
