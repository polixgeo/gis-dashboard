import { useStore } from '../../store';

// Minimal icons for status bar
const CoordinatesIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
  </svg>
);

const LayersIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const DatabaseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
  </svg>
);

export const StatusBar: React.FC = () => {
  const { ui, data } = useStore();
  const { cursorPosition } = ui;
  const { featureCount } = data;

  const formatCoordinate = (value: number, decimals = 6) => {
    return value.toFixed(decimals);
  };

  return (
    <footer className="app-statusbar">
      <div className="statusbar-item">
        <span className="statusbar-icon">
          <CoordinatesIcon />
        </span>
        <span className="label">Lat, Lng</span>
        <span className="value">
          {cursorPosition
            ? `${formatCoordinate(cursorPosition.lat)}, ${formatCoordinate(cursorPosition.lng)}`
            : '—'}
        </span>
      </div>

      <div className="statusbar-item">
        <span className="statusbar-icon">
          <LayersIcon />
        </span>
        <span className="label">Features</span>
        <span className="value highlight">{featureCount.toLocaleString()}</span>
      </div>

      <div className="statusbar-item">
        <span className="statusbar-icon">
          <DatabaseIcon />
        </span>
        <span className="label">CRS</span>
        <span className="value">WGS84</span>
      </div>

      <div className="statusbar-spacer" />

      <div className="statusbar-item status-indicator">
        <span className="status-dot" />
        <span className="value">Ready</span>
      </div>

      <style>{`
        .statusbar-icon {
          display: flex;
          align-items: center;
          color: var(--text-quaternary);
          margin-right: 6px;
        }

        .statusbar-item .value.highlight {
          color: var(--accent-primary);
          font-weight: 500;
        }

        .statusbar-spacer {
          flex: 1;
        }

        .status-indicator {
          border-right: none !important;
          padding-right: 0 !important;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          background: var(--success);
          border-radius: 50%;
          margin-right: 6px;
          box-shadow: 0 0 8px var(--success);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </footer>
  );
};
