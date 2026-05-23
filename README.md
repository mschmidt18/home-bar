# Home Bar

A small static web page with classic cocktail recipes. Plain HTML, CSS, and vanilla JavaScript — no framework, no build step, no dependencies.

Originally built as a personal reference for a summer bar cart: scan a list of drinks on your phone, tap one for the full recipe.

## Running it

Open `index.html` directly in a browser, or serve the directory:

```sh
python3 -m http.server 8765
# then visit http://localhost:8765
```

## What's included

17 classic recipes across tequila, bourbon, gin, rum, and other:

> Margarita, Paloma, Tequila Sour, Old Fashioned, Manhattan, Whiskey Sour, Bourbon Smash, Sidecar (Bourbon), Gin & Tonic, Tom Collins, Gimlet, Negroni, Daiquiri, Mojito, Rum Collins, Americano, Between the Sheets.

Specs follow standard Death & Co / IBA proportions. Each recipe has glassware, ingredients with measurements, numbered method, and garnish.

## Adding a drink

Append an entry to the `drinks` array in [`drinks.js`](drinks.js):

```js
{
  slug: "kebab-case-id",        // becomes the URL (#/drink/<slug>)
  name: "Display Name",
  category: "Bourbon",          // Tequila | Bourbon | Gin | Rum | Other
  glass: "Coupe",
  garnish: "Lemon twist",
  ingredients: [
    { key: "bourbon", name: "Bourbon",           amount: "2 oz" },
    { key: "lemon",   name: "Fresh lemon juice", amount: "0.75 oz" },
  ],
  instructions: [
    "Combine all ingredients in a shaker with ice.",
    "Shake hard for 10–12 seconds.",
    "Strain into a chilled coupe.",
  ],
}
```

Reload the page — the new drink appears in the list and is reachable at `#/drink/<slug>`.

See [`CLAUDE.md`](CLAUDE.md) for the full set of conventions (juice naming, dash characters, etc.) if you want entries to stay visually consistent.

## Project layout

```
index.html    # shell
styles.css    # all styles
app.js        # hash router + list/detail rendering
drinks.js     # the recipe data (window.BAR.drinks)
```
