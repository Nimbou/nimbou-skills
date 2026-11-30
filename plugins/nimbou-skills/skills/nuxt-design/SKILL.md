---
name: nuxt-design
description: Prototype pages or flows in Nuxt or local HTML, review a local HTML prototype, redesign Nuxt/Vue component families, or apply an approved visual redesign. Use nuxt-component-harden for isolated Vitest Browser Mode validation.
---

# Nuxt Design

Read the nearest `DESIGN.md` and `GUIDELINES.md` for the target area, the installed stack, the existing components, and the catalog if available. Use the product's tokens, wrappers, and interaction conventions. Consult `nimbou-skills:modern-web-guidance` when layout, HTML, browser APIs, motion, or accessibility decisions need verification.

## Choose the workflow

- **Isolated prototype of a page, screen, or flow:** follow the steps below. For a branded component demo, also consult the [component redesign workflow](reference/component-redesign.md).
- **Redesign of an existing component family or application of an approved design:** follow the [component redesign workflow](reference/component-redesign.md), including the rendering and navigation checks in real consumers.
- **Comparison of several directions:** use `nimbou-skills:craft-explore`. For shared tokens or component design decisions, consult `nimbou-skills:nuxt-think` in design system mode.
- **Read-only review:** for a standalone HTML prototype, follow the [visual critique checklist](../nuxt-audit/reference/visual-critique.md) and report findings. For an existing Nuxt implementation, use `nimbou-skills:nuxt-audit`.
- **Isolated component matrix in Vitest Browser Mode:** use `nimbou-skills:nuxt-component-harden`. New production features that require product or contract decisions follow `nimbou-skills:nuxt-think`.

## Build and review a prototype

For `feat-spec` or `change-plan`, use the fullstack prototype coverage below as you work through these steps.

1. Identify each affected screen, its audience, its job, and its main action. For an existing product, locate the actual entry point, route, and host component. Record where the change appears, which components the user specified, and the scope of any layout changes. Ask about choices that materially affect an unresolved direction. When the user asks to create or update the visual rules, use `nimbou-skills:craft-setup`. A bounded prototype can proceed with stated assumptions when guides are missing.
2. Use the [state inventory](../nuxt-think/reference/interface-states.md) to identify the states worth showing. Use representative fictional data, including long labels and realistic counts. Show the full host screen for states that affect the layout, when surrounding content matters to the review, or when the user asks for the complete screen. Show local states such as a row error in the region where they occur.
3. Build the demo in a development-only preview with local interactions and fixtures. For an incremental change in an existing Nuxt app, use its installed framework versions and reuse the product's actual page or component composition, layout, navigation, tokens, and controls. Apply visual and structural changes within the requested scope. Reuse user-specified components from source and treat their use as an acceptance criterion. For a new flow, use the project's preview surface or an isolated local Nuxt demo. Use standalone HTML/CSS only when the user requests it or a concrete blocker prevents a Nuxt preview. State the blocker and what the fallback cannot demonstrate. For a requested visual guide that mirrors code, use `nimbou-skills:craft-sync`.
4. Render the main screen and applicable states at representative wide and narrow widths. For an incremental change, compare the actual product screen and the demo with equivalent data at matching viewport widths. Check the surrounding layout and navigation along with the requested interactions. Use the [visual critique checklist](../nuxt-audit/reference/visual-critique.md), repair scoped findings and compare a fresh render using the same data and viewport. Use the available Codex browser for real rendering. Record intentional differences and any states, widths, or comparisons still missing browser evidence.
5. Deliver the demo path, the design decisions, the states and widths checked, and any open choices. Applying the prototype to product code requires an implementation request or an existing approval that includes application.

## Prototype for fullstack planning

When `feat-spec` or `change-plan` calls for a prototype, cover every in-scope screen and every applicable state at the level of the requested change. Map each Gherkin scenario or inline acceptance case to its product entry point and the preview route, control, dialog or step that demonstrates it, including applicable role variants. Add applicable interface states from the inventory, including loading, empty, error, success, and permission differences. Mark states outside the requested scope in the coverage list.

For example, show a new task comment author badge in the existing discussion, reachable from the task's usual entry point.

Build a runnable demo before backend design. Connect the flow and provide deterministic ways to reach every covered state, such as a scenario menu, fixture switch, or direct link. Label preview-only controls so the product navigation stays clear. Render and inspect every covered screen and state, including supported layout variants where they affect the result. Track the product path, preview control, widths checked, and evidence or verification gaps. Return the demo and coverage to the calling workflow for user approval. On revisions, retain prior decisions and component requirements, update the affected views, and recheck the affected coverage.
