# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running locally

No build step, no dependencies. Open `index.html` directly in a browser, or for a clean dev URL:

```
python3 -m http.server 8765
```

A preview-server config exists at `.claude/launch.json` (port 8765).

## Architecture

Four files, plain HTML/CSS/vanilla JS:

- `index.html` — shell with `<div id="app">` and two `<script>` tags
- `drinks.js` — assigns `window.BAR = { drinks: [...] }`. Pure data, no logic. Loaded as a regular script (not a module) so the page works from `file://`.
- `app.js` — IIFE that owns the router and both views. Reads `window.BAR.drinks`, writes innerHTML to `#app`. Hash routing: `#/` is the list, `#/drink/<slug>` is the detail page. Filter state lives in the hash query string (`#/?cat=Bourbon`) so the back button restores it.
- `styles.css` — design tokens at the top (`:root`), then sections for header / filters / cards / detail.

The category whitelist in `app.js` (`CATEGORIES`) must stay in sync with the `category` values used in `drinks.js`.

## Adding a new drink

Append an object to the `drinks` array in `drinks.js`. The format:

```js
{
  slug: "kebab-case-id",        // unique; becomes the URL (#/drink/<slug>)
  name: "Display Name",
  category: "Bourbon",          // one of: Tequila, Bourbon, Gin, Rum, Other
  glass: "Coupe",               // free text
  garnish: "Lemon twist",       // free text
  ingredients: [
    { key: "bourbon", name: "Bourbon", amount: "2 oz" },
    // ...
  ],
  instructions: [
    "Step one.",
    "Step two.",
  ],
}
```

Conventions to keep entries consistent with the existing 17:

- **slug**: kebab-case, unique. Used in URLs and `bySlug()` lookup.
- **category**: must match one of the existing five exactly (capitalized). If a new category is needed, also add it to the `CATEGORIES` array in `app.js`.
- **ingredient `key`**: kebab-or-snake_case identifier. Currently only used as a React-style key for rendering — no logic reads it — but keep it stable in case inventory tracking is added back.
- **ingredient `name`**: prefix juices with "Fresh " (e.g. `"Fresh lime juice"`). The list view strips the "Fresh " prefix when summarizing.
- **`amount`**: include the unit (`"2 oz"`, `"0.75 oz"`, `"2 dashes"`, `"1 tsp"`, `"6–8 leaves"`). Use an en dash (`–`) in ranges, not a hyphen.
- **`instructions`**: 3–5 imperative steps, each a complete sentence ending in a period.
- Use canonical Death & Co / IBA-style specs unless the user specifies otherwise.

No tests to run after adding — just reload the page and click into the new drink.
