# playwright_automations

Playwright scripts that take over repetitive chores on websites.

| Script | What it does |
|---|---|
| [`aranya_e_felling.spec.ts`](automations/aranya_e_felling.spec.ts) | Logs in to the Aranya eTimber portal and adds tree entries to a felling application. [Full guide](docs/aranya_e_felling.md) |

The portal handles online applications for permission to fell trees on private land in
Karnataka. See the [background](docs/aranya_e_felling.md#background) for details.

> [!WARNING]
> **This script writes to a live government portal, and it makes up the tree measurements.**
> Length and girth are random numbers. Do not use it on a real application unless you first
> replace them with measurements taken from the actual trees. Filing invented measurements
> can get an application rejected and may have legal consequences.

## Requirements

- Node.js 20 or later
- An account on the [eTimber portal](https://etimber.aranya.gov.in/fellingtransit2/ApplicantLogin.aspx)
- An existing application that is waiting for tree details

## Setup

```bash
git clone https://github.com/naveen-kumar-ds/playwright_automations.git
cd playwright_automations
npm ci
npx playwright install chromium
cp .env.example .env      # Windows: copy .env.example .env
```

Then put your portal login in `.env`:

```
TIMBER_USERNAME=your-username
TIMBER_PASSWORD=your-password
```

## Run

Read the warning above and the [pre-run checklist](docs/aranya_e_felling.md#before-you-run) first.

```bash
npx playwright test aranya_e_felling --project=chromium --headed
```

- `--project=chromium` matters. Without it the script runs in Chromium, Firefox and WebKit,
  and adds the entries **three times over**.
- `--headed` shows the browser so you can watch and stop it (`Ctrl+C`).
  Entries already added stay on the portal.

To check your setup without opening the portal:

```bash
npx playwright test --list --project=chromium
```

## Project layout

```
automations/            automation scripts (*.spec.ts)
docs/                   one guide per script
playwright.config.ts    browsers, reporter, retries
.env.example            template for credentials
.github/workflows/      GitHub Actions workflow (see note below)
```

## Note on GitHub Actions

`.github/workflows/playwright.yml` runs every script on each push or pull request to `main`
or `master`. These are not tests: they act on real accounts. The workflow passes no
credentials today, so the run is expected to fail, but it still opens the portal.

**Do not add the portal credentials as workflow secrets while this workflow exists.** Each push
would file entries in three browsers, retry on failure, and upload a report that can contain
your password. Deleting or disabling the workflow is recommended.

## Adding a new script

1. Add `automations/<name>.spec.ts`.
2. Keep credentials in `.env`, and add the variable names to `.env.example`.
3. Add `docs/<name>.md` and a row to the table above.
