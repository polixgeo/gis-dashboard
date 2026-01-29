import { saveAs } from 'file-saver';
import type { ExportOptions } from '../types';

// Helper to get centroid of a geometry
function getCentroid(geometry: GeoJSON.Geometry): [number, number] {
  if (geometry.type === 'Point') {
    return geometry.coordinates as [number, number];
  }
  if (geometry.type === 'LineString') {
    const coords = geometry.coordinates;
    const mid = Math.floor(coords.length / 2);
    return coords[mid] as [number, number];
  }
  if (geometry.type === 'Polygon') {
    const coords = geometry.coordinates[0];
    let x = 0, y = 0;
    coords.forEach(c => {
      x += c[0];
      y += c[1];
    });
    return [x / coords.length, y / coords.length];
  }
  if (geometry.type === 'MultiPolygon') {
    const coords = geometry.coordinates[0][0];
    let x = 0, y = 0;
    coords.forEach(c => {
      x += c[0];
      y += c[1];
    });
    return [x / coords.length, y / coords.length];
  }
  return [0, 0];
}

// Convert array of objects to CSV string
function convertToCSV(data: Record<string, unknown>[]): string {
  if (data.length === 0) return '';

  const headers = Object.keys(data[0]);
  const csvRows = [headers.join(',')];

  for (const row of data) {
    const values = headers.map(header => {
      const value = row[header];
      if (value === null || value === undefined) return '';
      const stringValue = String(value);
      // Escape quotes and wrap in quotes if contains comma or quote
      if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
        return `"${stringValue.replace(/"/g, '""')}"`;
      }
      return stringValue;
    });
    csvRows.push(values.join(','));
  }

  return csvRows.join('\n');
}

// Simple KML generator
function toKML(geojson: GeoJSON.FeatureCollection, documentName: string): string {
  let kml = `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${documentName}</name>
    <description>Exportado desde GIS Dashboard</description>
`;

  for (const feature of geojson.features) {
    const name = feature.properties?.name || feature.properties?.id || 'Sin nombre';
    const description = Object.entries(feature.properties || {})
      .filter(([k]) => k !== 'name' && k !== 'id')
      .map(([k, v]) => `${k}: ${v}`)
      .join('<br/>');

    kml += `    <Placemark>
      <name>${escapeXml(String(name))}</name>
      <description><![CDATA[${description}]]></description>
`;

    if (feature.geometry.type === 'Point') {
      const [lon, lat] = feature.geometry.coordinates;
      kml += `      <Point><coordinates>${lon},${lat}</coordinates></Point>
`;
    } else if (feature.geometry.type === 'LineString') {
      const coords = feature.geometry.coordinates.map(c => `${c[0]},${c[1]}`).join(' ');
      kml += `      <LineString><coordinates>${coords}</coordinates></LineString>
`;
    } else if (feature.geometry.type === 'Polygon') {
      const coords = feature.geometry.coordinates[0].map(c => `${c[0]},${c[1]}`).join(' ');
      kml += `      <Polygon><outerBoundaryIs><LinearRing><coordinates>${coords}</coordinates></LinearRing></outerBoundaryIs></Polygon>
`;
    }

    kml += `    </Placemark>
`;
  }

  kml += `  </Document>
</kml>`;

  return kml;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const exportService = {
  // Export to GeoJSON
  async toGeoJSON(data: GeoJSON.FeatureCollection, filename: string): Promise<void> {
    const blob = new Blob(
      [JSON.stringify(data, null, 2)],
      { type: 'application/geo+json' }
    );
    saveAs(blob, `${filename}.geojson`);
  },

  // Export to KML
  async toKML(data: GeoJSON.FeatureCollection, filename: string): Promise<void> {
    const kml = toKML(data, filename);
    const blob = new Blob([kml], { type: 'application/vnd.google-earth.kml+xml' });
    saveAs(blob, `${filename}.kml`);
  },

  // Export to CSV
  async toCSV(data: GeoJSON.FeatureCollection, filename: string): Promise<void> {
    const rows = data.features.map(f => {
      const centroid = getCentroid(f.geometry);
      return {
        ...f.properties,
        geometry_type: f.geometry.type,
        longitude: centroid[0],
        latitude: centroid[1]
      };
    });

    const csv = convertToCSV(rows as Record<string, unknown>[]);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    saveAs(blob, `${filename}.csv`);
  },

  // Main export function
  async export(data: GeoJSON.FeatureCollection, options: ExportOptions): Promise<void> {
    const { format, filename } = options;

    switch (format) {
      case 'geojson':
        return this.toGeoJSON(data, filename);
      case 'kml':
        return this.toKML(data, filename);
      case 'csv':
        return this.toCSV(data, filename);
      default:
        throw new Error(`Formato no soportado: ${format}`);
    }
  }
};
