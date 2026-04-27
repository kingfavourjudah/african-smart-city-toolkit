/**
 * @african-smart-city/nigeria-importer
 *
 * Convert Nigerian building and district datasets to GeoJSON, CZML, KML, and 3D Tiles.
 */

import { validateBuildingOptions, validateConversionOptions } from './validators.js';
import { convertFormat, filterByBbox } from './converter.js';
import type {
  BuildingLoadOptions,
  ConversionOptions,
  NigeriaBuildingCollection,
  ZoneLoadOptions,
} from './types.js';

export type {
  BuildingLoadOptions,
  ConversionOptions,
  NigeriaBuildingCollection,
  NigeriaBuildingFeature,
  ZoneLoadOptions,
  NigerianState,
  OutputFormat,
  CzmlDocument,
  CzmlPacket,
} from './types.js';

export { geojsonToCzml, geojsonToKml, filterByBbox, convertFormat } from './converter.js';
export { validateBuildingOptions, validateConversionOptions, validateBbox } from './validators.js';

/**
 * Load building footprints for a Nigerian state.
 *
 * In a real deployment this fetches from a configured data source
 * (PostGIS, S3, or a bundled dataset). This implementation returns
 * the bundled sample data that ships with the package.
 *
 * @example
 * ```ts
 * import { NigeriaImporter } from '@african-smart-city/nigeria-importer';
 *
 * const buildings = await NigeriaImporter.loadBuildings({ state: 'lagos' });
 * console.log(`Loaded ${buildings.metadata.featureCount} buildings`);
 * ```
 */
export const NigeriaImporter = {
  /**
   * Load building footprints for a Nigerian state.
   */
  async loadBuildings(options: BuildingLoadOptions): Promise<NigeriaBuildingCollection> {
    validateBuildingOptions(options);

    const { state, format = 'geojson', limit, bbox } = options;

    // Load the bundled sample dataset for the requested state
    const raw = await loadSampleDataset(state);

    let collection: NigeriaBuildingCollection = raw;

    if (bbox) {
      collection = filterByBbox(collection, bbox);
    }

    if (limit !== undefined) {
      collection = {
        ...collection,
        features: collection.features.slice(0, limit),
        metadata: {
          ...collection.metadata,
          featureCount: Math.min(limit, collection.features.length),
        },
      };
    }

    // If GeoJSON is requested, return the collection directly
    if (format === 'geojson') {
      return collection;
    }

    // For other formats, convert and return as-is (caller should handle serialization)
    const result = convertFormat(collection, format);
    if (typeof result === 'string') {
      // Return as a collection with a single string feature for non-GeoJSON formats
      // Callers using CZML or KML should use convertFormat directly
      console.warn(
        `Format "${format}" was requested. Use convertFormat() directly for non-GeoJSON output.`,
      );
    }

    return collection;
  },

  /**
   * Load administrative zone data for a Nigerian city.
   *
   * @example
   * ```ts
   * const zones = await NigeriaImporter.loadZones({ city: 'abuja' });
   * ```
   */
  async loadZones(options: ZoneLoadOptions): Promise<NigeriaBuildingCollection> {
    if (!options.city) {
      throw new Error('ZoneLoadOptions: "city" is required.');
    }

    // Map city name to nearest state dataset
    const cityToState: Record<string, 'abuja' | 'lagos'> = {
      abuja: 'abuja',
      lagos: 'lagos',
    };

    const state = cityToState[options.city.toLowerCase()];
    if (!state) {
      throw new Error(
        `No zone data available for city "${options.city}". Available: ${Object.keys(cityToState).join(', ')}.`,
      );
    }

    return loadSampleDataset(state);
  },

  /**
   * Convert a file from one format to another.
   *
   * @example
   * ```ts
   * await NigeriaImporter.convertFile({
   *   inputPath: './lagos.geojson',
   *   outputPath: './lagos.kml',
   *   format: 'kml',
   * });
   * ```
   */
  async convertFile(options: ConversionOptions): Promise<void> {
    validateConversionOptions(options);

    const fs = await import('fs/promises');
    const raw = await fs.readFile(options.inputPath, 'utf-8');
    const collection = JSON.parse(raw) as NigeriaBuildingCollection;

    const result = convertFormat(collection, options.format);
    const output = typeof result === 'string' ? result : JSON.stringify(result, null, 2);

    await fs.writeFile(options.outputPath, output, 'utf-8');
  },
};

// --- internal ---

async function loadSampleDataset(state: string): Promise<NigeriaBuildingCollection> {
  try {
    const path = await import('path');
    const fs = await import('fs/promises');
    const url = await import('url');

    const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
    const samplePath = path.resolve(
      __dirname,
      '../../../data-samples',
      `${state}-buildings.geojson`,
    );

    const raw = await fs.readFile(samplePath, 'utf-8');
    return JSON.parse(raw) as NigeriaBuildingCollection;
  } catch {
    throw new Error(
      `No sample dataset found for state "${state}". ` +
        `Add a file at data-samples/${state}-buildings.geojson, ` +
        `or configure a remote data source via DATASET_URL env var.`,
    );
  }
}
