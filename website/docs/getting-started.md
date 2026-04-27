---
id: getting-started
title: Getting Started
sidebar_position: 1
---

# Getting Started

## Prerequisites

| Tool | Version | Install |
|---|---|---|
| Node.js | 18+ | [nodejs.org](https://nodejs.org) |
| npm | 9+ | Bundled with Node |
| Python | 3.9+ | For terrain processing |
| GDAL | 3.6+ | `brew install gdal` or `apt install gdal-bin` |

## Installation

```bash
git clone https://github.com/your-org/african-smart-city-toolkit.git
cd african-smart-city-toolkit
npm install
npm run build
```

## Run the Lagos Demo

```bash
npm run dev:lagos
```

Open `http://localhost:5173`. You need a [Cesium ion token](https://ion.cesium.com) — set it in `examples/lagos-3d-demo/.env`:

```env
CESIUM_ION_TOKEN=your_token_here
```

## Quick Usage

```ts
import { NigeriaImporter } from '@african-smart-city/nigeria-importer';
import { OsmCesium } from '@african-smart-city/osm-cesium';

const buildings = await NigeriaImporter.loadBuildings({ state: 'lagos' });
const roads = await OsmCesium.loadRoads({ city: 'nairobi' });
```

See [API Reference](/docs/api/nigeria-importer) for full documentation.
