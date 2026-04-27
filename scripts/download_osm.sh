#!/usr/bin/env bash
# download_osm.sh
#
# Download an OSM extract for a city using the Overpass API and save as GeoJSON.
#
# Usage:
#   ./scripts/download_osm.sh <city> <feature_type> <output_dir>
#
# Example:
#   ./scripts/download_osm.sh lagos roads ./data-samples
#   ./scripts/download_osm.sh nairobi hospitals ./data-samples
#
# Requires: curl, jq

set -euo pipefail

CITY="${1:-lagos}"
FEATURE="${2:-roads}"
OUTPUT_DIR="${3:-./data-samples}"
OVERPASS_API="https://overpass-api.de/api/interpreter"

declare -A BBOXES=(
  [lagos]="6.35,3.1,6.7,3.7"
  [abuja]="8.8,7.2,9.1,7.6"
  [nairobi]="-1.35,36.65,-1.15,37.1"
  [accra]="5.5,-0.35,5.75,0.0"
  [kigali]="-1.6,30.0,-1.9,30.2"
)

if [[ -z "${BBOXES[$CITY]+_}" ]]; then
  echo "Error: Unknown city '$CITY'. Known: ${!BBOXES[*]}"
  exit 1
fi

BBOX="${BBOXES[$CITY]}"

declare -A QUERIES=(
  [roads]='[out:json][timeout:25]; (way["highway"~"primary|secondary|tertiary"]('"$BBOX"');); out body; >; out skel qt;'
  [buildings]='[out:json][timeout:25]; (way["building"]('"$BBOX"');); out body; >; out skel qt;'
  [hospitals]='[out:json][timeout:25]; (node["amenity"="hospital"]('"$BBOX"'); way["amenity"="hospital"]('"$BBOX"');); out body; >; out skel qt;'
  [schools]='[out:json][timeout:25]; (node["amenity"="school"]('"$BBOX"'); way["amenity"="school"]('"$BBOX"');); out body; >; out skel qt;'
  [markets]='[out:json][timeout:25]; (node["amenity"="marketplace"]('"$BBOX"');); out body; >; out skel qt;'
)

if [[ -z "${QUERIES[$FEATURE]+_}" ]]; then
  echo "Error: Unknown feature '$FEATURE'. Known: ${!QUERIES[*]}"
  exit 1
fi

QUERY="${QUERIES[$FEATURE]}"
OUTPUT_FILE="$OUTPUT_DIR/${CITY}-${FEATURE}.json"

mkdir -p "$OUTPUT_DIR"

echo "Downloading $FEATURE for $CITY..."
curl -s -X POST "$OVERPASS_API" \
  --data "data=$(python3 -c "import urllib.parse; print(urllib.parse.quote(\"\"\"$QUERY\"\"\"))")" \
  -o "$OUTPUT_FILE"

echo "Saved: $OUTPUT_FILE"
echo "Feature count: $(jq '.elements | length' "$OUTPUT_FILE")"
