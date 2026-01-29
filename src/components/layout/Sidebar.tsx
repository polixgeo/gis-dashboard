import { useState } from 'react';
import { Collapse, Tree, Button, Input, Select, message, Badge, Tooltip } from 'antd';
import {
  SearchOutlined,
  DownloadOutlined,
  ClearOutlined,
} from '@ant-design/icons';
import type { DataNode } from 'antd/es/tree';
import { useStore } from '../../store';
import { OSM_CATEGORIES, CATEGORY_COLORS } from '../../config/osmCategories';
import { BASE_LAYERS } from '../../config/mapConfig';
import { overpassService } from '../../services/overpassService';
import { exportService } from '../../services/exportService';
import type { CategorySelection, ExportFormat } from '../../types';

const { Panel } = Collapse;

// Custom icons
const FilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

const LayersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const ExportIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const LocationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

// Build tree data from OSM categories
const buildTreeData = (): DataNode[] => {
  return Object.entries(OSM_CATEGORIES).map(([key, category]) => ({
    title: (
      <span className="category-item">
        <span
          className="category-dot"
          style={{ backgroundColor: CATEGORY_COLORS[key] }}
        />
        <span className="category-label">{category.label}</span>
      </span>
    ),
    key: key,
    children: Object.entries(category.subcategories).map(([subKey, sub]) => ({
      title: <span className="subcategory-label">{sub.label}</span>,
      key: `${key}:${subKey}`,
      children: sub.tags.map((tag) => ({
        title: <span className="tag-label">{tag}</span>,
        key: `${key}:${tag}`,
        isLeaf: true,
      })),
    })),
  }));
};

const treeData = buildTreeData();

export const Sidebar: React.FC = () => {
  const {
    ui,
    filters,
    data,
    map,
    setCategories,
    setBounds,
    setFeatures,
    setLoading,
    setBaseLayer,
  } = useStore();

  const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([]);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('geojson');
  const [searchLocation, setSearchLocation] = useState('');

  if (ui.sidebarCollapsed) return null;

  // Handle category selection
  const handleCheck = (checked: React.Key[] | { checked: React.Key[]; halfChecked: React.Key[] }) => {
    const keys = Array.isArray(checked) ? checked : checked.checked;
    setCheckedKeys(keys);

    // Parse selected categories
    const categoryMap = new Map<string, string[]>();

    keys.forEach((key) => {
      const keyStr = String(key);
      if (!keyStr.includes(':')) {
        // Main category selected - include all values
        if (!categoryMap.has(keyStr)) {
          categoryMap.set(keyStr, []);
        }
      } else {
        const [mainKey, value] = keyStr.split(':');
        // Check if it's a subcategory or a tag
        const category = OSM_CATEGORIES[mainKey];
        if (category) {
          const isSubcategory = Object.keys(category.subcategories).includes(value);
          if (isSubcategory) {
            // Add all tags from subcategory
            const tags = category.subcategories[value].tags;
            const existing = categoryMap.get(mainKey) || [];
            categoryMap.set(mainKey, [...existing, ...tags]);
          } else {
            // It's a specific tag
            const existing = categoryMap.get(mainKey) || [];
            categoryMap.set(mainKey, [...existing, value]);
          }
        }
      }
    });

    const categories: CategorySelection[] = Array.from(categoryMap.entries()).map(
      ([key, values]) => ({
        key,
        values: [...new Set(values)], // Remove duplicates
      })
    );

    setCategories(categories);
  };

  // Handle search
  const handleSearch = async () => {
    if (filters.categories.length === 0) {
      message.warning('Selecciona al menos una categoría');
      return;
    }

    if (!filters.bounds) {
      message.warning('Define un área de búsqueda en el mapa');
      return;
    }

    const bounds = filters.bounds;
    const bbox: [number, number, number, number] = [
      bounds.getSouth(),
      bounds.getWest(),
      bounds.getNorth(),
      bounds.getEast(),
    ];

    setLoading(true);

    try {
      const result = await overpassService.query({
        bbox,
        categories: filters.categories,
      });

      setFeatures(result);
      message.success(`Se encontraron ${result.features.length} elementos`);
    } catch (error) {
      message.error(error instanceof Error ? error.message : 'Error en la consulta');
    } finally {
      setLoading(false);
    }
  };

  // Handle export
  const handleExport = async () => {
    if (!data.features || data.features.features.length === 0) {
      message.warning('No hay datos para exportar');
      return;
    }

    try {
      await exportService.export(data.features, {
        format: exportFormat,
        filename: `osm_export_${Date.now()}`,
      });
      message.success('Archivo exportado correctamente');
    } catch {
      message.error('Error al exportar');
    }
  };

  // Handle location search
  const handleLocationSearch = async () => {
    if (!searchLocation.trim()) return;

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchLocation
        )}`
      );
      const results = await response.json();

      if (results.length > 0) {
        const { boundingbox } = results[0];
        // boundingbox: [south, north, west, east]
        const L = (await import('leaflet')).default;
        const bounds = L.latLngBounds(
          [parseFloat(boundingbox[0]), parseFloat(boundingbox[2])],
          [parseFloat(boundingbox[1]), parseFloat(boundingbox[3])]
        );
        setBounds(bounds);
        message.success(`Ubicación encontrada: ${results[0].display_name.split(',')[0]}`);
      } else {
        message.warning('No se encontró la ubicación');
      }
    } catch {
      message.error('Error al buscar ubicación');
    }
  };

  // Clear all
  const handleClear = () => {
    setCheckedKeys([]);
    setCategories([]);
    setFeatures(null);
    setBounds(null);
  };

  return (
    <aside className="app-sidebar">
      <div className="sidebar-content">
        {/* Location Search */}
        <div className="sidebar-panel location-search">
          <div className="search-wrapper">
            <span className="search-icon">
              <LocationIcon />
            </span>
            <Input.Search
              placeholder="Buscar ubicación..."
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              onSearch={handleLocationSearch}
              enterButton
            />
          </div>
        </div>

        <Collapse
          defaultActiveKey={['filters', 'layers']}
          ghost
          expandIconPosition="end"
        >
          {/* Filters Panel */}
          <Panel
            header={
              <div className="panel-header-content">
                <span className="panel-icon"><FilterIcon /></span>
                <span className="panel-label">Filtros</span>
                {checkedKeys.length > 0 && (
                  <Badge count={checkedKeys.length} />
                )}
              </div>
            }
            key="filters"
            extra={
              <Tooltip title="Limpiar todo">
                <Button
                  type="text"
                  size="small"
                  icon={<ClearOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClear();
                  }}
                  className="clear-btn"
                />
              </Tooltip>
            }
          >
            <div className="category-tree">
              <Tree
                checkable
                showLine={{ showLeafIcon: false }}
                treeData={treeData}
                checkedKeys={checkedKeys}
                onCheck={handleCheck}
                height={280}
              />
            </div>

            <div className="search-area-info">
              <div className="info-label">
                Área de búsqueda
              </div>
              <div className={`info-status ${filters.bounds ? 'defined' : ''}`}>
                {filters.bounds ? (
                  <>
                    <span className="status-indicator" />
                    Área definida
                  </>
                ) : (
                  'Dibuja un rectángulo en el mapa'
                )}
              </div>
            </div>

            <Button
              type="primary"
              icon={<SearchOutlined />}
              block
              size="large"
              onClick={handleSearch}
              loading={filters.isLoading}
              disabled={filters.categories.length === 0}
              className="search-btn"
            >
              Buscar en OSM
            </Button>
          </Panel>

          {/* Layers Panel */}
          <Panel
            header={
              <div className="panel-header-content">
                <span className="panel-icon"><LayersIcon /></span>
                <span className="panel-label">Capas Base</span>
              </div>
            }
            key="layers"
          >
            <Select
              value={map.currentBaseLayer}
              onChange={setBaseLayer}
              style={{ width: '100%' }}
              options={Object.entries(BASE_LAYERS).map(([key, layer]) => ({
                value: key,
                label: layer.name,
              }))}
            />
          </Panel>

          {/* Export Panel */}
          <Panel
            header={
              <div className="panel-header-content">
                <span className="panel-icon"><ExportIcon /></span>
                <span className="panel-label">Exportar</span>
                {data.featureCount > 0 && (
                  <Badge count={data.featureCount} overflowCount={9999} />
                )}
              </div>
            }
            key="export"
          >
            <div className="export-options">
              <div className="export-label">
                Formato de exportación
              </div>

              <div className="format-selector">
                {[
                  { key: 'geojson', name: 'GeoJSON', desc: 'Universal' },
                  { key: 'kml', name: 'KML', desc: 'Google Earth' },
                  { key: 'csv', name: 'CSV', desc: 'Tabular' },
                ].map((fmt) => (
                  <div
                    key={fmt.key}
                    className={`format-btn ${exportFormat === fmt.key ? 'selected' : ''}`}
                    onClick={() => setExportFormat(fmt.key as ExportFormat)}
                  >
                    <div className="format-name">{fmt.name}</div>
                    <div className="format-desc">{fmt.desc}</div>
                  </div>
                ))}
              </div>

              <Button
                type="primary"
                icon={<DownloadOutlined />}
                block
                onClick={handleExport}
                disabled={data.featureCount === 0}
                className="export-btn"
              >
                Descargar
              </Button>
            </div>
          </Panel>
        </Collapse>
      </div>

      <style>{`
        .location-search {
          margin-bottom: 4px;
        }

        .search-wrapper {
          position: relative;
        }

        .search-wrapper .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-tertiary);
          z-index: 1;
          display: flex;
        }

        .search-wrapper .ant-input-search .ant-input {
          padding-left: 40px !important;
        }

        .panel-header-content {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .panel-icon {
          display: flex;
          align-items: center;
          color: var(--text-tertiary);
        }

        .panel-label {
          font-weight: 600;
          letter-spacing: -0.01em;
        }

        .panel-header-content .ant-badge {
          margin-left: auto;
        }

        .clear-btn {
          color: var(--text-tertiary) !important;
          width: 28px !important;
          height: 28px !important;
        }

        .clear-btn:hover {
          color: var(--danger) !important;
          background: rgba(255, 69, 58, 0.1) !important;
        }

        .category-tree {
          margin-bottom: 16px;
        }

        .category-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .category-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .category-label {
          font-weight: 500;
        }

        .subcategory-label {
          color: var(--text-secondary);
        }

        .tag-label {
          color: var(--text-tertiary);
          font-size: 12px;
        }

        .search-area-info {
          margin-bottom: 16px;
          padding: 12px;
          background: var(--surface);
          border-radius: 8px;
          border: 1px solid var(--border-secondary);
        }

        .info-label {
          font-size: 11px;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 6px;
        }

        .info-status {
          font-size: 13px;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .info-status.defined {
          color: var(--success);
        }

        .info-status .status-indicator {
          width: 6px;
          height: 6px;
          background: var(--success);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--success);
        }

        .search-btn {
          margin-top: 4px;
        }

        .export-label {
          font-size: 12px;
          color: var(--text-tertiary);
          margin-bottom: 12px;
        }

        .export-btn {
          margin-top: 8px;
        }
      `}</style>
    </aside>
  );
};
