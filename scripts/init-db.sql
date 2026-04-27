-- init-db.sql
-- Initializes the PostGIS-enabled SmartCity database schema.

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS postgis_topology;

-- Buildings table
CREATE TABLE IF NOT EXISTS buildings (
    id           TEXT PRIMARY KEY,
    state        TEXT NOT NULL,
    lga          TEXT,
    ward         TEXT,
    building_type TEXT,
    floors       INT,
    height_m     FLOAT,
    source       TEXT,
    geom         GEOMETRY(MULTIPOLYGON, 4326),
    created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS buildings_geom_idx ON buildings USING GIST (geom);
CREATE INDEX IF NOT EXISTS buildings_state_idx ON buildings (state);

-- Roads table
CREATE TABLE IF NOT EXISTS roads (
    id           BIGINT PRIMARY KEY,
    osm_id       BIGINT NOT NULL,
    name         TEXT,
    road_type    TEXT,
    city         TEXT,
    geom         GEOMETRY(LINESTRING, 4326),
    tags         JSONB,
    fetched_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS roads_geom_idx ON roads USING GIST (geom);
CREATE INDEX IF NOT EXISTS roads_city_idx ON roads (city);

-- Points of interest
CREATE TABLE IF NOT EXISTS pois (
    id           BIGINT PRIMARY KEY,
    osm_id       BIGINT NOT NULL,
    name         TEXT,
    amenity      TEXT,
    city         TEXT,
    country_code CHAR(2),
    geom         GEOMETRY(POINT, 4326),
    tags         JSONB,
    fetched_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS pois_geom_idx ON pois USING GIST (geom);
CREATE INDEX IF NOT EXISTS pois_amenity_idx ON pois (amenity);
CREATE INDEX IF NOT EXISTS pois_city_idx ON pois (city);
