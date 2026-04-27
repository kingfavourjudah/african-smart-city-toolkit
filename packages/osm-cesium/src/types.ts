/**
 * Feature types that can be fetched from OpenStreetMap.
 */
export type OsmFeatureType =
  | 'roads'
  | 'buildings'
  | 'schools'
  | 'hospitals'
  | 'markets'
  | 'poi';

/**
 * Road classification types matching OSM highway tag values.
 */
export type RoadType =
  | 'motorway'
  | 'trunk'
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'residential'
  | 'unclassified';

/**
 * Options for loading OSM road data.
 */
export interface RoadLoadOptions {
  /** City name used to build the Overpass query */
  city: string;
  /** Road types to include (default: all) */
  types?: RoadType[];
  /** Bounding box [west, south, east, north] — overrides city lookup when provided */
  bbox?: [number, number, number, number];
}

/**
 * Options for loading OSM POI data.
 */
export interface PoiLoadOptions {
  /** City name or bounding box */
  city?: string;
  bbox?: [number, number, number, number];
  /** POI categories to fetch */
  categories?: OsmFeatureType[];
}

/**
 * Overpass API query result element.
 */
export interface OverpassElement {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  nodes?: number[];
  members?: unknown[];
  tags?: Record<string, string>;
}

export interface OverpassResponse {
  version: number;
  generator: string;
  elements: OverpassElement[];
}

/**
 * A GeoJSON Feature as returned by the OSM transformer.
 */
export interface OsmFeature {
  type: 'Feature';
  id: string;
  geometry: {
    type: 'Point' | 'LineString' | 'Polygon' | 'MultiPolygon';
    coordinates: number[] | number[][] | number[][][] | number[][][][];
  };
  properties: {
    osmId: number;
    osmType: string;
    name?: string;
    featureType: OsmFeatureType;
    tags: Record<string, string>;
  };
}

export interface OsmFeatureCollection {
  type: 'FeatureCollection';
  features: OsmFeature[];
  metadata: {
    city?: string;
    bbox?: [number, number, number, number];
    featureType: OsmFeatureType;
    featureCount: number;
    fetchedAt: string;
    source: 'openstreetmap';
  };
}

/**
 * City bounding boxes pre-configured for quick queries.
 */
export const CITY_BBOXES: Record<string, [number, number, number, number]> = {
  lagos: [3.1, 6.35, 3.7, 6.7],
  abuja: [7.2, 8.8, 7.6, 9.1],
  nairobi: [36.65, -1.35, 37.1, -1.15],
  accra: [-0.35, 5.5, 0.0, 5.75],
  kigali: [30.0, -1.6, 30.2, -1.9],
  kampala: [32.5, 0.25, 32.75, 0.4],
};
