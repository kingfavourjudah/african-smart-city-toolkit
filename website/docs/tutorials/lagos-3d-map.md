---
id: lagos-3d-map
title: Build a Lagos 3D Map
sidebar_position: 1
---

# Tutorial: Build a Lagos 3D Map

See the [full tutorial](/docs/tutorials/lagos-3d-map) in the docs folder, or jump straight to the [working demo](https://github.com/your-org/african-smart-city-toolkit/tree/main/examples/lagos-3d-demo).

## Quick Start

```bash
cd examples/lagos-3d-demo
npm install
npm run dev
```

Open `http://localhost:5173`.

## Key Code

```tsx
import { NigeriaImporter } from '@african-smart-city/nigeria-importer';
import { OsmCesium } from '@african-smart-city/osm-cesium';

// Load buildings
const buildings = await NigeriaImporter.loadBuildings({ state: 'lagos' });
await Cesium.GeoJsonDataSource.load(buildings, {
  fill: Cesium.Color.STEELBLUE.withAlpha(0.7),
});

// Load roads
const roads = await OsmCesium.loadRoads({ city: 'lagos', types: ['primary'] });
await Cesium.GeoJsonDataSource.load(roads, {
  stroke: Cesium.Color.YELLOW,
  clampToGround: true,
});
```
