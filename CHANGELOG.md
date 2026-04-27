# Changelog

All notable changes to this project are documented here.

This project follows [Semantic Versioning](https://semver.org/) and [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

### Added
- Initial monorepo structure with npm workspaces
- `nigeria-importer` package: GeoJSON, CZML, KML conversion
- `osm-cesium` package: OSM road, building, and POI loader for CesiumJS
- `terrain-tools` package: SRTM and Copernicus DEM processing
- `analytics` package: flood simulation and density overlays
- `shared` package: ISO 3166-1 country data via pycountry, African region helpers
- Lagos 3D demo example (React + CesiumJS + Vite)
- Flood simulation example
- Abuja zoning example
- GitHub Actions CI: lint, test, build, deploy docs
- GitHub Actions release: semantic versioning and tagging
- Docusaurus docs website scaffold
- Sample datasets: Lagos buildings, Abuja districts
- Docker Compose local development stack
- Scripts: country data export, terrain batch processor, OSM downloader
