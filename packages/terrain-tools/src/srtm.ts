import type { SrtmLoadOptions, ElevationGrid } from './types.js';

const SRTM_BASE_URL = 'https://srtm.csi.cgiar.org/wp-content/uploads/files/srtm_5x5/TIFF';

/**
 * Computes the SRTM 5-degree tile IDs that cover a given bounding box.
 *
 * SRTM tiles are named srtm_XX_YY where XX = column (01–72) and YY = row (01–24).
 * Origin: column 1 starts at -180°, row 1 starts at 60° (top).
 */
export function getSrtmTileIds(bbox: [number, number, number, number]): string[] {
  const [west, south, east, north] = bbox;

  const colMin = Math.floor((west + 180) / 5) + 1;
  const colMax = Math.floor((east + 180) / 5) + 1;
  const rowMin = Math.floor((60 - north) / 5) + 1;
  const rowMax = Math.floor((60 - south) / 5) + 1;

  const tiles: string[] = [];
  for (let col = colMin; col <= colMax; col++) {
    for (let row = rowMin; row <= rowMax; row++) {
      const colStr = col.toString().padStart(2, '0');
      const rowStr = row.toString().padStart(2, '0');
      tiles.push(`srtm_${colStr}_${rowStr}`);
    }
  }
  return tiles;
}

/**
 * Returns download URLs for SRTM tiles covering the given bbox.
 */
export function getSrtmDownloadUrls(bbox: [number, number, number, number]): string[] {
  return getSrtmTileIds(bbox).map((tileId) => `${SRTM_BASE_URL}/${tileId}.zip`);
}

/**
 * Creates a mock elevation grid from SRTM metadata without downloading real data.
 * In production, this would invoke gdal_translate + SRTM HTTP download.
 *
 * @returns A synthetic ElevationGrid for testing and demos.
 */
export function createMockElevationGrid(options: SrtmLoadOptions): ElevationGrid {
  const [west, south, east, north] = options.bbox;
  const resolution = options.resolution ?? 1;

  // Arc-seconds per pixel → degrees per pixel → pixel dimensions
  const degPerPixel = resolution / 3600;
  const width = Math.ceil((east - west) / degPerPixel);
  const height = Math.ceil((north - south) / degPerPixel);

  const data = new Float32Array(width * height);

  // Synthetic terrain: sine-wave hills + flat base
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const lat = south + (row / height) * (north - south);
      const lon = west + (col / width) * (east - west);
      // Simple synthetic elevation 0–200m
      data[row * width + col] =
        Math.abs(Math.sin(lat * 10) * Math.cos(lon * 10)) * 200;
    }
  }

  const min = Math.min(...data);
  const max = Math.max(...data);

  return {
    bbox: options.bbox,
    width,
    height,
    data,
    minElevationM: min,
    maxElevationM: max,
    source: 'srtm',
    resolutionArcsec: resolution,
  };
}

/**
 * Validates SRTM load options.
 */
export function validateSrtmOptions(options: SrtmLoadOptions): void {
  const [west, south, east, north] = options.bbox;
  if (west >= east) throw new Error('SRTM: bbox west must be less than east.');
  if (south >= north) throw new Error('SRTM: bbox south must be less than north.');
  if (south < -60 || north > 60) {
    throw new Error('SRTM: SRTM 5x5 tiles cover latitudes -60° to 60° only.');
  }
  if (options.resolution && ![1, 3].includes(options.resolution)) {
    throw new Error('SRTM: resolution must be 1 (30m) or 3 (90m).');
  }
}
