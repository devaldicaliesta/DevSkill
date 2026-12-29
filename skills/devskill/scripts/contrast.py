#!/usr/bin/env python3
"""WCAG 2 contrast for pairs of hex colours.

Usage: contrast.py FG BG [FG BG ...]
Exit code: 0 when every pair reaches 4.5:1 (normal text), 1 when one does not, 2 on bad input.
"""
import re
import sys


def luminance(colour):
    if not re.fullmatch(r"#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})", colour):
        raise ValueError(f"not a 3 or 6 digit hex colour: {colour}")
    h = colour.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    channels = (int(h[i : i + 2], 16) / 255 for i in (0, 2, 4))
    r, g, b = (c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(fg, bg):
    high, low = sorted((luminance(fg), luminance(bg)), reverse=True)
    return (high + 0.05) / (low + 0.05)


def selftest():
    assert round(ratio("#000", "#fff"), 2) == 21.0
    assert ratio("#abc", "#aabbcc") == 1.0
    assert ratio("#777777", "#ffffff") < 4.5 <= ratio("#767676", "#ffffff")
    assert ratio("#fff", "#767676") == ratio("#767676", "#fff")
    print("ok")


def main(args):
    if args == ["--selftest"]:
        return selftest()
    if not args or len(args) % 2:
        print(__doc__, file=sys.stderr)
        return 2
    try:
        results = [(fg, bg, ratio(fg, bg)) for fg, bg in zip(args[::2], args[1::2])]
    except ValueError as error:
        print(error, file=sys.stderr)
        return 2
    for fg, bg, value in results:
        text = "pass" if value >= 4.5 else "FAIL"
        large = "pass" if value >= 3 else "FAIL"
        # Cut, not rounded: 4.496 must not be shown as 4.50.
        print(f"{fg} on {bg}  {int(value * 100) / 100:.2f}:1  text {text}  large text and icons {large}")
    return 0 if all(value >= 4.5 for *_, value in results) else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
