# Faucet.no 2.0

An editorially reviewed English-language directory for crypto faucets, rewards platforms, wallets, exchanges and educational tools.

## Status

**Pre-release foundation.** Existing historical listings are stored as `unverified` data. No outbound affiliate links are enabled. Do not deploy this branch to production before the editorial and migration review.

## Stack

- SvelteKit 2 / Svelte 5, TypeScript, static adapter
- Data-first catalog (`src/lib/catalog.ts`) with review status and date fields
- Static site with zero required production database

## Local development

```sh
npm install
npm run check
npm run test
npm run dev
npm run build
```

Build output: `build/`.

## Editorial policy

- Verify each service before activating an official or affiliate link.
- Keep affiliate destinations separate from canonical domains; mark commercial relationships clearly.
- Record reviewer, evidence, date, regional restrictions, withdrawal fees, and payout/KYC terms during the next phase.
- Do not imply investment returns, reliability, or personal safety without evidence.
- Never collect or request wallet private keys or recovery phrases.
- Observe relevant consumer, marketing, privacy and crypto advertising rules in target jurisdictions.

## Migration checklist

1. Inventory existing site pages, existing SEO URLs, and all original affiliate link destinations **privately** before changes.
2. Verify live availability, terms and risks for each legacy service.
3. Map old URLs to new slugs and add verified permanent redirects where necessary.
4. Review canonical URLs, metadata, sitemap, robots, accessibility and cookie use.
5. Confirm hosting, rollback plan, TLS, monitoring and publication readiness.

## Proposed next milestones

- Historical asset and SEO migration audit
- Individual listing detail pages and editorial verification schema
- Safety guides and fee/satoshi calculators
- Automated link checks and observability
- Release/deploy pipeline through Ploos Deploy

Owner: Ploos AS.
