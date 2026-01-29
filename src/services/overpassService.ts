import axios from 'axios';
import osmtogeojson from 'osmtogeojson';
import type { CategorySelection } from '../types';

const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter'
];

export interface QueryParams {
  bbox: [number, number, number, number]; // [south, west, north, east]
  categories: CategorySelection[];
  timeout?: number;
}

class OverpassQueryBuilder {
  private timeout: number;
  private maxSize: number = 25000000; // 25MB

  constructor(timeout: number = 30) {
    this.timeout = timeout;
  }

  build(params: QueryParams): string {
    const { bbox, categories } = params;
    const [south, west, north, east] = bbox;

    let query = `[out:json][timeout:${this.timeout}][maxsize:${this.maxSize}];
(`;

    // Build filters for each category
    categories.forEach(cat => {
      if (cat.values.length === 0) {
        // All values for this category
        query += `
  node["${cat.key}"](${south},${west},${north},${east});
  way["${cat.key}"](${south},${west},${north},${east});
  relation["${cat.key}"](${south},${west},${north},${east});`;
      } else {
        // Specific values
        cat.values.forEach(value => {
          query += `
  node["${cat.key}"="${value}"](${south},${west},${north},${east});
  way["${cat.key}"="${value}"](${south},${west},${north},${east});
  relation["${cat.key}"="${value}"](${south},${west},${north},${east});`;
        });
      }
    });

    query += `
);
out body;
>;
out skel qt;`;

    return query.trim();
  }
}

class OverpassService {
  private endpointIndex = 0;
  private queryBuilder = new OverpassQueryBuilder();

  async query(params: QueryParams): Promise<GeoJSON.FeatureCollection> {
    const overpassQL = this.queryBuilder.build(params);
    const endpoint = OVERPASS_ENDPOINTS[this.endpointIndex];

    try {
      const response = await axios.post(
        endpoint,
        `data=${encodeURIComponent(overpassQL)}`,
        {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          timeout: 60000
        }
      );

      // Convert OSM response to GeoJSON
      const geojson = osmtogeojson(response.data);
      return geojson as GeoJSON.FeatureCollection;

    } catch (error) {
      // Try next endpoint if fails
      this.endpointIndex = (this.endpointIndex + 1) % OVERPASS_ENDPOINTS.length;

      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED') {
          throw new Error('Timeout: La consulta es muy grande. Reduce el área o los filtros.');
        }
        if (error.response?.status === 429) {
          throw new Error('Límite de peticiones alcanzado. Espera unos segundos.');
        }
        if (error.response?.status === 400) {
          throw new Error('Error en la consulta. Verifica los filtros seleccionados.');
        }
      }
      throw error;
    }
  }

  // Query with raw Overpass QL
  async queryRaw(overpassQL: string): Promise<GeoJSON.FeatureCollection> {
    const endpoint = OVERPASS_ENDPOINTS[this.endpointIndex];

    try {
      const response = await axios.post(
        endpoint,
        `data=${encodeURIComponent(overpassQL)}`,
        {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          timeout: 60000
        }
      );

      const geojson = osmtogeojson(response.data);
      return geojson as GeoJSON.FeatureCollection;

    } catch (error) {
      this.endpointIndex = (this.endpointIndex + 1) % OVERPASS_ENDPOINTS.length;
      throw error;
    }
  }
}

export const overpassService = new OverpassService();
