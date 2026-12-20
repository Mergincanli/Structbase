#!/usr/bin/env python3
"""Offline test of commons_api.py against a local mock of the Commons API. Run: python3 test_mock_py.py"""
import json, os, subprocess, sys, tempfile, threading, urllib.parse
from http.server import BaseHTTPRequestHandler, HTTPServer

CATS = {
    "Category:Golden House in Gdańsk": {"files": 40, "subcats": 2, "parents": ["Długi Targ Square in Gdańsk", "Houses in Gdańsk"]},
    "Category:Empty one": {"files": 0, "subcats": 0, "parents": [], "text": "{{Category redirect|Real one}}"},
    "Category:Disambig one": {"files": 0, "subcats": 0, "parents": [], "text": "{{Disambig}}"},
}
FILES = [{"title": f"File:Pic {i}.jpg", "date": (f'<time datetime="19{10 + i % 35}">19{10 + i % 35}</time>' if i % 10 == 0 else ("circa 1890s, scanned 2009" if i % 7 == 0 else "2015-06-01"))} for i in range(120)]

class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass
    def do_GET(self):
        p = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(self.path).query))
        out = None
        if p.get("titles") and "categoryinfo" in p.get("prop", "") and "generator" not in p and p.get("prop") != "categoryinfo":
            normalized, pages = [], []
            for t in p["titles"].split("|"):
                n = t.replace("_", " ")
                if n != t:
                    normalized.append({"from": t, "to": n})
                c = CATS.get(n)
                pages.append({"ns": 14, "title": n, "missing": True} if not c else {"ns": 14, "title": n, "categoryinfo": {"files": c["files"], "subcats": c["subcats"]}, "categories": [{"ns": 14, "title": "Category:" + x} for x in c["parents"]]})
            out = {"query": {"normalized": normalized, "pages": pages}}
        elif p.get("prop") == "revisions":
            out = {"query": {"pages": [{"title": t, "revisions": [{"slots": {"main": {"content": CATS.get(t, {}).get("text", "")}}}]} for t in p["titles"].split("|")]}}
        elif p.get("generator") == "search":
            if "intitle:Nothing" in p["gsrsearch"]:
                out = {"batchcomplete": True}
            elif p["gsrsearch"] == "Nothing here":
                out = {"query": {"pages": [{"title": "Category:Something loose", "index": 1, "categoryinfo": {"files": 3, "subcats": 0}}]}}
            else:
                out = {"query": {"pages": [{"title": "Category:Hit B", "index": 2, "categoryinfo": {"files": 5, "subcats": 1}}, {"title": "Category:Hit A", "index": 1, "categoryinfo": {"files": 12, "subcats": 0}}]}, "continue": {"gsroffset": 10, "continue": "gsroffset||"}}
        elif p.get("generator") == "categorymembers":
            start = int(p.get("gcmcontinue", 0))
            out = {"query": {"pages": [{"title": f["title"], "imageinfo": [{"extmetadata": {"DateTimeOriginal": {"value": f["date"]}}}]} for f in FILES[start:start + 50]]}}
            if start + 50 < len(FILES):
                out["continue"] = {"gcmcontinue": str(start + 50), "continue": "gcmcontinue||"}
        elif p.get("list") == "categorymembers":
            out = {"query": {"categorymembers": [{"title": "Category:Historical images of Gdańsk"}, {"title": "Category:Interior of X"}, {"title": "Category:Gdańsk in the 1930s"}]}}
        elif p.get("prop", "").startswith("imageinfo|categories"):
            out = {"query": {"pages": [({"title": t, "missing": True} if "Missing" in t else {"title": t, "imageinfo": [{"extmetadata": {"DateTimeOriginal": {"value": "between 1905 and 1910"}, "ImageDescription": {"value": "<p>Postcard of the <b>hall</b></p>"}}}], "categories": [{"title": "Category:Some place"}]}) for t in p["titles"].split("|")]}}
        elif p.get("prop") == "categoryinfo":
            out = {"query": {"pages": [{"title": t, "categoryinfo": {"files": 7, "subcats": 0}} for t in p["titles"].split("|")]}}
        body = json.dumps(out if out is not None else {"error": {"code": "unknown"}}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(body)

if __name__ == "__main__":
    srv = HTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    env = dict(os.environ, COMMONS_API=f"http://127.0.0.1:{srv.server_port}/w/api.php", COMMONS_PAUSE="0", NO_PROXY="127.0.0.1", no_proxy="127.0.0.1")
    here = os.path.dirname(os.path.abspath(__file__))
    with tempfile.TemporaryDirectory() as d:
        for job, items in [("info", ["Golden_House_in_Gdańsk", "Empty one", "Disambig one", "Not there"]),
                           ("search", ["Golden House Gdańsk", "Nothing here"]),
                           ("files", ["Pergola Wrocław.jpg", "File:Missing.jpg"]),
                           ("dates", ["Golden House in Gdańsk"])]:
            src = os.path.join(d, job + ".json")
            json.dump(items, open(src, "w", encoding="utf-8"), ensure_ascii=False)
            r = subprocess.run([sys.executable, os.path.join(here, "commons_api.py"), job, src, os.path.join(d, job + ".txt")], env=env, capture_output=True, text=True)
            print(r.stdout.strip(), r.stderr.strip())
            print(open(os.path.join(d, job + ".txt"), encoding="utf-8").read())
    srv.shutdown()
