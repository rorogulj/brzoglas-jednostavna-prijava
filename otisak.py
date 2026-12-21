#!/usr/bin/env python3
"""Ispisuje SHA-256 otiske imena radnika za CENTRAL_WORKERS u content.js.
Pokretanje: python3 otisak.py "Ime Prezime" "Drugo Ime" ...
U javni repozitorij idu samo otisci, ne imena."""
import hashlib, re, sys, unicodedata

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(ch for ch in s if not ("\u0300" <= ch <= "\u036f"))
    return re.sub(r"\s+", " ", s).strip()

for name in sys.argv[1:]:
    print("    '" + hashlib.sha256(norm(name).encode()).hexdigest() + "',")
