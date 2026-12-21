# PocketPal website: run it locally

Everything (fonts, styles, scripts) is local, so no internet is needed once you have the folder.

## Option 1: one-click scripts (needs Python 3)
- **Windows:** double-click `start-windows.bat`
- **Mac / Linux:** `./start-mac-linux.sh`

The site opens at http://localhost:8000. Press Ctrl+C in the window to stop it.

## Option 2: from VS Code
1. File, then Open Folder, and choose this folder.
2. Press **Ctrl+Shift+B** (Terminal, then Run Build Task) to start "Serve PocketPal locally".
3. Or install the recommended **Live Server** extension, right-click `index.html`, then **Open with Live Server** (http://127.0.0.1:5500, reloads as you edit).

## Option 3: terminal
```
python serve.py                 # this computer only
python serve.py --lan           # also reachable from phones/laptops on the same Wi-Fi
python serve.py --port 5000     # different port
```
With `--lan`, the terminal prints an address like `http://192.168.x.x:8000`. Open it on any device on the same Wi-Fi (handy for the presentation). If Windows shows a firewall prompt, allow **Private networks**.

## Structure
- `index.html`: page content (home view and buy view)
- `css/style.css`: styling, colour tokens, animations, and the four `--pattern-*` placeholders at the top
- `js/main.js`: light/dark toggle, view switching, shop options and PKR prices (edit `SIZES` and `MODES`)
- `assets/fonts/`: Fraunces, Quicksand and Pinyon Script
- `assets/images/`: photos for IMAGE 1, 2, 3, the team portraits, and the buy-page previews 9a (pocket) and 9b (desk); see the comments in `index.html`
- `assets/patterns/`: your pattern artwork, then set `--pattern-hero` etc. in `css/style.css`
- `serve.py`, `start-*.{bat,sh}`, `.vscode/tasks.json`: local hosting helpers
