import { create } from 'zustand';
import type { LatLngBounds, LatLng } from 'leaflet';
import type { AppStore, CategorySelection, GeoJSONFeature } from '../types';
import { MAP_CONFIG, DEFAULT_BASE_LAYER } from '../config/mapConfig';

export const useStore = create<AppStore>((set) => ({
  // Map State
  map: {
    center: MAP_CONFIG.center,
    zoom: MAP_CONFIG.zoom,
    currentBaseLayer: DEFAULT_BASE_LAYER,
  },
  setCenter: (center: [number, number]) =>
    set((state) => ({ map: { ...state.map, center } })),
  setZoom: (zoom: number) =>
    set((state) => ({ map: { ...state.map, zoom } })),
  setBaseLayer: (layer: string) =>
    set((state) => ({ map: { ...state.map, currentBaseLayer: layer } })),

  // Filter State
  filters: {
    categories: [],
    bounds: null,
    isLoading: false,
  },
  setCategories: (categories: CategorySelection[]) =>
    set((state) => ({ filters: { ...state.filters, categories } })),
  setBounds: (bounds: LatLngBounds | null) =>
    set((state) => ({ filters: { ...state.filters, bounds } })),
  setLoading: (isLoading: boolean) =>
    set((state) => ({ filters: { ...state.filters, isLoading } })),

  // Data State
  data: {
    features: null,
    selectedFeature: null,
    featureCount: 0,
  },
  setFeatures: (features: GeoJSON.FeatureCollection | null) =>
    set((state) => ({
      data: {
        ...state.data,
        features,
        featureCount: features?.features.length || 0,
      },
    })),
  setSelectedFeature: (feature: GeoJSONFeature | null) =>
    set((state) => ({ data: { ...state.data, selectedFeature: feature } })),

  // UI State
  ui: {
    sidebarCollapsed: false,
    activePanel: 'filters',
    cursorPosition: null,
  },
  toggleSidebar: () =>
    set((state) => ({
      ui: { ...state.ui, sidebarCollapsed: !state.ui.sidebarCollapsed },
    })),
  setActivePanel: (panel: 'filters' | 'layers' | 'export') =>
    set((state) => ({ ui: { ...state.ui, activePanel: panel } })),
  setCursorPosition: (position: LatLng | null) =>
    set((state) => ({ ui: { ...state.ui, cursorPosition: position } })),
}));
