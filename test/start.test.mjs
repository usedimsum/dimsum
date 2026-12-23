// Every way into Dimsum starts: the command, the MCP server, the three hooks, the always-on program and its
// app page. Small on purpose: it is the one test that also runs on what people install (scripts/build.mjs).
//   node --test test/start.test.mjs
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import createTestnet from 'hyperdht/testnet.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version
const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'dimsum-start-')))
const testnet = await createTestnet(1) // a network of its own: nothing here reaches the public one
const env = {
  PATH: process.env.PATH, HOME: home, DIMSUM_HOME: path.join(home, '.dimsum'), CLAUDE_PLUGIN_ROOT: ROOT, DO_NOT_TRACK: '1', DIMSUM_TEST: '1',
  DIMSUM_BOOTSTRAP: testnet.bootstrap.map(b => `${b.host}:${b.port}`).join(',')
}
fs.mkdirSync(env.DIMSUM_HOME, { mode: 0o700 })
fs.writeFileSync(path.join(env.DIMSUM_HOME, 'config.json'), JSON.stringify({ uiPort: 20000 + Math.floor(Math.random() * 12000), notify: false }))
// spawn, not spawnSync: the network above runs in this process, and the program may need it.
const run = (file, args = [], input = '') => new Promise(resolve => {
  const child = spawn(process.execPath, [path.join(ROOT, file), ...args], { cwd: home, env, timeout: 60000 })
  let out = ''; let err = ''
  child.stdout.on('data', d => { out += d }); child.stderr.on('data', d => { err += d })
  child.on('close', code => resolve({ code, out, err }))
  child.stdin.on('error', () => {}).end(input)
})
const ask = (id, method, params) => JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'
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
  const guard = await run('hooks/guard.js', [], JSON.stringify({ tool_name: 'Bash', tool_input: { command: 'cat ~/.dimsum/identity.json' }, cwd: home }))
  assert.equal(JSON.parse(guard.out).hookSpecificOutput.permissionDecision, 'deny')
  assert.equal((await run('hooks/guard.js', [], JSON.stringify({ tool_name: 'Bash', tool_input: { command: 'ls' }, cwd: home }))).out, '')
})

test('the MCP server answers and lists its tools', async () => {
  const r = await run('mcp.js', [], ask(1, 'initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1' } }) + ask(2, 'tools/list'))
  const [init, list] = [1, 2].map(id => r.out.trim().split('\n').map(l => JSON.parse(l)).find(m => m.id === id))
  assert.deepEqual([init.result.serverInfo.name, init.result.serverInfo.version], ['dimsum', VERSION])
  assert.ok(list.result.tools.length > 20 && list.result.tools.every(t => t.description))
})

test('once set up, the MCP server starts the always-on program from this folder, and it serves the app', async () => {
  const init = await run('cli.js', ['init', 'Tester'])
  assert.equal(init.code, 0, init.err)
  const server = spawn(process.execPath, [path.join(ROOT, 'mcp.js')], { cwd: home, env, stdio: ['pipe', 'ignore', 'ignore'] })
  // No tool call beside it: that starts a second one, which waits half a second for the first to be up, and
  // would take its place when the stop below comes sooner.
  server.stdin.write(ask(1, 'initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1' } }))
  for (let i = 0; i < 300 && (!status() || status().starting); i++) await new Promise(resolve => setTimeout(resolve, 100))
  server.kill()
  const st = status()
  assert.equal(st?.version, VERSION)
  assert.match(fs.readFileSync(path.join(env.DIMSUM_HOME, 'bin', 'dimsum-daemon'), 'utf8'), new RegExp(`^# root ${ROOT.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm'))
  const page = await (await fetch(st.app)).text()
  assert.match(page, /<title>.*Dimsum/i)
  assert.match(page, /<script>/)
  assert.equal((await run('cli.js', ['stop'])).code, 0)
  assert.equal(status(), null)
})
