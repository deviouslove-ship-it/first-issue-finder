# 🌱 First Issue Finder

Find your first open-source contribution on GitHub — no experience required.

First Issue Finder searches the [GitHub Search API](https://docs.github.com/en/rest/search) for open, beginner-friendly issues labeled **good first issue**, **help wanted**, **documentation**, and more. Filter by programming language, add an optional keyword, and jump straight to an issue you can pick up today.

Built for **MLH Global Hack Week: Open Source Week** (December 2026) for the GitHub Copilot build challenges.

## Features

- Live search across all public GitHub repositories
- Filter by language (JavaScript, Python, TypeScript, Go, Rust, and more)
- Filter by beginner-friendly labels
- Optional keyword search
- Issue cards with repository, author, comment count, and last-updated time
- Friendly tips for making your first pull request

## Run it locally

No build step needed — it is plain HTML, CSS, and JavaScript.

```bash
git clone https://github.com/deviouslove-ship-it/first-issue-finder.git
cd first-issue-finder
# open index.html in your browser, or serve it:
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## How it works

The app builds a GitHub search query such as:

```
is:issue is:open label:"good first issue" language:Python
```

and calls `GET https://api.github.com/search/issues`, sorted by most recently updated. Unauthenticated GitHub API searches are rate-limited, so the app shows a friendly message if you hit the limit.

## Make your first contribution

1. Pick an issue and read the repository's `CONTRIBUTING.md`.
2. Comment on the issue to let maintainers know you are working on it.
3. Fork, branch, change, and open a pull request.
4. Be patient and kind in review. 💚

## License

[MIT](LICENSE)
