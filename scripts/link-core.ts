/**
 * Points a template at a local checkout of the core repo instead of npm (unreleased changes,
 * and CI until a version is published): the Fyrqo dependencies become `link:` entries.
 *
 *   bun scripts/link-core.ts <template> <core checkout>
 *
 * The checkout needs `bun install` first. Rust templates find the local crates through the
 * linked CLI (it patches `fyrqo` from crates.io to the checkout).
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const [templateArg, coreArg] = process.argv.slice(2)
if (!templateArg || !coreArg) {
  console.error('usage: bun scripts/link-core.ts <template> <core checkout>')
  process.exit(1)
}
const template = resolve(templateArg)
const core = resolve(coreArg)
// packages/fyrqo since RFC 0010 (one package); packages/cli before it.
if (!['fyrqo', 'cli'].some((d) => existsSync(join(core, 'packages', d, 'package.json')))) {
  console.error(`link-core: ${core} is not a checkout of fyrqo/fyrqo`)
  process.exit(1)
}
const run = (cmd: string[], cwd: string): void => {
  const r = Bun.spawnSync(cmd, { cwd, stdout: 'ignore', stderr: 'pipe' })
  if (r.exitCode !== 0) throw new Error(`${cmd.join(' ')} (in ${cwd}): ${r.stderr.toString()}`)
}
const dirs = new Map<string, string>()
for (const f of new Bun.Glob('packages/**/package.json').scanSync(core)) {
  if (f.includes('node_modules')) continue
  const m = JSON.parse(readFileSync(join(core, f), 'utf8')) as { name: string; private?: boolean }
  if (!m.private) dirs.set(m.name, join(core, f, '..'))
}
interface Manifest {
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
}

const linked = new Set<string>()
const workspaces = new Bun.Glob('{apps,packages}/*/package.json').scanSync(template)
for (const path of ['package.json', ...workspaces]) {
  const file = join(template, path)
  const pkg: Manifest = JSON.parse(readFileSync(file, 'utf8'))
  let changed = false
  for (const deps of [pkg.dependencies, pkg.devDependencies]) {
    if (!deps) continue
    for (const name of Object.keys(deps)) {
      if (name !== 'fyrqo' && !name.startsWith('@fyrqo/')) continue
      const dir = dirs.get(name)
      if (!dir) throw new Error(`link-core: ${name} is not in ${core}`)
      if (!linked.has(name)) run(['bun', 'link'], dir)
      linked.add(name)
      deps[name] = `link:${name}`
      changed = true
    }
  }
  if (changed) writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`)
}
if (!linked.size) throw new Error(`link-core: no Fyrqo dependency in ${templateArg}`)
run(['bun', 'install'], template)
console.log(`${templateArg}: linked to ${core}`)
