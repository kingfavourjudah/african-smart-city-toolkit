import { describe, it, expect } from 'vitest';

import { geojsonToCzml, geojsonToKml, filterByBbox, convertFormat } from '../converter.js';
import type { NigeriaBuildingCollection } from '../types.js';

const MOCK_COLLECTION: NigeriaBuildingCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [3.3792, 6.5244],
            [3.38, 6.5244],
            [3.38, 6.525],
            [3.3792, 6.525],
            [3.3792, 6.5244],
          ],
        ],
      },
      properties: {
        id: 'building-001',
        state: 'lagos',
        lga: 'Ikeja',
        buildingType: 'residential',
        heightM: 8,
      },
    },
    {
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [3.4, 6.55],
            [3.41, 6.55],
            [3.41, 6.56],
            [3.4, 6.56],
            [3.4, 6.55],
          ],
        ],
      },
      properties: {
        id: 'building-002',
        state: 'lagos',
        lga: 'Surulere',
        buildingType: 'commercial',
        heightM: 20,
      },
    },
  ],
  metadata: {
    state: 'lagos',
    featureCount: 2,
    bbox: [3.3792, 6.5244, 3.41, 6.56],
    generatedAt: '2024-01-01T00:00:00Z',
  },
};

describe('geojsonToCzml', () => {
  it('returns a CZML document with a header and one packet per feature', () => {
    const czml = geojsonToCzml(MOCK_COLLECTION);
    expect(czml).toHaveLength(3); // header + 2 buildings
    expect(czml[0].id).toBe('document');
  });

  it('uses the feature heightM for extrudedHeight', () => {
    const czml = geojsonToCzml(MOCK_COLLECTION);
    expect(czml[1].polygon?.extrudedHeight).toBe(8);
    expect(czml[2].polygon?.extrudedHeight).toBe(20);
  });

  it('uses defaultHeightM when heightM is not set', () => {
    const collection: NigeriaBuildingCollection = {
      ...MOCK_COLLECTION,
      features: [
        {
          ...MOCK_COLLECTION.features[0],
          properties: { ...MOCK_COLLECTION.features[0].properties, heightM: undefined },
        },
      ],
      metadata: { ...MOCK_COLLECTION.metadata, featureCount: 1 },
    };
    const czml = geojsonToCzml(collection, 15);
    expect(czml[1].polygon?.extrudedHeight).toBe(15);
  });
});

describe('geojsonToKml', () => {
  it('produces valid KML XML string', () => {
    const kml = geojsonToKml(MOCK_COLLECTION);
    expect(kml).toContain('<?xml version="1.0"');
    expect(kml).toContain('<kml');
    expect(kml).toContain('building-001');
    expect(kml).toContain('building-002');
  });
});

describe('filterByBbox', () => {
  it('keeps features that have at least one vertex inside the bbox', () => {
    // Tight bbox around building-001 only
    const result = filterByBbox(MOCK_COLLECTION, [3.37, 6.52, 3.39, 6.53]);
    expect(result.features).toHaveLength(1);
    expect(result.features[0].properties.id).toBe('building-001');
  });

  it('returns empty features list when bbox excludes all features', () => {
    const result = filterByBbox(MOCK_COLLECTION, [0, 0, 1, 1]);
    expect(result.features).toHaveLength(0);
    expect(result.metadata.featureCount).toBe(0);
  });
});

describe('convertFormat', () => {
  it('returns JSON string for geojson format', () => {
    const result = convertFormat(MOCK_COLLECTION, 'geojson');
    expect(typeof result).toBe('string');
    const parsed = JSON.parse(result as string);
    expect(parsed.type).toBe('FeatureCollection');
  });

  it('returns CZML array for czml format', () => {
    const result = convertFormat(MOCK_COLLECTION, 'czml');
    expect(Array.isArray(result)).toBe(true);
  });

  it('returns KML string for kml format', () => {
    const result = convertFormat(MOCK_COLLECTION, 'kml');
    expect(typeof result).toBe('string');
    expect(result as string).toContain('<kml');
  });

  it('throws for 3dtiles format', () => {
    expect(() => convertFormat(MOCK_COLLECTION, '3dtiles')).toThrow();
  });
});
