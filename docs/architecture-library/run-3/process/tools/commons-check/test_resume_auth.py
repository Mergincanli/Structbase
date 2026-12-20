#!/usr/bin/env python3
"""Offline test of the 429 wait, the resume and the bot-password sign-in, against the mock API of test_mock_py.py."""
import json, os, subprocess, sys, tempfile, threading, urllib.parse
from http.server import HTTPServer
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from test_mock_py import H

STATE = {"busy": 2, "logins": 0, "unsigned": 0, "signed": 0}

class A(H):
    def reply(self, code, obj, headers=()):
        body = json.dumps(obj).encode()
        self.send_response(code)
        for k, v in headers:
            self.send_header(k, v)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        p = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(self.path).query))
        if STATE["busy"] > 0:
            STATE["busy"] -= 1
            return self.reply(429, {"error": "too many"}, [("Retry-After", "1")])
        if p.get("meta") == "tokens":
            return self.reply(200, {"query": {"tokens": {"logintoken": "T+\\"}}})
        signed = "session=ok" in (self.headers.get("Cookie") or "")
        STATE["signed" if signed else "unsigned"] += 1
        if p.get("assert") == "user" and not signed:
            return self.reply(200, {"error": {"code": "assertuserfailed"}})
        return super().do_GET()

    def do_POST(self):
        body = dict(urllib.parse.parse_qsl(self.rfile.read(int(self.headers["Content-Length"])).decode()))
        assert "lgpassword" not in self.path, "password in URL"
        STATE["logins"] += 1
        if body.get("lgname") == "Tester@check" and body.get("lgpassword") == "pw" and body.get("lgtoken") == "T+\\":
            return self.reply(200, {"login": {"result": "Success"}}, [("Set-Cookie", "session=ok; Path=/")])
        return self.reply(200, {"login": {"result": "Failed", "reason": "bad"}})

srv = HTTPServer(("127.0.0.1", 0), A)
threading.Thread(target=srv.serve_forever, daemon=True).start()
env = dict(os.environ, COMMONS_API=f"http://127.0.0.1:{srv.server_port}/w/api.php", COMMONS_PAUSE="0", NO_PROXY="127.0.0.1", no_proxy="127.0.0.1",
           COMMONS_BOT_USER="Tester@check", COMMONS_BOT_PASSWORD="pw", COMMONS_MAX_WAIT="60")
here = os.path.dirname(os.path.abspath(__file__))
ok = True
with tempfile.TemporaryDirectory() as d:
    w = os.path.join(d, "work"); o = os.path.join(d, "out"); os.makedirs(w)
    json.dump(["Golden_House_in_Gdańsk", "Empty one", "Disambig one", "Not there"], open(os.path.join(w, "browser_titles.json"), "w"))
    json.dump(["Golden House Gdańsk", "Nothing here"], open(os.path.join(w, "browser_terms.json"), "w"))
    json.dump(["Pergola Wrocław.jpg"], open(os.path.join(w, "browser_files.json"), "w"))
    run = lambda: subprocess.run([sys.executable, os.path.join(here, "collect_all.py"), w, o], env=env, capture_output=True, text=True)
    r = run()
    first = {f: open(os.path.join(o, f), encoding="utf-8").read() for f in ("info.txt", "search.txt", "files.txt", "dates.txt")}
    log = open(os.path.join(o, "log.txt"), encoding="utf-8").read()
    print("run 1:", r.returncode, "| 429 waits logged:", log.count("HTTP 429"), "| signed in:", log.count("signed in"), "| state:", STATE)
    ok &= r.returncode == 0 and log.count("HTTP 429") == 2 and STATE["unsigned"] == 0 and "pw" not in log
    # resume: drop the last info line and the last search line, mark the dates line as an error, rerun
    for f, cut in (("info.txt", 1), ("search.txt", 1)):
        ls = first[f].splitlines()
        open(os.path.join(o, f), "w", encoding="utf-8").write("\n".join(ls[:-cut]) + "\n")
    dl = first["dates.txt"].splitlines()
    open(os.path.join(o, "dates.txt"), "w", encoding="utf-8").write("\n".join([dl[0].split("|")[0] + "|error HTTP 429||||||"] + dl[1:]) + "\n")
    r = run()
    second = {f: open(os.path.join(o, f), encoding="utf-8").read() for f in first}
    out = r.stdout + r.stderr
    print("run 2:", r.returncode, [l for l in out.splitlines() if "kept from" in l])
    for f in first:
        a, b = sorted(first[f].splitlines()), sorted(second[f].splitlines())
        same = a == b
        print(f, "same lines as run 1:", same, "| duplicates:", len(b) - len(set(b)))
        ok &= same and len(b) == len(set(b))
srv.shutdown()
print("PASS" if ok else "FAIL")
