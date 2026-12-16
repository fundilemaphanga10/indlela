# Indlela Eswatini

Find your way through the paperwork: a map and checklist that shows which offices to visit in Eswatini, in what order, with the documents and fees for each.

**Site:** https://fundilemaphanga10.github.io/indlela/

Independent project. Not a government website. Confirm fees and offices before you travel.

## Files

| File | What it is |
|---|---|
| `index.html` | The page: layout and map code |
| `config.js` | App name, tagline, contact details for "Report a change", and how many days before a service is due for checking |
| `services.js` | Services, documents, fees, warnings and sources. **Edit this one to update information** |
| `siswati.js` | siSwati text. Correct the right-hand side of any line |
| `geo.js` | Country outline, main roads, towns and building pins (generated) |
| `streets/` | Streets for each town, loaded on zoom (generated) |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline use and "add to home screen" |
| `UPKEEP.md` | How the guide is kept right: weekly checks, what counts as proof, handling reports |
| `CHANGES.md` | What has changed, newest first |
| `VERIFY.md` | What still needs confirming with each office |
| `.github/workflows/` | Automatic checks: on every change, and every Monday |
| `tools/` | Checks, and scripts that rebuild the map data |

## Change a fee or document

1. Open `services.js` on GitHub and click the pencil icon.
2. Find the service and edit the item:
   - `['ID card']` is a document
   - `['Replacement ID card fee', 300]` is a fee in emalangeni
   - `['Fee name', 0]` shows "Free"
   - `['Fee name', null]` shows "Ask"
3. Set `on` for that service to today's date, if you checked its sources, then commit. GitHub Pages republishes by itself.

Some fees depend on the options chosen, such as `[150,300,500][z]`: those are the 32, 48 and 64 page prices in order.

## siSwati

All siSwati text is in `siswati.js`, with the English on the left and the siSwati on the right. Correct the right-hand side only. The language switch is hidden from the public until the translation is checked: preview it by adding `?lang=ss` to the site address, then set `siswati:true` in `config.js` to show it to everyone.

If you change English text in `services.js`, change the matching line in `siswati.js` too. `node tools/check.mjs` lists anything missing and any fee or date that differs.

## Mark a service as confirmed

In `services.js`, fill in `ok` for that service with who confirmed it and when, for example `ok:'Manzini Home Affairs, 12 January 2027'`. The page then shows "Confirmed by" in place of "Checked online only".

## Check for mistakes before publishing

    node tools/check.mjs

It opens every service with every option, reports errors, and lists fees still to find out. GitHub also runs it on every change.

## Run it on your computer

Opening `index.html` directly will not load the streets. From this folder run:

    python3 -m http.server

Then visit http://localhost:8000

## Refresh the map data

1. Download `swaziland-latest.osm.pbf` from https://download.geofabrik.de/africa/swaziland.html
2. Run:

       pip install osmium shapely
       python3 tools/1_extract.py swaziland-latest.osm.pbf
       python3 tools/2_build.py

Then change `V` at the top of `sw.js` so returning visitors get the new map. Building pins are listed in `B` inside `tools/2_build.py`.

## Use your own domain

Add it under Settings > Pages > Custom domain, then replace the `fundilemaphanga10.github.io/indlela` address near the top of `index.html` and in this file.

## Privacy

No accounts, cookies or tracking. Ticks and choices are kept in the visitor's own browser. "Use my location" is worked out on the phone and is not sent anywhere. Fonts load from Google Fonts.

## Data credits

- Roads, streets and buildings: © OpenStreetMap contributors, Open Database License (ODbL). Keep the credit on the map. https://www.openstreetmap.org/copyright
- Boundaries: geoBoundaries. https://www.geoboundaries.org
- Procedures and fees: the sources linked under each service.
