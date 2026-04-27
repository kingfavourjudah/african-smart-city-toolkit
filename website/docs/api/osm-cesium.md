---
id: osm-cesium
title: OSM Cesium Connector
sidebar_position: 2
---

# API: osm-cesium

Package: `@african-smart-city/osm-cesium`

## Install

```bash
npm install @african-smart-city/osm-cesium
```

## loadRoads(options)

```ts
const roads = await OsmCesium.loadRoads({
  city: 'lagos',
  types: ['primary', 'secondary'],
});
```

## loadFeatures(options)

```ts
const [hospitals, schools] = await OsmCesium.loadFeatures({
  city: 'nairobi',
  categories: ['hospitals', 'schools'],
});
```

## loadBuildings(options)

```ts
const buildings = await OsmCesium.loadBuildings({ city: 'accra' });
```

## Pre-configured Cities

`lagos` | `abuja` | `nairobi` | `accra` | `kigali` | `kampala`
