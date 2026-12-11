# TSW-Docs

An unofficial, community-maintained documentation collection for TSW.
Built with [Docusaurus](https://docusaurus.io/).

> **Disclaimer:** This project is not affiliated with, endorsed by, or maintained
> by the official TSW team. All content is gathered from various sources and may
> contain inaccuracies. Always verify against official sources where possible.

## Getting Started

### Prerequisites

- **Node.js >= 20.0**
- npm (or any compatible package manager)

### Local Development

```bash
# 1. Fork the repo and clone your fork
git clone https://github.com/<your-username>/tsw-docs.git
cd tsw-docs

# 2. Install dependencies
npm install

# 3. Start the dev server (hot reload at http://localhost:3000)
npm run start
```

Most changes are reflected live without restarting the server.

##  How to Contribute

Contributions of all sizes are welcome — typo fixes, new pages, corrections, and
improvements to existing content.

### 1. Find or open an issue

- Check the [open issues](https://github.com/woutbelt/TSW-Pc-Editor-Doc/issues) first.
- Found an error? Open an issue describing the page and what's wrong.
- Want to add something new? Open an issue so we can discuss scope before you write.

### 2. Fork & branch

```bash
git checkout -b fix/short-description
```

Use a descriptive branch name, e.g. `fix/coach-selection-typo` or
`feat/signalling-docs`.

### 3. Make your changes

- Keep one topic per file, in the appropriate folder under `docs/`.
- Use the Docusaurus admonitions (`:::note`, `:::warning`, `:::info`) where they
  add value.
- Add front matter (`id`, `title`, `sidebar_position`) to new pages.
- If you add images, put them in `static/img/`.

### 4. Verify your build

```bash
npm run build
```

Make sure the build passes with no errors or broken links before opening a PR.

### 5. Open a pull request

- Give your PR a clear title and describe *what* changed and *why*.
- Link the related issue (e.g. `Closes #123`).
- Keep PRs focused — one issue per PR is easiest to review.

## Style Guidelines

- Write in clear, neutral English.
- Prefer tables and bullet points over long paragraphs.
- Cite the in-game version/date for anything that may change between updates.
- Don't remove or reword existing attribution where content came from elsewhere.

## License

By contributing, you agree that your contributions will be licensed under the
project's MIT license.
