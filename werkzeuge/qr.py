"""QR-Code mit Titel und Adresse. Aufruf: python3 werkzeuge/qr.py app.html "Titel"
Benötigt: pip install segno pillow"""
import io, pathlib, subprocess, sys
import segno
from PIL import Image, ImageDraw, ImageFont

datei, titel = pathlib.Path(sys.argv[1]).name, sys.argv[2]
adresse = "denkwerk-grundschule.github.io/denkwerk/" + datei
schrift = subprocess.check_output(["fc-match", "-f", "%{file}", "Carlito:bold"]).decode()

def text(d, y, t, groesse):
    while d.textlength(t, font=ImageFont.truetype(schrift, groesse)) > 1300:
        groesse -= 2
    d.text((700, y), t, font=ImageFont.truetype(schrift, groesse), fill="#17324a", anchor="mm")

puffer = io.BytesIO()
segno.make("https://" + adresse, error="m", micro=False).save(puffer, kind="png", scale=30, border=4)
bild = Image.new("RGB", (1400, 1560), "white")
bild.paste(Image.open(puffer).convert("RGB").resize((1200, 1200), Image.NEAREST), (100, 170))
d = ImageDraw.Draw(bild)
text(d, 110, titel, 110)
text(d, 1440, adresse, 52)
ziel = pathlib.Path(__file__).resolve().parent.parent / "kacheln" / (pathlib.Path(datei).stem + "-qr.png")
bild.save(ziel)
print(ziel)
