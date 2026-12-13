# Talk and hands

A talking board for someone who can't speak, with gentle hand exercises and games that get harder as their hands improve. It's plain HTML, CSS and JavaScript: no build step and no framework. It works without Wi-Fi once it has been added to a tablet's home screen.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | The page: icons, top bar, set-up dialog, and the scripts in load order |
| `css/app.css` | All styles, light and dark |
| `fonts/` | Atkinson Hyperlegible (SIL Open Font License) |
| `js/core.js` | Shared helpers and saved settings (loaded first) |
| `js/boards.js` | The talking boards and what each button says |
| `js/words.js`, `js/predict.js` | Word list and word prediction for spelling |
| `js/sound.js` | Voice, sounds and the call for help |
| `js/drawings.js`, `js/exercises.js` | The four gentle hand exercises |
| `js/screens.js`, `js/touch.js` | Top bar, tiles, button actions, scanning and touch handling |
| `js/race-fly.js` | Racing and flying, points and trophies |
| `js/paint.js` | Painting: only ever add pictures to the end, because saved paintings use their position |
| `js/menus.js` | Choosing a way to play, and the chosen car, plane or ball |
| `js/golf.js` | Mini golf |
| `js/setup.js` | Set-up dialog, offline copy and backups (loaded last; starts the app) |
| `sw.js` | Saves every file on the tablet for use without Wi-Fi |
| `tools/stamp.mjs` | Sets the version in `sw.js` |

The scripts are ordinary (non-module) scripts that share one global scope, so they work when the page is opened straight from a file. Their order in `index.html` matters: each file may use only what the files above it define, apart from inside functions that run later.

## Making a change

1. Edit the files.
2. Run `node tools/stamp.mjs`. If you skip this, tablets won't pick up the change. The script also stops if the page uses a file that `sw.js` doesn't save; add new files to `FILES` in `sw.js`.
3. Commit and push. GitHub Pages publishes within a minute or two. A tablet downloads the new version the next time the app is opened on Wi-Fi and shows it the time after that.
