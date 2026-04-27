---
id: flood-simulation
title: Flood Risk Visualization
sidebar_position: 3
---

# Tutorial: Flood Risk Visualization

See the [full guide](/docs/tutorials/flood-simulation) in the docs folder for the complete walkthrough.

## Quick Example

```ts
import { TerrainTools } from '@african-smart-city/terrain-tools';

const grid = await TerrainTools.loadSRTM({ bbox: [3.1, 6.35, 3.7, 6.7] });
const mask = TerrainTools.simulateFlood(grid, 5); // 5m water level

// mask[i] === 1 means flooded
console.log(`Flooded cells: ${mask.filter(Boolean).length} of ${mask.length}`);
```
