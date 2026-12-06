#!/usr/bin/env python3
"""Serves dist/ (the storybook and the screen sheet) and rough/ (the rough canvas) on this Mac only.
- The browser is told never to keep old copies, so a reload always shows the newest files.
- Open pages reload by themselves when a file in dist/ or rough/ changes (after python3 build.py, or an edit in rough/).
  How: every HTML page gets a tiny script that asks /__stamp once a second; when the answer changes, the page reloads.
  Screens inside the rough canvas (iframes) do not ask: the canvas reloads them.
Usage:  python3 serve.py [port]      (default port 8790). Only the Python standard library."""
import http.server,os,sys
ROOT=os.path.dirname(os.path.abspath(__file__))
DIST,ROUGH=os.path.join(ROOT,"dist"),os.path.join(ROOT,"rough")
SNIPPET=b"""<script>/* serve.py: reload when dist/ or rough/ changes */(function(){if(window!==top)return;var s=null;setInterval(function(){fetch("/__stamp",{cache:"no-store"}).then(function(r){return r.text()}).then(function(t){if(s===null)s=t;else if(t!==s){s=t;setTimeout(function(){location.reload()},300)}}).catch(function(){})},1000)})();</script>"""
def stamp():
    """the newest change time of a file in dist/ or rough/ (files that start with a dot, like build.py's temp files, do not count)"""
    m=0
    for top in (DIST,ROUGH):
        for d,dirs,files in os.walk(top):
            dirs[:]=[x for x in dirs if not x.startswith(".")]
            for f in files:
                if f.startswith("."):continue
                try:m=max(m,os.stat(os.path.join(d,f)).st_mtime_ns)
                except OSError:pass
    return str(m)
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self,path):
        # /rough/... comes from rough/, everything else from dist/
        p=path.split("?",1)[0].split("#",1)[0]
        if p=="/rough" or p.startswith("/rough/"):
            self.directory=ROUGH;path=path[len("/rough"):] or "/"
        else:self.directory=DIST
        return super().translate_path(path)
    def end_headers(self):
        self.send_header("Cache-Control","no-store, max-age=0");super().end_headers()
    def do_GET(self):
        if self.path.split("?")[0]=="/__stamp":
            body=stamp().encode();self.send_response(200);self.send_header("Content-Type","text/plain");self.send_header("Content-Length",str(len(body)));self.end_headers();self.wfile.write(body);return
        fs=self.translate_path(self.path)
        if os.path.isdir(fs) and self.path.split("?")[0].endswith("/"):fs=os.path.join(fs,"index.html")
        if fs.endswith(".html") and os.path.isfile(fs):
            body=open(fs,"rb").read();i=body.rfind(b"</body>")
            body=body[:i]+SNIPPET+body[i:] if i>=0 else body+SNIPPET
            self.send_response(200);self.send_header("Content-Type","text/html; charset=utf-8");self.send_header("Content-Length",str(len(body)));self.end_headers();self.wfile.write(body);return
        super().do_GET()
    def log_message(self,*a):pass
port=int(sys.argv[1]) if len(sys.argv)>1 else 8790
print(f"Serving at http://localhost:{port}/storybook.html , /screen-sheet.html and /rough/  (pages reload by themselves after a change)",flush=True)
http.server.ThreadingHTTPServer(("127.0.0.1",port),H).serve_forever()
