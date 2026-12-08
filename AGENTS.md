# AGENTS.md

## What This Repo Is

`@diversio/pi-cmux` — shared TypeScript library (`npm@11.12.1`) providing
hardened cmux CLI primitives (shell command building/escaping, split panes,
workspace tabs, notifications) consumed by Pi extensions in
`agent-skills-marketplace`. Zero runtime/peer dependencies; Pi compatibility is
structural through `PiExtensionAPI`.

## Commands

```bash
npm install
npm run build                    # Compiles TypeScript via tsc into dist/
```

## Non-Negotiable Rules & Gotchas

- **Zero runtime dependencies:** Keep runtime/peer dependencies empty and Pi
  integration structural via `PiExtensionAPI`.
- **Shell safety:** Route spawned shell commands through `src/escape.ts` /
  `src/launch.ts` hardening helpers rather than ad-hoc string interpolation.
- **Public API exports:** Re-export all public primitives from `src/index.ts`;
  keep breaking changes coordinated with `agent-skills-marketplace/pi-packages/`.

## Completion & Permissions

- Local `npm install` and `npm run build` are safe to run without asking.
- Require explicit authorization before running `npm publish` (triggers
  `prepublishOnly` and publishes to npm), pushing branches, or opening PRs.
