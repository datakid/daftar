# دفتر — Daftar | Pharmacy reports

Arabic RTL workspace for pharmacy reports: movement, yearly inventory, balance, printed pages, drug groups, average prices, source data and moving average cost. Runs entirely in the browser.

## Build

`sh build.sh` writes the app to `dist/`. Edit files in `src/` only; `dist/` is generated (the GitHub workflow rebuilds it on push). `vercel.json` serves `dist/daftar.html`.

`dev.html` loads the unbundled sources for development.

## Data

Excel and CSV import, clipboard paste, manual entry. Excel, ZIP and CSV export. Data stays in IndexedDB `daftar` on the device; back up before moving to another address.

## Shortcuts

Ctrl K commands, Ctrl F search, Alt 1–8 reports, Ctrl P print, Ctrl E export, Ctrl comma settings, Ctrl Z/Y undo/redo, Ctrl D fill down. `?selftest=1` runs the self-test.
