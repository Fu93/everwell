# Everwell: Proactive Elderly Wellbeing & Care Coordination Prototype

> Student digital health & service innovation prototype (**MGT4114 Group 3** — care venture plan developed into interactive web prototypes by Hao En Fu). Uses **simulated data only**, and is not a diagnostic or medical device.

Everwell explores how existing consumer wearables and continuous glucose monitors (CGMs) can support proactive home care for adults aged 55+, shifting attention from isolated readings toward longitudinal personal baselines and coordinated care circles.

## Live Prototypes

- **Product Overview & Concept Site:** https://fu93.github.io/everwell/
- **Multi-Role Interactive App (`app.html`):** https://fu93.github.io/everwell/app.html
- **Companion B2B Coordinator Triage Dashboard:** [everwell-dashboard](https://github.com/Fu93/everwell-dashboard) ([Live Demo](https://fu93.github.io/everwell-dashboard/))

## What the Interactive Prototype Covers

Inside [`app.html`](app.html), the prototype models four interconnected stakeholder perspectives around a shared, simulated care scenario (Milano):

1. **Older Adult View:** Daily circadian metrics against a 4-week personal baseline and explicit **Care Circle & Consents** controls.
2. **Family / Caregiver View:** Reassurance summary, longitudinal trend visibility subject to consent, and direct communication triggers.
3. **Clinician Workstation:** Longitudinal 30-day circadian envelope trajectory and referral inbox designed to support clearer clinical conversations without overwhelming raw telemetry.
4. **Care Coordinator View:** Operational visibility across monitored seniors, linking conceptually to the B2B visit-prioritisation workflow in [`everwell-dashboard`](https://github.com/Fu93/everwell-dashboard).

## Privacy, Consent & Current Limits

- **Consent first:** Sharing wearable health data between older adults, family members, and clinicians is sensitive, so granular sharing toggles (`My Care Circle & Consents`) are built directly into the main flow.
- **Not a medical device:** Framed purely as a wellbeing trend and care coordination tool (aligned with **UN SDG 3**), without making diagnostic claims.
- **Current limits:** All trends and referrals in the prototype use simulated browser-based data. Any real deployment would need GDPR health-data compliance, real wearable API validation, and careful tuning so clinicians aren't overwhelmed by alerts.
