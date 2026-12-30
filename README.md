# Everwell | Who can see a wellbeing update?

A four-role prototype for exploring how an older adult can share wearable trends with a family member, a clinician and a care coordinator. **All people, readings and referrals are simulated. This prototype cannot diagnose a condition or deliver care.**

[Open the interactive prototype](https://fu93.github.io/everwell/app.html) · [Concept site and video](https://fu93.github.io/everwell/) · [Coordinator dashboard](https://fu93.github.io/everwell-dashboard/)

![Giuseppe pauses sharing for all contacts. Elena’s summary disappears and returns when he resumes sharing.](docs/sharing.gif)

*The two views were captured in sequence in one browser session. The walkthrough below covers the clinician and coordinator too.*

## Try a consent decision

1. As **Senior**, open **Sharing → Manage → Pause all sharing**.
2. Switch to **Caregiver**. The summary, trends, contacts and glucose indicator are unavailable.
3. In **Clinician**, try the consultation, FHIR export and patient list. In **Coordinator**, search for Giuseppe Rossi. His case is absent, while the other 12 clients remain available.
4. Return to **Senior → Sharing → Manage** and resume sharing. The other roles can see his case again.

The setting lasts for this page session. A refresh resets the demonstration. The [separate triage dashboard](https://github.com/Fu93/everwell-dashboard) explores visit scheduling with its own fictional roster. The two pages do not exchange records.

## Contribution and evidence

The University of Glasgow **MGT4114 Group 3** developed the care venture concept. Hao En Fu built the interactive prototypes and triage interface with AI coding assistance. The [design notes](docs/ENGINEERING_DECISIONS.md) explain how the group concept translates into testable interactions and include a usability exercise.

| Question | Implementation |
|---|---|
| Which data belongs to which client? | [Fictional roster and scenarios](care-data.js) |
| How does the prototype calculate a personal range? | [Baseline calculations](baseline.js) |
| What changes when sharing stops? | [Sharing state and controls](sharing.js) · [Browser regression tests](tests/test_sharing.py) |

## Run locally

Serve this directory with `python -m http.server 3000 --bind 127.0.0.1` and open [app.html](http://127.0.0.1:3000/app.html). The visual demo loads Tailwind and fonts from external hosts. To run the interaction tests offline after installation, use a Python virtual environment.

```sh
python -m pip install pytest playwright
python -m playwright install chromium
python -m pytest -q tests/test_sharing.py
```

All sample data ships to the browser. These controls demonstrate how views should respond to consent changes. Real access control, authentication, deletion, consent records and clinical validation would require separate work. Do not enter real health information.
