#!/usr/bin/env python3
"""Serve the PocketPal website locally (no installs needed, Python 3.7+).

  python serve.py                 -> http://localhost:8000  (this computer only)
  python serve.py --lan           -> also reachable from phones / laptops on the same Wi-Fi
  python serve.py --port 5000     -> use another port
  python serve.py --no-browser    -> do not auto-open the browser
"""
import argparse, functools, http.server, os, socket, threading, webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))


def lan_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("10.255.255.255", 1))
        return s.getsockname()[0]
    except OSError:
        return None
    finally:
        s.close()


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".woff2": "font/woff2"}

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")  # always show your latest edits
        super().end_headers()


def main():
    p = argparse.ArgumentParser(description="Serve the PocketPal website locally.")
    p.add_argument("--port", type=int, default=8000)
    p.add_argument("--lan", action="store_true", help="allow other devices on your Wi-Fi to open the site")
    p.add_argument("--no-browser", action="store_true")
    a = p.parse_args()

    host = "0.0.0.0" if a.lan else "127.0.0.1"
    handler = functools.partial(Handler, directory=ROOT)
    http.server.ThreadingHTTPServer.allow_reuse_address = True
    with http.server.ThreadingHTTPServer((host, a.port), handler) as httpd:
        print("\nPocketPal is running.  Press Ctrl+C to stop.\n")
        print("  On this computer:  http://localhost:%d" % a.port)
        if a.lan:
            ip = lan_ip()
            if ip:
                print("  On your Wi-Fi:     http://%s:%d" % (ip, a.port))
            print("  (If Windows asks about the firewall, allow access on Private networks.)")
        print()
        if not a.no_browser:
            threading.Timer(0.6, lambda: webbrowser.open("http://localhost:%d/" % a.port)).start()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")


if __name__ == "__main__":
    main()
