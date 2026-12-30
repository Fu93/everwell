# Everwell | Sharing wearable data with a care team

Giuseppe decides when to share his wearable readings with his daughter, doctor and care coordinator. Switch between the four roles to see how a single decision changes what each person can view.

[Try the care app](https://fu93.github.io/everwell/app.html) · [Watch the 28-second film](assets/Everwell-ad-28s.mp4) · [Project site](https://fu93.github.io/everwell/) · [Explore the coordinator dashboard](https://fu93.github.io/everwell-dashboard/)

![Giuseppe pauses sharing for all contacts. Elena’s summary disappears and returns when he resumes sharing.](docs/sharing.gif)

*Giuseppe’s settings and Elena’s view, captured in the same browser session.*

## Try pausing and resuming sharing

1. As **Senior**, open **Sharing → Manage → Pause all sharing**.
2. Switch to **Caregiver**. Elena sees a pause notice in place of her father’s summary, trends and care contacts.
3. Select **Clinician** to see the pause notice on the consultation and FHIR export tabs. Switch to **Coordinator** and search for Giuseppe Rossi. His record stays hidden while the other 12 clients remain visible.
4. Return to **Senior → Sharing → Manage** and resume sharing. Giuseppe’s case reappears across the care team’s views.

The sharing setting controls what appears in this browser session. Refresh to reset it. The [companion dashboard](https://github.com/Fu93/everwell-dashboard) has its own sample caseload for planning visits.

## Design and implementation

Our **MGT4114 Group 3** team at the University of Glasgow developed the care service concept. I built both interactive prototypes with AI coding tools, including the role controls and visit planning interface.

| Design decision | Implementation |
|---|---|
| Distinguish clients who share a first name | [Use a unique ID for each person](care-data.js) |
| Compare readings with each person’s usual range | [Calculate individual baselines](baseline.js) |
| Apply one sharing decision across all views | [Manage sharing state](sharing.js) and [test role changes in Chromium](tests/test_sharing.py) |

[Design notes and usability exercise](docs/ENGINEERING_DECISIONS.md)

## Run locally

Serve this directory with `python -m http.server 3000 --bind 127.0.0.1` and open [app.html](http://127.0.0.1:3000/app.html). The page loads Tailwind and fonts from external hosts. Run the browser tests in a Python virtual environment.

```sh
python -m pip install pytest playwright
python -m playwright install chromium
python -m pytest -q tests/test_sharing.py
```

*This coursework prototype simulates consent with fictional records stored in the browser. Use only the sample data. The demo provides no medical advice.*
