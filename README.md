# RepoPulse

**Explore. Compare. Understand.** A GitHub repository analytics dashboard built with React, TypeScript, Vite, and the GitHub REST API.

## Features
- Search public repositories by keyword, topic, and language
- Inspect stars, forks, issues, watchers, and primary language
- Compare up to three repositories
- Save favorites in browser local storage
- Responsive dark dashboard with charts and error/loading states

## Stack
React 18 · TypeScript · Vite · Recharts · Lucide React · GitHub REST API

## Run locally
Requires Node.js 20+ and npm.

```bash
git clone https://github.com/9kingbob293-netizen/RepoPulse-GitHub-Analytics.git
cd RepoPulse-GitHub-Analytics
npm install
npm run dev
```

Run checks: `npm test` and `npm run build`.

## API and security
Uses GitHub's public REST API. Unauthenticated requests have rate limits. Never commit personal access tokens. For authenticated access, use a secure backend and server-side secrets.

## License
MIT. See [LICENSE](./LICENSE).
