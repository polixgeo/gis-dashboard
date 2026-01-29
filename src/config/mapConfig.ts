import type { BaseLayer } from '../types';

// Initial map configuration
export const MAP_CONFIG = {
  center: [40.4168, -3.7038] as [number, number], // Madrid, Spain
  zoom: 6,
  minZoom: 2,
  maxZoom: 19
};

// Base layers configuration
export const BASE_LAYERS: Record<string, BaseLayer> = {
  osm: {
    name: 'OpenStreetMap',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  },
  cartoLight: {
    name: 'Carto Claro',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    maxZoom: 20
  },
  cartoDark: {
    name: 'Carto Oscuro',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    maxZoom: 20
  },
  esriSatellite: {
    name: 'Satélite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18
  },
  esriTopo: {
    name: 'Topográfico',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18
  }
};

// Default base layer
export const DEFAULT_BASE_LAYER = 'cartoLight';

// GeoJSON styles by category
export const GEOJSON_STYLES = {
  default: {
    color: '#3388ff',
    weight: 2,
    opacity: 0.8,
    fillOpacity: 0.3
  },
  amenity: {
    color: '#e74c3c',
    fillColor: '#e74c3c',
    weight: 2,
    opacity: 0.8,
    fillOpacity: 0.4
  },
  building: {
    color: '#9b59b6',
    fillColor: '#9b59b6',
    weight: 1,
    opacity: 0.8,
    fillOpacity: 0.5
  },
  highway: {
    color: '#f39c12',
    weight: 3,
    opacity: 0.9
  },
  tourism: {
    color: '#3498db',
    fillColor: '#3498db',
    weight: 2,
    opacity: 0.8,
    fillOpacity: 0.4
  },
  natural: {
    color: '#27ae60',
    fillColor: '#27ae60',
    weight: 2,
    opacity: 0.8,
    fillOpacity: 0.5
  },
  shop: {
    color: '#e91e63',
    fillColor: '#e91e63',
    weight: 2,
    opacity: 0.8,
    fillOpacity: 0.4
  },
  leisure: {
    color: '#00bcd4',
    fillColor: '#00bcd4',
    weight: 2,
    opacity: 0.8,
    fillOpacity: 0.4
  },
  historic: {
    color: '#795548',
    fillColor: '#795548',
    weight: 2,
    opacity: 0.8,
    fillOpacity: 0.4
  }
};

// Get style for a feature based on its properties
export const getFeatureStyle = (feature: GeoJSON.Feature) => {
  const props = feature.properties || {};

  // Find the category key in properties
  for (const key of Object.keys(GEOJSON_STYLES)) {
    if (key !== 'default' && props[key]) {
      return GEOJSON_STYLES[key as keyof typeof GEOJSON_STYLES];
    }
  }

  return GEOJSON_STYLES.default;
};
