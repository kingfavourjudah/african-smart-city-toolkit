# API: nigeria-importer

Package: `@african-smart-city/nigeria-importer`

---

## NigeriaImporter.loadBuildings(options)

Load building footprints for a Nigerian state.

### Options

| Property | Type | Required | Default | Description |
|---|---|---|---|---|
| `state` | `NigerianState` | Yes | — | State to load |
| `format` | `OutputFormat` | No | `'geojson'` | Output format |
| `limit` | `number` | No | — | Max features to return |
| `bbox` | `[w, s, e, n]` | No | — | Bounding box filter |

### Returns

`Promise<NigeriaBuildingCollection>` — GeoJSON FeatureCollection with metadata.

### Example

```ts
const buildings = await NigeriaImporter.loadBuildings({
  state: 'lagos',
  limit: 100,
  bbox: [3.37, 6.52, 3.40, 6.53],
});
```

---

## NigeriaImporter.loadZones(options)

Load administrative zone data for a Nigerian city.

### Options

| Property | Type | Required | Description |
|---|---|---|---|
| `city` | `string` | Yes | City name (lagos, abuja) |
| `zoneType` | `string` | No | Filter by zone type |

---

## NigeriaImporter.convertFile(options)

Convert a GeoJSON file to another format.

### Options

| Property | Type | Required | Description |
|---|---|---|---|
| `inputPath` | `string` | Yes | Input `.geojson` file path |
| `outputPath` | `string` | Yes | Output file path |
| `format` | `OutputFormat` | Yes | `geojson`, `czml`, `kml`, `3dtiles` |

### Example

```ts
await NigeriaImporter.convertFile({
  inputPath: './lagos.geojson',
  outputPath: './lagos.kml',
  format: 'kml',
});
```

---

## Standalone Utilities

```ts
import { geojsonToCzml, geojsonToKml, filterByBbox, convertFormat } from '@african-smart-city/nigeria-importer';

// Convert to CZML
const czml = geojsonToCzml(collection, 10); // 10m default height

// Convert to KML
const kml = geojsonToKml(collection);

// Filter by bbox
const filtered = filterByBbox(collection, [3.37, 6.52, 3.40, 6.53]);
```

---

## Supported States

`lagos` | `abuja` | `kano` | `rivers` | `oyo` | `enugu` | `kaduna` | `anambra` | `imo` | `delta`

---

## Supported Formats

| Format | Description |
|---|---|
| `geojson` | GeoJSON FeatureCollection |
| `czml` | Cesium CZML (for CesiumJS) |
| `kml` | KML (for Google Earth, QGIS) |
| `3dtiles` | 3D Tiles (requires Python GDAL pipeline) |
