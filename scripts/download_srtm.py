#!/usr/bin/env python3
"""
download_srtm.py

Download SRTM 5x5 tiles for a bounding box and merge them into a single GeoTIFF.
Requires: GDAL, requests, tqdm

Usage:
    python scripts/download_srtm.py --bbox 3.1,6.35,3.7,6.7 --output ./data/terrain

Arguments:
    --bbox   west,south,east,north (decimal degrees)
    --output Output directory for downloaded and merged GeoTIFF
    --res    Resolution: 1 (30m SRTM1) or 3 (90m SRTM3). Default: 1
"""

import argparse
import os
import math
import zipfile
import tempfile

import requests
from tqdm import tqdm

SRTM_BASE_URL = "https://srtm.csi.cgiar.org/wp-content/uploads/files/srtm_5x5/TIFF"


def get_tile_ids(bbox: tuple[float, float, float, float]) -> list[str]:
    west, south, east, north = bbox
    col_min = math.floor((west + 180) / 5) + 1
    col_max = math.floor((east + 180) / 5) + 1
    row_min = math.floor((60 - north) / 5) + 1
    row_max = math.floor((60 - south) / 5) + 1

    tiles = []
    for col in range(col_min, col_max + 1):
        for row in range(row_min, row_max + 1):
            tiles.append(f"srtm_{col:02d}_{row:02d}")
    return tiles


def download_tile(tile_id: str, output_dir: str) -> str | None:
    url = f"{SRTM_BASE_URL}/{tile_id}.zip"
    zip_path = os.path.join(output_dir, f"{tile_id}.zip")

    print(f"Downloading {url}")
    try:
        response = requests.get(url, stream=True, timeout=60)
        response.raise_for_status()
    except requests.HTTPError as e:
        print(f"  Skipping {tile_id}: HTTP {e.response.status_code}")
        return None

    total = int(response.headers.get("content-length", 0))
    with open(zip_path, "wb") as f, tqdm(total=total, unit="B", unit_scale=True) as pbar:
        for chunk in response.iter_content(chunk_size=8192):
            f.write(chunk)
            pbar.update(len(chunk))

    # Extract the .tif from the zip
    with zipfile.ZipFile(zip_path, "r") as z:
        tif_names = [n for n in z.namelist() if n.endswith(".tif")]
        if not tif_names:
            print(f"  No .tif found in {tile_id}.zip")
            return None
        tif_name = tif_names[0]
        z.extract(tif_name, output_dir)
        tif_path = os.path.join(output_dir, tif_name)

    os.remove(zip_path)
    return tif_path


def merge_tiles(tif_paths: list[str], output_path: str) -> None:
    """Merge multiple GeoTIFF tiles using gdal_merge."""
    try:
        from osgeo import gdal
    except ImportError:
        raise RuntimeError("GDAL Python bindings not found. Install with: pip install gdal")

    vrt = gdal.BuildVRT("", tif_paths)
    gdal.Translate(output_path, vrt, format="GTiff", creationOptions=["COMPRESS=LZW"])
    vrt = None
    print(f"Merged terrain saved to: {output_path}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Download SRTM tiles for a bounding box")
    parser.add_argument(
        "--bbox",
        required=True,
        help="west,south,east,north in decimal degrees",
    )
    parser.add_argument("--output", required=True, help="Output directory")
    parser.add_argument("--res", type=int, choices=[1, 3], default=1, help="Resolution (1=30m, 3=90m)")
    args = parser.parse_args()

    west, south, east, north = map(float, args.bbox.split(","))
    bbox = (west, south, east, north)

    os.makedirs(args.output, exist_ok=True)
    tile_ids = get_tile_ids(bbox)
    print(f"Tiles to download: {tile_ids}")

    tif_paths = []
    with tempfile.TemporaryDirectory() as tmpdir:
        for tile_id in tile_ids:
            tif = download_tile(tile_id, tmpdir)
            if tif:
                tif_paths.append(tif)

        if not tif_paths:
            print("No tiles downloaded. Check your bbox or internet connection.")
            return

        merged_path = os.path.join(args.output, "merged_terrain.tif")
        if len(tif_paths) == 1:
            import shutil
            shutil.copy(tif_paths[0], merged_path)
        else:
            merge_tiles(tif_paths, merged_path)

    print("Done.")


if __name__ == "__main__":
    main()
