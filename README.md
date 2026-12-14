# Everwell — Proactive Elderly Wellbeing & Care-Coordination Prototype

> Student digital health & service innovation prototype (**MGT4114**). Uses **simulated data only** — not a diagnostic or medical device.

Everwell explores how existing consumer wearables and continuous glucose monitors (CGMs) can support proactive home care for adults aged 55+, shifting attention from isolated single-point readings toward longitudinal personal baselines and coordinated care circles.

## Live Prototypes

- **Product Overview & Concept Site:** https://fu93.github.io/everwell/
- **Multi-Persona Interactive App (`app.html`):** https://fu93.github.io/everwell/app.html
- **Companion B2B Coordinator Triage Dashboard:** [everwell-dashboard](https://github.com/Fu93/everwell-dashboard) ([Live Demo](https://fu93.github.io/everwell-dashboard/))

## What the Interactive Prototype Covers

Inside [`app.html`](app.html), the prototype models four interconnected stakeholder perspectives around a shared, simulated care scenario (Milano):

1. **Older Adult View:** Daily circadian metrics against a 4-week personal baseline and explicit **Care Circle & Consents** controls.
2. **Family / Caregiver View:** Reassurance summary, longitudinal trend visibility subject to consent, and direct communication triggers.
3. **Clinician Workstation:** Longitudinal 30-day circadian envelope trajectory and referral inbox designed to support clearer clinical conversations without overwhelming raw telemetry.
4. **Care Coordinator View:** Operational visibility across monitored seniors, linking conceptually to the B2B visit-prioritisation workflow in [`everwell-dashboard`](https://github.com/Fu93/everwell-dashboard).

## Sociotechnical & Governance Considerations

- **Privacy & Consent by Design:** Health telemetry creates power asymmetries between older adults, family members, and care providers; the prototype treats granular consent controls (`My Care Circle & Consents`) as a first-class workflow rather than an afterthought.
- **Non-Diagnostic Boundary:** Framed explicitly as a trend-awareness and care-coordination aid aligned with **UN SDG 3**, avoiding unvalidated diagnostic or clinical-efficacy claims.
- **Known Limitations:** All biometric trajectories and clinical referrals are client-side simulated data. Real-world deployment would require GDPR Article 9 special-category health data governance, device interoperability validation, and workflow integration to avoid clinician alert fatigue.
