# API: osm-cesium

Package: `@african-smart-city/osm-cesium`

---

## OsmCesium.loadRoads(options)

Fetch OpenStreetMap road data for a city and return as GeoJSON.

### Options

| Property | Type | Required | Description |
|---|---|---|---|
| `city` | `string` | No* | Pre-configured city name |
| `bbox` | `[w, s, e, n]` | No* | Explicit bounding box |
| `types` | `RoadType[]` | No | Road types to include |

*One of `city` or `bbox` is required.

### Road Types

`motorway` | `trunk` | `primary` | `secondary` | `tertiary` | `residential` | `unclassified`

### Example

```ts
const roads = await OsmCesium.loadRoads({
  city: 'lagos',
  types: ['primary', 'secondary'],
});
```

---

## OsmCesium.loadFeatures(options)

Load POIs by category.

### Options

| Property | Type | Required | Description |
|---|---|---|---|
| `city` | `string` | No* | City name |
| `bbox` | `[w, s, e, n]` | No* | Bounding box |
| `categories` | `OsmFeatureType[]` | No | Feature types to load |

### Feature Types

`roads` | `buildings` | `schools` | `hospitals` | `markets` | `poi`

### Example

```ts
const results = await OsmCesium.loadFeatures({
  city: 'nairobi',
  categories: ['hospitals', 'schools'],
});
// results[0] = hospitals, results[1] = schools
```

---

## OsmCesium.loadBuildings(options)

Load OSM building footprints for a city.

```ts
const buildings = await OsmCesium.loadBuildings({ city: 'accra' });
```

---

## Pre-configured Cities

| City | Country | Bbox |
|---|---|---|
| `lagos` | Nigeria | `[3.1, 6.35, 3.7, 6.7]` |
| `abuja` | Nigeria | `[7.2, 8.8, 7.6, 9.1]` |
| `nairobi` | Kenya | `[36.65, -1.35, 37.1, -1.15]` |
| `accra` | Ghana | `[-0.35, 5.5, 0.0, 5.75]` |
| `kigali` | Rwanda | `[30.0, -1.6, 30.2, -1.9]` |
| `kampala` | Uganda | `[32.5, 0.25, 32.75, 0.4]` |

Add new cities by extending `CITY_BBOXES` in `packages/osm-cesium/src/types.ts`.
