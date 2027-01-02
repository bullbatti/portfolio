"""
Convertitore locale da PNG a WebP (con libreria Pillow).
Mantiene la trasparenza e salva i file convertiti in una sottocartella dedicata.

Requisiti:
    pip install --upgrade pillow

Uso:
    1. Metti questo script nella cartella che contiene le immagini .png
       (oppure passa il percorso come argomento da terminale).
    2. Esegui:
       python converti_png_in_webp.py
"""

from pathlib import Path
import sys
from PIL import Image


def converti_cartella(
    cartella_input: Path,
    cartella_output: Path | None = None,
    qualita: int = 80,
    lossless: bool = False,
) -> None:
    if not cartella_input.exists() or not cartella_input.is_dir():
        print(f"Errore: la cartella '{cartella_input}' non esiste.")
        return

    if cartella_output is None:
        cartella_output = cartella_input / "webp_output"

    cartella_output.mkdir(parents=True, exist_ok=True)

    file_png = sorted(
        f for f in cartella_input.iterdir()
        if f.is_file() and f.suffix.lower() == ".png"
    )

    if not file_png:
        print(f"Nessun file .png trovato in '{cartella_input}'.")
        return

    convertiti = 0
    errori = 0

    for percorso_png in file_png:
        percorso_webp = cartella_output / f"{percorso_png.stem}.webp"
        try:
            with Image.open(percorso_png) as img:
                # Preserva trasparenza (RGBA/LA) o converte in RGB se necessario
                if img.mode in ("RGBA", "LA") or (
                    img.mode == "P" and "transparency" in img.info
                ):
                    img = img.convert("RGBA")
                elif img.mode != "RGB":
                    img = img.convert("RGB")

                if lossless:
                    img.save(percorso_webp, format="WEBP", lossless=True, method=6)
                else:
                    img.save(percorso_webp, format="WEBP", quality=qualita, method=6)

            peso_orig = percorso_png.stat().st_size / 1024
            peso_nuovo = percorso_webp.stat().st_size / 1024
            risparmio = (1 - peso_nuovo / peso_orig) * 100 if peso_orig > 0 else 0
            print(
                f"[OK] {percorso_png.name} -> {percorso_webp.name} "
                f"({peso_orig:.1f} KB -> {peso_nuovo:.1f} KB, {risparmio:+.1f}%)"
            )
            convertiti += 1
        except Exception as exc:
            print(f"[ERRORE] {percorso_png.name}: {exc}")
            errori += 1

    print(
        f"\nCompletato: {convertiti} convertiti, {errori} errori. "
        f"File salvati in: {cartella_output.resolve()}"
    )


if __name__ == "__main__":
    # Percorso: cartella corrente oppure primo argomento passato da terminale
    input_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(".")

    # Impostazioni modificabili:
    QUALITA = 80        # Da 0 a 100 (ignorato se LOSSLESS = True)
    LOSSLESS = False    # Imposta True per nessuna perdita di qualità

    converti_cartella(input_dir, qualita=QUALITA, lossless=LOSSLESS)
