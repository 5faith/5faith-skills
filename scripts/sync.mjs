#!/usr/bin/env node
// 按 sources.json 从上游拉取技能，覆盖写入 skills/。
// skills/ 是生成目录：只改上游或本文件，不要手改里面的内容，下次同步会被覆盖。
import { execFileSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const skillsDir = join(root, 'skills')
const lockPath = join(root, 'synced.json')
const sources = JSON.parse(readFileSync(join(root, 'sources.json'), 'utf8'))

const generated = new Set()
const failures = []

for (const source of sources) {
  const wanted = source.skills === '*' ? ['*'] : source.skills
  const work = mkdtempSync(join(tmpdir(), 'sync-skills-'))
  const args = ['-y', 'skills', 'add', source.repo, '--copy', '-y', '-a', 'claude-code']
  for (const name of wanted) args.push('--skill', name)

  try {
    execFileSync('npx', args, {
      cwd: work,
      stdio: 'inherit',
      shell: process.platform === 'win32',
      env: { ...process.env, SKILLS_CLONE_TIMEOUT_MS: process.env.SKILLS_CLONE_TIMEOUT_MS ?? '900000' },
    })
    const installed = join(work, '.claude', 'skills')
    if (!existsSync(installed)) throw new Error('CLI 没有产出 .claude/skills')
    for (const name of readdirSync(installed)) {
      cpSync(join(installed, name), join(skillsDir, name), { recursive: true, force: true })
      generated.add(name)
      console.log(`✓ ${source.repo} → skills/${name}`)
    }
  } catch (error) {
    failures.push(`${source.repo}: ${String(error.message).split('\n')[0]}`)
    console.error(`✗ ${source.repo} 同步失败`)
  } finally {
    rmSync(work, { recursive: true, force: true })
  }
}

// 清掉上次生成、这次上游已不再提供的目录
const previous = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, 'utf8')) : []
for (const name of previous) {
  if (!generated.has(name)) {
    rmSync(join(skillsDir, name), { recursive: true, force: true })
    console.log(`- 移除 skills/${name}（上游已不提供）`)
  }
}
writeFileSync(lockPath, `${JSON.stringify([...generated].sort(), null, 2)}\n`)

if (failures.length > 0) {
  console.error(`\n${failures.length} 个来源同步失败：\n${failures.join('\n')}`)
  process.exit(1)
}
console.log(`\n完成，共 ${generated.size} 个技能`)
