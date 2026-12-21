# Loculie website: run it locally

Everything (fonts, styles, scripts) is local, so no internet is needed once you have the folder.

## Option 1: one-click scripts (needs Python 3)
- **Windows:** double-click `start-windows.bat`
- **Mac / Linux:** `./start-mac-linux.sh`

The site opens at (http://127.0.0.1:5500/). Press Ctrl+C in the window to stop it.

## Option 2: from VS Code
1. File, then Open Folder, and choose this folder.
2. Install the recommended **Live Server** extension, right-click `index.html`, then **Open with Live Server** (http://127.0.0.1:5500, reloads as you edit).

## Option 3: terminal
```
python serve.py                 # this computer only
python serve.py --lan           # also reachable from phones/laptops on the same Wi-Fi
python serve.py --port 5000     # different port
```
With `--lan`, the terminal prints an address like `(http://127.0.0.1:5500/)`. If Windows shows a firewall prompt, allow **Private networks**.

