# WolverineCommit.Snake

An animated SVG snake that eats its way through your GitHub contribution graph — themed around [Wolverine](https://github.com/WolverineFx/wolverine), the .NET event-driven application framework.

Instead of just a snake, think of it as a small event-driven system running on your profile:

- **The head is a Command.** Wherever the head moves next, a Command is being dispatched to a Handler.
- **Eating a cell is a Handler processing it.** Each contribution cell is a unit of work waiting to be handled.
- **The body is the message bus.** A fixed-length trail of body segments follows the head — messages in flight on the bus, not an ever-growing game-of-Snake tail.
- **Eating a cell marks it handled.** As the head passes over a contribution it fades out, like a domain event being consumed by its handler.

The snake crawls the contribution grid one cell at a time — a true, contiguous Snake that can never overlap its own body or detach from it — hunting toward your commits and eating each one as it reaches it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/MikeYC-Wang/WolverineCommit.Snake/output/dist/contribution-title-dark.svg" />
  <img src="https://raw.githubusercontent.com/MikeYC-Wang/WolverineCommit.Snake/output/dist/contribution-title-light.svg" width="100%" alt="港の軌跡 — Contribution Snake" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/MikeYC-Wang/WolverineCommit.Snake/output/dist/contribution-snake-dark.svg" />
  <img src="https://raw.githubusercontent.com/MikeYC-Wang/WolverineCommit.Snake/output/dist/contribution-snake-light.svg" width="100%" alt="Mike Wang GitHub Contribution Snake" />
</picture>

## Usage

Copy the two `<picture>` blocks above into your profile README for **Minato — Morning Harbor** (light) and **Minato — Harbor Lights** (dark). Both use the same contribution data and route. The original `output` URL remains available for a dark-only embed:

```markdown
![wolverine-snake](https://raw.githubusercontent.com/MikeYC-Wang/WolverineCommit.Snake/output/dist/wolverine-snake.svg)
```

A GitHub Actions workflow (`.github/workflows/generate-snake.yml`) regenerates all five SVGs daily at 00:00 UTC, on every push to `main`, and on manual dispatch, then publishes them to `dist/` on `output`. The new URLs become available after the first successful run with these changes.

## Running locally

```bash
npm install
npm run build
GITHUB_TOKEN=<a token with read:user scope> node dist/index.js --username <github-login> --output dist/wolverine-snake.svg
```

## Development

```bash
npm test        # vitest unit tests, including adversarial pathfinding fixtures
npm run build   # TypeScript -> dist/
```

The default output generates both titles and snakes alongside `dist/wolverine-snake.svg`. A custom `--output` path writes only the dark snake. Edit [theme.ts](./src/render/theme.ts) for colors and timing. The SVGs are transparent; the title lettering is outlined from Noto Serif TC and requires no font downloads.

## License

MIT — see [LICENSE](./LICENSE).

## Credit

Inspired by the "GitHub contribution snake" genre of profile widgets popularized by projects like [Platane/snk](https://github.com/Platane/snk) — this project is an independent, from-scratch implementation with its own pathfinding and rendering, not a fork.
