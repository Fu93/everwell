# From consent to a visible change

A demo can show a green confirmation while leaving every screen readable. The earlier pause control changed its own label. The acceptance test now follows the decision across roles.

## Use the client ID

Two people in the roster share a first name. The older adult in the phone simulation has ID `grossi`. Filtering on the name Giuseppe would hide the wrong client too. The [shared state](../sharing.js) filters the roster and events by ID. A pause changes visibility without deleting the original referral, so a resume can restore it.

```mermaid
flowchart TD
    A[Senior changes sharing] --> B[Session setting]
    B --> C[Update family screen]
    B --> D[Filter clients and referrals by ID]
    D --> E[Rebuild clinician and coordinator views]
    B --> F[Clear stale details and unsaved notes on pause]
```

| Surface | Expected during a pause |
|---|---|
| Senior | Personal readings and the resume control remain available. |
| Family | A pause message replaces the last tab. The status indicator and metric sheets cannot reopen it. |
| Clinician | Lists, inbox counts and action lookups omit the case. The consultation and FHIR views show a pause notice. |
| Coordinator | Counts and activities use the filtered roster. A previously open detail and its unsaved notes cannot carry over to another client. |

This is one all-contact setting in one document. The source still contains every fictional example. A service handling real data would need to enforce policy before sending any records and define how to handle existing copies.

## Proposed usability exercise

With consent, let a participant use only the fictional examples. Ask them to stop sharing, show what a family member can still see and restore access. Then ask a second participant to check whether the case is available in the clinician and coordinator lists. Avoid giving button names.

Record task completion, elapsed time, mistaken assumptions about deletion and where help was needed. Ask what each person expects after a reload. Record the version and separate first attempts from retries. Store any notes privately and anonymise them before quoting. The [automated tests](../tests/test_sharing.py) establish software behaviour only. No participant results are claimed here.
