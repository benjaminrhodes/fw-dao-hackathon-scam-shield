# FW Scam Shield

**Hackathon project (Fort Worth DAO hackathon)**

FW Scam Shield is a Next.js web app that helps Fort Worth and Dallas–Fort Worth residents learn about common scams, practice spotting them, and find local and national reporting contacts. The interface uses large type, high-contrast colors, and plain language, with a focus on older adults who are often targeted by fraud.

## What it does

The app is a reference and practice tool for reading scam write-ups, submitting a report, and taking a quiz.

- **Home** (`/`) introduces the project, links to browse and report, and highlights three high-risk catalog entries.
- **Browse** (`/browse`) lists 18 curated scam write-ups from `data/scams.json`. You can search titles, descriptions, and red flags; filter by category and risk level; and sort by risk, date, or title.
- **Scam detail** (`/scam/[id]`) explains how a scam works, lists red flags and protection tips, shows example messages when present, and links to reporting resources.
- **Report** (`/report`) is a six-step form for describing a scam encounter. Submissions go to `POST /api/reports`.
- **Quiz** (`/quiz`) walks through 10 scenario questions from `data/quiz.json`, with an explanation after each answer, a score, and a review of missed questions.
- **Resources** (`/resources`) lists Fort Worth Police, FTC, FBI IC3, Texas, and local support contacts, plus short guides for credit freezes, breach checks, and two-factor authentication.

Every page includes an emergency banner with Fort Worth Police non-emergency `817-392-4222` and `911`, a navigation bar, and an **A+** control that cycles text size.

The catalog covers government impersonation, phone, text, email, online, door-to-door, romance, investment, and tech-support scams. Examples include IRS impersonation, Medicare card replacement, grandparent emergencies, utility shutoff threats, AI voice cloning, and QR-code parking meters. Each entry is marked as reported in the DFW area in the seed data.

## Why it matters

Scam calls, texts, and emails often pressure people to act quickly, keep the contact secret, and pay with gift cards, wire transfers, or cryptocurrency. A single place to read how those schemes work, practice recognizing them, and find official reporting channels can help residents pause before they send money or personal information.

The home page cites FTC Consumer Sentinel Network and FBI IC3 elder-fraud figures to explain the stakes.

## Screenshots

Captured from a local production build of this repository.

### Home

![FW Scam Shield home page with emergency banner, navigation, and browse and report actions](docs/screenshots/home.png)

### Browse scams

![Browse page showing search, category filters, risk filters, and scam cards](docs/screenshots/browse.png)

### Scam detail

![Detail page for the Grandparent Emergency Scam](docs/screenshots/scam-detail.png)

### Report a scam

![First step of the multi-step scam report form](docs/screenshots/report.png)

### Quiz

![Quiz start screen for Can You Spot the Scam](docs/screenshots/quiz.png)

### Resources

![Resources and Help page with emergency contacts](docs/screenshots/resources.png)

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
git clone https://github.com/benjaminrhodes/fw-dao-hackathon-scam-shield.git
cd fw-dao-hackathon-scam-shield
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # ESLint
```

Scam and quiz content ships in the `data/` directory, so a local run needs only Node.js and npm.

## Limitations

- This is a hackathon prototype. Catalog entries are static JSON, last dated in 2024, and are not refreshed from live complaint feeds.
- The browse and report UIs include an Identity Theft category, and browse includes a Low risk filter. The current catalog has 11 high-risk and 7 medium-risk entries, and no identity-theft or low-risk write-ups.
- Report submissions are appended to `/tmp/scam-reports.json`. There is no page that lists reports, no `GET /api/reports` handler, and no database. Files in `/tmp` can disappear when the process or host restarts, including on typical serverless hosts.
- Zip-code checks only require a value that starts with `76`. The form does not confirm that a ZIP is a real Fort Worth code.
- Submitting a report in this app does not file a complaint with police, the FTC, or the FBI. The confirmation screen links to those official channels.
- The quiz share text mentions `fwscamshield.org`. This repository does not document a live deployment at that domain.
- The **A+** control changes the root font size. Many screens still set type in pixels, so the larger settings have a limited effect.
- Browse filters stay in page state. They are not written to the URL.
- The app does not provide legal, financial, or emergency advice. If you are in danger, call 911.

## License

[MIT](LICENSE)
