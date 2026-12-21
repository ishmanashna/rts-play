"""Double-click to play locally. The server closes automatically after the last tab stops checking in."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import time
import webbrowser
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent
ADDRESS = ("127.0.0.1", 49182)
URL = f"http://{ADDRESS[0]}:{ADDRESS[1]}/"
SIGNATURE = b"Twilight of the Gods 1.2.1"


class Game(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def list_directory(self, path):
        self.send_error(404)

    def do_GET(self):
        self.server.last_seen = time.monotonic()
        path = self.path.partition("?")[0]
        if path == "/_alive":
            body = SIGNATURE
            mime = "text/plain"
        elif path in ("/", "/index.html"):
            page = (ROOT / "index.html").read_bytes()
            keepalive = b"<script>setInterval(()=>fetch('/_alive',{cache:'no-store'}).catch(()=>{}),30000)</script>"
            body = page.replace(b"</body>", keepalive + b"</body>")
            mime = "text/html; charset=utf-8"
        else:
            return super().do_GET()
        self.send_response(200)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)


def main():
    handler = partial(Game, directory=str(ROOT))
    try:
        server = ThreadingHTTPServer(ADDRESS, handler)
    except OSError:
        try:
            with urlopen(URL + "_alive", timeout=1) as existing:
                if existing.read(64) == SIGNATURE:
                    webbrowser.open(URL)
                    return
        except OSError:
            pass
        server = ThreadingHTTPServer((ADDRESS[0], 0), handler)
    with server:
        server.timeout = 3
        server.last_seen = time.monotonic()
        webbrowser.open(f"http://127.0.0.1:{server.server_port}/")
        while time.monotonic() - server.last_seen < 300:
            server.handle_request()


if __name__ == "__main__":
    main()
