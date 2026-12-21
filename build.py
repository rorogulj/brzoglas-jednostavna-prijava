#!/usr/bin/env python3
"""Slaže brzoglas-jednostavna-prijava.user.js iz content.js i content.css.
Verzija se čita iz manifest.json. Pokretanje: python3 build.py"""
import json, pathlib

root = pathlib.Path(__file__).parent
version = json.loads((root / "manifest.json").read_text(encoding="utf-8"))["version"]
css = (root / "content.css").read_text(encoding="utf-8")
js = (root / "content.js").read_text(encoding="utf-8")
RAW = "https://raw.githubusercontent.com/rorogulj/brzoglas-jednostavna-prijava/main/brzoglas-jednostavna-prijava.user.js"

header = f"""// ==UserScript==
// @name         Brzoglas – jednostavna prijava rada
// @namespace    brzoglas-jednostavna-prijava
// @version      {version}
// @description  Pojednostavljeni zaslon za prijavu i odjavu rada na PAUK radnoj stanici, samo za odabrane radnike.
// @match        https://brzoglas.vanado.hr/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// @downloadURL  {RAW}
// @updateURL    {RAW}
// ==/UserScript==
// Postavke (popis radnika, full screen, vrijeme odjave): Violentmonkey izbornik -> "Brzoglas postavke",
// ili dodaj #pj-postavke na kraj adrese stranice. Spremaju se na tabletu i ažuriranje ih ne briše.
// Ova se datoteka slaže skriptom build.py; uređuju se content.js i content.css.

"""
style = (
    "(function () {\n  const s = document.createElement('style');\n  s.id = 'pj-css';\n  s.textContent = "
    + json.dumps(css, ensure_ascii=False)
    + ";\n  document.head.appendChild(s);\n})();\n\n"
)
(root / "brzoglas-jednostavna-prijava.user.js").write_text(header + style + js, encoding="utf-8")
print("user.js", version)
