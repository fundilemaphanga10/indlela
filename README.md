# Indlela Eswatini

Find your way through the paperwork.

**This is not a government website.** It is an independent guide. Confirm fees and offices before you travel.

**Open the guide:** https://fundilemaphanga10.github.io/indlela/

## What it does

Getting an ID, a passport or a trading licence in Eswatini can mean several offices, in a certain order, with different documents and fees at each. One missing paper can cost a day's travel.

Pick what you need to do and your nearest town. The guide shows:

- which offices to visit, in order, on a map
- which documents to bring to each one
- what each step costs, where a fee is published
- what can be done online
- where the information came from and when it was last checked

It covers 16 services and 13 towns. It works on a phone or a laptop, and pages you have opened keep working without a connection.

## What it stands for

- **Free.** No charge, no adverts, no account. Nobody should have to pay to find out what a public office needs from them.
- **Open source.** Anyone can read, copy, correct, translate or reuse it, including for another country. See [Licence](#licence).
- **Useful.** It is judged by one thing: does it save someone a wasted trip?
- **Honest.** It shows its sources, says what is not confirmed, and writes "Ask" when a fee is unknown.
- **Private.** No cookies or tracking. Your choices stay on your own device.

## How reliable is it?

It was put together from government pages, official notices and news reports. **No office has confirmed any of the services yet.** Some official pages are undated or disagree with each other, and the guide says so where that matters. [VERIFY.md](VERIFY.md) lists what still needs confirming, and [UPKEEP.md](UPKEEP.md) explains how it is kept up to date.

## How you can help

You do not need to write code.

- **Been to an office lately?** [Say what was right or wrong](../../issues/new/choose). Give the office, the town and the date.
- **Speak siSwati?** Correct the draft translation in [`siswati.js`](siswati.js).
- **Know an office's exact location?** Report it, or add it to OpenStreetMap.
- **Write code?** Open a pull request. Automatic checks will run on it.

Reports are public. Please leave out ID numbers, officials' names and photos of personal documents.

---

# For people editing the guide

## Files

| File | What it is |
|---|---|
| `services.js` | Services, documents, fees, warnings and sources. **Edit this one to update information** |
| `pages.js` | Web address, title and description of each service page, as shown in search results |
| `config.js` | App name, tagline, contact details for "Report a change", and how many days before a service is due for checking |
| `siswati.js` | siSwati text. Correct the right-hand side of any line |
| `app.js`, `view.js`, `app.css` | How the page works and looks |
| `index.html`, `passport/` and the other service folders, `sitemap.xml`, `robots.txt` | **Made automatically. Do not edit.** Change `tools/template.html` or `pages.js` instead |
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

All siSwati text is in `siswati.js`, with the English on the left and the siSwati on the right. Correct the right-hand side only. Visitors can switch language at the top of the page. A "Draft translation" notice shows above the siSwati until it has all been checked: then set `siswatiDraft` to `false` in `config.js`.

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

## Service pages and search engines

Each service has its own page, so people can find it in a search and share it. After every change, GitHub rebuilds the pages by itself (`.github/workflows/pages.yml`). To do it on your computer: `node tools/3_pages.mjs`

To add a service, add it to `services.js`, then add one line for its page in `pages.js`.

`searchable` in `config.js` is `false` for now, which asks search engines not to list the site. Set it to `true` once the site is at its final address, then submit `sitemap.xml` in Google Search Console.

## Use your own domain

Add it under Settings > Pages > Custom domain, then change `site` in `config.js` and the link at the top of this file.

## Privacy

No accounts, cookies or personal tracking. If `goatcounter` is set in `config.js`, a GoatCounter counter records page visits, the site that sent the visitor and the rough country, without cookies or anything that identifies a person. Ticks and choices are kept in the visitor's own browser. "Use my location" is worked out on the phone and is not sent anywhere. Fonts load from Google Fonts.

## Data credits

- Roads, streets and buildings: © OpenStreetMap contributors, Open Database License (ODbL). Keep the credit on the map. https://www.openstreetmap.org/copyright
- Boundaries: geoBoundaries. https://www.geoboundaries.org
- Procedures and fees: the sources linked under each service.

## Licence

The code and the text of the guide are under the [MIT Licence](LICENSE): use them for anything, including commercially, as long as you keep the licence notice. There is no warranty.

The map data is not covered by it. `geo.js` and `streets/` contain OpenStreetMap data under the ODbL, which has its own rules on credit and sharing.

If you reuse the guide, please do not present it as a government service, and keep the dates and sources with the information.
