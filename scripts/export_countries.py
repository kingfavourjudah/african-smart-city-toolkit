#!/usr/bin/env python3
"""
export_countries.py

Exports ISO 3166-1 alpha-2 country data (via pycountry) to:
  - countries.json        (flat list: [{code, name}])
  - african_countries.json (Africa-only list)
  - countries.ts          (TypeScript const for the web package)

Run:
    pip install pycountry
    python scripts/export_countries.py

Outputs land in packages/shared/src/generated/
"""

import json
import os
import pycountry

# African country codes by region (ISO 3166-1 alpha-2)
AFRICAN_REGIONS: dict[str, list[str]] = {
    "West Africa": [
        "NG", "GH", "SN", "CI", "BF", "ML", "GN", "NE",
        "TG", "BJ", "SL", "LR", "MR", "GM", "GW", "CV",
    ],
    "East Africa": [
        "KE", "TZ", "UG", "RW", "ET", "ER", "DJ", "SO",
        "SS", "BI", "MG", "MU", "KM", "SC",
    ],
    "North Africa": ["EG", "MA", "DZ", "TN", "LY", "SD"],
    "Southern Africa": [
        "ZA", "ZW", "ZM", "MW", "MZ", "BW", "NA", "LS", "SZ", "AO",
    ],
    "Central Africa": ["CM", "CD", "CG", "CF", "GA", "GQ", "ST", "TD"],
}


def get_all_countries() -> list[dict]:
    """Return sorted list of all ISO 3166-1 countries."""
    return sorted(
        [
            {"code": c.alpha_2, "name": c.name}
            for c in pycountry.countries
        ],
        key=lambda x: x["name"],
    )


def get_african_countries() -> dict[str, list[dict]]:
    """Return African countries grouped by region."""
    country_map = {c.alpha_2: c.name for c in pycountry.countries}
    result: dict[str, list[dict]] = {}

    for region, codes in AFRICAN_REGIONS.items():
        result[region] = sorted(
            [
                {"code": code, "name": country_map[code]}
                for code in codes
                if code in country_map
            ],
            key=lambda x: x["name"],
        )

    return result


def to_typescript(countries: list[dict]) -> str:
    """Generate a TypeScript const from a country list."""
    entries = ",\n  ".join(
        f'{{ code: "{c["code"]}", name: "{c["name"]}" }}'
        for c in countries
    )
    return f"""// AUTO-GENERATED — do not edit manually.
// Run: python scripts/export_countries.py

export interface Country {{
  code: string;
  name: string;
}}

export const ALL_COUNTRIES: Country[] = [
  {entries},
];
"""


def main() -> None:
    output_dir = os.path.join(
        os.path.dirname(__file__),
        "..",
        "packages",
        "shared",
        "src",
        "generated",
    )
    os.makedirs(output_dir, exist_ok=True)

    all_countries = get_all_countries()
    african = get_african_countries()

    # Write countries.json
    with open(os.path.join(output_dir, "countries.json"), "w") as f:
        json.dump(all_countries, f, indent=2, ensure_ascii=False)
    print(f"Wrote {len(all_countries)} countries to countries.json")

    # Write african_countries.json
    with open(os.path.join(output_dir, "african_countries.json"), "w") as f:
        json.dump(african, f, indent=2, ensure_ascii=False)
    total = sum(len(v) for v in african.values())
    print(f"Wrote {total} African countries to african_countries.json")

    # Write countries.ts
    ts_content = to_typescript(all_countries)
    with open(os.path.join(output_dir, "countries.ts"), "w") as f:
        f.write(ts_content)
    print("Wrote countries.ts")


if __name__ == "__main__":
    main()
