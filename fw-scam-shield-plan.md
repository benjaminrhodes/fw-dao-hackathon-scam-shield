# FW Scam Shield — Project Plan

## Overview

Build a web application that helps Fort Worth / DFW residents — especially seniors — identify, report, and protect themselves from scams and phishing attacks. The app should be senior-accessible, visually clear, and useful as both a reference tool and a community reporting platform.

**Target users:** Fort Worth residents, with a focus on older adults who are disproportionately targeted by scams.

**Hackathon context:** Solo weekend build (~20 hours). Prioritize a working, polished MVP over feature completeness.

---

## Tech Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Framework | **Next.js 14+ (App Router)** | File-based routing, SSR, API routes in one package |
| Styling | **Tailwind CSS** | Rapid UI development, easy to enforce accessibility |
| Database | **Firebase Firestore** | Free tier, real-time updates, no server to manage |
| Auth | **Firebase Auth (anonymous)** | Allow report submissions without requiring signup |
| Hosting | **Vercel** | Free tier, instant deploys, pairs with Next.js |
| Icons | **Lucide React** | Clean, accessible icon set |

### Alternative (simpler) stack

If Firebase setup is too much overhead, fall back to:
- Static JSON file for scam data (`/data/scams.json`)
- Next.js API routes with a local JSON file for reports
- No auth needed

---

## Project Structure

```
fw-scam-shield/
├── app/
│   ├── layout.tsx            # Root layout with nav, footer, accessibility controls
│   ├── page.tsx              # Home / landing page
│   ├── browse/
│   │   └── page.tsx          # Scam database browser with search & filters
│   ├── scam/
│   │   └── [id]/
│   │       └── page.tsx      # Individual scam detail page
│   ├── report/
│   │   └── page.tsx          # Report a scam form
│   ├── quiz/
│   │   └── page.tsx          # "Can you spot the scam?" interactive quiz
│   ├── resources/
│   │   └── page.tsx          # Local Fort Worth resources & hotlines
│   └── api/
│       └── reports/
│           └── route.ts      # API endpoint for scam report submissions
├── components/
│   ├── Navbar.tsx             # Top navigation bar
│   ├── Footer.tsx             # Footer with emergency contacts
│   ├── ScamCard.tsx           # Card component for scam listings
│   ├── SearchBar.tsx          # Search input with filter dropdowns
│   ├── FilterChips.tsx        # Filter chips for scam categories
│   ├── ReportForm.tsx         # Scam report submission form
│   ├── RiskBadge.tsx          # Risk level indicator (High/Medium/Low)
│   ├── QuizQuestion.tsx       # Quiz question component
│   ├── AccessibilityToggle.tsx # Font size / contrast controls
│   └── EmergencyBanner.tsx    # Sticky banner with emergency number
├── data/
│   └── scams.json             # Seed data: curated scam entries
├── lib/
│   ├── firebase.ts            # Firebase config & initialization
│   └── types.ts               # TypeScript interfaces
├── public/
│   └── og-image.png           # Social share image
├── tailwind.config.ts
├── next.config.js
├── package.json
└── README.md
```

---

## Data Model

### Scam Entry (`scams` collection or JSON)

```typescript
interface ScamEntry {
  id: string;
  title: string;                    // e.g., "Fake IRS Phone Call"
  category: ScamCategory;
  riskLevel: "high" | "medium" | "low";
  description: string;              // What the scam is
  howItWorks: string;               // Step-by-step how scammers operate
  redFlags: string[];               // Warning signs to look for
  protectionTips: string[];         // How to protect yourself
  whatToDo: string;                 // Steps if you've been targeted
  exampleMessages?: string[];       // Real examples of scam texts/emails (anonymized)
  targetDemographic?: string;       // Who is most targeted
  reportedInDFW: boolean;           // Whether this has been reported locally
  lastUpdated: string;              // ISO date string
  source?: string;                  // FTC, FBI IC3, local PD, etc.
}

type ScamCategory =
  | "phone"          // Phone call scams
  | "email"          // Phishing emails
  | "text"           // SMS/text scams
  | "online"         // Online/website scams
  | "doorToDoor"     // In-person/door-to-door
  | "romance"        // Romance scams
  | "investment"     // Investment/crypto fraud
  | "government"     // Government impersonation
  | "tech_support"   // Tech support scams
  | "identity_theft" // Identity theft schemes
```

### User Report (`reports` collection)

```typescript
interface ScamReport {
  id: string;
  scamType: ScamCategory;
  description: string;
  contactMethod: "phone" | "email" | "text" | "inPerson" | "socialMedia" | "other";
  phoneNumber?: string;             // Scammer's phone (optional)
  emailAddress?: string;            // Scammer's email (optional)
  websiteUrl?: string;              // Scam website (optional)
  dateOccurred: string;
  zipCode?: string;                 // Fort Worth zip code for local tracking
  moneyLost: boolean;
  amountLost?: number;
  reportedToPolice: boolean;
  submittedAt: string;              // Auto-generated timestamp
}
```

---

## Seed Scam Data

Create `/data/scams.json` with at least 15-20 entries. Include these real, currently active scam types that are relevant to DFW seniors:

1. **IRS/Tax Impersonation Call** — Callers claim you owe back taxes and threaten arrest. Demand payment via gift cards or wire transfer. (category: government, risk: high)

2. **Medicare Card Replacement Scam** — Callers say your Medicare card needs to be replaced and ask for your Medicare number and personal info. (category: government, risk: high)

3. **Grandparent Emergency Scam** — Caller pretends to be a grandchild in an emergency (jail, hospital, car accident), begs for money and secrecy. Now uses AI voice cloning. (category: phone, risk: high)

4. **Social Security Suspension Scam** — Automated call claims your SSN has been "suspended" due to suspicious activity. Asks for SSN to "verify." (category: government, risk: high)

5. **Tech Support Pop-Up Scam** — Browser pop-up says your computer is infected. Provides a phone number for "Microsoft" or "Apple" support. They request remote access. (category: tech_support, risk: high)

6. **Fake Package Delivery Text** — SMS says a package couldn't be delivered. Link leads to a phishing site that harvests personal info. (category: text, risk: medium)

7. **Utility Shutoff Threat** — Caller claims to be from Oncor or Fort Worth Water and says service will be cut within the hour unless immediate payment is made. (category: phone, risk: high)

8. **Romance Scam** — Someone on a dating app or Facebook builds a relationship over weeks/months, then asks for money for an "emergency." (category: romance, risk: high)

9. **Cryptocurrency Investment Scam** — Social media ads or messages promise guaranteed high returns on crypto investments. Often uses fake celebrity endorsements. (category: investment, risk: high)

10. **Door-to-Door Home Repair Scam** — Someone shows up after a storm offering cheap roof/fence repairs. Takes deposit and disappears. Common in Fort Worth after severe weather. (category: doorToDoor, risk: medium)

11. **Fake Charity Scam** — Calls or emails soliciting donations for fake charities, often after natural disasters or during holidays. (category: phone, risk: medium)

12. **Amazon/Apple Account Locked Email** — Phishing email says your account has been locked. Link goes to a convincing fake login page. (category: email, risk: medium)

13. **Warrant/Arrest Scam Call** — Caller claims to be from Tarrant County Sheriff's office and says there's a warrant for your arrest. Demands payment to resolve. (category: government, risk: high)

14. **Gift Card Payment Scam** — Any call demanding payment via gift cards (Google Play, iTunes, Visa). No legitimate business or government agency accepts gift cards as payment. (category: phone, risk: high)

15. **Employment/Job Offer Scam** — Unsolicited email or text offers a high-paying remote job. Requires you to pay for training materials or equipment upfront. (category: email, risk: medium)

16. **Fake Check/Overpayment Scam** — Buyer sends a check for more than the price, asks you to wire the difference. Check bounces days later. (category: online, risk: medium)

17. **AI Voice Clone Scam** — Scammers use AI to clone a family member's voice from social media videos. Call sounds exactly like your loved one asking for help. (category: phone, risk: high)

18. **QR Code Parking Meter Scam** — Fake QR code stickers placed on parking meters redirect to phishing payment sites. Has been reported in DFW. (category: online, risk: medium)

For each entry, write detailed and helpful content for all fields (description, howItWorks, redFlags, protectionTips, whatToDo, exampleMessages). Write in plain, clear language accessible to seniors. Avoid jargon.

---

## Page Specifications

### 1. Home Page (`/`)

**Purpose:** Orient the user, build trust, provide quick access to key features.

**Layout:**
- Hero section with app name "FW Scam Shield" and tagline: "Protecting Fort Worth residents from fraud and scams"
- Emergency banner: "Think you're being scammed right now? Call Fort Worth Police non-emergency: 817-392-4222"
- Three action cards: "Browse Known Scams", "Report a Scam", "Take the Quiz"
- Recent/trending scams section (3 cards showing newest or highest-risk scams)
- Stats section: "Seniors lost $X billion to fraud in 2024" (use real FTC data)

**Design notes:**
- Large, readable typography (minimum 18px body text)
- High contrast colors (WCAG AAA when possible)
- Clear, obvious call-to-action buttons
- No autoplay, no popups, no distracting animations

### 2. Browse Scams (`/browse`)

**Purpose:** Searchable, filterable directory of known scams.

**Layout:**
- Search bar at top (searches title, description, red flags)
- Filter row: category chips (Phone, Email, Text, Online, etc.) and risk level toggle
- Grid of ScamCards (responsive: 1 col mobile, 2 col tablet, 3 col desktop)
- Each card shows: title, category badge, risk level badge, 2-line description, "Learn More" link
- Sort options: newest first, highest risk first, alphabetical

**Interactions:**
- Real-time search filtering (client-side, no API calls needed)
- Category chips are toggleable (multi-select)
- Risk level filter: All / High / Medium / Low
- URL params for filters so links are shareable

### 3. Scam Detail (`/scam/[id]`)

**Purpose:** Deep-dive into a specific scam with everything a user needs.

**Layout (single column, long-form):**
- Back link to Browse
- Title + category badge + risk level badge
- "What is this scam?" section — clear description
- "How it works" section — step-by-step breakdown
- "Red flags to watch for" — bulleted list with warning icons
- "How to protect yourself" — actionable numbered steps
- "What to do if you've been targeted" — immediate actions with linked resources
- "Example messages" — styled as fake message bubbles or email previews (if available)
- "Report this scam" CTA button
- Related scams section at bottom

**Design notes:**
- Use clear visual hierarchy with headings
- Red flags section should use a warm warning color (amber/orange)
- Protection tips should use a calming, confident color (green/teal)
- Example messages should look clearly fake/quoted (gray background, italic, "Example" label)

### 4. Report a Scam (`/report`)

**Purpose:** Let users submit scam encounters to build community awareness.

**Layout:**
- Brief intro explaining why reporting helps
- Multi-step form (not one overwhelming page):
  - Step 1: What type of scam? (category selection with icons)
  - Step 2: How did they contact you? (phone/email/text/in-person/social/other)
  - Step 3: What happened? (text area for description)
  - Step 4: Details (optional fields: phone number, email, website, date, zip code)
  - Step 5: Financial impact (did you lose money? how much? reported to police?)
  - Step 6: Confirmation with next steps and resources
- Progress indicator showing current step

**Validation:**
- Description required (min 20 characters)
- Zip code validated if provided (Fort Worth zips: 76xxx)
- Date cannot be in the future
- All other fields optional

**On submit:**
- Store in Firebase Firestore (or append to local JSON via API route)
- Show confirmation with: "Thank you" message, link to report to FTC (ReportFraud.ftc.gov), link to Fort Worth Police online reporting, link to FBI IC3 (ic3.gov)

### 5. Spot the Scam Quiz (`/quiz`)

**Purpose:** Interactive educational tool — the demo crowd-pleaser.

**Format:** 8-10 questions. Each presents a scenario (a text message, an email subject line, a phone call script, a social media post) and asks: "Is this a scam?" with options.

**Question types:**
- "You receive this text message. What should you do?" (show a realistic message)
- "Which of these emails is a phishing attempt?" (show two emails, one real, one fake)
- "A caller says this. What's the red flag?" (identify the warning sign)
- "True or False: The IRS will call you to demand payment over the phone"

**Quiz flow:**
- One question at a time, large text, clear buttons
- After answering: show correct/incorrect with a brief explanation
- At the end: score with a "threat level" rating and personalized tips
- Shareable result: "I scored 8/10 on FW Scam Shield! Test your scam awareness"
- Option to retake

**Create at least 10 quiz questions** with realistic, current scenarios. Make some tricky to keep it engaging. Base them on the scam entries in the database.

### 6. Resources (`/resources`)

**Purpose:** One-stop page for local Fort Worth and national reporting contacts.

**Content:**
- **Emergency contacts** (prominently displayed):
  - Fort Worth Police Non-Emergency: 817-392-4222
  - Fort Worth Police Identity Theft/Fraud Online Report: https://police.fortworthtexas.gov/onlineservices/Identity-Theft-Fraud-Report
  - 911 for emergencies
- **Federal reporting:**
  - FTC: ReportFraud.ftc.gov | 877-382-4357
  - FBI IC3: ic3.gov
  - Social Security fraud: 800-269-0271
  - IRS impersonation: 800-366-4484
- **Texas state:**
  - Texas Attorney General Consumer Protection: 800-621-0508
  - Texas Identity Theft resources
- **Local support:**
  - Tarrant County 211 (United Way helpline)
  - Area Agency on Aging of Tarrant County
  - Fort Worth Public Library (free digital literacy classes)
- **Self-help tools:**
  - How to freeze your credit (step-by-step with links to Equifax, Experian, TransUnion)
  - How to check if your data was leaked (haveibeenpwned.com)
  - How to set up 2-factor authentication (simple guide)

---

## UI/UX Requirements

### Accessibility (Critical — this is a senior-focused app)

- **Font sizes:** Minimum 18px for body text, 24px+ for headings
- **Contrast:** WCAG AAA (7:1 ratio) for all text
- **Buttons:** Minimum 48x48px touch targets, clearly labeled
- **Colors:** Don't rely on color alone to convey meaning — always include text labels and icons
- **Font:** Use a clean, highly readable sans-serif (e.g., Inter, system-ui). No decorative fonts.
- **Line height:** 1.6-1.8 for body text
- **Navigation:** Simple top nav with large clickable areas. Max 5 nav items.
- **Language:** Plain English. No jargon, no acronyms without explanation. Short sentences.
- **Accessibility toggle:** Optional font size increase button (A → A+) in the nav

### Color Palette

Use a palette that feels trustworthy, safe, and official:

- **Primary:** Deep blue (#1E3A5F) — trust, authority, safety
- **Accent:** Amber/gold (#D97706) — warm warnings, attention
- **Success/safe:** Green (#059669) — protection tips, safe indicators
- **Danger/high risk:** Red (#DC2626) — high-risk scams, urgent warnings
- **Background:** Light warm gray (#F9FAFB) — easy on the eyes
- **Text:** Near black (#1F2937) on light backgrounds
- **Cards:** White (#FFFFFF) with subtle shadow

### Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Single column on mobile, expand to multi-column on desktop
- Navigation collapses to hamburger on mobile
- All touch targets remain 48px+ on mobile

---

## Component Specifications

### ScamCard

```
┌─────────────────────────────────┐
│ [Phone Icon]  PHONE SCAM        │
│                                 │
│ Grandparent Emergency Scam      │ ← Title (bold, 18px)
│                                 │
│ Scammers call pretending to be  │ ← Description (14px, 2 lines max)
│ your grandchild in an emergency │
│                                 │
│ ● HIGH RISK          Learn → │ ← Risk badge + CTA
└─────────────────────────────────┘
```

### RiskBadge

- HIGH: Red background, white text, shield icon
- MEDIUM: Amber background, dark text, alert icon
- LOW: Green background, dark text, info icon

### EmergencyBanner

Sticky banner at top of every page (or fixed bottom on mobile):
```
⚠️ Being scammed right now? Call 817-392-4222 (Fort Worth Police) or 911
```

---

## Deployment

### Vercel Deployment

1. Push code to GitHub repository
2. Connect GitHub repo to Vercel
3. Set environment variables for Firebase config (if using Firebase)
4. Deploy

### Environment Variables (if using Firebase)

```
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxx
```

---

## Implementation Order

Execute in this order. Complete each phase before moving to the next.

### Phase 1: Foundation (Friday evening)
1. Initialize Next.js project with TypeScript and Tailwind CSS
2. Create the data model types in `lib/types.ts`
3. Create `/data/scams.json` with all 18+ scam entries (fully populated)
4. Build root layout with Navbar, Footer, and EmergencyBanner
5. Set up routing structure (create all page files with placeholder content)
6. Verify the app runs locally

### Phase 2: Core Pages (Saturday morning)
7. Build the ScamCard, RiskBadge, and FilterChips components
8. Build the Browse page with search, filters, and scam card grid
9. Build the Scam Detail page with full content layout
10. Test navigation flow: Home → Browse → Detail → Back

### Phase 3: Home Page & Report Form (Saturday afternoon)
11. Build the Home page with hero, action cards, and trending scams
12. Build the Report Form with multi-step wizard
13. Set up API route or Firebase for storing reports
14. Test report submission end-to-end

### Phase 4: Quiz & Resources (Sunday morning)
15. Create quiz question data (10 questions with explanations)
16. Build the Quiz page with question flow, scoring, and results
17. Build the Resources page with all contact info and guides
18. Add the AccessibilityToggle component to the nav

### Phase 5: Polish & Deploy (Sunday afternoon)
19. Responsive testing (mobile, tablet, desktop)
20. Accessibility audit (contrast, font sizes, touch targets, keyboard nav)
21. Add meta tags, og:image, and page titles for SEO
22. Deploy to Vercel
23. Write README.md with project description for hackathon judges

---

## Demo Script (2-3 minutes)

1. **Open with the problem** (15 sec): "Seniors in DFW lost billions to scams last year. Scams are getting more sophisticated with AI voice cloning and deepfakes."
2. **Show the home page** (15 sec): "FW Scam Shield is a one-stop hub for Fort Worth residents to learn about, identify, and report scams."
3. **Browse and search** (30 sec): Filter by category, search for "IRS", show how easy it is to find relevant scams.
4. **Show a scam detail page** (30 sec): Walk through the Grandparent Emergency Scam — how it works, red flags, protection tips.
5. **Take the quiz** (30 sec): Answer 2-3 questions to show the interactive element.
6. **Submit a report** (15 sec): Quick walkthrough of the report form.
7. **Show resources** (15 sec): Highlight the local Fort Worth contacts.
8. **Close with impact** (15 sec): "Built with accessibility first — large text, high contrast, plain language. Designed so your parents and grandparents can actually use it."
