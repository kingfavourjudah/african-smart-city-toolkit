# African Smart City Toolkit

> The open source bridge between African geospatial data and modern 3D city platforms.

African geospatial data exists — but it is fragmented, hard to use, and rarely packaged for modern 3D platforms. This toolkit changes that.

**african-smart-city-toolkit** is a modular open source toolkit that helps developers, governments, and researchers use African geospatial datasets with [CesiumJS](https://cesium.com/cesiumjs/), WebGL, and smart city applications.

---

## Why This Exists

Developers building smart city apps for Lagos, Nairobi, Accra, Abuja, or Kigali face a painful workflow:

- OSM data is raw and unstructured
- Nigerian building datasets are in incompatible formats
- Terrain data needs significant processing before Cesium can use it
- There are no starter templates for African city demos

This toolkit solves all of that.

---

## Modules

| Package | Description |
|---|---|
| [`nigeria-importer`](./packages/nigeria-importer) | Convert Nigerian building and district data to GeoJSON, 3D Tiles, CZML, KML |
| [`osm-cesium`](./packages/osm-cesium) | Import OpenStreetMap data (roads, buildings, POIs) directly into Cesium scenes |
| [`terrain-tools`](./packages/terrain-tools) | Process SRTM, Copernicus DEM, and local survey data into Cesium terrain tilesets |
| [`analytics`](./packages/analytics) | Smart city analytics overlays: traffic, population density, flood risk |

---

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.9+ (for terrain processing)
- GDAL (`brew install gdal` or `apt install gdal-bin`)

### Install

```bash
# Clone the repo
git clone https://github.com/your-org/african-smart-city-toolkit.git
cd african-smart-city-toolkit

# Install all packages
npm install

# Build all packages
npm run build
```

### Run the Lagos Demo

```bash
cd examples/lagos-3d-demo
npm install
npm run dev
```

Open `http://localhost:3000` to see a Lagos 3D city map in Cesium.

---

## Example Use Cases

### Lagos Traffic Dashboard

```ts
import { OsmCesium } from '@african-smart-city/osm-cesium';
import { NigeriaImporter } from '@african-smart-city/nigeria-importer';

const viewer = new Cesium.Viewer('cesiumContainer');

// Load Lagos OSM roads
await OsmCesium.loadRoads(viewer, { city: 'lagos', types: ['primary', 'secondary'] });

// Load Lagos building footprints
await NigeriaImporter.loadBuildings(viewer, { state: 'lagos' });
```

### Abuja Zoning Viewer

```ts
import { NigeriaImporter } from '@african-smart-city/nigeria-importer';

const zones = await NigeriaImporter.loadZones({ city: 'abuja' });
// Returns GeoJSON FeatureCollection ready for Cesium or Mapbox
```

### Flood Simulation

```ts
import { TerrainTools } from '@african-smart-city/terrain-tools';
import { Analytics } from '@african-smart-city/analytics';

const terrain = await TerrainTools.loadSRTM({ bbox: [3.3, 6.4, 3.6, 6.7] }); // Lagos bbox
const floodZones = Analytics.simulateFlood(terrain, { rainfallMm: 120 });
```

---

## Data Sources

| Source | Data Type | Coverage |
|---|---|---|
| [OpenStreetMap](https://www.openstreetmap.org/) | Roads, buildings, POIs | All of Africa |
| [NASA SRTM](https://www2.jpl.nasa.gov/srtm/) | Elevation (30m) | Africa |
| [Copernicus DEM](https://spacedata.copernicus.eu/) | Elevation (10m) | Africa |
| Nigeria GIS portals | Building footprints, state boundaries | Nigeria |

---

## Tech Stack

**Processing:** Node.js, TypeScript, Python, GDAL, PostGIS

**Frontend:** React, Next.js, CesiumJS

**Infra:** GitHub Actions, Docker

---

## Project Structure

```
african-smart-city-toolkit/
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── ROADMAP.md
├── CHANGELOG.md
├── docs/                    # Documentation source
├── examples/
│   ├── lagos-3d-demo/       # Full Lagos city demo
│   ├── abuja-zoning/        # Zoning viewer
│   └── flood-simulation/    # Flood risk demo
├── packages/
│   ├── nigeria-importer/    # Nigeria data converter
│   ├── osm-cesium/          # OSM to Cesium bridge
│   ├── terrain-tools/       # Terrain processing
│   └── analytics/           # Smart city analytics
├── data-samples/            # Sample datasets
├── scripts/                 # Build + utility scripts
└── website/                 # Docs website (Docusaurus)
```

---

## Roadmap

See [ROADMAP.md](./ROADMAP.md) for the full plan. Near-term priorities:

- v0.1.0 — OSM to Cesium converter, Nigeria GeoJSON importer, Lagos demo
- v0.2.0 — Terrain loader, Nairobi and Accra support
- v0.3.0 — Analytics dashboard, flood simulation

---

## Contributing

We welcome contributors of all experience levels. Read [CONTRIBUTING.md](./CONTRIBUTING.md) to get started.

This project lowers the barrier for African developers, governments, and researchers to build 3D geospatial applications using open city data.

---

## Community

- Open an issue to report bugs or request features
- Start a Discussion for questions and ideas
- Read our [Code of Conduct](./CODE_OF_CONDUCT.md)
