#!/usr/bin/env python3
"""Ikoner för Vem hjälper?: ett hus med ett vitt kors, i appens röda.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

INK = (168, 69, 47)
DARK = (122, 47, 31)
PAPER = (247, 242, 230)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    m = int(S * 0.22) if maskable else int(S * 0.15)
    w = S - 2 * m
    # hustak
    d.polygon([(m - int(w * 0.06), m + int(w * 0.42)),
               (S // 2, m), (m + w + int(w * 0.06), m + int(w * 0.42))], fill=PAPER)
    # huskropp
    d.rounded_rectangle([m + int(w * 0.10), m + int(w * 0.40),
                         m + int(w * 0.90), m + w], radius=int(w * 0.06), fill=PAPER)
    # kors
    cw = int(w * 0.14)
    cx, cy = S // 2, m + int(w * 0.70)
    d.rectangle([cx - cw // 2, cy - int(w * 0.20), cx + cw // 2, cy + int(w * 0.20)], fill=INK)
    d.rectangle([cx - int(w * 0.20), cy - cw // 2, cx + int(w * 0.20), cy + cw // 2], fill=INK)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    print("ikoner klara")


main()
