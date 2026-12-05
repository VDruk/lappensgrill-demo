# Lappens Grill – new website (demo)

A one-page, mobile-first website for Lappens Grill in Hedemora. It's a proposal, not live.

- **One page you scroll:** menu, opening hours, map and contact are all on the same page.
- **Built for phones:** a bottom bar with Menu / Call / Directions, and a sticky row of menu categories.
- **Plain HTML, CSS and a little JavaScript:** no WordPress, no plugins, nothing to update. It can be hosted for free or almost free.
- **Menu in one file:** all dishes and prices live in `menu.js`. Change a price there and the whole page updates.
- **Live "Open now" status** based on Swedish time and the summer/winter opening hours.

## View it locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765

## Files

| File | What it is |
|---|---|
| `index.html` | Page structure and texts |
| `menu.js` | The menu and prices |
| `styles.css` | Design |
| `app.js` | Builds the menu, burger size switch, open/closed status |
| `img/` | Photos and logo from the current site |
