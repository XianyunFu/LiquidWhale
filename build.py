#!/usr/bin/env python3
"""Inline the ocean photos and the token tables into client.template.js."""
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
template = (ROOT / "client.template.js").read_text(encoding="utf-8")

tokens = json.loads((ROOT / "skin-tokens.json").read_text(encoding="utf-8"))
template = template.replace("__SKIN_TOKENS__", json.dumps(tokens, ensure_ascii=False, separators=(",", ":")))
light_tokens = json.loads((ROOT / "skin-tokens-light.json").read_text(encoding="utf-8"))
template = template.replace("__SKIN_TOKENS_LIGHT__", json.dumps(light_tokens, ensure_ascii=False, separators=(",", ":")))

for asset, token in (
    ("bg-tail.webp", "__BG_TAIL_DATA__"),
    ("bg-breach.webp", "__BG_BREACH_DATA__"),
    ("bg-dolphins.webp", "__BG_DOLPHINS_DATA__"),
    ("bg-calves.webp", "__BG_CALVES_DATA__"),
):
    data = base64.b64encode((ROOT / "assets" / asset).read_bytes()).decode("ascii")
    if token not in template:
        raise SystemExit(f"placeholder missing: {token}")
    template = template.replace(token, data)

missing = [
    token for token in (
        "__BG_TAIL_DATA__", "__BG_BREACH_DATA__", "__BG_DOLPHINS_DATA__",
        "__BG_CALVES_DATA__", "__SKIN_TOKENS__", "__SKIN_TOKENS_LIGHT__",
    ) if token in template
]
if missing:
    raise SystemExit("placeholder was not replaced: " + ", ".join(missing))

(ROOT / "client.js").write_text(template, encoding="utf-8")
print("wrote client.js", len(template), "chars")
