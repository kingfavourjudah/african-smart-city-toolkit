/**
 * Supported elevation data sources.
 */
export type ElevationSource = 'srtm' | 'copernicus' | 'local';

/**
 * Options for loading SRTM elevation data.
 */
export interface SrtmLoadOptions {
  /** Bounding box [west, south, east, north] */
  bbox: [number, number, number, number];
  /** Resolution in arc-seconds: 1 (30m) or 3 (90m). Default: 1 */
  resolution?: 1 | 3;
  /** Output directory for downloaded tiles */
  outputDir?: string;
}

/**
 * Options for loading Copernicus DEM data.
 */
export interface CopernicusLoadOptions {
  /** Bounding box [west, south, east, north] */
  bbox: [number, number, number, number];
  /** DEM resolution: 10m or 30m. Default: 30 */
  resolutionM?: 10 | 30;
  /** Output directory */
  outputDir?: string;
}

/**
 * Options for generating a Cesium Quantized Mesh terrain tileset.
 */
export interface TerrainTilesetOptions {
  /** Path to input DEM file (.tif) */
  inputDemPath: string;
  /** Output directory for the terrain tileset */
  outputDir: string;
  /** Max zoom level to generate (default: 14) */
  maxZoom?: number;
  /** Min zoom level (default: 0) */
  minZoom?: number;
  /** Cesium terrain format */
  format?: 'quantized-mesh' | 'heightmap';
}

/**
 * An elevation grid returned by the terrain tools.
 */
export interface ElevationGrid {
  /** Bounding box */
  bbox: [number, number, number, number];
  /** Width in pixels */
  width: number;
  /** Height in pixels */
  height: number;
  /** Flat array of elevation values in metres, row-major order */
  data: Float32Array;
  /** Minimum elevation in metres */
  minElevationM: number;
  /** Maximum elevation in metres */
  maxElevationM: number;
  /** Data source */
  source: ElevationSource;
  /** Native resolution in arc-seconds */
  resolutionArcsec: number;
}

/**
 * A terrain tileset manifest (layer.json) for CesiumJS.
 */
export interface CesiumTerrainManifest {
  tilejson: '2.1.0';
  format: 'quantized-mesh-1.0' | 'heightmap-1.0';
  version: string;
  scheme: 'tms';
  tiles: string[];
  bounds: [number, number, number, number];
  minzoom: number;
  maxzoom: number;
}
