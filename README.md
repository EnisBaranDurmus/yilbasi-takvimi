# Our Cosy Advent 🐧🦖🐑

A cosy advent calendar with a photo + love note for every day of December (1–25).

- **Today's door** glows and can be opened.
- **Past days** stay open so you can look back at them.
- **Future doors** are locked (Zülfü, Lütfü and Kuzu will tell you off for peeking).

## Personalise it
1. Put your photos in `photos/` named `day01.jpg` … `day25.jpg`.
2. Edit `content.js`: names, signature, and a `note` (and optional `title`) for each day.

## Try it
Open `index.html` in a browser. To pretend it's another day while testing:
`index.html?today=2026-12-24`

**Before sharing:** set `allowDatePreview: false` in `content.js` so she can't skip ahead.

## Share it
Upload the whole folder to any static host (e.g. Netlify Drop, GitHub Pages) and send her the link.
Note: anyone with the link can see the photos, and someone tech-savvy could open a photo file directly.

## The friends' daily activity
Zülfü 🐧, Lütfü 🦖 and Kuzu 🐑 do something different every day, rotating through:
snowball fight ❄ → arcade games 🕹️ → watching TV 📺 → building a snowman ⛄.
While testing you can force one with `?scene=snowball`, `?scene=arcade`, `?scene=tv` or `?scene=snowman`.
