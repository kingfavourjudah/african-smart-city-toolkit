# Data Samples

Sample geospatial datasets for testing and demo purposes.

These are **not real building data**. They are small synthetic datasets with correct GeoJSON structure for running demos and tests without external dependencies.

## Files

| File | Description | Features |
|---|---|---|
| `lagos-buildings.geojson` | Sample Lagos building footprints | 5 buildings in Ikeja and Lagos Island |
| `abuja-buildings.geojson` | Sample Abuja building footprints | 3 buildings in the CBD, Garki, and Wuse |

## Format

All files follow the `NigeriaBuildingCollection` schema defined in `packages/nigeria-importer/src/types.ts`.

Each feature has:
- `id` — unique identifier
- `state` — Nigerian state name
- `lga` — Local Government Area
- `ward` — Ward name
- `buildingType` — commercial / residential / industrial / government
- `floors` — number of floors
- `heightM` — building height in metres
- `source` — data source tag

## Contributing Real Data

If you have access to licensed or openly available Nigerian building datasets, please open an issue or PR. We follow the [OpenStreetMap contributor terms](https://wiki.openstreetmap.org/wiki/Contributor_terms) and accept datasets with compatible open licenses (ODbL, CC-BY, CC0).
