# Getting Started

## Prerequisites

| Tool | Version | Install |
|---|---|---|
| Node.js | 18+ | [nodejs.org](https://nodejs.org) |
| npm | 9+ | Bundled with Node |
| Python | 3.9+ | For terrain processing scripts |
| GDAL | 3.6+ | `brew install gdal` or `apt install gdal-bin` |

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-org/african-smart-city-toolkit.git
cd african-smart-city-toolkit
```

### 2. Install all dependencies

```bash
npm install
```

This installs all workspace packages via npm workspaces.

### 3. Build all packages

```bash
npm run build
```

### 4. Install Python dependencies (optional, for terrain tools)

```bash
pip install -r requirements.txt
```

---

## Run the Lagos 3D Demo

```bash
cd examples/lagos-3d-demo
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

You will need a free Cesium ion token. Get one at [ion.cesium.com](https://ion.cesium.com).

Create a `.env` file in `examples/lagos-3d-demo/`:

```env
CESIUM_ION_TOKEN=your_token_here
```

---

## Run Tests

```bash
npm test
```

---

## Use a Package Directly

### Nigeria Importer

```ts
import { NigeriaImporter } from '@african-smart-city/nigeria-importer';

const buildings = await NigeriaImporter.loadBuildings({ state: 'lagos' });
console.log(`${buildings.metadata.featureCount} buildings loaded`);
```

### OSM Cesium Connector

```ts
import { OsmCesium } from '@african-smart-city/osm-cesium';

const roads = await OsmCesium.loadRoads({ city: 'nairobi' });
console.log(`${roads.metadata.featureCount} road segments`);
```

### Terrain Tools

```ts
import { TerrainTools } from '@african-smart-city/terrain-tools';

const grid = await TerrainTools.loadSRTM({ bbox: [3.1, 6.35, 3.7, 6.7] });
console.log(`Elevation: ${grid.minElevationM}m – ${grid.maxElevationM}m`);
```

### Country Data

```ts
import { africanCountries, countriesByRegion } from '@african-smart-city/shared';

const countries = africanCountries();
const byRegion = countriesByRegion();
console.log(byRegion['West Africa']);
```

---

## Environment Variables

| Variable | Package | Description |
|---|---|---|
| `CESIUM_ION_TOKEN` | demo | Cesium ion access token |
| `TERRAIN_DATA_PATH` | terrain-tools | Path to local terrain GeoTIFF files |
| `DATABASE_URL` | api | PostgreSQL connection string |
| `OVERPASS_API_URL` | osm-cesium | Custom Overpass API endpoint (optional) |
