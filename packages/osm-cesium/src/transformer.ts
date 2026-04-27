import type {
  OverpassResponse,
  OverpassElement,
  OsmFeature,
  OsmFeatureCollection,
  OsmFeatureType,
} from './types.js';

/**
 * Converts a raw Overpass API response into a typed GeoJSON FeatureCollection.
 *
 * Handles nodes (points) and ways (lines/polygons). Relations are skipped
 * in v0.1.0 and will be supported in v0.2.0.
 */
export function transformOverpassToGeoJSON(
  response: OverpassResponse,
  featureType: OsmFeatureType,
  city?: string,
  bbox?: [number, number, number, number],
): OsmFeatureCollection {
  // Build a node coordinate lookup for resolving way geometries
  const nodeMap = new Map<number, [number, number]>();
  for (const el of response.elements) {
    if (el.type === 'node' && el.lat !== undefined && el.lon !== undefined) {
      nodeMap.set(el.id, [el.lon, el.lat]);
    }
  }

  const features: OsmFeature[] = [];

  for (const el of response.elements) {
    const feature = elementToFeature(el, nodeMap, featureType);
    if (feature) features.push(feature);
  }

  return {
    type: 'FeatureCollection',
    features,
    metadata: {
      city,
      bbox,
      featureType,
      featureCount: features.length,
      fetchedAt: new Date().toISOString(),
      source: 'openstreetmap',
    },
  };
}

/**
 * Converts a single Overpass element to an OsmFeature, or null if not representable.
 */
function elementToFeature(
  el: OverpassElement,
  nodeMap: Map<number, [number, number]>,
  featureType: OsmFeatureType,
): OsmFeature | null {
  const tags = el.tags ?? {};

  if (el.type === 'node' && el.lat !== undefined && el.lon !== undefined) {
    return {
      type: 'Feature',
      id: `osm-node-${el.id}`,
      geometry: {
        type: 'Point',
        coordinates: [el.lon, el.lat],
      },
      properties: {
        osmId: el.id,
        osmType: 'node',
        name: tags['name'],
        featureType,
        tags,
      },
    };
  }

  if (el.type === 'way' && el.nodes && el.nodes.length >= 2) {
    const coords = el.nodes
      .map((id) => nodeMap.get(id))
      .filter((c): c is [number, number] => c !== undefined);

    if (coords.length < 2) return null;

    const isClosedWay =
      el.nodes[0] === el.nodes[el.nodes.length - 1] && coords.length >= 4;

    if (isClosedWay) {
      return {
        type: 'Feature',
        id: `osm-way-${el.id}`,
        geometry: { type: 'Polygon', coordinates: [coords] },
        properties: {
          osmId: el.id,
          osmType: 'way',
          name: tags['name'],
          featureType,
          tags,
        },
      };
    }

    return {
      type: 'Feature',
      id: `osm-way-${el.id}`,
      geometry: { type: 'LineString', coordinates: coords },
      properties: {
        osmId: el.id,
        osmType: 'way',
        name: tags['name'],
        featureType,
        tags,
      },
    };
  }

  return null;
}
