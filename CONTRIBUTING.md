# Contributing to African Smart City Toolkit

Thank you for your interest in contributing. This project exists to make African geospatial data accessible to every developer who needs it. Every contribution — code, documentation, data, or feedback — matters.

---

## Ways to Contribute

- **Fix bugs** — look for issues labeled `bug`
- **Add features** — look for issues labeled `good first issue` or `enhancement`
- **Improve docs** — fix typos, add examples, translate content
- **Add data** — contribute sample datasets for new cities or regions
- **Write tutorials** — help beginners build their first African city map

---

## Development Setup

### Requirements

- Node.js 18+
- npm 9+
- Python 3.9+ (for terrain tools)
- GDAL (`brew install gdal` or `apt install gdal-bin`)
- Git

### Fork and Clone

```bash
# Fork the repo on GitHub, then:
git clone https://github.com/YOUR_USERNAME/african-smart-city-toolkit.git
cd african-smart-city-toolkit
```

### Install Dependencies

```bash
npm install
```

This installs all workspace packages via npm workspaces.

### Build All Packages

```bash
npm run build
```

### Run Tests

```bash
npm test
```

### Run a Specific Package

```bash
cd packages/nigeria-importer
npm run dev
```

---

## Making Changes

### Branching

Create a branch for your work:

```bash
git checkout -b feat/your-feature-name
# or
git checkout -b fix/bug-description
```

Branch naming conventions:
- `feat/` — new feature
- `fix/` — bug fix
- `docs/` — documentation only
- `chore/` — tooling, CI, config

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(nigeria-importer): add support for Kano state buildings
fix(osm-cesium): resolve road type filtering bug
docs: update Lagos demo setup instructions
```

### Pull Requests

1. Make sure all tests pass: `npm test`
2. Make sure the build succeeds: `npm run build`
3. Run the linter: `npm run lint`
4. Open a PR against the `main` branch
5. Fill in the PR template

PR titles should follow the same Conventional Commits format.

---

## Package Architecture

This is an npm workspace monorepo. Each package lives in `packages/` and is independently publishable.

| Package | Purpose |
|---|---|
| `packages/nigeria-importer` | Converts Nigerian GIS data to web-ready formats |
| `packages/osm-cesium` | Bridges OSM data into CesiumJS viewers |
| `packages/terrain-tools` | Processes elevation data for Cesium terrain |
| `packages/analytics` | Smart city analytics and simulation overlays |

When adding a new package:
1. Create it under `packages/your-package-name/`
2. Add a `package.json` with the `@african-smart-city/` scope
3. Add it to the root `package.json` workspaces list if not auto-detected

---

## Code Standards

- **TypeScript** for all packages
- **ESLint + Prettier** for formatting (run `npm run lint:fix`)
- Keep functions small and focused
- Add JSDoc comments to exported functions
- Write tests for new functionality

---

## Adding Data Samples

If you are adding sample geospatial data:
- Place it under `data-samples/`
- Use GeoJSON format where possible
- Include a `README.md` in the folder describing the source and coverage
- Only include data that is openly licensed

---

## Reporting Bugs

Open an issue and include:
- What you were trying to do
- What happened instead
- Your environment (OS, Node version, GDAL version)
- A minimal code snippet to reproduce

---

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](./CODE_OF_CONDUCT.md). By participating, you agree to uphold it.
