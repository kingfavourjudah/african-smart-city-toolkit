---
id: country-data
title: Country Data Standardization
sidebar_position: 5
---

# Country Data Standardization

This project uses official ISO 3166-1 alpha-2 country data to ensure accurate international support and maintainability.

## TypeScript (i18n-iso-countries)

```ts
import {
  getCountryName,
  toDropdown,
  africanCountries,
  countriesByRegion,
  getAfricanRegion,
} from '@african-smart-city/shared';

// Look up a country
getCountryName('NG'); // → 'Nigeria'
getCountryName('KE'); // → 'Kenya'

// All countries for a dropdown
const list = toDropdown();
// [{ code: 'AF', name: 'Afghanistan' }, ...]

// African countries only
const africa = africanCountries();
// [{ code: 'DZ', name: 'Algeria' }, ...]

// By region
const grouped = countriesByRegion();
grouped['West Africa'];  // [{ code: 'BF', name: 'Burkina Faso' }, ...]
grouped['East Africa'];  // [{ code: 'BI', name: 'Burundi' }, ...]

// Get region for a code
getAfricanRegion('NG'); // → 'West Africa'
getAfricanRegion('KE'); // → 'East Africa'
```

## Python (pycountry)

```python
from scripts.export_countries import get_african_countries, african_countries

# Get all African countries by region
regions = get_african_countries()
regions['West Africa']  # [{'code': 'NG', 'name': 'Nigeria'}, ...]
```

## Export Country Data

```bash
python scripts/export_countries.py
```

Generates:
- `packages/shared/src/generated/countries.json`
- `packages/shared/src/generated/african_countries.json`
- `packages/shared/src/generated/countries.ts`

## African Regions

| Region | Countries |
|---|---|
| West Africa | Nigeria, Ghana, Senegal, Côte d'Ivoire, Burkina Faso, Mali, Guinea, Niger, Togo, Benin, Sierra Leone, Liberia, Mauritania, Gambia, Guinea-Bissau, Cape Verde |
| East Africa | Kenya, Tanzania, Uganda, Rwanda, Ethiopia, Eritrea, Djibouti, Somalia, South Sudan, Burundi, Madagascar, Mauritius, Comoros, Seychelles |
| North Africa | Egypt, Morocco, Algeria, Tunisia, Libya, Sudan |
| Southern Africa | South Africa, Zimbabwe, Zambia, Malawi, Mozambique, Botswana, Namibia, Lesotho, Eswatini, Angola |
| Central Africa | Cameroon, DR Congo, Republic of Congo, Central African Republic, Gabon, Equatorial Guinea, São Tomé and Príncipe, Chad |
