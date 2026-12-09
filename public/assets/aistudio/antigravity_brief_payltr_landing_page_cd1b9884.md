# PASTE THIS INTO GOOGLE ANTIGRAVITY

## Role and goal
You are a senior front-end developer and conversion designer. Build ONE Dutch landing page for PayLTR (payltr.eu), a Dutch embedded SME-financing company. The page will live at `payltr.eu/offer` and is used for LinkedIn ads and partner outreach. Its one goal: a decision-maker at an e-commerce platform or payment provider (PSP) fills in the form and plans a partner call.

First write a short plan (sections, file list). Then build it without asking questions. Where something is unknown, use the placeholders listed at the end. When finished, open the page in the browser and test it at 390 px (mobile) and 1440 px (desktop), fix any problems, then give me a short summary.

## Reference files (already in this project, read them before planning)
- `reference/PayLTR_partner_landing_page_offer_template.pdf`: the client's own landing page draft. It is her design and wording and the main source for the page. It has several versions (Dutch pages, then the same in English). Use ONLY the Dutch pages, and only the general page plus the "payment providers" and "e-commerce" versions. Ignore the fintech/accounting version and all English pages.
- `reference/Partner_onboarding_guide.pdf`: background only, to check facts (up to €500,000, up to 120 days deferral, 12 or 24 monthly instalments, go-live in 24 to 48 hours for both the widget and API-Pull). Do NOT put sandbox, technical or API details on the page. It is a private partner document.
- `reference/PayLTR_December_2026_Contentkalender.pdf`: Dutch social posts. Use it only to match the tone of voice (direct, simple, business-friendly Dutch).
- `assets/payltr-logo.png`: the logo (white on blue).

Priority if sources disagree: (1) the "Strict do not list" and the copy in this brief, which already include the client's latest changes, (2) her draft PDF, (3) the guide. Her draft still contains things she has since changed or removed: a pilot of 25 customers, the financing partner's company name, and two buttons. Do not copy those.

## Technical rules
- Plain HTML + CSS + a little vanilla JS. No framework, no build step.
- Output folder `offer/` containing `index.html`, `style.css`, `script.js`, `assets/`. All asset links must be relative (so it works at `/offer/`).
- `<html lang="nl">`. Mobile first, fast, accessible (labels, focus states, contrast, alt text).
- Dutch title and meta description. No English text anywhere on the page.
- Logo: use `assets/payltr-logo.png` (the file I added). It is a white logo on a blue background, so place it on a blue header or hero. Do not recolour or redraw it.

## Brand and design
- Primary blue: about `#3366FF` (taken from the logo background; keep it in one CSS variable so I can change it). Dark text: navy `#0B1B3A`. White and very light blue-grey sections.
- Clean, modern fintech look: lots of white space, rounded cards, one strong blue button style, simple line icons. Font: Inter (fallback: system sans).
- One main button everywhere: **"Plan een partnergesprek"** (scrolls to the form).
- Do not invent logos, testimonials, statistics or partner names.

## Page sections (in this order, Dutch copy below)

**1. Header:** logo left, button "Plan een partnergesprek" right.

**2. Hero**
- Headline: "Laat je klanten tot €500.000 financieren in jouw platform. Jij verdient 10–20%."
- Subline: "Gratis integratie. Je leent zelf niet uit. PayLTR regelt de aanvraag; onze financieringspartner financiert."
- Button: "Plan een partnergesprek"
- Small trust line: "Geen opstartkosten · Geen lock-in · Embedded of API-koppeling"
- Right side: a mock card "Zo ziet het eruit voor je klanten" with rows: Werkkapitaal in [jouw platform] / Financiering tot €500.000 / Uitstel vóór eerste aflossing: tot 120 dagen / Beslissing: meestal binnen 24 uur / Persoonlijke garantie: niet nodig / (disabled-looking) button "Financiering aanvragen". Caption: "Onder voorbehoud van goedkeuring door onze financieringspartner."

**3. Three numbers:** "€0 integratiekosten" · "10–20% revenue share voor jou" · "0 eigen kredietrisico of vergunning nodig". Beside it: "Zelf bouwen: vergunning, kapitaal, kredietteam. Met PayLTR: één integratie."

**4. Offer for the first partners (highlight box):** "De eerste 10 partners verdienen tot 20% revenue share. Het exacte percentage hangt af van de omvang van de lening."

**5. "In drie stappen live"** with a badge "Binnen 48 uur live"
- Stap 1, Kies je integratiemodus: "Embedded widget in je eigen dashboard, of API-Pull waarbij PayLTR de gegevens ophaalt via je API."
- Stap 2, Koppel en test: "Je krijgt toegang tot een testomgeving en een onboardinggids. Onze partnerlead denkt mee."
- Stap 3, Klanten vragen aan: "Je klant koppelt de bankrekening, vraagt aan in jouw omgeving en jij ziet de aanvragen terug."

**6. Two audience blocks side by side**
- "Voor betaalproviders (PSP's)": "Je merchants hebben werkkapitaal nodig. Laat ze dat bij jou regelen. Financiering in je eigen merchant-dashboard."
- "Voor e-commerceplatforms": "Je webshops willen voorraad inkopen. Laat ze dat financieren in jouw platform, voor inkoop, voorraad en seizoenspieken."

**7. "Waarom platforms dit doen":** three cards
- "Klanten die blijven": "Een platform dat financiering aanbiedt wordt moeilijker te vervangen. Merchants die groeien, blijven en verwerken meer."
- "Nieuwe omzet, geen nieuw product": "Je verdient 10–20% van PayLTRs netto-omzet op financiering die jij aanbrengt, zonder zelf te lenen."
- "Geen vergunning of kredietbalans": "PayLTR regelt de aanvraag; onze financieringspartner verstrekt de financiering. Jij blijft je eigen product."

**8. Form section (id="partnergesprek")**
- Title: "Plan een partnergesprek". Text: "Vertel ons kort wie je bent. We nemen contact met je op om de integratie en het passende aanbod te bespreken."
- Fields (all required except the last select): Voornaam · Achternaam · Zakelijk e-mailadres · Bedrijf · Functie · Type platform (select: Betaalprovider (PSP) / E-commerceplatform / Boekhouding, ERP of WMS / Fintech of bank / Anders) · Aantal zakelijke klanten (select: Minder dan 100 / 100 tot 1.000 / 1.000 tot 10.000 / Meer dan 10.000) · Interesse in (select, optional: Embedded widget / API-koppeling / Doorverwijzen / Weet ik nog niet).
- Required checkbox: "Ik ga akkoord dat PayLTR contact met mij opneemt en mijn gegevens verwerkt volgens het privacybeleid." (link text "privacybeleid" goes to PRIVACY_URL). Under the button: "Afmelden kan altijd."
- Button: "Plan een partnergesprek".
- Hidden honeypot field for spam, and hidden fields that capture `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` and the page URL from the address bar.

**9. Footer:** "PayLTR · Pleinweg 109 D, 3081 JH Rotterdam · payltr.eu" and the line "PayLTR is geen kredietverstrekker. Financiering is onder voorbehoud van goedkeuring door onze financieringspartner."

## Form behaviour (script.js)
- Validate in Dutch (friendly messages). Block double submits.
- On submit: `POST` the fields as JSON to `N8N_WEBHOOK_URL` (placeholder constant at the top of `script.js`). Include a `timestamp` and `source: "payltr.eu/offer"`.
- On success: show "Bedankt! Kies hieronder direct een moment in de agenda." and redirect (or show a button) to `BOOKING_URL`. On error: friendly Dutch message and keep the entered data.

## Strict "do not" list
- Do NOT mention "Qeld" anywhere (name stays out of public pages).
- Do NOT show a pilot size, customer counts, proof numbers, or any claim not written above.
- Do NOT promise approval. Keep every "onder voorbehoud van goedkeuring" line.
- Do NOT use English copy or lorem ipsum.

## Placeholders to leave clearly marked (I fill these in later)
`N8N_WEBHOOK_URL`, `BOOKING_URL` (Google Meet booking link), `PRIVACY_URL`, `LINKEDIN_PARTNER_ID` and `GA4_ID` (add the tracking snippets, but leave them inactive until the IDs are filled in).

## Done when
- The page looks clean and professional on mobile and desktop and the form validates.
- A test submit reaches the webhook placeholder without errors in the console.
- There are no English words, no "Qeld", and no invented numbers.
