# Speculare Portfolio

A single-page portfolio for Speculare, a freelance game developer. It is plain HTML, CSS and JavaScript: no build step and no dependencies.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Files

- `index.html`: the page and its six sections (hero, selected work, skills, about, freelance availability, contact).
- `styles.css`: the provisional visual style. Colors, spacing and fonts are CSS variables at the top of the file.
- `script.js`: renders project cards and the Discord contact from `content.js`.
- `content.js`: the only file you need to edit to add projects or publish contact details.

## Adding a project

Add an object to `window.PROJECTS` in `content.js`. If the project has a public page, set `url` and the whole card links to it. Without a `url` the card is not a link. While the list is empty, the page shows "Projects coming soon."

## Pending content

These are marked "pending" on the page until Speculare provides them:

- Tagline
- Bio
- Discord link or handle (set `discordUrl` and/or `discordHandle` in `content.js`)

Rates and payment details are intentionally not part of the site.

## Status

The visual style is provisional until Speculare shares visual preferences.
