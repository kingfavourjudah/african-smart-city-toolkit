# Tutorial: Build a Lagos 3D Map in 10 Minutes

This tutorial walks you through loading Lagos building data and roads into a live CesiumJS viewer.

## What You Will Build

A browser-based 3D city viewer showing:
- Lagos building footprints with extruded heights
- Primary and secondary road network
- Hospital and school locations as markers

---

## Step 1 — Set Up a Vite + React Project

```bash
npm create vite@latest my-lagos-app -- --template react-ts
cd my-lagos-app
npm install
```

---

## Step 2 — Install Cesium and the Toolkit

```bash
npm install cesium vite-plugin-cesium
npm install @african-smart-city/nigeria-importer @african-smart-city/osm-cesium
```

Update `vite.config.ts`:

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import cesium from 'vite-plugin-cesium';

export default defineConfig({
  plugins: [react(), cesium()],
});
```

---

## Step 3 — Get a Cesium Ion Token

1. Go to [ion.cesium.com](https://ion.cesium.com)
2. Create a free account
3. Copy your default access token

Create `.env.local`:

```env
VITE_CESIUM_TOKEN=paste_your_token_here
```

---

## Step 4 — Create the Viewer Component

Replace `src/App.tsx`:

```tsx
import { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';
import { NigeriaImporter } from '@african-smart-city/nigeria-importer';
import { OsmCesium } from '@african-smart-city/osm-cesium';

Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_TOKEN;

export default function App() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const viewer = new Cesium.Viewer(mapRef.current, {
      terrainProvider: new Cesium.EllipsoidTerrainProvider(),
    });

    // Fly to Lagos
    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(3.38, 6.52, 4000),
      orientation: { pitch: Cesium.Math.toRadians(-40) },
    });

    // Load buildings
    NigeriaImporter.loadBuildings({ state: 'lagos', limit: 200 })
      .then((collection) =>
        Cesium.GeoJsonDataSource.load(collection as unknown as object, {
          fill: Cesium.Color.STEELBLUE.withAlpha(0.7),
          stroke: Cesium.Color.WHITE,
        }),
      )
      .then((ds) => viewer.dataSources.add(ds))
      .catch(console.error);

    // Load roads
    OsmCesium.loadRoads({ city: 'lagos', types: ['primary', 'secondary'] })
      .then((collection) =>
        Cesium.GeoJsonDataSource.load(collection as unknown as object, {
          stroke: Cesium.Color.YELLOW,
          strokeWidth: 2,
          clampToGround: true,
        }),
      )
      .then((ds) => viewer.dataSources.add(ds))
      .catch(console.error);

    return () => viewer.destroy();
  }, []);

  return <div ref={mapRef} style={{ width: '100vw', height: '100vh' }} />;
}
```

---

## Step 5 — Run It

```bash
npm run dev
```

Open `http://localhost:5173` — you should see a 3D Lagos map with buildings and roads.

---

## Next Steps

- Add hospital markers: `OsmCesium.loadFeatures({ city: 'lagos', categories: ['hospitals'] })`
- Extrude buildings by height: use CesiumJS `extrudedHeight` property
- Load terrain: `TerrainTools.loadSRTM({ bbox: [3.1, 6.35, 3.7, 6.7] })`
- Try Abuja: change `state: 'lagos'` to `state: 'abuja'` and fly the camera to `[7.49, 9.06, 4000]`
