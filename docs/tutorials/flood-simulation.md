# Tutorial: Flood Risk Visualization

Visualize which areas of Lagos would flood at a given water level using SRTM elevation data and CesiumJS.

## What You Will Build

A map where you can adjust a water level slider and see flooded terrain highlighted in blue.

---

## How It Works

1. Load SRTM elevation data for Lagos
2. Use `TerrainTools.simulateFlood()` to compute a flood mask
3. Render flooded cells as colored rectangles in Cesium

---

## Code

```tsx
import { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';
import { TerrainTools } from '@african-smart-city/terrain-tools';

const LAGOS_BBOX: [number, number, number, number] = [3.1, 6.35, 3.7, 6.7];

export default function FloodDemo() {
  const mapRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Cesium.Viewer | null>(null);
  const [waterLevel, setWaterLevel] = useState(5);

  useEffect(() => {
    if (!mapRef.current) return;
    const viewer = new Cesium.Viewer(mapRef.current);
    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(3.4, 6.52, 20000),
    });
    viewerRef.current = viewer;
    return () => viewer.destroy();
  }, []);

  async function runFloodSim() {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.entities.removeAll();

    const grid = await TerrainTools.loadSRTM({ bbox: LAGOS_BBOX });
    const mask = TerrainTools.simulateFlood(grid, waterLevel);

    const [west, south, east, north] = LAGOS_BBOX;
    const cellW = (east - west) / grid.width;
    const cellH = (north - south) / grid.height;

    for (let row = 0; row < grid.height; row++) {
      for (let col = 0; col < grid.width; col++) {
        if (!mask[row * grid.width + col]) continue;

        const lon = west + col * cellW;
        const lat = south + row * cellH;

        viewer.entities.add({
          rectangle: {
            coordinates: Cesium.Rectangle.fromDegrees(lon, lat, lon + cellW, lat + cellH),
            material: Cesium.Color.DODGERBLUE.withAlpha(0.6),
            height: 0,
          },
        });
      }
    }
  }

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      <div style={{ position: 'absolute', top: 16, left: 16, background: 'rgba(0,0,0,0.7)', color: '#fff', padding: 16, borderRadius: 8 }}>
        <h3>Flood Simulation</h3>
        <label>
          Water Level: {waterLevel}m
          <input
            type="range"
            min={0}
            max={50}
            value={waterLevel}
            onChange={(e) => setWaterLevel(Number(e.target.value))}
          />
        </label>
        <br />
        <button onClick={runFloodSim}>Run Simulation</button>
      </div>
    </div>
  );
}
```

---

## Notes

- The current v0.1.0 uses synthetic terrain. Real simulation requires downloading SRTM data via `python scripts/download_srtm.py`
- For production use, pre-generate flood masks server-side and serve as raster tiles
- Copernicus DEM (10m resolution) will give more accurate results — planned for v0.2.0
