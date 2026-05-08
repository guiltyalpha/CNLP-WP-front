# CNLP-WP-front

WordPress-side frontend for the Collectible: NFT Launchpad (CNLP) blog. Next.js, fetches content from the WordPress install in the `CNLP-WP` repo via WPGraphQL.

This is a **legacy** frontend, kept for historical reference.

## Run locally

```bash
cp .env.example .env.local
# fill in the env vars

npm install
npm run dev
```

Open http://localhost:3000.

## CI/CD

GitHub Actions config lives in `.github/workflows/`. SonarCloud checks run on pushes to `main`, `dev` and on pull requests.
