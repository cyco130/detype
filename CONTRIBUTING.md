# Contributing

Thanks for considering a contribution. For non-obvious conventions and the project's quirks, see [AGENTS.md](./AGENTS.md).

## Setup

```sh
pnpm install
```

Local development expects the latest minor of the most recent Node LTS, and a recent pnpm. The published package supports a broader range — every active LTS and every Current release — but dev/build scripts may rely on features that landed in recent LTS minors.

Concrete pins live in `engines.node` ([packages/detype/package.json](packages/detype/package.json), the published support range) and `packageManager` (root `package.json`, the pnpm version; the `pnpm/action-setup` step in `.github/workflows/*.yml` reads it from there). Renovate keeps both current.

## Layout

- [packages/detype/](packages/detype/) — the published library and CLI.
- [ci/](ci/) — internal e2e test suite, run via `pnpm run ci`. Exercises the built CLI against the fixture files in [packages/detype/test-files/](packages/detype/test-files/).

## Common commands

```sh
pnpm dev      # watch-build the package
pnpm build    # one-off build
pnpm test     # full suite: package tests + Oxfmt check
pnpm run ci   # e2e tests against the built CLI (pnpm ci is a builtin alias for install, not this script)
pnpm format   # format the repo with Oxfmt
```

Inside the package, `pnpm test` runs `test:typecheck` (tsc), `test:lint` (oxlint), `test:unit` (vitest), and `test:package` (publint).

## Code style and commits

Oxfmt and Oxlint are authoritative — running `pnpm format` and `pnpm test:lint` should leave nothing to argue about. Pre-commit hooks (husky + lint-staged) auto-format staged files.

If you'd rather run formatters by hand, opt out of the hooks per-commit with `git commit --no-verify` (or `-n`), or for the whole shell session with `export HUSKY=0`. Either is fine — just make sure CI is green before you push.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`, `release:`.

## Pull requests

- One logical change per PR.
- Code-quality CI ([.github/workflows/cq.yml](.github/workflows/cq.yml)) and cross-platform e2e CI ([.github/workflows/ci.yml](.github/workflows/ci.yml)) must pass.
- A maintainer will review and merge.

## Releases

Releases are cut by a maintainer via the `Publish to NPM` workflow in GitHub Actions, which runs `./version <semver>` and publishes to npm via `pnpm -r publish`.
