# Everwell | Tracking health between doctor visits

Our **University of Glasgow** team (MGT4114, Group 3) explored the [commercial feasibility](https://fu93.github.io/everwell/#business-model) of a wearable health service for older adults in Italy. The idea was to help people spot changes in their usual readings between doctor visits and choose what to share with family or their doctor.

I used AI coding tools to build two interactive prototypes with simulated data.

[Try the care app](https://fu93.github.io/everwell/app.html) · [Watch the 28-second film](assets/Everwell-ad-28s.mp4) · [Project site](https://fu93.github.io/everwell/) · [Explore the coordinator dashboard](https://fu93.github.io/everwell-dashboard/)

![Giuseppe pauses sharing for all contacts. Elena’s summary disappears and returns when he resumes sharing.](docs/sharing.gif)

*Giuseppe’s settings and Elena’s view, captured in the same browser session.*

## Sharing with a care team

Giuseppe decides when to share his wearable readings with his daughter, doctor and care coordinator. Switch between the four roles to see how a single decision changes what each person can view.

1. As **Senior**, open **Sharing → Manage → Pause all sharing**.
2. Switch to **Caregiver**. Elena sees a pause notice in place of her father’s summary, trends and care contacts.
3. Select **Clinician** to see the pause notice on the consultation and FHIR export tabs. Switch to **Coordinator** and search for Giuseppe Rossi. His record stays hidden while the other 12 clients remain visible.
4. Return to **Senior → Sharing → Manage** and resume sharing. Giuseppe’s case reappears across the care team’s views.

The sharing setting controls what appears in this browser session. Refresh to reset it. The [companion dashboard](https://github.com/Fu93/everwell-dashboard) has its own sample caseload for planning visits.

<details>
<summary>Prototype design and local setup</summary>

| Design decision | Implementation |
|---|---|
| Distinguish clients who share a first name | [Use a unique ID for each person](care-data.js) |
| Compare readings with each person’s usual range | [Calculate individual baselines](baseline.js) |
| Apply one sharing decision across all views | [Manage sharing state](sharing.js) and [test role changes in Chromium](tests/test_sharing.py) |

[Design notes and usability exercise](docs/ENGINEERING_DECISIONS.md)

### Run locally

Serve this directory with `python -m http.server 3000 --bind 127.0.0.1` and open [app.html](http://127.0.0.1:3000/app.html). The page loads Tailwind and fonts from external hosts. Run the browser tests in a Python virtual environment.

```sh
python -m pip install pytest playwright
python -m playwright install chromium
python -m pytest -q tests/test_sharing.py
```

</details>

*Use only the fictional records provided. This coursework demo provides no medical advice.*
