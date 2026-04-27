---
id: terrain-tools
title: Terrain Tools
sidebar_position: 3
---

# API: terrain-tools

Package: `@african-smart-city/terrain-tools`

## Install

```bash
npm install @african-smart-city/terrain-tools
```

## loadSRTM(options)

Load SRTM elevation data for a bounding box.

```ts
const grid = await TerrainTools.loadSRTM({
  bbox: [3.1, 6.35, 3.7, 6.7], // Lagos
  resolution: 1, // 1 arc-second = 30m
});

console.log(grid.minElevationM, grid.maxElevationM);
```

## getSrtmUrls(options)

Get download URLs for SRTM tiles without downloading.

```ts
const urls = TerrainTools.getSrtmUrls({ bbox: [3.1, 6.35, 3.7, 6.7] });
// ['https://srtm.csi.cgiar.org/.../srtm_34_08.zip']
```

## simulateFlood(grid, waterLevelM)

Returns a Uint8Array mask: 1 = flooded, 0 = dry.

```ts
const grid = await TerrainTools.loadSRTM({ bbox: [3.1, 6.35, 3.7, 6.7] });
const mask = TerrainTools.simulateFlood(grid, 5); // 5m water level
```

## generateTerrainManifest(options)

Generate a Cesium terrain tileset `layer.json` manifest.

```ts
const manifest = TerrainTools.generateTerrainManifest({
  inputDemPath: './terrain.tif',
  outputDir: './tileset',
  maxZoom: 14,
});
```

## Download Real Terrain Data

```bash
python scripts/download_srtm.py --bbox 3.1,6.35,3.7,6.7 --output ./data/terrain
```
