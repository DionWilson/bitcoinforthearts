# BFTA Happy New Year 2027

Three sizes of the same card, built from the brand kit lockup
`public/brand-kit/main-lockups/main-orange.png`. Brand colors only: orange
`#FF4F14`, black `#000000`, cream `#FFFAF0`, lime `#B3FF48`.

| File | Size | Where it goes |
|---|---|---|
| `bfta-new-year-2027-square.png` | 1080x1080 | Instagram feed, Facebook, Nostr, X |
| `bfta-new-year-2027-portrait.png` | 1080x1350 | Instagram feed (taller crop), Stories safe area |
| `bfta-new-year-2027-landscape.png` | 1600x900 | X, LinkedIn, newsletter header |

## Re-rendering

From this folder. Each run needs its own Chrome profile.

```bash
google-chrome --headless --disable-gpu --no-sandbox \
  --user-data-dir=/tmp/chrome-ny --hide-scrollbars \
  --window-size=1080,1080 --force-device-scale-factor=1 \
  --virtual-time-budget=6000 \
  --screenshot=bfta-new-year-2027-square.png "file://$PWD/square.html"
```

Swap `square.html` and `--window-size` for the other two: `portrait.html` at
1080,1350 and `landscape.html` at 1600,900. The window size must match the
`.card` size in each file's style block, or the render clips.

## Editing

Shared styling is in `card.css`. Each HTML file holds only its own sizes, so
changing a font size in one file does not affect the others. If you change the
copy, re-render and check that nothing overflows the card. The body text sits
above a fixed-height cream footer, so long copy gets cut rather than pushing
the card taller.
