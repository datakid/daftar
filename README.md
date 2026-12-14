# دفتر — Daftar | Pharmacy reports

Static Arabic RTL workspace based on the production bundle of https://github.com/datakid/daftar (82d1521). This project contains the app, not the upstream build tools. Open `/index.html` via a static HTTP server. No public deployment configured.

## Workspace

- Import Excel or CSV locally (25 MiB limit), paste tabular rows, download the Excel template, enter rows directly or explore sample data.
- Original reporting, custom selectors, scope filters, grid, theme, settings, calibration and backups remain in index.html. Use تعديل البيانات to reach the source table, then the pencil next to a row ID or double-click a row. Ctrl+Enter saves row edits.
- Print preview fits the viewport and can toggle to actual size. A4 print preparation uses batches. Calibration mode prints its own ruler.
- Excel, ZIP and CSV exports. workbook-worker.js serializes single-workbook XLSX exports off the main thread with a synchronous fallback. XLSX and JSZip are local dependencies.
- workspace.js, workspace.css and folder.svg provide the updated workspace. Keep those files and the five local fonts alongside index.html.

## Storage and shortcuts

IndexedDB `daftar` stores meta, sourceRows, settings, calibration and rawImport. localStorage includes `daftar-theme` and `daftar-last-report`. No server upload. Browser storage is origin-specific: back up on the original origin before restoring elsewhere.

Ctrl K commands, Ctrl F search, Alt 1–8 reports, Ctrl P print, Ctrl E export, Ctrl comma settings, Ctrl Z/Y undo/redo, Ctrl D fill down. `?selftest=1` triggers the upstream self-test.

## Remaining checks

Run the built-in tests, round-trip a representative workbook and backup, check keyboard and touch flows, and compare portrait and landscape output against physical forms before release. Large imports and sheet construction still use the main thread.