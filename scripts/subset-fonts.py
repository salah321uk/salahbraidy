"""Rebuild the small English WOFF2 files after updating Fontsource.

Run from the project root with fonttools and brotli installed.
No Python dependencies are needed for the site build.
"""
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont


OUT = Path("src/assets/fonts")
OUT.mkdir(exist_ok=True, parents=True)
CHARS = list(range(32, 127)) + list(map(ord, " £©·‘’“”…"))


def build(package, style, family, weight):
    base = Path("node_modules/@fontsource-variable") / package
    font = TTFont(base / "files" / f"{package}-latin-wght-{style}.woff2")
    options = subset.Options()
    options.hinting = False
    options.layout_features = ["kern", "liga", "clig", "calt"]
    options.name_IDs += [13, 14]
    tool = subset.Subsetter(options)
    tool.populate(unicodes=CHARS)
    tool.subset(font)
    instantiateVariableFont(font, {"wght": weight}, inplace=True)
    # Give the modified fonts distinct names, preserving attribution and licence.
    for record in font["name"].names:
        if record.nameID in (1, 3, 4, 6, 16, 25):
            name = family if record.nameID in (1, 16) else f"{family}-{style}"
            record.string = name.encode(record.getEncoding())
    font.save(OUT / f"{family}-{style}.woff2")


build("inter", "normal", "PracticeSans", (400, 700))
build("source-serif-4", "normal", "PracticeSerif", (400, 700))
build("source-serif-4", "italic", "PracticeSerif", 400)
