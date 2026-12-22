# Denk.Werk: Web-Apps für die Grundschule

Eigenständige HTML-Dateien, veröffentlicht über GitHub Pages aus `main`. Auf der Canva-Website hat jede App eine Bildkachel mit Link.

## Neue App veröffentlichen

Wenn eine neue App gewünscht ist, gehören diese Schritte immer dazu. Der Push einer fertigen, getesteten App auf `main` ist dafür grundsätzlich freigegeben. Andere Änderungen an `main` (bestehende Apps ändern oder löschen) vorher absprechen.

1. App als eine einzige HTML-Datei im Hauptordner anlegen: Name klein, ohne Leerzeichen, Umlaute und Klammern. Keine externen Schriften, Skripte oder Dienste, keine Datenübertragung.
2. Im Browser in iPad-Größe testen (quer und hoch, Touch).
3. Kachelbild im Denk.Werk-Stil mit Canva erzeugen (siehe unten).
4. QR-Code: `python3 werkzeuge/qr.py app.html "Titel"`
5. Committen, auf `main` pushen, prüfen, ob die Veröffentlichung durchgelaufen ist.
6. Kachelbild und QR-Code schicken und den Link nennen: `https://denkwerk-grundschule.github.io/denkwerk/<datei>.html`

Kachel einfügen, verlinken und die Website neu veröffentlichen geschieht von Hand in Canva.

## Kachelstil

Gemalte Cartoon-Szene in 16:9, kein Bildschirmfoto der App. Stilvorlage: `Zahlenschloss-Detektive.png`.

- Hauptfigur ist das Schaf (dunkelbraunes Gesicht, cremefarbene Wolle), passend zum Thema verkleidet und in Aktion.
- Klassenzimmer mit Fenster, grüner Tafel und Holztisch, kräftige Farben, schwarze Konturen.
- Titel groß und handgeschrieben auf einem Schild oben, Bücherstapel mit passenden Begriffen links unten, Lernmaterial zum Thema.
- Wichtiges nicht an den Rand setzen, Canva rundet die Ecken ab.
- Vorgehen: Stilvorlage zu Canva hochladen, `generate-image` mit ihr als Referenz im Format 16:9, danach die Schreibweise aller Wörter im Bild prüfen.

## Regeln

- Bestehende Dateinamen nicht ändern, sonst brechen die Links auf der Canva-Website.
- Keine `CNAME`-Datei anlegen, solange die Domain nicht eingerichtet ist: Sie leitet alle Links um.
- Das Repo ist öffentlich: keine Namen oder Daten von Kindern.
