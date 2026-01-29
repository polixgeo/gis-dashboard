import type { LatLngBounds, LatLng } from 'leaflet';

// OSM Category Types
export interface OSMSubcategory {
  label: string;
  tags: string[];
}

export interface OSMCategory {
  label: string;
  icon: string;
  subcategories: Record<string, OSMSubcategory>;
}

export type OSMCategories = Record<string, OSMCategory>;

// Filter Types
export interface CategorySelection {
  key: string;
  values: string[];
}

export interface FilterState {
  categories: CategorySelection[];
  bounds: LatLngBounds | null;
  isLoading: boolean;
}

// Map Types
export interface MapState {
  center: [number, number];
  zoom: number;
  currentBaseLayer: string;
}

export interface BaseLayer {
  name: string;
  url: string;
  attribution: string;
  maxZoom: number;
}

// Data Types
export interface GeoJSONFeature {
  type: 'Feature';
  geometry: GeoJSON.Geometry;
  properties: Record<string, unknown>;
  id?: string | number;
}

export interface DataState {
  features: GeoJSON.FeatureCollection | null;
  selectedFeature: GeoJSONFeature | null;
  featureCount: number;
}

// Export Types
export type ExportFormat = 'geojson' | 'kml' | 'csv';

export interface ExportOptions {
  format: ExportFormat;
  filename: string;
}

// UI State
export interface UIState {
  sidebarCollapsed: boolean;
  activePanel: 'filters' | 'layers' | 'export';
  cursorPosition: LatLng | null;
}

// Store Types
export interface AppStore {
  // Map State
  map: MapState;
  setCenter: (center: [number, number]) => void;
  setZoom: (zoom: number) => void;
  setBaseLayer: (layer: string) => void;

  // Filter State
  filters: FilterState;
  setCategories: (categories: CategorySelection[]) => void;
  setBounds: (bounds: LatLngBounds | null) => void;
  setLoading: (loading: boolean) => void;

  // Data State
  data: DataState;
  setFeatures: (features: GeoJSON.FeatureCollection | null) => void;
  setSelectedFeature: (feature: GeoJSONFeature | null) => void;

  // UI State
  ui: UIState;
  toggleSidebar: () => void;
  setActivePanel: (panel: 'filters' | 'layers' | 'export') => void;
  setCursorPosition: (position: LatLng | null) => void;
}
