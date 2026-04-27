/**
 * ISO 3166-1 country data using the i18n-iso-countries package.
 *
 * This module provides country lookups, dropdown lists, and African region
 * helpers using official ISO 3166-1 alpha-2 codes — no hardcoded country lists.
 *
 * Usage:
 * ```ts
 * import { getCountryName, toDropdown, africanCountries } from '@african-smart-city/shared/countries';
 * ```
 */

import isoCountries from 'i18n-iso-countries';
import enLocale from 'i18n-iso-countries/langs/en.json' assert { type: 'json' };

// Register the English locale once at module load time
isoCountries.registerLocale(enLocale);

// --- Types ---

export interface Country {
  code: string;
  name: string;
}

export type AfricanRegion =
  | 'West Africa'
  | 'East Africa'
  | 'North Africa'
  | 'Southern Africa'
  | 'Central Africa';

export interface AfricanRegionEntry {
  region: AfricanRegion;
  codes: string[];
}

// --- African region definitions (ISO 3166-1 alpha-2) ---

export const AFRICAN_REGIONS: AfricanRegionEntry[] = [
  {
    region: 'West Africa',
    codes: ['NG', 'GH', 'SN', 'CI', 'BF', 'ML', 'GN', 'NE', 'TG', 'BJ', 'SL', 'LR', 'MR', 'GM', 'GW', 'CV'],
  },
  {
    region: 'East Africa',
    codes: ['KE', 'TZ', 'UG', 'RW', 'ET', 'ER', 'DJ', 'SO', 'SS', 'BI', 'MG', 'MU', 'KM', 'SC'],
  },
  {
    region: 'North Africa',
    codes: ['EG', 'MA', 'DZ', 'TN', 'LY', 'SD'],
  },
  {
    region: 'Southern Africa',
    codes: ['ZA', 'ZW', 'ZM', 'MW', 'MZ', 'BW', 'NA', 'LS', 'SZ', 'AO'],
  },
  {
    region: 'Central Africa',
    codes: ['CM', 'CD', 'CG', 'CF', 'GA', 'GQ', 'ST', 'TD'],
  },
];

// Priority cities per country for the toolkit roadmap
export const PRIORITY_CITIES: Record<string, string[]> = {
  NG: ['Lagos', 'Abuja', 'Kano', 'Port Harcourt'],
  GH: ['Accra', 'Kumasi'],
  KE: ['Nairobi', 'Mombasa'],
  ZA: ['Cape Town', 'Johannesburg', 'Durban'],
  RW: ['Kigali'],
  UG: ['Kampala'],
  TZ: ['Dar es Salaam', 'Dodoma'],
  ET: ['Addis Ababa'],
  CM: ['Douala', 'Yaoundé'],
  SN: ['Dakar'],
};

// --- Core functions ---

/**
 * Look up a country name by ISO 3166-1 alpha-2 code.
 *
 * @example
 * getCountryName('NG') // → 'Nigeria'
 * getCountryName('GH') // → 'Ghana'
 */
export function getCountryName(code: string): string | undefined {
  return isoCountries.getName(code.toUpperCase(), 'en', { select: 'official' });
}

/**
 * Returns all ISO 3166-1 countries as a sorted array of { code, name }.
 * Safe to use in dropdowns, filters, and forms.
 *
 * @example
 * const list = toDropdown();
 * // [{ code: 'AF', name: 'Afghanistan' }, ...]
 */
export function toDropdown(): Country[] {
  const names = isoCountries.getNames('en', { select: 'official' });
  return Object.entries(names)
    .map(([code, name]) => ({ code, name }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Returns all African countries as a sorted array of { code, name }.
 * Derived from AFRICAN_REGIONS — no hardcoded lists.
 */
export function africanCountries(): Country[] {
  const allCodes = AFRICAN_REGIONS.flatMap((r) => r.codes);
  return allCodes
    .map((code) => ({ code, name: getCountryName(code) ?? code }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Returns countries grouped by African region.
 *
 * @example
 * const grouped = countriesByRegion();
 * grouped['West Africa'] // [{ code: 'NG', name: 'Nigeria' }, ...]
 */
export function countriesByRegion(): Record<AfricanRegion, Country[]> {
  const result = {} as Record<AfricanRegion, Country[]>;

  for (const { region, codes } of AFRICAN_REGIONS) {
    result[region] = codes
      .map((code) => ({ code, name: getCountryName(code) ?? code }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  return result;
}

/**
 * Returns the African region for a given country code.
 *
 * @example
 * getAfricanRegion('NG') // → 'West Africa'
 * getAfricanRegion('KE') // → 'East Africa'
 * getAfricanRegion('US') // → undefined
 */
export function getAfricanRegion(code: string): AfricanRegion | undefined {
  const upper = code.toUpperCase();
  return AFRICAN_REGIONS.find((r) => r.codes.includes(upper))?.region;
}

/**
 * Returns priority cities for a given country code.
 *
 * @example
 * getPriorityCities('NG') // → ['Lagos', 'Abuja', 'Kano', 'Port Harcourt']
 */
export function getPriorityCities(code: string): string[] {
  return PRIORITY_CITIES[code.toUpperCase()] ?? [];
}

/**
 * Checks whether a country code refers to an African country.
 */
export function isAfricanCountry(code: string): boolean {
  return getAfricanRegion(code) !== undefined;
}
