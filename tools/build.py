#!/usr/bin/env python3
"""Build the single-file bello games.

Each src/<game-id>.html may contain the line  //@@MINI3D@@  which is replaced by
engine/mini3d.js. The result is written to games/<game-id>/index.html: one
self-contained file with no external requests, ready to hand to bello.
"""
import pathlib, sys

root = pathlib.Path(__file__).resolve().parent.parent
engine = (root / "engine" / "mini3d.js").read_text()
for src in sorted((root / "src").glob("*.html")):
    html = src.read_text()
    if "//@@MINI3D@@" in html:
        html = html.replace("//@@MINI3D@@", engine, 1)
    out = root / "games" / src.stem / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)
    kb = len(html.encode()) / 1024
    print(f"{out.relative_to(root)}  {kb:.1f} KB")
    if kb > 300:
        sys.exit(f"{src.name} is over the 300 KB limit")
