# Keeping the guide right

## What happens by itself

| When | What |
|---|---|
| Every change to the repository | `check.yml` opens every service with every option and fails if something is broken |
| Every Monday | `upkeep.yml` looks for overdue services, official pages that changed or stopped loading, and open reports from the public |
| 90 days after a service was last checked | The page itself tells visitors the check is overdue. This works even if nobody is looking after the project |

The Monday check writes to one issue, **"Upkeep: things to check"**. It opens when something needs doing and closes when nothing does. Watch the repository (Watch > Custom > Issues) to get an email.

GitHub pauses scheduled checks after 60 days without activity in a public repository. If that happens, switch it back on in the Actions tab. The overdue notice on the page still works.

**Known gap:** when this was set up in December 2026, `gov.sz` did not answer GitHub's servers and `ers.org.sz` had a certificate problem, so the Monday check could not read those pages. It lists them every week. Until that changes, the three-month check by hand is the only way to catch changes there.

A script can tell that a page changed. It cannot tell whether a fee is right. A person decides that.

## What you do

**When the issue opens (about 15 minutes):**
1. Open each page listed and compare it with the guide.
2. Correct `services.js` if anything changed, and the matching line in `siswati.js`.
3. Set `on` for that service to today's date, even if nothing changed. This clears it from the list.
4. If a fee, document or office changed, add a line to `CHANGES.md`.

**Every three months:** work through the services that are due, and use [VERIFY.md](VERIFY.md) to confirm at least one with an office.

**April and after the budget speech:** look for new fees. Search the news for "Eswatini fees gazette", "Home Affairs fees" and "EPTC government payments". New fees often reach the news before the official page.

Only change `on` after really checking the sources. It is the date visitors rely on.

## What counts as proof

| Strength | Source | What to do |
|---|---|---|
| 1 | Gazette, official notice, or an office that told you directly | Use it. For an office, fill in `ok` with the office and date |
| 2 | Government website | Use it. If undated, say so in the source name |
| 3 | Newspaper report quoting the ministry | Use it, with its date |
| 4 | One report from a visitor | Do not change the fee yet. Add a warning and confirm it |
| 5 | Social media, forums, other guides | Use only as a lead |

- If two sources disagree, use the newer official one and say so in the warning.
- If a fee is unknown, use `null` so the page shows "Ask". Never guess.
- A confirmation from an office lasts as long as the check: ask again when it is due.

## Reports from the public

1. Reply within a week, and remove any ID number or personal detail straight away.
2. Wrong office, or a fee that could cost someone a trip: add a warning the same day, then confirm.
3. Two separate visitors reporting the same thing is enough to change the guide, marked as reported by visitors.
4. Close the report once the guide is corrected, and add it to `CHANGES.md`.

## If nobody can look after it

After 90 days every service shows the overdue notice. If that goes on for six months, add a notice at the top of the page or take the site down. An outdated guide can cost someone a wasted trip.
