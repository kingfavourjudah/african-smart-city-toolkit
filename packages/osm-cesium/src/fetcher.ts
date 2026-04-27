import type { OverpassResponse, OsmFeatureType, RoadType } from './types.js';
import { CITY_BBOXES } from './types.js';

const OVERPASS_API = 'https://overpass-api.de/api/interpreter';
const DEFAULT_TIMEOUT_MS = 30_000;

/**
 * Resolves a bounding box from a city name or explicit bbox.
 */
export function resolveBbox(
  city?: string,
  bbox?: [number, number, number, number],
): [number, number, number, number] {
  if (bbox) return bbox;

  if (city) {
    const known = CITY_BBOXES[city.toLowerCase()];
    if (!known) {
      throw new Error(
        `No pre-configured bbox for city "${city}". ` +
          `Provide an explicit bbox or add the city to CITY_BBOXES. ` +
          `Known cities: ${Object.keys(CITY_BBOXES).join(', ')}.`,
      );
    }
    return known;
  }

  throw new Error('Either "city" or "bbox" must be provided.');
}

/**
 * Builds an Overpass QL query for road data.
 */
export function buildRoadQuery(
  bbox: [number, number, number, number],
  types: RoadType[] = ['primary', 'secondary', 'tertiary', 'residential'],
): string {
  const [west, south, east, north] = bbox;
  const bboxStr = `${south},${west},${north},${east}`;

  const filters = types.map((t) => `  way["highway"="${t}"](${bboxStr});`).join('\n');

  return `[out:json][timeout:25];
(
${filters}
);
out body;
>;
out skel qt;`;
}

/**
 * Builds an Overpass QL query for a named feature type.
 */
export function buildFeatureQuery(
  bbox: [number, number, number, number],
  featureType: OsmFeatureType,
): string {
  const [west, south, east, north] = bbox;
  const bboxStr = `${south},${west},${north},${east}`;

  const tagFilters: Record<OsmFeatureType, string> = {
    buildings: `way["building"](${bboxStr});`,
    schools: `node["amenity"="school"](${bboxStr});\n  way["amenity"="school"](${bboxStr});`,
    hospitals: `node["amenity"="hospital"](${bboxStr});\n  way["amenity"="hospital"](${bboxStr});`,
    markets: `node["amenity"="marketplace"](${bboxStr});\n  node["shop"="market"](${bboxStr});`,
    poi: `node["amenity"](${bboxStr});\n  node["tourism"](${bboxStr});\n  node["leisure"](${bboxStr});`,
    roads: buildRoadQuery(bbox),
  };

  if (featureType === 'roads') return buildRoadQuery(bbox);

  return `[out:json][timeout:25];
(
  ${tagFilters[featureType]}
);
out body;
>;
out skel qt;`;
}

/**
 * Executes an Overpass QL query and returns the raw response.
 */
export async function fetchOverpass(
  query: string,
  timeoutMs = DEFAULT_TIMEOUT_MS,
): Promise<OverpassResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(OVERPASS_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `data=${encodeURIComponent(query)}`,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(
        `Overpass API returned HTTP ${response.status}: ${response.statusText}`,
      );
    }

    return (await response.json()) as OverpassResponse;
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error(`Overpass API request timed out after ${timeoutMs}ms.`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
