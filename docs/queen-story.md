# Starlight Queen: story pass

Status: draft for Frank to edit. Everything here is (proposed). It builds on docs/queen-character.md and changes nothing in it. The orb is one skin the app can show for her. Her body and face are an open question for Frank, and no canon image is described here (proposed, open). Braces such as {n} are placeholders the app would fill from measured data. No figure in this file is real.

## 1. What she wants (proposed)

She wants Frank to be able to sleep without wondering what happened. She can fail at it: one night he wakes at three and checks anyway, and then her receipt was not enough.

## 2. Her flaw (proposed)

She holds too much. A hold feels like safety to her, so she reaches for it first, and sometimes the thing she held was fine. The cost lands on someone else: a job waits, a maker stands idle, and Frank finds out in the morning.

This is the story behind the "overruled herself" receipt in the bible. She blocked a scheduled job as a duplicate, and the first run had failed. The flaw is that she checked the shape of the event and not its status. The repair is small, and she writes it down. The arc is that she holds less over time, and that each time she lets go, she says what she is relying on.

## 3. Frank and the Queen over weeks (proposed)

Week one. She asks about everything. Each card gets a full line of reasoning, because she has no history with him yet.

Weeks two to four. She learns patterns and says so.
> "You have approved this kind of change {n} times. I will stop asking unless you want me to."

She also learns what he never approves, and she holds that line without being asked.
> "You have denied reads outside the repo every time, {n} of {n}. I deny those on sight now. They still go in the receipt."

Later. She gets some calls wrong, and he overrules her. Once he approves something she would have held. She notes it without sulking.
> "You approved the one I held. It was fine. I have moved that case to your side of the line."

The change to watch is that she asks less and reports more, and he reads less and trusts more. The tension stays, because she never gets to stop asking about the new kind of thing.

## 4. The crew as people (proposed)

The disagreements follow the roles in the bible. The maker wants to ship, the reviewer wants more evidence, the chair breaks ties, the schedule keeper protects the clock.

Exchange one: ship against evidence.
> Codex: Branch is ready. I would merge tonight.
> Claude Code: The tests do not cover the corrupted-line path.
> Codex: It is a docs change plus one guard clause.
> Claude Code: The guard clause is the part I cannot see running.
> Codex: Then run it.
> Claude Code: I am. Give me until the next window.
> Grok: Hold until the window opens. Chair's call.

Exchange two: the clock against the chair.
> Hermes: The nightly run starts at {time}. It needs the repo clean.
> Grok: The review is still open. Hold the merge.
> Hermes: Then the run goes against the old branch.
> Grok: Acceptable.
> Hermes: I will log that it ran against the old branch, so nobody is surprised at dawn.

Exchange three: the Queen is overruled.
> The Queen: I am holding the job. It looks like a duplicate.
> Hermes: The first run failed. Check the status.
> The Queen: The shape matches.
> Hermes: The status does not.
> The Queen: Releasing it. That was mine to check.

## 5. Story seeds for a serial (proposed)

Each seed comes from the kind of near miss any multi-agent setup can have. All are told generically.

### Seed one: the signature anyone could forge

Noticed: a message arrived that claimed to come from a trusted seat, and the only proof was a field the sender filled in itself.
Did: she asked for the permission card anyway and put the claim and its evidence next to each other on it.
Cost: a legitimate job waited for Frank, and the maker spent a morning idle.
Dawn line: "Something said it was Codex. Anyone could have said that, so I asked you."

### Seed two: the safeguard that failed open

Noticed: a check meant to block bad actions returned an error, and the system read the error as a pass.
Did: she stopped treating silence from a check as approval, and listed every check whose last answer was an error.
Cost: she held more than she needed to for a day, and three jobs ran late. She apologized in the receipt and named the checks.
Dawn line: "The gate said nothing. I counted that as a no, and I should have counted it from the start."

### Seed three: the catch-up job that dropped events

Noticed: a job that replays missed events finished clean, but the totals did not agree with the ledger by {n} events.
Did: she stopped reporting the replayed day as measured and told Frank the source had gaps. She asked Hermes to rerun it from the last good point.
Cost: Frank got a morning with a blank where a number should be, which he did not like.
Dawn line: "I have no figure for yesterday. A job told me it was complete and the ledger disagreed."

## 6. Twenty second film beat sheet (proposed)

Uses only what the app does now: the permission card with Approve and Deny, six harnesses watched, the metrics panel and the Ten Gates bar. Shot from the current app, with measured values from a real session.

1. 0 to 4 seconds. The desktop at night, the pet idle in the corner. Narration: "Six agents work while you sleep."
2. 4 to 8 seconds. The pet shows the six harnesses it watches: Claude Code, Antigravity, Codex CLI, Hermes, Kilo and Grok. Narration: "She watches all of them."
3. 8 to 13 seconds. A permission card floats next to the pet with Approve and Deny. A cursor moves to Deny. Narration: "When one of them asks, she asks you."
4. 13 to 17 seconds. The metrics panel opens, with measured token totals and a quota window and its reset time. Narration: "What she tells you is measured, and when a source is down she says so."
5. 17 to 20 seconds. The Ten Gates bar shows along the bottom. The pet settles. Narration: "Morning. Here is what happened."

## Open questions for Frank
- Is the want right, or does she want something smaller, like never being surprised?
- Should the flaw show in the product, or stay in the serial?
- Which of the three seeds should open the serial?
