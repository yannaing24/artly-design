#!/usr/bin/env python3
"""Serves dist/ on this Mac only, and tells the browser never to keep old copies, so a normal reload always shows the newest build.
Usage:  python3 serve.py [port]      (default port 8790)"""
import http.server,os,sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),"dist"))
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control","no-store, max-age=0");super().end_headers()
    def log_message(self,*a):pass
port=int(sys.argv[1]) if len(sys.argv)>1 else 8790
print(f"Serving dist/ at http://localhost:{port}/storybook.html and /screen-sheet.html",flush=True)
http.server.ThreadingHTTPServer(("127.0.0.1",port),H).serve_forever()
