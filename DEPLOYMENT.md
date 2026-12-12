# LR-Web — GitHub Workflow, CI/CD, Preview & Production Deployment Guide

Official deployment and release guide for **LR-Web** (LAVRAY Browser & HAYA AI introduction website).

---

## 1. Branch Architecture

| Branch | Purpose | Deployment Target | Direct Pushes |
| --- | --- | --- | --- |
| `main` | Active development, UI refinements, integration | Cloudflare Pages **Preview** | Allowed for solo dev (or via PR) |
| `production` | Stable, verified live website | Cloudflare Pages **Production** (`https://lavray.com/`) | **Blocked** — PR from `main` only |
| `feature/*`, `fix/*`, `chore/*`, `docs/*` | Scoped work branches | Cloudflare Pages **Branch Preview** (via PR to `main`) | Allowed |

### Creating the `production` Branch (One-Time Setup)

```bash
git checkout main
git pull origin main
git checkout -b production
git push -u origin production
git checkout main
```

---

## 2. Continuous Integration (`.github/workflows/ci.yml`)

CI runs automatically on:
- Pushes to `main` and `production`
- Pull requests targeting `main` and `production`

Validation steps executed:
1. `npm ci`
2. `npm run validate:assets` (brand assets & screenshot manifest integrity)
3. `npm test` (OS & architecture detection unit tests)
4. `npm run typecheck` (`tsc --noEmit`)
5. `npm run build` (`tsc -b && vite build`)
6. `dist/` verification (`dist/index.html` and `dist/assets/` presence)
7. `dist/` artifact upload on `push` events (7-day retention)

> **Note:** No `lint` script is currently configured in `package.json`.

---

## 3. GitHub Branch Protection (`production`)

Configure the following rules in **GitHub → Settings → Branches → Add branch protection rule** for `production`:

1. **Branch name pattern**: `production`
2. **Require a pull request before merging**: Enabled (for solo developers, set required approvals to `0` or `1` depending on whether you review your own PRs via another account/CLI).
3. **Require status checks to pass before merging**: Enabled
   - Require branches to be up to date before merging: Enabled
   - Required check: **`Validate & Build`** (from `Production Validation CI`)
4. **Do not allow bypassing the above settings** (optional; keep unchecked only if you need emergency owner override).
5. **Allow force pushes**: **Disabled**
6. **Allow deletions**: **Disabled**

*(Note: Some GitHub repository ruleset features depend on your GitHub plan for private repositories; public repositories support all standard branch protection rules.)*

---

## 4. Cloudflare Pages Hosting & Preview Deployments

To avoid duplicate deployments, **Cloudflare Pages Git Integration** handles both Preview and Production builds directly from GitHub:

1. Connect `https://github.com/Mourya-N/LR-Web` in **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. **Build settings**:
   - **Production branch**: `production`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variables**: `NODE_VERSION = 20`
3. **Preview deployments**:
   - Automatic for `main` and every pull request (`<branch>.lr-web.pages.dev` / `<commit-hash>.lr-web.pages.dev`).
   - Preview builds never modify the `production` domain (`https://lavray.com/`).
4. **Custom domain & HTTPS**:
   - Bind `lavray.com` (and `www.lavray.com` redirect if desired) to the Cloudflare Pages project.
   - SSL/TLS mode: **Full (strict)** with **Always Use HTTPS** enabled.
5. **Security & Cache Headers**:
   - `public/_headers` is applied automatically by Cloudflare Pages (CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and immutable `/assets/*` caching).

---

## 5. Production Release Procedure

1. Develop and verify changes locally:
   ```bash
   npm run validate:assets && npm test && npm run typecheck && npm run build
   ```
2. Merge feature branch (or push) to `main` and inspect the Cloudflare Pages preview URL.
3. Open a Pull Request from `main` → `production`.
4. Confirm **`Validate & Build`** CI check passes.
5. Merge the PR into `production` (using a merge commit or squash commit for clean traceability).
6. Cloudflare Pages deploys the exact verified commit to `https://lavray.com/`.
7. Verify the live URL: HTTPS, canonical tag, `lavray-logo.jpg` & `lavray-wordmark.png`, navigation, mobile layout, and zero console errors.

---

## 6. Secrets Policy

- No secrets or API keys are required to build or preview `LR-Web`.
- Never commit `.env`, `.env.*`, tokens, or private keys.
- Fork pull requests run `Production Validation CI` with `contents: read` only and have zero access to production secrets.

---

## 7. Safe Rollback & Emergency Recovery

**Never force-push an older commit to `production` or delete Git history.**

### Instant Rollback (Zero-Downtime via Cloudflare Pages)
1. Open **Cloudflare Dashboard → Workers & Pages → `lr-web` → Deployments**.
2. Locate the last known healthy production deployment (traceable by Git commit SHA and timestamp).
3. Click **`...` → Rollback to this deployment**.
4. Verify `https://lavray.com/` loads cleanly across desktop and mobile with zero console errors.

### Follow-Up Git Alignment
After stabilizing production via Cloudflare's immutable rollback:
1. Create a `fix/...` branch from `main` or revert the offending commit cleanly using `git revert <bad-sha>`.
2. Open a PR to `main`, verify CI + preview, then open a PR to `production`.
