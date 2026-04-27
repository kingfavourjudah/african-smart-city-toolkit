---
id: import-roads
title: Import Roads into Cesium
sidebar_position: 2
---

# Tutorial: Import African Roads into CesiumJS

## Step 1 — Install

```bash
npm install @african-smart-city/osm-cesium cesium
```

## Step 2 — Load Roads

```ts
import { OsmCesium } from '@african-smart-city/osm-cesium';
import * as Cesium from 'cesium';

const viewer = new Cesium.Viewer('cesiumContainer');

// Load primary roads for Nairobi
const roads = await OsmCesium.loadRoads({
  city: 'nairobi',
  types: ['primary', 'secondary', 'tertiary'],
});

const ds = await Cesium.GeoJsonDataSource.load(roads as unknown as object, {
  stroke: Cesium.Color.fromCssColorString('#f5a623'),
  strokeWidth: 2,
  clampToGround: true,
});

viewer.dataSources.add(ds);
viewer.zoomTo(ds);
```

## Step 3 — Style by Road Type

```ts
for (const entity of ds.entities.values) {
  const roadType = entity.properties?.getValue(Cesium.JulianDate.now())?.tags?.highway;

  const colorMap: Record<string, Cesium.Color> = {
    primary: Cesium.Color.ORANGE,
    secondary: Cesium.Color.YELLOW,
    tertiary: Cesium.Color.WHITE,
    residential: Cesium.Color.LIGHTGRAY,
  };

  if (entity.polyline && roadType) {
    entity.polyline.material = new Cesium.ColorMaterialProperty(
      colorMap[roadType] ?? Cesium.Color.WHITE,
    );
  }
}
```

## Supported Cities

`lagos` | `abuja` | `nairobi` | `accra` | `kigali` | `kampala`

Add more by extending `CITY_BBOXES` in the osm-cesium package.
