import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..', '..')
const skillsRoot = resolve(root, 'plugins/nimbou-skills/skills')
const shippedSkills = readdirSync(skillsRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

function read(relativePath) {
  return readFileSync(resolve(root, relativePath), 'utf8')
}

test('nuxt catalog skill files exist and describe validate-then-generate mode', () => {
  const files = [
    'plugins/nimbou-skills/skills/nuxt-catalog/SKILL.md',
    'bin/nb-catalog',
    'install.sh',
    'scripts/setup-codex-full-wrapper.sh',
    'plugins/nimbou-skills/skills/nuxt-catalog/scripts/generate-catalog.ts',
    'plugins/nimbou-skills/skills/nuxt-catalog/scripts/install.sh',
    'plugins/nimbou-skills/skills/nuxt-catalog/reference/catalog-schema.md',
    'plugins/nimbou-skills/skills/nuxt-catalog/reference/taxonomy.md',
  ]

  for (const file of files) {
    assert.equal(existsSync(resolve(root, file)), true, `${file} should exist`)
  }

  const skill = read('plugins/nimbou-skills/skills/nuxt-catalog/SKILL.md')
  assert.match(skill, /validate -> generate/)
  assert.match(skill, /catalog:generate/)
  assert.match(skill, /nb-catalog:validate/)
  assert.match(skill, /\/var\/www\/nimbou-skills\/install\.sh/)
  assert.match(skill, /nb-catalog validate/)
  assert.match(skill, /CATALOG_ROOT/)
  assert.match(skill, /npm --prefix/)
  assert.match(skill, /\.agents\/skills\/nuxt-catalog/)
  assert.match(skill, /install\.sh/)
  assert.match(skill, /Machine Bootstrap/)
  assert.match(skill, /machine-level/i)
  assert.match(skill, /skills\/nuxt-catalog\/scripts\/generate-catalog\.ts/)
  assert.match(skill, /components\.meta\.json/)
  assert.match(skill, /\.generated\/component-catalog\/components\.meta\.json/)
  assert.doesNotMatch(skill, /(^|\n)\s*catalog validate/m)
})

test('Codex distribution manifest exists', () => {
  assert.equal(existsSync(resolve(root, 'plugins/nimbou-skills/.codex-plugin/plugin.json')), true)
  assert.equal(existsSync(resolve(root, '.agents/plugins/marketplace.json')), true)
})

test('nuxt think and plan skills explain catalog-aware design and execution topology', () => {
  const files = [
    'plugins/nimbou-skills/skills/nuxt-think/SKILL.md',
    'plugins/nimbou-skills/skills/nuxt-plan/SKILL.md',
    'plugins/nimbou-skills/skills/nuxt-plan/reference/plan-format.md',
    'plugins/nimbou-skills/skills/nuxt-audit/reference/design-md-template.md',
    'plugins/nimbou-skills/skills/nuxt-audit/reference/guidelines-template.md',
  ]

  for (const file of files) {
    assert.equal(existsSync(resolve(root, file)), true, `${file} should exist`)
  }

  const think = read('plugins/nimbou-skills/skills/nuxt-think/SKILL.md')
  const plan = read('plugins/nimbou-skills/skills/nuxt-plan/SKILL.md')

  assert.match(think, /components\.meta\.json/)
  assert.match(think, /\.generated\/component-catalog\/components\.meta\.json/)
  assert.match(think, /tags`, `category`, and `domain/)
  assert.match(think, /## Think Output/)
  assert.match(think, /This skill owns discovery and design closure/i)
  assert.match(think, /`DESIGN\.md` and `GUIDELINES\.md`/i)
  assert.match(think, /loading, empty, error, and success states/i)
  assert.match(think, /responsive layout shifts/i)
  assert.match(think, /### Direcao visual/)
  assert.match(think, /anti-genericity guardrails/i)
  assert.match(think, /exact file paths and execution waves/i)
  assert.match(plan, /## Scope Check/)
  assert.match(plan, /## Minimal Clarifications Only/)
  assert.match(plan, /Assume `nuxt-think` already closed product and UI decisions\./)
  assert.match(plan, /exact route or page file path/i)
  assert.match(plan, /Do not reopen settled UX, reuse, state, interaction, or responsive decisions/i)
  assert.match(plan, /## Self-Review/)
  assert.match(plan, /## Ondas de Execução/)
  assert.match(plan, /DESIGN\.md/)
  assert.match(plan, /GUIDELINES\.md/)
  assert.match(plan, /catalog verification/i)
  assert.match(plan, /validate -> generate/)
  assert.match(plan, /plan-session-handoff\.md/)
  assert.match(plan, /executing-plans/)
})

test('planning skills hand off a saved plan to a separate execution task', () => {
  const handoff = read('plugins/nimbou-skills/skills/executing-plans/plan-session-handoff.md')
  for (const planner of ['nuxt-plan', 'nestjs-plan', 'laravel-plan', 'change-plan']) {
    assert.match(read(`plugins/nimbou-skills/skills/${planner}/SKILL.md`), /plan-session-handoff\.md/)
  }
  assert.match(handoff, /docs\/plans\/<slug>\/doc\.md/)
  assert.match(handoff, /`model: gpt-6\.2-sol`, `reasoning_effort: medium`/)
  assert.match(handoff, /`gpt-6\.2-sol` with `low` reasoning/)
  assert.match(handoff, /`nimbou-skills:codex-native-task`/)
  assert.match(handoff, /working-tree/)
  assert.match(handoff, /Follow the same execution task through verified completion/)
})

test('native task creation defaults to the interactive CLI and preserves explicit Desktop ownership', () => {
  const skillPath = 'plugins/nimbou-skills/skills/codex-native-task/'
  const skill = read(skillPath + 'SKILL.md')
  const cli = read(skillPath + 'references/interactive-cli.md')

  assert.match(skill, /default to the interactive CLI, including from Codex Desktop/i)
  assert.match(skill, /explicitly requires Desktop to own the first turn/)
  assert.match(skill, /reconcile.*before starting another session/i)
  assert.match(cli, /default creation route/i)
  assert.match(cli, /--sandbox danger-full-access --ask-for-approval never/)
  assert.match(cli, /Verify.*before submitting the first prompt/i)
  assert.match(skill, /Before creating any Codex session.*commit the saved plan/)
  assert.match(skill, /Monitor the same task until the requested work is verified complete/)
  assert.match(cli, /Confirm the plan commit is available before opening the CLI session/)
  assert.match(cli, /`\/app` opens the saved session/)
})

test('shared specification skills are shipped with the tree', () => {
  assert.ok(shippedSkills.includes('doc-domain'))
  assert.ok(shippedSkills.includes('doc-gherkin'))
  assert.ok(shippedSkills.includes('doc-openapi'))
  assert.ok(shippedSkills.includes('change-plan'))
  assert.ok(shippedSkills.includes('laravel-think'))
  assert.ok(shippedSkills.includes('laravel-plan'))
  assert.ok(shippedSkills.includes('feat-spec'))
  assert.ok(shippedSkills.includes('request-review'))
  assert.ok(shippedSkills.includes('apply-review'))
})

test('platform test skills are shipped with the tree', () => {
  assert.ok(shippedSkills.includes('nuxt-test'))
  assert.ok(shippedSkills.includes('nestjs-test'))
  assert.equal(shippedSkills.includes('nestjs-audit-http-tests'), false)
  assert.equal(shippedSkills.includes('nestjs-audit-prisma-repositories'), false)
})

test('core and audit skills document their new guardrails', () => {
  const files = [
    'plugins/nimbou-skills/skills/nestjs-think/SKILL.md',
    'plugins/nimbou-skills/skills/nestjs-plan/SKILL.md',
    'plugins/nimbou-skills/skills/executing-plans/SKILL.md',
    'plugins/nimbou-skills/skills/e2e-test-quality/SKILL.md',
    'plugins/nimbou-skills/skills/nestjs-debug/SKILL.md',
    'plugins/nimbou-skills/skills/nuxt-audit/SKILL.md',
    'plugins/nimbou-skills/skills/nuxt-audit/reference/quality-rules.md',
    'plugins/nimbou-skills/skills/nuxt-test/SKILL.md',
    'plugins/nimbou-skills/skills/nuxt-test/reference/test-conventions.md',
    'plugins/nimbou-skills/skills/nestjs-test/SKILL.md',
    'plugins/nimbou-skills/skills/nestjs-test/reference/test-conventions.md',
    'plugins/nimbou-skills/skills/nuxt-debug/SKILL.md',
  ]

  for (const file of files) {
    assert.equal(existsSync(resolve(root, file)), true, `${file} should exist`)
  }

  const nestjsThink = read('plugins/nimbou-skills/skills/nestjs-think/SKILL.md')
  const nestjsPlan = read('plugins/nimbou-skills/skills/nestjs-plan/SKILL.md')
  const execute = read('plugins/nimbou-skills/skills/executing-plans/SKILL.md')
  const e2eQuality = read('plugins/nimbou-skills/skills/e2e-test-quality/SKILL.md')
  const systematic = read('plugins/nimbou-skills/skills/nestjs-debug/SKILL.md')
  const nuxtAudit = read('plugins/nimbou-skills/skills/nuxt-audit/SKILL.md')
  const qualityRules = read('plugins/nimbou-skills/skills/nuxt-audit/reference/quality-rules.md')
  const testSkill = read('plugins/nimbou-skills/skills/nuxt-test/SKILL.md')
  const testRules = read('plugins/nimbou-skills/skills/nuxt-test/reference/test-conventions.md')
  const nestjsTest = read('plugins/nimbou-skills/skills/nestjs-test/SKILL.md')
  const nestjsTestRules = read('plugins/nimbou-skills/skills/nestjs-test/reference/test-conventions.md')
  const nuxtDebug = read('plugins/nimbou-skills/skills/nuxt-debug/SKILL.md')
  const designMdTemplate = read('plugins/nimbou-skills/skills/nuxt-audit/reference/design-md-template.md')
  const guidelinesTemplate = read('plugins/nimbou-skills/skills/nuxt-audit/reference/guidelines-template.md')
  assert.match(nestjsThink, /^---\nname: nestjs-think/m)
  assert.match(nestjsThink, /NestJS/)
  assert.match(nestjsThink, /Prisma/)
  assert.match(nestjsThink, /Clean Architecture/)
  assert.match(nestjsPlan, /^---\nname: nestjs-plan/m)
  assert.match(nestjsPlan, /repository contracts/i)
  assert.match(nestjsPlan, /Prisma adapters/i)
  assert.match(execute, /wave mode only/i)
  assert.match(execute, /parallel/)
  assert.match(execute, /nimbou-skills:nuxt-plan/)
  assert.match(execute, /wave-structured frontend plans/i)
  assert.match(execute, /spec-reviewer-prompt\.md/)
  assert.match(execute, /followups-template\.md/)
  // Commit cadence is a Step 2 rule, so it is asserted where it is normative. The
  // router restating every executor rule is what let the two drift apart before.
  assert.match(read('plugins/nimbou-skills/skills/executing-plans/prose-execution.md'), /commit once per wave/i)
  assert.doesNotMatch(execute, /task mode/i)
  assert.match(e2eQuality, /^---\nname: e2e-test-quality/m)
  assert.match(e2eQuality, /Classify each failure as test/)
  assert.match(e2eQuality, /Playwright/)
  assert.match(e2eQuality, /Cypress/)
  assert.match(e2eQuality, /bounded user flow/i)
  assert.match(e2eQuality, /nuxt-test/)
  assert.match(e2eQuality, /nestjs-test/)
  assert.match(systematic, /^---\nname: nestjs-debug/m)
  assert.match(systematic, /NestJS/)
  assert.match(systematic, /Prisma/)
  assert.match(systematic, /Clean Architecture/)
  assert.match(systematic, /request, module, use-case, repository, Prisma flow/i)
  assert.match(nuxtAudit, /^---\nname: nuxt-audit/m)
  assert.match(nuxtAudit, /single frontend review pass/i)
  assert.match(nuxtAudit, /nearest `DESIGN\.md` and `GUIDELINES\.md`/i)
  assert.match(nuxtAudit, /Hardening/i)
  assert.match(nuxtAudit, /Performance/i)
  assert.match(nuxtAudit, /Polish/i)
  assert.match(nuxtAudit, /Do not split the review into separate "harden", "extract", "optimize", or "polish" passes/i)
  assert.match(nuxtAudit, /Critico/)
  assert.match(qualityRules, /Design File First/)
  assert.match(qualityRules, /Extraction and Reuse/)
  assert.match(qualityRules, /Hardening/)
  assert.match(qualityRules, /Performance/)
  assert.match(qualityRules, /Polish/)
  assert.match(qualityRules, /Vuetify/)
  assert.match(testSkill, /module-bounded Playwright and E2E discipline/i)
  assert.match(testSkill, /test, the frontend, the environment\/setup/i)
  assert.match(testSkill, /critical happy path/i)
  assert.match(testSkill, /Use `nimbou-skills:nuxt-debug` when the main job is to investigate/i)
  assert.match(testRules, /getByRole\(\)/)
  assert.match(testRules, /getByTestId\(\)/)
  assert.match(testRules, /waitForTimeout\(\)/)
  assert.match(nestjsTest, /^---\nname: nestjs-test/m)
  assert.match(nestjsTest, /Read `reference\/test-conventions\.md` before changing tests\./i)
  assert.match(nestjsTest, /use `nestjs-debug` when the main task is to investigate runtime behavior before deciding how to test it/i)
  assert.match(nestjsTest, /Use this skill when the main job is:/i)
  assert.match(nestjsTest, /gherkin-driven mode/i)
  assert.match(nestjsTest, /audit mode/i)
  assert.match(nestjsTest, /stabilize mode/i)
  assert.match(nestjsTest, /## Workflow/)
  assert.match(nestjsTest, /nestjs-http-test-auditor/i)
  assert.match(nestjsTest, /prisma-repository-test-auditor/i)
  assert.match(nestjsTestRules, /bounded backend flow or persistence slice/i)
  assert.match(nestjsTestRules, /explicit HTTP status, payload shape, and database state assertions/i)
  assert.match(nestjsTestRules, /nestjs-debug/i)
  assert.match(nuxtDebug, /^---\nname: nuxt-debug/m)
  assert.match(nuxtDebug, /Chrome DevTools MCP/i)
  // The server this repo installs is `chrome-devtools`, so its tools are
  // `mcp__chrome-devtools__*`. An underscored prefix names a server that does not
  // exist, and every tool call in this skill silently fails to resolve.
  assert.match(nuxtDebug, /mcp__chrome-devtools__take_snapshot/)
  assert.doesNotMatch(nuxtDebug, /mcp__chrome_devtools__/)
  assert.match(nuxtDebug, /Playwright/)
  assert.match(nuxtDebug, /hydration/i)
  assert.match(nuxtDebug, /NO FRONTEND FIXES BEFORE LIVE BROWSER EVIDENCE/)
  assert.match(nuxtDebug, /QA inventory/i)
  assert.match(nuxtDebug, /Boundary With `nuxt-test`/)
  assert.match(designMdTemplate, /Nuxt Frontend DESIGN\.md Template/)
  assert.match(designMdTemplate, /version: alpha/)
  assert.match(designMdTemplate, /## Overview/)
  assert.match(designMdTemplate, /Primary register/i)
  assert.match(designMdTemplate, /## Colors/)
  assert.match(designMdTemplate, /## Components/)
  assert.match(designMdTemplate, /## Do's and Don'ts/)
  assert.match(guidelinesTemplate, /Nuxt Frontend GUIDELINES\.md Template/)
  assert.match(guidelinesTemplate, /primary register/i)
  assert.match(guidelinesTemplate, /## Component Architecture/)
  assert.match(guidelinesTemplate, /## Hardening Expectations/)
  assert.match(guidelinesTemplate, /## Audit Expectations/)
})

test('Codex design and merge skills are packaged', () => {
  assert.match(read('plugins/nimbou-skills/skills/craft-setup/SKILL.md'), /^---\nname: craft-setup/m)
  assert.match(read('plugins/nimbou-skills/skills/merge-pr/SKILL.md'), /^---\nname: merge-pr/m)
})

test('planners and executing-plans wire the Role: routing contract', () => {
  const nestjsPlan = read('plugins/nimbou-skills/skills/nestjs-plan/SKILL.md')
  const nuxtPlan = read('plugins/nimbou-skills/skills/nuxt-plan/SKILL.md')
  const nuxtPlanFormat = read('plugins/nimbou-skills/skills/nuxt-plan/reference/plan-format.md')
  const execute = read('plugins/nimbou-skills/skills/executing-plans/prose-execution.md')
  const executeImplementer = read('plugins/nimbou-skills/skills/executing-plans/implementer-prompt.md')
  const executeSpec = read('plugins/nimbou-skills/skills/executing-plans/spec-reviewer-prompt.md')

  assert.match(nestjsPlan, /## Role Mapping/)
  assert.match(nestjsPlan, /\*\*Role:\*\*/)
  assert.match(nestjsPlan, /prisma-schema-author/)
  assert.match(nestjsPlan, /prisma-repository-author/)
  assert.match(nestjsPlan, /nestjs-usecase-author/)
  assert.match(nestjsPlan, /nestjs-controller-author/)

  assert.match(nuxtPlan, /## Role Mapping/)
  assert.match(nuxtPlan, /vue-component-author/)
  assert.match(nuxtPlan, /nuxt-composable-author/)
  assert.match(nuxtPlan, /nuxt-page-author/)
  assert.match(nuxtPlan, /\| Acao \| Caminho \| Onda \| Role \| Depende de \|/)

  assert.match(nuxtPlanFormat, /Role per file/)
  assert.match(nuxtPlanFormat, /vue-component-author/)
  assert.match(nuxtPlanFormat, /nuxt-composable-author/)
  assert.match(nuxtPlanFormat, /nuxt-page-author/)

  assert.match(execute, /## Role Routing/)
  for (const slug of [
    'prisma-schema-author',
    'prisma-repository-author',
    'nestjs-usecase-author',
    'nestjs-controller-author',
    'vue-component-author',
    'nuxt-composable-author',
    'nuxt-page-author',
  ]) {
    assert.match(execute, new RegExp(slug), `executing-plans prose path should list ${slug} in Role Routing`)
  }
  assert.match(execute, /Fallback:.*general-purpose/i)
  assert.match(execute, /Never infer a role from the file path/i)

  assert.match(executeImplementer, /\[ROLE\]/)
  assert.match(executeImplementer, /spawn_agent:/)
  assert.match(executeImplementer, /codex-role-briefs\.md/)
  assert.match(executeSpec, /## Role Under Review/)
  assert.match(executeSpec, /\[ROLE\]/)
})

test('browser-smoke ships as a standalone skill and is wired into executing-plans', () => {
  const files = [
    'plugins/nimbou-skills/skills/browser-smoke/SKILL.md',
    'plugins/nimbou-skills/skills/browser-smoke/reference/environment-discovery.md',
  ]
  for (const file of files) {
    assert.equal(existsSync(resolve(root, file)), true, `${file} should exist`)
  }

  const smoke = read('plugins/nimbou-skills/skills/browser-smoke/SKILL.md')
  assert.match(smoke, /^---\nname: browser-smoke/m)
  assert.ok(shippedSkills.includes('browser-smoke'))

  // The two rules that keep the lens honest: it never invents a pass, and it never
  // blames the code for an environment that was never usable.
  assert.match(smoke, /health-check|Health check/i)
  assert.match(smoke, /route the change did not\s+touch/i)
  assert.match(smoke, /integrated browser/i)
  assert.match(smoke, /Chrome DevTools MCP/)
  assert.ok(
    smoke.indexOf('integrated browser') < smoke.indexOf('Chrome DevTools MCP'),
    'Codex must prefer its integrated browser before Chrome DevTools MCP',
  )
  assert.match(
    smoke,
    /If a driver fails to launch or attach, try the next available driver/i,
    'a failed driver must not hide a later fallback',
  )
  assert.ok(
    smoke.indexOf('Chrome DevTools MCP') < smoke.indexOf('Playwright MCP'),
    'Playwright remains the fallback after Chrome DevTools MCP',
  )
  assert.match(
    smoke,
    /Playwright MCP[^\n]*use an already available session as the final fallback/i,
    'Playwright must run when Chrome DevTools MCP is unavailable',
  )
  assert.doesNotMatch(smoke, /Playwright MCP[^\n]*only when the user explicitly requests/i)
  assert.match(smoke, /skip the smoke and say so loudly/i)
  assert.match(smoke, /Do not install a browser toolchain solely for this smoke or report an\s+unexecuted flow as verified/i)
  assert.match(smoke, /screenshot/i)
  assert.match(smoke, /A claim that a flow worked is not evidence that it ran/)
  // Flows come from the promise, not the file list — the distinction the whole
  // skill exists for.
  assert.match(smoke, /Derive the flows from what was promised/i)
  assert.match(smoke, /`report`/)
  assert.match(smoke, /`fix`/)
  // Boundary against the three skills it would otherwise duplicate.
  assert.match(smoke, /nimbou-skills:nuxt-debug/)
  assert.match(smoke, /nimbou-skills:nuxt-test/)
  assert.match(smoke, /This skill writes no tests/)

  const env = read('plugins/nimbou-skills/skills/browser-smoke/reference/environment-discovery.md')
  assert.match(env, /Never assume 3000/i, 'a worktree collides with the main checkout on the default port')
  assert.match(env, /Cleanup/)
  assert.match(env, /Editing `\.env`/, 'mutating the project to make the app start makes the smoke its own variable')

  // Step 5 must exist in the normative prose, not only in the workflow — Codex runs
  // the prose path and would otherwise silently lose the lens.
  const prose = read('plugins/nimbou-skills/skills/executing-plans/prose-execution.md')
  assert.match(prose, /## Step 5: Browser Smoke/)
  assert.match(prose, /`report` mode/)
  assert.match(prose, /\*\*`SKIPPED` is not a failure\.\*\*/)
  assert.match(prose, /at most once/, 'the fix cycle reopens twice, not forever')
  assert.match(prose, /browser-issue/)

  const template = read('plugins/nimbou-skills/skills/executing-plans/followups-template.md')
  assert.match(template, /`browser-issue`/)

  const router = read('plugins/nimbou-skills/skills/executing-plans/SKILL.md')
  assert.match(router, /nimbou-skills:browser-smoke/)
})

test('planners require a task to declare every file it tells the implementer to edit', () => {
  // The 2026-08-09 run stopped on wave 1 because a task said to add the inverse side
  // of a relation in `file.prisma` and no task listed that file. The implementer was
  // right to refuse to widen its own boundary; the plan was wrong to make it choose.
  const planners = [
    'plugins/nimbou-skills/skills/nestjs-plan/SKILL.md',
    'plugins/nimbou-skills/skills/nuxt-plan/SKILL.md',
    'plugins/nimbou-skills/skills/fullstack-plan/SKILL.md',
    'plugins/nimbou-skills/skills/laravel-plan/SKILL.md',
  ]

  for (const file of planners) {
    const body = read(file)
    assert.match(body, /## Self-Review/, `${file} should have a self-review`)
    assert.match(body, /Write-set completeness/i, `${file} must check that Files covers every edited path`)
    assert.match(
      body,
      /every concrete file path[\s\S]{0,240}`Files`/i,
      `${file} must tie paths named in the task body to its Files field`,
    )
  }
})

test('planners forbid a task from consuming a sibling in its own wave', () => {
  // The 2026-08-10 fullstack plan put a shared composition service inside the task
  // that also implemented the first of its two consumers, and both consumers sat in
  // the same wave. Nothing in the self-reviews caught it: the only serialization check
  // compared frontend tasks against backend ones. Worse, `executing-plans` coalesces
  // same-Role tasks into one implementer that runs them in order, so the pair would
  // have worked whenever the cap put them in the same lane — a defect that passes and
  // returns after an unrelated reordering.
  const planners = [
    'plugins/nimbou-skills/skills/nestjs-plan/SKILL.md',
    'plugins/nimbou-skills/skills/nuxt-plan/SKILL.md',
    'plugins/nimbou-skills/skills/fullstack-plan/SKILL.md',
    'plugins/nimbou-skills/skills/laravel-plan/SKILL.md',
  ]

  for (const file of planners) {
    const body = read(file)
    assert.match(
      body,
      /same wave|its \*\*own\*\* wave|own wave/i,
      `${file} must tell the planner to check for a producer inside the same wave`,
    )
    assert.match(
      body,
      /same declarations as Task/i,
      `${file} must reject a Consome written as a pointer to a sibling task`,
    )
  }
})

test('planners forbid tombstone task headings and prose in the Role field', () => {
  // Both are parse hazards, not style: every `#### Task N` heading is dispatched, and
  // `Role` is copied verbatim into the agent type. A heading kept to explain removed
  // work opens an implementer to read the word "removed"; a justification written into
  // `Role` becomes a nonexistent agent type.
  const planners = [
    'plugins/nimbou-skills/skills/nestjs-plan/SKILL.md',
    'plugins/nimbou-skills/skills/nuxt-plan/SKILL.md',
    'plugins/nimbou-skills/skills/fullstack-plan/SKILL.md',
    'plugins/nimbou-skills/skills/laravel-plan/SKILL.md',
  ]

  for (const file of planners) {
    const body = read(file)
    assert.match(body, /tombstone/i, `${file} must forbid a task heading kept for removed work`)
    assert.match(
      body,
      /verbatim into the agent type/i,
      `${file} must say why the Role field cannot hold prose`,
    )
  }
})

test('fullstack-plan warns that dispatch count is not task count', () => {
  // `executing-plans` coalesces by Role (one implementer per Role per wave, cap three).
  // A planner that sizes a wave by counting tasks advises on a run that does not exist.
  const body = read('plugins/nimbou-skills/skills/fullstack-plan/SKILL.md')
  assert.match(body, /Dispatch is not task count/i)
  assert.match(
    body,
    /one implementer per `Role` per wave/i,
    'fullstack-plan must state the coalescing rule it is warning about',
  )
  assert.match(
    body,
    /hide an intra-wave dependency|can be masked|masked/i,
    'fullstack-plan must link coalescing to the intra-wave dependency hazard',
  )
})

test('every planner states the coalescing rule and the ordering it implies', () => {
  // fullstack-plan carried this alone, so the two planners that actually emit backend
  // and frontend waves were free to size a wave by counting tasks — and to interleave
  // same-Role tasks, which makes greedy coalescing split a producer from its consumer.
  for (const plan of ['nestjs-plan', 'laravel-plan', 'nuxt-plan', 'fullstack-plan']) {
    const body = read(`plugins/nimbou-skills/skills/${plan}/SKILL.md`)
    assert.match(body, /Dispatch is not task count/i, `${plan} must warn that dispatch is not task count`)
    assert.match(body, /one implementer per `Role` per wave/i, `${plan} must state the coalescing rule`)
  }

  for (const plan of ['nestjs-plan', 'laravel-plan', 'nuxt-plan']) {
    const body = read(`plugins/nimbou-skills/skills/${plan}/SKILL.md`)
    assert.match(
      body,
      /contiguously, in dependency order/i,
      `${plan} must require same-Role tasks to be ordered contiguously — coalescing is greedy over the document`,
    )
  }
})

test('nestjs-plan sizes a task by behavior, not by a wall-clock estimate', () => {
  // "typically 2-5 minutes" pushed the planner to slice one behavior into four tasks,
  // which splits RED from GREEN across two implementers and pays setup twice.
  const body = read('plugins/nimbou-skills/skills/nestjs-plan/SKILL.md')
  assert.doesNotMatch(body, /2-5 minutes/i, 'task size must not be expressed as a duration')
  assert.match(body, /one behavior with one RED/i, 'nestjs-plan must define the task unit as one behavior + one RED')
})

test('executing-plans reports agent dispatches', () => {
  assert.match(read('plugins/nimbou-skills/skills/executing-plans/SKILL.md'), /total agent count/)
})

test('delegating skills respect the GPT-6.2 Sol medium ceiling', () => {
  for (const skill of [
    'executing-plans/prose-execution.md',
    'dispatching-parallel-agents/SKILL.md',
    'request-review/SKILL.md',
    'nestjs-refactor/SKILL.md',
  ]) {
    const body = read(`plugins/nimbou-skills/skills/${skill}`)
    assert.match(body, /gpt-6\.2-sol/)
    assert.match(body, /medium/)
  }
  assert.match(read('plugins/nimbou-skills/skills/executing-plans/prose-execution.md'), /explicitly authorized\s+multi-agent execution/)
  assert.match(read('plugins/nimbou-skills/skills/request-review/SKILL.md'), /explicitly authorized a\s+multi-agent review/)
})

test('fullstack-plan resolves the final-wave Role exception instead of leaving it to guesswork', () => {
  // fullstack-plan said every task carries every field; nestjs-plan said the nestjs-test
  // wave declares no Role. The contradiction was resolved by filling Role with prose.
  const body = read('plugins/nimbou-skills/skills/fullstack-plan/SKILL.md')
  assert.match(
    body,
    /one exception[\s\S]{0,400}nestjs-test final wave|nestjs-test` final wave declares \*\*no `Role`\*\*/i,
    'fullstack-plan must name the final-wave Role exception explicitly',
  )
})

test('apply-review requires an inventory before a "single point" fix', () => {
  const body = read('plugins/nimbou-skills/skills/apply-review/SKILL.md')
  assert.match(body, /Enumerate Before Fixing/i)
  assert.match(body, /grep the pattern/i, 'listing occurrences is the cheap step that gets skipped')
  assert.match(body, /assert the whole set/i, 'the test for this fix is the inventory, not the reported case')
})
