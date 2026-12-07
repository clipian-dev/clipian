# AGENTS.md

Docs: Obsidian vault folder `Clip`

Open-source tooling for Clipian (pnpm monorepo). `packages/cli` publishes the `clipian` npm package.

- Node >= 20, pnpm (version pinned in `packageManager`). ESM + TypeScript (NodeNext).
- Checks: `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build`.
- Every PR that changes a published package needs a changeset (`pnpm changeset`). Never bump versions or publish by hand; the Release workflow does it via npm trusted publishing.
- Never commit Pro template source, license keys or Polar tokens. Pro templates live in R2 behind the registry worker.
- In Polar-facing text, describe Clipian as code templates + CLI; no AI model is hosted.
