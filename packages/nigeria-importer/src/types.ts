/**
 * Supported Nigerian states for dataset import.
 */
export type NigerianState =
  | 'lagos'
  | 'abuja'
  | 'kano'
  | 'rivers'
  | 'oyo'
  | 'enugu'
  | 'kaduna'
  | 'anambra'
  | 'imo'
  | 'delta';

/**
 * Output format options for converted datasets.
 */
export type OutputFormat = 'geojson' | 'czml' | 'kml' | '3dtiles';

/**
 * Options for loading building footprints.
 */
export interface BuildingLoadOptions {
  /** Nigerian state to load buildings for */
  state: NigerianState;
  /** Output format (default: 'geojson') */
  format?: OutputFormat;
  /** Limit number of features returned */
  limit?: number;
  /** Bounding box filter [west, south, east, north] */
  bbox?: [number, number, number, number];
}

/**
 * Options for loading administrative zone data.
 */
export interface ZoneLoadOptions {
  /** City name */
  city: string;
  /** Zone type filter */
  zoneType?: 'residential' | 'commercial' | 'industrial' | 'mixed';
}

/**
 * Options for converting a raw dataset file.
 */
export interface ConversionOptions {
  /** Input file path */
  inputPath: string;
  /** Output file path */
  outputPath: string;
  /** Target output format */
  format: OutputFormat;
  /** Source coordinate system (EPSG code, default: 4326) */
  sourceCRS?: number;
  /** Target coordinate system (EPSG code, default: 4326) */
  targetCRS?: number;
}

/**
 * A single building feature with Nigerian metadata.
 */
export interface NigeriaBuildingFeature {
  type: 'Feature';
  geometry: {
    type: 'Polygon' | 'MultiPolygon';
    coordinates: number[][][] | number[][][][];
  };
  properties: {
    id: string;
    state: NigerianState;
    lga?: string;
    ward?: string;
    buildingType?: string;
    floors?: number;
    heightM?: number;
    source?: string;
  };
}

/**
 * GeoJSON FeatureCollection of Nigerian buildings.
 */
export interface NigeriaBuildingCollection {
  type: 'FeatureCollection';
  features: NigeriaBuildingFeature[];
  metadata: {
    state: NigerianState;
    featureCount: number;
    bbox: [number, number, number, number];
    generatedAt: string;
  };
}

/**
 * A CZML document packet.
 */
export interface CzmlPacket {
  id: string;
  name?: string;
  polygon?: {
    positions: { cartographicDegrees: number[] };
    material?: { solidColor: { color: { rgba: [number, number, number, number] } } };
    height?: number;
    extrudedHeight?: number;
  };
  properties?: Record<string, unknown>;
}

export type CzmlDocument = CzmlPacket[];
