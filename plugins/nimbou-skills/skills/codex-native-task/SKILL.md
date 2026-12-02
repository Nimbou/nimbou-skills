---
name: codex-native-task
description: Use when the user asks to create or start a persistent Codex task, including requests from Codex Desktop and tasks with Full Access, a model, reasoning effort, or a Git worktree. The interactive CLI is the default creation route.
---

# Create a Native Codex Task

Create, start, and follow a persistent Codex task through completion. Default to the interactive CLI, including from Codex Desktop. A saved CLI task can be opened in Desktop and continued there.

## Close the handoff

Resolve the purpose, target checkout, model, and reasoning effort from the conversation and applicable model policy. Carry forward the user's scope, validation preferences, unresolved decisions, and subagent restrictions. Ask only about decisions that materially affect creation.

Default to `gpt-6.2-sol` with `low` reasoning unless the user or an authorized handoff specifies another model and effort.

Always create with **Full Access** (`sandbox: "danger-full-access"` and `approvalPolicy: "never"`). Verify the effective permissions on the target before submitting the initial prompt. If a mismatch is discovered after submission, preserve the ID and receipt, stop the turn through the owning client if possible, and report the mismatch. Keep global configuration unchanged.

For plan execution, include the saved plan path and source checkout. A task receiving a draft resolves its open decisions before implementation. Task creation requires authorization and does not authorize production changes, deployment, merging, or additional agents. Start the separate task instead of implementing in the source conversation.

## Select a creation route

| Request | Creation route |
|---|---|
| Persistent task, CLI execution, or a saved task that can later be opened in Desktop | Use the [interactive CLI](references/interactive-cli.md) on the intended host. The terminal owns the first turn. |
| Desktop must own the first turn, including a request to use the current Desktop client | Use the Desktop task tool when it can apply and verify Full Access for this request. Use the Desktop composer through supported UI controls when the user requests that interaction. |
| Current CLI/TUI or its local App Server explicitly requested | Use the current client's native task tool if it can target the checkout and verify Full Access. Otherwise use the [local App Server helper](references/local-api.md) against the verified, already-running server for the active CLI/TUI thread. |

If the user explicitly requires Desktop to own the first turn, use only Desktop creation. When a previous submission may already have created a task, reconcile the owning client's inventory and the receipt before starting another session.

Verify checkout, model, effort, and Full Access in the selected composer or CLI session before submitting. If the selected route cannot establish Full Access or meet the required ownership, report the specific blocker before submitting a prompt. When the user requests the current client, use the host context or the user's identification. If that is inconclusive, use `python <skill-dir>/scripts/native_task.py detect` to check the launcher hint. Ask which client they want if the result remains ambiguous and affects routing.

Use the standard interactive CLI for terminal-owned tasks. Do not launch or restart a standalone App Server, open a temporary control socket, or use `codex exec` in place of an interactive or Desktop-owned task.

## Prepare the checkout

**Required sub-skill:** Use `nimbou-skills:using-git-worktrees` for isolation, setup, and baseline checks. Resolve the base revision from the requested branch or plan, or from the source checkout's current HEAD. When preparing the worktree yourself, create it at the explicit base revision and target that exact checkout. If Desktop provisions the worktree, pin its starting branch and revision.

Reuse a worktree only when it is already dedicated to this task, including retries. Use the source checkout only at the user's explicit request. Verify the checkout path and revision. Carry forward only the plan and supporting files required by the authorized starting state.

Before creating any Codex session for plan execution, commit the saved plan in Git. If the selected starting revision already contains the exact plan, reuse its verified commit. Otherwise create a local commit limited to the plan and its required versioned references in the prepared worktree. If Desktop will provision the worktree, prepare that commit on a local branch it can start from. Keep unrelated changes out of the commit. Verify the exact plan at its relative path in the launch revision (for example, with `git show <revision>:<plan-path>`). Record the plan commit and the launch revision in the receipt and include them, the checkout, the plan path, and baseline checks in the handoff. Resolve any preparation blocker before launching the new task.

## Create and start

1. Record the intended route, checkout, base revision, model, effort, and Full Access in one durable receipt. Record the returned native ID as soon as it is available. For the CLI App Server helper, follow the local API guide and pass `--authorized` to record consent already given.
2. Verify the native task ID, effective model and effort, Full Access policies, worktree, and observed turn state. For a current-client launch, verify the new ID and turn in that client's inventory or thread reader. Check Desktop inventory when visibility there is requested or can be verified. For a CLI launch, use the documented Desktop handoff when appropriate and report where the turn started.

On an uncertain outcome, reconcile using the same receipt and owning client before retrying. Retry creation only after verifying the earlier attempt created no task.

## Follow through completion

Monitor the same task until the requested work is verified complete. Use bounded waits with the owning client's status interface. Use the live PTY for the interactive CLI, `wait_threads` with the saved ID and cursor in Desktop when available, or the verified App Server thread reader for that route. Keep following after the first turn if the task has remaining work. Review the final result and the requested validation evidence before reporting completion.

Report meaningful progress and relay any decision or approval required from the user. Handle recoverable failures within scope and resume monitoring the same task. If completion is blocked by an action only the user can take or by loss of access to the task, report the exact blocker and the last verified status.

## Report

Give the route, task ID and name, verified model and effort, Full Access, checkout, plan commit when applicable, and verified outcome. State separately which client owns execution and whether the saved task is visible in Desktop.
