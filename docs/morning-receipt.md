# Morning receipt

The Queen morning receipt turns one night of work into one short markdown page. It leads with the decision, says what the Queen would do and how sure she is, and names real refs. It never adds numbers or events that are not in the input.

```bash
starlight-pet receipt night.json --out morning-receipt.md
```

`--out` defaults to `morning-receipt.md` in the current directory. The function is `renderMorningReceipt(input)` in `src/engine/morning-receipt.ts`.

## Input

```json
{
  "since": "2026-12-08T22:00Z",
  "until": "2026-12-09T06:00Z",
  "shipped": [{ "title": "", "repo": "", "ref": "", "evidence": "" }],
  "held": [{ "title": "", "repo": "", "reason": "", "waitingOn": "" }],
  "decision": {
    "question": "",
    "recommendation": "",
    "reason": "",
    "costOfWaiting": "",
    "confidence": "high"
  },
  "notes": []
}
```

- `since` and `until` are required strings and are printed as given.
- `shipped`, `held` and `notes` may be empty or missing.
- Empty `reason` or `waitingOn` text on a held item is left out, and trailing punctuation is not doubled.
- `decision` may be `null` when nothing needs a decision.
- `recommendation` is printed after "My recommendation:" as its own sentence, so any wording works, such as `take the day` or `I would hold the launch`.
- `confidence` is optional (`high`, `medium` or `low`). Without it the page leaves the confidence sentence out. This is the one field beyond the base shape, since confidence cannot be worked out from the other fields.

## Voice

Calm, specific, a little dry. Sentence case, no all caps, no em dashes. Supply input text in the same voice, because the page quotes it.

## Adapters

`ReceiptAdapter` is the seam for real sources: an adapter implements `collect()` and returns a `ReceiptInput`. No adapters exist yet for Queen reports, the lane ledger or pr-gate records, because their file formats are not defined here. The only adapter is `jsonFileAdapter`, which reads a file already in the shape above.
