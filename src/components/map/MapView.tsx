import { useEffect, useRef, useCallback } from 'react';
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import { Tooltip } from 'antd';
import { useStore } from '../../store';
import { MAP_CONFIG, BASE_LAYERS, getFeatureStyle } from '../../config/mapConfig';

import 'leaflet/dist/leaflet.css';

// Fix for default markers
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom SVG icons for map controls
const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const MinusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const HomeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const CrosshairIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="22" y1="12" x2="18" y2="12" />
    <line x1="6" y1="12" x2="2" y2="12" />
    <line x1="12" y1="6" x2="12" y2="2" />
    <line x1="12" y1="22" x2="12" y2="18" />
  </svg>
);

const BoxSelectIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeDasharray="4 2" />
    <path d="M8 3v4M16 3v4M8 17v4M16 17v4M3 8h4M3 16h4M17 8h4M17 16h4" />
  </svg>
);

const MaximizeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 3 21 3 21 9" />
    <polyline points="9 21 3 21 3 15" />
    <line x1="21" y1="3" x2="14" y2="10" />
    <line x1="3" y1="21" x2="10" y2="14" />
  </svg>
);

// Map event handler component
const MapEventHandler: React.FC = () => {
  const { setCursorPosition, setBounds, filters } = useStore();
  const map = useMap();
  const drawingRef = useRef(false);
  const startPointRef = useRef<L.LatLng | null>(null);
  const rectangleRef = useRef<L.Rectangle | null>(null);

  useMapEvents({
    mousemove: (e) => {
      setCursorPosition(e.latlng);

      if (drawingRef.current && startPointRef.current) {
        const bounds = L.latLngBounds(startPointRef.current, e.latlng);
        if (rectangleRef.current) {
          rectangleRef.current.setBounds(bounds);
        }
      }
    },
    mouseout: () => {
      setCursorPosition(null);
    },
  });

  // Listen for drawing mode
  useEffect(() => {
    const handleDrawStart = () => {
      drawingRef.current = true;
      map.dragging.disable();
      map.getContainer().style.cursor = 'crosshair';
    };

    const handleDrawEnd = () => {
      drawingRef.current = false;
      map.dragging.enable();
      map.getContainer().style.cursor = '';
    };

    const handleMouseDown = (e: L.LeafletMouseEvent) => {
      if (drawingRef.current) {
        startPointRef.current = e.latlng;
        if (rectangleRef.current) {
          map.removeLayer(rectangleRef.current);
        }
        rectangleRef.current = L.rectangle(
          L.latLngBounds(e.latlng, e.latlng),
          {
            color: '#ffd60a',
            weight: 2,
            fillOpacity: 0.15,
            dashArray: '6, 4',
          }
        ).addTo(map);
      }
    };

    const handleMouseUp = (e: L.LeafletMouseEvent) => {
      if (drawingRef.current && startPointRef.current) {
        const bounds = L.latLngBounds(startPointRef.current, e.latlng);
        setBounds(bounds);
        drawingRef.current = false;
        startPointRef.current = null;
        map.dragging.enable();
        map.getContainer().style.cursor = '';
      }
    };

    map.on('mousedown', handleMouseDown);
    map.on('mouseup', handleMouseUp);

    // Custom events
    const container = map.getContainer();
    container.addEventListener('startDrawing', handleDrawStart);
    container.addEventListener('stopDrawing', handleDrawEnd);

    return () => {
      map.off('mousedown', handleMouseDown);
      map.off('mouseup', handleMouseUp);
      container.removeEventListener('startDrawing', handleDrawStart);
      container.removeEventListener('stopDrawing', handleDrawEnd);
    };
  }, [map, setBounds]);

  // Update rectangle when bounds change
  useEffect(() => {
    if (filters.bounds && !drawingRef.current) {
      if (rectangleRef.current) {
        map.removeLayer(rectangleRef.current);
      }
      rectangleRef.current = L.rectangle(filters.bounds, {
        color: '#ffd60a',
        weight: 2,
        fillOpacity: 0.08,
        dashArray: '6, 4',
      }).addTo(map);
    } else if (!filters.bounds && rectangleRef.current) {
      map.removeLayer(rectangleRef.current);
      rectangleRef.current = null;
    }
  }, [filters.bounds, map]);

  return null;
};

// Map controls component
const MapControls: React.FC = () => {
  const map = useMap();
  const { setZoom } = useStore();
  const drawingMode = useRef(false);

  const handleZoomIn = () => {
    map.zoomIn();
    setZoom(map.getZoom() + 1);
  };

  const handleZoomOut = () => {
    map.zoomOut();
    setZoom(map.getZoom() - 1);
  };

  const handleHome = () => {
    map.setView(MAP_CONFIG.center, MAP_CONFIG.zoom);
  };

  const handleLocate = () => {
    map.locate({ setView: true, maxZoom: 16 });
  };

  const handleDrawArea = () => {
    drawingMode.current = !drawingMode.current;
    const container = map.getContainer();
    if (drawingMode.current) {
      container.dispatchEvent(new Event('startDrawing'));
    } else {
      container.dispatchEvent(new Event('stopDrawing'));
    }
  };

  const handleFitBounds = () => {
    const { data } = useStore.getState();
    if (data.features && data.features.features.length > 0) {
      const geojsonLayer = L.geoJSON(data.features);
      map.fitBounds(geojsonLayer.getBounds(), { padding: [50, 50] });
    }
  };

  return (
    <div className="map-controls">
      <Tooltip title="Acercar" placement="left">
        <button className="map-control-btn" onClick={handleZoomIn}>
          <PlusIcon />
        </button>
      </Tooltip>

      <Tooltip title="Alejar" placement="left">
        <button className="map-control-btn" onClick={handleZoomOut}>
          <MinusIcon />
        </button>
      </Tooltip>

      <div className="control-divider" />

      <Tooltip title="Vista inicial" placement="left">
        <button className="map-control-btn" onClick={handleHome}>
          <HomeIcon />
        </button>
      </Tooltip>

      <Tooltip title="Mi ubicación" placement="left">
        <button className="map-control-btn" onClick={handleLocate}>
          <CrosshairIcon />
        </button>
      </Tooltip>

      <div className="control-divider" />

      <Tooltip title="Dibujar área de búsqueda" placement="left">
        <button className="map-control-btn" onClick={handleDrawArea}>
          <BoxSelectIcon />
        </button>
      </Tooltip>

      <Tooltip title="Ajustar a datos" placement="left">
        <button className="map-control-btn" onClick={handleFitBounds}>
          <MaximizeIcon />
        </button>
      </Tooltip>

      <style>{`
        .control-divider {
          width: 24px;
          height: 1px;
          background: var(--border-secondary);
          margin: 4px auto;
        }
      `}</style>
    </div>
  );
};

// Layer switcher component
const LayerSwitcher: React.FC = () => {
  const { map, setBaseLayer } = useStore();

  return (
    <div className="layer-switcher">
      {Object.entries(BASE_LAYERS).map(([key, layer]) => (
        <button
          key={key}
          className={`layer-btn ${map.currentBaseLayer === key ? 'active' : ''}`}
          onClick={() => setBaseLayer(key)}
        >
          {layer.name}
        </button>
      ))}
    </div>
  );
};

// Feature popup content
const getPopupContent = (feature: GeoJSON.Feature): string => {
  const props = feature.properties || {};
  const name = props.name || props.id || 'Sin nombre';

  let content = `<div class="feature-popup">
    <h4>${name}</h4>`;

  const importantProps = ['amenity', 'building', 'highway', 'tourism', 'natural', 'shop', 'leisure', 'historic'];

  importantProps.forEach(prop => {
    if (props[prop]) {
      content += `<div class="property">
        <span class="property-key">${prop}</span>
        <span class="property-value">${props[prop]}</span>
      </div>`;
    }
  });

  // Add other relevant properties
  ['addr:street', 'addr:housenumber', 'phone', 'website', 'opening_hours'].forEach(prop => {
    if (props[prop]) {
      content += `<div class="property">
        <span class="property-key">${prop.replace('addr:', '')}</span>
        <span class="property-value">${props[prop]}</span>
      </div>`;
    }
  });

  content += '</div>';
  return content;
};

// GeoJSON layer component
const DataLayer: React.FC = () => {
  const { data, setSelectedFeature } = useStore();

  const onEachFeature = useCallback((feature: GeoJSON.Feature, layer: L.Layer) => {
    layer.bindPopup(getPopupContent(feature));

    layer.on({
      click: () => {
        setSelectedFeature(feature as any);
      },
      mouseover: (e) => {
        const target = e.target as L.Path;
        if (target.setStyle) {
          target.setStyle({
            weight: 3,
            fillOpacity: 0.5,
          });
        }
      },
      mouseout: (e) => {
        const target = e.target as L.Path;
        if (target.setStyle) {
          const style = getFeatureStyle(feature);
          target.setStyle(style);
        }
      },
    });
  }, [setSelectedFeature]);

  const style = useCallback((feature: GeoJSON.Feature | undefined) => {
    return feature ? getFeatureStyle(feature) : {};
  }, []);

  const pointToLayer = useCallback((feature: GeoJSON.Feature, latlng: L.LatLng) => {
    const props = feature.properties || {};
    const categoryKey = Object.keys(props).find(k =>
      ['amenity', 'tourism', 'shop', 'leisure', 'historic'].includes(k)
    );

    const color = categoryKey ?
      (getFeatureStyle(feature) as any).color || '#ffd60a' :
      '#ffd60a';

    return L.circleMarker(latlng, {
      radius: 7,
      fillColor: color,
      color: 'rgba(255, 255, 255, 0.8)',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.85,
    });
  }, []);

  if (!data.features) return null;

  return (
    <GeoJSON
      key={JSON.stringify(data.features).slice(0, 100)} // Force re-render on data change
      data={data.features}
      style={style}
      pointToLayer={pointToLayer}
      onEachFeature={onEachFeature}
    />
  );
};

// Main map component
export const MapView: React.FC = () => {
  const { map } = useStore();
  const currentLayer = BASE_LAYERS[map.currentBaseLayer] || BASE_LAYERS.cartoDark;

  return (
    <div className="map-container">
      <MapContainer
        center={map.center}
        zoom={map.zoom}
        minZoom={MAP_CONFIG.minZoom}
        maxZoom={MAP_CONFIG.maxZoom}
        zoomControl={false}
        attributionControl={true}
      >
        <TileLayer
          key={map.currentBaseLayer}
          url={currentLayer.url}
          attribution={currentLayer.attribution}
          maxZoom={currentLayer.maxZoom}
        />

        <MapEventHandler />
        <MapControls />
        <DataLayer />
      </MapContainer>

      <LayerSwitcher />
    </div>
  );
};
