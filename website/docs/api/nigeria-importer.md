---
id: nigeria-importer
title: Nigeria Importer
sidebar_position: 1
---

# API: nigeria-importer

Package: `@african-smart-city/nigeria-importer`

## Install

```bash
npm install @african-smart-city/nigeria-importer
```

## loadBuildings(options)

```ts
const buildings = await NigeriaImporter.loadBuildings({
  state: 'lagos',
  limit: 200,
  bbox: [3.37, 6.52, 3.40, 6.53],
});
```

| Option | Type | Required | Default |
|---|---|---|---|
| `state` | `NigerianState` | Yes | — |
| `format` | `OutputFormat` | No | `'geojson'` |
| `limit` | `number` | No | — |
| `bbox` | `[w,s,e,n]` | No | — |

## loadZones(options)

```ts
const zones = await NigeriaImporter.loadZones({ city: 'abuja' });
```

## convertFile(options)

```ts
await NigeriaImporter.convertFile({
  inputPath: './lagos.geojson',
  outputPath: './lagos.kml',
  format: 'kml',
});
```

## Supported States

`lagos` | `abuja` | `kano` | `rivers` | `oyo` | `enugu` | `kaduna` | `anambra` | `imo` | `delta`

## Supported Output Formats

`geojson` | `czml` | `kml` | `3dtiles`
