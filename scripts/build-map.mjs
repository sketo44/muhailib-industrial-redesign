// Projects Natural Earth (public domain) Saudi admin-1 boundaries into static SVG paths.
// Input: data/sa-regions.json, data/sa-country.json (created with mapshaper from
// ne_10m_admin_1_states_provinces / ne_10m_admin_0_countries, simplified to 6%).
// Output: src/data/map.generated.json
import fs from 'node:fs';
import { geoMercator, geoPath, geoCentroid } from 'd3-geo';
import { factories, crushers, headOffice } from '../src/data/factories.js';

const regions = JSON.parse(fs.readFileSync('data/sa-regions.json', 'utf8'));
const country = JSON.parse(fs.readFileSync('data/sa-country.json', 'utf8'));

// mapshaper writes RFC 7946 (counter-clockwise) rings; d3-geo expects clockwise on the sphere.
const rewind = (fc) => { for (const f of fc.features) { const g = f.geometry; const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates; for (const p of polys) for (const r of p) r.reverse(); } return fc; };
rewind(regions); rewind(country);

const W = 1000, H = 860;
const projection = geoMercator().fitExtent([[24, 24], [W - 24, H - 24]], country);
const path = geoPath(projection).digits(1);
const pt = (lng, lat) => projection([lng, lat]).map((v) => Math.round(v * 10) / 10);

const out = {
  viewBox: `0 0 ${W} ${H}`,
  attribution: 'Boundaries: Natural Earth (public domain), simplified.',
  country: path(country.features[0]),
  regions: regions.features.map((f) => {
    const [cx, cy] = projection(geoCentroid(f));
    return {
      iso: f.properties.iso_3166_2,
      ar: f.properties.name_ar,
      en: f.properties.name_en,
      d: path(f),
      cx: Math.round(cx), cy: Math.round(cy),
      bbox: path.bounds(f).flat().map((v) => Math.round(v)),
    };
  }),
  points: factories.filter((f) => f.lat != null).map((f) => ({ slug: f.slug, region: f.region, precision: f.precision, xy: pt(f.lng, f.lat) })),
  hq: pt(headOffice.lng, headOffice.lat),
  crusherRegions: [...new Set(crushers.map((c) => c.region).filter(Boolean))],
};
// Region label overrides so labels don't collide with pins.
fs.writeFileSync('src/data/map.generated.json', JSON.stringify(out));
console.log('regions', out.regions.length, 'points', out.points.length, 'bytes', JSON.stringify(out).length);
