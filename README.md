# Herbarium — Cabinet of the Eastern Flora

A Victorian botanical archive laid out as a cabinet spread: ivory paper, bottle-green mounting board, copper stamping, engraved serif type and a pressed-plant plate drawn entirely in SVG. It reads like a working herbarium, not a dashboard.

## Screenshots

### Homepage
![Homepage](./assets/screenshots/homepage.png)

### Mobile view
![Mobile view](./assets/screenshots/mobile.png)

## What it does

- Searchable index of twelve accessioned specimens by Latin name, common name, family, locality, collector or plate number.
- Season filter and a family cabinet of brass drawer labels that narrow the index; active filters can be cleared in one action.
- Large mounted specimen sheet with a procedurally drawn pressed-plant silhouette, mounting tape, copper stamp and an engraved label carrying Latin name, family, locality, collection date, collector, habitat and plate number.
- Field notes are editable on the sheet and save to the archive ledger as you type.
- Favourite and mount toggles, reflected on the sheet stamp, index star and favourites tally.
- Accession form to add a new specimen with a Latin binomial, family, season, locality, date, collector, habitat and note. The next plate number is assigned automatically and a matching plant form is drawn for the family.
- All specimens, notes, favourites, mount states and filters persist in `localStorage`.
- Keyboard-operable index, labelled form controls, polite announcements and a responsive single-spread layout down to 390 px.

The pressed plants are generated deterministically from each specimen's identity, using stems, leaves, flowers, umbels, orchids and berry clusters in muted herbarium colours. No images are used.

## Files

- `index.html` — archive header, index, specimen sheet, schedule, accession form and family cabinet
- `styles.css` — ivory paper, cabinet frame, copper rules, label and drawer styling
- `app.js` — specimen data, filters, storage, notes, accession flow and SVG plant drawing
- `README.md` — this document

## Run it

There is no build step and nothing to install. Open `index.html` in a browser or serve the folder with any static file server. Cormorant Garamond, Spectral and Mrs Saint Delafield load from Google Fonts; everything else is CSS or inline SVG.

Live demo: https://ayo-2010.github.io/herbarium/
