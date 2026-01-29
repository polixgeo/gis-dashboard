# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

GIS Dashboard is a web application for visualizing, filtering, and exporting OpenStreetMap data. Built with React, TypeScript, Leaflet, and Ant Design.

## Commands

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Type-check and build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## Architecture

### State Management
- **Zustand** store in `src/store/index.ts` manages all global state
- Three state slices: map (view settings), filters (OSM categories), data (GeoJSON features), ui (sidebar, cursor)

### Data Flow
1. User selects OSM categories in `FilterPanel` → updates `filterSlice`
2. User draws bounding box on map → updates `filters.bounds`
3. Search triggers `overpassService.query()` → fetches from Overpass API
4. Response converted via `osmtogeojson` → stored in `dataSlice`
5. `DataLayer` component renders GeoJSON on Leaflet map

### Key Services
- `src/services/overpassService.ts` - Builds Overpass QL queries, handles multiple API endpoints with fallback
- `src/services/exportService.ts` - Exports to GeoJSON, KML, CSV formats

### Configuration
- `src/config/osmCategories.ts` - OSM tag taxonomy (amenity, building, highway, etc.)
- `src/config/mapConfig.ts` - Base layers (OSM, Carto, ESRI), default view, GeoJSON styles
- `src/config/theme.ts` - Ant Design dark theme tokens

### Component Structure
- `components/layout/` - AppLayout, Header, Sidebar, StatusBar
- `components/map/MapView.tsx` - Leaflet map with controls, layer switcher, GeoJSON rendering

### Styling
- Global CSS variables in `src/assets/styles/global.css`
- Primary accent: `#eee417` (yellow), background base: `#313131`
- Button text color: `#313131` on yellow backgrounds
