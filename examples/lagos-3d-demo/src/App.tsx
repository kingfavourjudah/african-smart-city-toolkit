import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';

import { NigeriaImporter } from '@african-smart-city/nigeria-importer';
import { OsmCesium } from '@african-smart-city/osm-cesium';
import { TerrainTools } from '@african-smart-city/terrain-tools';

// Set your Cesium ion token via CESIUM_ION_TOKEN env variable.
// Get one free at https://ion.cesium.com/
Cesium.Ion.defaultAccessToken = import.meta.env.CESIUM_ION_TOKEN || '';

type LayerKey = 'buildings' | 'roads' | 'hospitals' | 'terrain';

interface LayerState {
  buildings: boolean;
  roads: boolean;
  hospitals: boolean;
  terrain: boolean;
}

export default function App(): React.ReactElement {
  const cesiumContainerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Cesium.Viewer | null>(null);
  const datasourcesRef = useRef<Partial<Record<LayerKey, Cesium.GeoJsonDataSource>>>({});

  const [layers, setLayers] = useState<LayerState>({
    buildings: true,
    roads: true,
    hospitals: true,
    terrain: false,
  });

  const [status, setStatus] = useState('Initializing...');
  const [loading, setLoading] = useState(true);

  // Initialize the Cesium viewer
  useEffect(() => {
    if (!cesiumContainerRef.current || viewerRef.current) return;

    const viewer = new Cesium.Viewer(cesiumContainerRef.current, {
      terrainProvider: new Cesium.EllipsoidTerrainProvider(),
      baseLayerPicker: false,
      navigationHelpButton: false,
      sceneModePicker: false,
      geocoder: false,
      homeButton: false,
      timeline: false,
      animation: false,
      fullscreenButton: false,
    });

    // Fly camera to Lagos
    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(3.3792, 6.5244, 5000),
      orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-45),
        roll: 0,
      },
      duration: 2,
    });

    viewerRef.current = viewer;

    loadAllLayers(viewer).catch(console.error);

    return () => {
      if (viewerRef.current && !viewerRef.current.isDestroyed()) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  async function loadAllLayers(viewer: Cesium.Viewer): Promise<void> {
    try {
      setStatus('Loading Lagos buildings...');
      await loadBuildings(viewer);

      setStatus('Loading Lagos roads...');
      await loadRoads(viewer);

      setStatus('Loading hospitals...');
      await loadHospitals(viewer);

      setStatus('Ready');
    } catch (err) {
      console.error(err);
      setStatus('Some layers failed to load. Check console for details.');
    } finally {
      setLoading(false);
    }
  }

  async function loadBuildings(viewer: Cesium.Viewer): Promise<void> {
    try {
      const collection = await NigeriaImporter.loadBuildings({
        state: 'lagos',
        limit: 500,
      });

      const ds = await Cesium.GeoJsonDataSource.load(collection as unknown as object, {
        stroke: Cesium.Color.CORNFLOWERBLUE,
        fill: Cesium.Color.CORNFLOWERBLUE.withAlpha(0.5),
        strokeWidth: 1,
        clampToGround: false,
      });

      await viewer.dataSources.add(ds);
      datasourcesRef.current.buildings = ds;
    } catch {
      // Demo mode: sample data may not be present. Show placeholder.
      setStatus('Buildings: using demo placeholder (sample data not found)');
    }
  }

  async function loadRoads(viewer: Cesium.Viewer): Promise<void> {
    try {
      const collection = await OsmCesium.loadRoads({
        city: 'lagos',
        types: ['primary', 'secondary'],
      });

      const ds = await Cesium.GeoJsonDataSource.load(collection as unknown as object, {
        stroke: Cesium.Color.YELLOW,
        strokeWidth: 2,
        clampToGround: true,
      });

      await viewer.dataSources.add(ds);
      datasourcesRef.current.roads = ds;
    } catch {
      setStatus('Roads: Overpass API unavailable. Check network connection.');
    }
  }

  async function loadHospitals(viewer: Cesium.Viewer): Promise<void> {
    try {
      const [collection] = await OsmCesium.loadFeatures({
        city: 'lagos',
        categories: ['hospitals'],
      });

      const ds = await Cesium.GeoJsonDataSource.load(collection as unknown as object, {
        markerSymbol: 'hospital',
        markerColor: Cesium.Color.RED,
      });

      await viewer.dataSources.add(ds);
      datasourcesRef.current.hospitals = ds;
    } catch {
      // Silently skip if OSM is unavailable
    }
  }

  async function toggleTerrain(): Promise<void> {
    const viewer = viewerRef.current;
    if (!viewer) return;

    if (!layers.terrain) {
      setStatus('Loading terrain data...');
      const grid = await TerrainTools.loadSRTM({ bbox: [3.1, 6.35, 3.7, 6.7] });
      console.log(`Terrain: ${grid.minElevationM.toFixed(1)}m – ${grid.maxElevationM.toFixed(1)}m`);
      setStatus(`Terrain loaded. Elevation: ${grid.minElevationM.toFixed(0)}m – ${grid.maxElevationM.toFixed(0)}m`);
    }
  }

  function toggleLayer(key: LayerKey): void {
    const ds = datasourcesRef.current[key];
    if (ds) {
      ds.show = !layers[key];
    }

    if (key === 'terrain') {
      toggleTerrain().catch(console.error);
    }

    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Cesium map */}
      <div ref={cesiumContainerRef} style={{ width: '100%', height: '100%' }} />

      {/* UI Panel */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          background: 'rgba(20, 24, 35, 0.92)',
          color: '#fff',
          borderRadius: 8,
          padding: '16px 20px',
          minWidth: 220,
          fontFamily: 'system-ui, sans-serif',
          fontSize: 14,
          boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
        }}
      >
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
          Lagos 3D City Demo
        </div>
        <div style={{ color: '#aab', fontSize: 12, marginBottom: 12 }}>
          African Smart City Toolkit v0.1.0
        </div>

        <div style={{ marginBottom: 12 }}>
          {(Object.keys(layers) as LayerKey[]).map((key) => (
            <label
              key={key}
              style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, cursor: 'pointer' }}
            >
              <input
                type="checkbox"
                checked={layers[key]}
                onChange={() => toggleLayer(key)}
              />
              <span style={{ textTransform: 'capitalize' }}>{key}</span>
            </label>
          ))}
        </div>

        <div
          style={{
            fontSize: 11,
            color: loading ? '#ffb' : '#8f8',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 8,
          }}
        >
          {status}
        </div>
      </div>

      {/* Data attribution */}
      <div
        style={{
          position: 'absolute',
          bottom: 8,
          right: 8,
          fontSize: 11,
          color: 'rgba(255,255,255,0.5)',
        }}
      >
        Data: OpenStreetMap contributors | SRTM NASA | Nigerian GIS
      </div>
    </div>
  );
}
