#!/usr/bin/env python3
"""Offline test of collect_all.py against the mock API of test_mock_py.py."""
import json, os, subprocess, sys, tempfile, threading
from http.server import HTTPServer
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from test_mock_py import H
srv = HTTPServer(("127.0.0.1", 0), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
env = dict(os.environ, COMMONS_API=f"http://127.0.0.1:{srv.server_port}/w/api.php", COMMONS_PAUSE="0", NO_PROXY="127.0.0.1", no_proxy="127.0.0.1")
here = os.path.dirname(os.path.abspath(__file__))
with tempfile.TemporaryDirectory() as d:
    w = os.path.join(d, "work"); o = os.path.join(d, "out"); os.makedirs(w)
    json.dump(["Golden_House_in_Gdańsk", "Empty one", "Disambig one", "Not there"], open(os.path.join(w, "browser_titles.json"), "w"))
    json.dump(["Golden House Gdańsk", "Nothing here"], open(os.path.join(w, "browser_terms.json"), "w"))
    json.dump(["Pergola Wrocław.jpg"], open(os.path.join(w, "browser_files.json"), "w"))
    r = subprocess.run([sys.executable, os.path.join(here, "collect_all.py"), w, o], env=env, capture_output=True, text=True)
    print(r.stdout, r.stderr)
    for f in ("info.txt", "search.txt", "files.txt", "dates.txt"):
        print("==", f); print(open(os.path.join(o, f), encoding="utf-8").read())
srv.shutdown()
