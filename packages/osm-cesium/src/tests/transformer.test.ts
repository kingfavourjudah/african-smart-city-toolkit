import { describe, it, expect } from 'vitest';

import { transformOverpassToGeoJSON } from '../transformer.js';
import type { OverpassResponse } from '../types.js';

const MOCK_RESPONSE: OverpassResponse = {
  version: 0.6,
  generator: 'Overpass API',
  elements: [
    { type: 'node', id: 1, lat: 6.5244, lon: 3.3792, tags: { name: 'Node A' } },
    { type: 'node', id: 2, lat: 6.5250, lon: 3.3800, tags: {} },
    { type: 'node', id: 3, lat: 6.5260, lon: 3.3810, tags: {} },
    {
      type: 'way',
      id: 100,
      nodes: [1, 2, 3],
      tags: { highway: 'primary', name: 'Broad Street' },
    },
    {
      type: 'way',
      id: 200,
      nodes: [1, 2, 3, 1], // closed way = polygon
      tags: { building: 'yes', name: 'Test Building' },
    },
  ],
};

describe('transformOverpassToGeoJSON', () => {
  it('produces a valid GeoJSON FeatureCollection', () => {
    const result = transformOverpassToGeoJSON(MOCK_RESPONSE, 'roads', 'lagos');
    expect(result.type).toBe('FeatureCollection');
    expect(Array.isArray(result.features)).toBe(true);
  });

  it('maps node elements to Point features', () => {
    const result = transformOverpassToGeoJSON(MOCK_RESPONSE, 'roads', 'lagos');
    const points = result.features.filter((f) => f.geometry.type === 'Point');
    expect(points.length).toBeGreaterThan(0);
  });

  it('maps open ways to LineString features', () => {
    const result = transformOverpassToGeoJSON(MOCK_RESPONSE, 'roads', 'lagos');
    const lines = result.features.filter((f) => f.geometry.type === 'LineString');
    expect(lines.length).toBeGreaterThan(0);
    expect(lines[0].properties.name).toBe('Broad Street');
  });

  it('maps closed ways to Polygon features', () => {
    const result = transformOverpassToGeoJSON(MOCK_RESPONSE, 'buildings', 'lagos');
    const polygons = result.features.filter((f) => f.geometry.type === 'Polygon');
    expect(polygons.length).toBeGreaterThan(0);
  });

  it('sets correct metadata', () => {
    const result = transformOverpassToGeoJSON(MOCK_RESPONSE, 'hospitals', 'nairobi', [36.65, -1.35, 37.1, -1.15]);
    expect(result.metadata.city).toBe('nairobi');
    expect(result.metadata.featureType).toBe('hospitals');
    expect(result.metadata.source).toBe('openstreetmap');
    expect(result.metadata.bbox).toEqual([36.65, -1.35, 37.1, -1.15]);
  });
});
