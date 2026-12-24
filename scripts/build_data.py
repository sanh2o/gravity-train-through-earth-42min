#!/usr/bin/env python3
"""Generate web/data/study.json for gravity-train-through-earth-42min."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 421,
    "slug": "gravity-train-through-earth-42min",
    "title": "Gravity Train Through the Earth",
    "question": "If you drilled a frictionless straight tunnel between ANY two cities on Earth and dropped in, how long is the ride?",
    "parent": "MargaGrid",
    "section": "W",
    "section_name": "Bizarre urban, transit & megaproject thought experiments",
    "places": [
      "GLOBAL",
      "CL",
      "NZ",
      "AR"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "r_earth_km": 6371,
  "routes": [
    {
      "name": "Mumbai–Pune chord",
      "surface_km": 150
    },
    {
      "name": "London–Paris chord",
      "surface_km": 344
    },
    {
      "name": "Mumbai–Delhi chord",
      "surface_km": 1150
    },
    {
      "name": "Toronto–Vancouver chord",
      "surface_km": 3360
    },
    {
      "name": "London–New York chord",
      "surface_km": 5570
    },
    {
      "name": "Antipodal (through core)",
      "surface_km": 20015
    }
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
