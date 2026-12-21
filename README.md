# Brzoglas – jednostavna prijava rada

Skripta za preglednik koja preko PAUK radne stanice (`brzoglas.vanado.hr/work-station`) prikazuje jednostavan zaslon za odabrane radnike: veliki gumbi s nazivom posla, potvrda, „RAD ZAPOČET“, „ZAVRŠI RAD“ i automatska odjava. Stranicu ne mijenja, samo umjesto radnika odradi iste klikove.

## Instalacija na tablet (Android)

1. Instaliraj **Firefox** i u njemu dodatak **Violentmonkey** (addons.mozilla.org).
2. U Firefoxu otvori ovu adresu i potvrdi instalaciju:
   <https://raw.githubusercontent.com/rorogulj/brzoglas-jednostavna-prijava/main/brzoglas-jednostavna-prijava.user.js>
3. Otvori radnu stanicu, prijavi se, pa otvori postavke: Violentmonkey izbornik → **Brzoglas postavke**, ili dodaj `#pj-postavke` na kraj adrese stranice. Upiši radnike koji dobivaju jednostavni prikaz (puno ime ili korisničko ime, jedan po retku) i spremi.

## Ažuriranje

Violentmonkey sam provjerava novu verziju (obično jednom dnevno). Ručno: Violentmonkey → nadzorna ploča → **Provjeri ažuriranja**. Postavke ostaju spremljene na tabletu.

## Postavke

- popis radnika, ili jednostavni prikaz za sve
- preko cijelog zaslona (uključuje se na prvi dodir)
- odjava nakon N sekundi bez dodira (zadano 20)

## Razvoj

Uređuju se `content.js` i `content.css`. Verzija je u `manifest.json`. `python3 build.py` slaže `brzoglas-jednostavna-prijava.user.js`. Iste datoteke uz `manifest.json` i `options.*` čine i Firefox dodatak (zip → `.xpi`, potpisuje se na addons.mozilla.org).
