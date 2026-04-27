import type { BuildingLoadOptions, ConversionOptions, NigerianState } from './types.js';

const VALID_STATES: NigerianState[] = [
  'lagos',
  'abuja',
  'kano',
  'rivers',
  'oyo',
  'enugu',
  'kaduna',
  'anambra',
  'imo',
  'delta',
];

const VALID_FORMATS = ['geojson', 'czml', 'kml', '3dtiles'];

/**
 * Validates building load options and throws descriptive errors on invalid input.
 */
export function validateBuildingOptions(options: BuildingLoadOptions): void {
  if (!options.state) {
    throw new Error('BuildingLoadOptions: "state" is required.');
  }

  if (!VALID_STATES.includes(options.state)) {
    throw new Error(
      `BuildingLoadOptions: invalid state "${options.state}". Valid states: ${VALID_STATES.join(', ')}.`,
    );
  }

  if (options.format && !VALID_FORMATS.includes(options.format)) {
    throw new Error(
      `BuildingLoadOptions: invalid format "${options.format}". Valid formats: ${VALID_FORMATS.join(', ')}.`,
    );
  }

  if (options.limit !== undefined && (options.limit < 1 || !Number.isInteger(options.limit))) {
    throw new Error('BuildingLoadOptions: "limit" must be a positive integer.');
  }

  if (options.bbox) {
    validateBbox(options.bbox);
  }
}

/**
 * Validates conversion options.
 */
export function validateConversionOptions(options: ConversionOptions): void {
  if (!options.inputPath) {
    throw new Error('ConversionOptions: "inputPath" is required.');
  }
  if (!options.outputPath) {
    throw new Error('ConversionOptions: "outputPath" is required.');
  }
  if (!VALID_FORMATS.includes(options.format)) {
    throw new Error(
      `ConversionOptions: invalid format "${options.format}". Valid formats: ${VALID_FORMATS.join(', ')}.`,
    );
  }
}

/**
 * Validates a geographic bounding box [west, south, east, north].
 */
export function validateBbox(bbox: [number, number, number, number]): void {
  const [west, south, east, north] = bbox;

  if (west < -180 || west > 180) throw new Error(`Bbox: west longitude ${west} is out of range [-180, 180].`);
  if (east < -180 || east > 180) throw new Error(`Bbox: east longitude ${east} is out of range [-180, 180].`);
  if (south < -90 || south > 90) throw new Error(`Bbox: south latitude ${south} is out of range [-90, 90].`);
  if (north < -90 || north > 90) throw new Error(`Bbox: north latitude ${north} is out of range [-90, 90].`);
  if (west >= east) throw new Error('Bbox: west must be less than east.');
  if (south >= north) throw new Error('Bbox: south must be less than north.');
}
