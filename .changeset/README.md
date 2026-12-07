# Changesets

Every PR that changes a published package adds a changeset: run `pnpm changeset`, pick the package and bump type, and commit the generated file. On merge to `main`, the release workflow opens a "Version Packages" PR; merging that PR publishes to npm.
