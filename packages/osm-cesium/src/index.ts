/**
 * @african-smart-city/osm-cesium
 *
 * Import OpenStreetMap data into CesiumJS scenes.
 * Supports roads, buildings, POIs, schools, hospitals, and markets.
 */

import { resolveBbox, buildRoadQuery, buildFeatureQuery, fetchOverpass } from './fetcher.js';
import { transformOverpassToGeoJSON } from './transformer.js';
import type {
  RoadLoadOptions,
  PoiLoadOptions,
  OsmFeatureCollection,
  OsmFeatureType,
} from './types.js';

export type {
  RoadLoadOptions,
  PoiLoadOptions,
  OsmFeatureCollection,
  OsmFeature,
  OsmFeatureType,
  RoadType,
  OverpassResponse,
  OverpassElement,
} from './types.js';

export { CITY_BBOXES } from './types.js';
export { resolveBbox, buildRoadQuery, buildFeatureQuery, fetchOverpass } from './fetcher.js';
export { transformOverpassToGeoJSON } from './transformer.js';

/**
 * High-level API for loading OSM data into CesiumJS-ready GeoJSON.
 *
 * @example
 * ```ts
 * import { OsmCesium } from '@african-smart-city/osm-cesium';
 *
 * const roads = await OsmCesium.loadRoads({ city: 'lagos' });
 * const hospitals = await OsmCesium.loadFeatures({ city: 'nairobi', categories: ['hospitals'] });
 * ```
 */
export const OsmCesium = {
  /**
   * Load road network data for a city.
   *
   * @example
   * ```ts
   * const roads = await OsmCesium.loadRoads({
   *   city: 'lagos',
   *   types: ['primary', 'secondary'],
   * });
   * console.log(`${roads.metadata.featureCount} road segments loaded`);
   * ```
   */
  async loadRoads(options: RoadLoadOptions): Promise<OsmFeatureCollection> {
    const bbox = resolveBbox(options.city, options.bbox);
    const query = buildRoadQuery(bbox, options.types);
    const raw = await fetchOverpass(query);
    return transformOverpassToGeoJSON(raw, 'roads', options.city, bbox);
  },

  /**
   * Load POI / feature data for one or more categories.
   *
   * @example
   * ```ts
   * const pois = await OsmCesium.loadFeatures({
   *   city: 'accra',
   *   categories: ['hospitals', 'schools', 'markets'],
   * });
   * ```
   */
  async loadFeatures(options: PoiLoadOptions): Promise<OsmFeatureCollection[]> {
    const bbox = resolveBbox(options.city, options.bbox);
    const categories: OsmFeatureType[] = options.categories ?? ['poi'];

    const results = await Promise.all(
      categories.map(async (category) => {
        const query = buildFeatureQuery(bbox, category);
        const raw = await fetchOverpass(query);
        return transformOverpassToGeoJSON(raw, category, options.city, bbox);
      }),
    );

    return results;
  },

  /**
   * Load buildings from OSM for a city.
   */
  async loadBuildings(options: { city?: string; bbox?: [number, number, number, number] }): Promise<OsmFeatureCollection> {
    const bbox = resolveBbox(options.city, options.bbox);
    const query = buildFeatureQuery(bbox, 'buildings');
    const raw = await fetchOverpass(query);
    return transformOverpassToGeoJSON(raw, 'buildings', options.city, bbox);
  },
};
