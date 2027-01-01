# BFTA Happy New Year 2027

A festive New Year card in three sizes: fireworks and gold confetti on black,
the real brand lockup, "Happy New Year" in script, and 2027 in lime.

| File | Size | Where it goes |
|---|---|---|
| `bfta-new-year-2027-square.png` | 1080x1080 | Instagram feed, Facebook, Nostr, X |
| `bfta-new-year-2027-portrait.png` | 1080x1350 | Instagram feed, taller crop |
| `bfta-new-year-2027-landscape.png` | 1600x900 | X, LinkedIn, newsletter header |

## What it is made of

- `bg/ny-festive-bg-*.jpg` are generated celebration backgrounds. They contain
  no text and no logo.
- The logo is the real brand asset,
  `public/brand-kit/derived/main-orange-transparent-800.png`. It is never
  redrawn or regenerated.
- All type is set in HTML and rendered, so the wording is exact and can be
  changed without regenerating anything.
- Fonts: Inter for the body and the URL, Great Vibes for the script line. Both
  are under the SIL Open Font License, and the license files sit in `fonts/`.

## Re-rendering

From this folder. Each run needs its own Chrome profile.

```bash
google-chrome --headless --disable-gpu --no-sandbox \
  --user-data-dir=/tmp/chrome-fest --hide-scrollbars \
  --window-size=1080,1080 --force-device-scale-factor=1 \
  --virtual-time-budget=8000 \
  --screenshot=bfta-new-year-2027-square.png "file://$PWD/festive-square.html"
```

Swap in `festive-portrait.html` at 1080,1350 or `festive-landscape.html` at
1600,900. The window size must match the `.card` size in that file's style
block, or the render clips.

## Editing

`festive.css` holds the shared styling. Each HTML file holds only its own
sizes. The `.veil` layer darkens the middle of the background so the type stays
readable where fireworks pass behind it. If you swap in a brighter background,
raise the veil opacity rather than adding a box behind the text.
