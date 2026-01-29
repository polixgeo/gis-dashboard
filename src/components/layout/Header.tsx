import { Button, Tooltip } from 'antd';
import {
  GithubOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';
import { useStore } from '../../store';

// Custom Globe icon with refined styling
const GlobeIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <ellipse cx="12" cy="12" rx="4" ry="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export const Header: React.FC = () => {
  const { ui, toggleSidebar } = useStore();

  return (
    <header className="app-header">
      <div className="logo">
        <span className="logo-icon">
          <GlobeIcon />
        </span>
        <span className="logo-text">
          <span className="logo-title">GIS Dashboard</span>
          <span className="logo-subtitle">OpenStreetMap</span>
        </span>
      </div>

      <div className="header-actions">
        <Tooltip title="Ver en GitHub" placement="bottom">
          <Button
            type="text"
            icon={<GithubOutlined style={{ fontSize: 18 }} />}
            onClick={() => window.open('https://github.com', '_blank')}
            aria-label="Código fuente en GitHub"
          />
        </Tooltip>

        <div className="header-divider" />

        <Tooltip
          title={ui.sidebarCollapsed ? 'Mostrar panel' : 'Ocultar panel'}
          placement="bottom"
        >
          <Button
            type="text"
            icon={
              ui.sidebarCollapsed ? (
                <MenuUnfoldOutlined style={{ fontSize: 18 }} />
              ) : (
                <MenuFoldOutlined style={{ fontSize: 18 }} />
              )
            }
            onClick={toggleSidebar}
            aria-label={ui.sidebarCollapsed ? 'Mostrar panel lateral' : 'Ocultar panel lateral'}
          />
        </Tooltip>
      </div>

      <style>{`
        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-primary);
          filter: drop-shadow(0 0 12px rgba(255, 214, 10, 0.5));
          transition: filter 0.3s ease;
        }

        .logo:hover .logo-icon {
          filter: drop-shadow(0 0 16px rgba(255, 214, 10, 0.7));
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }

        .logo-title {
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }

        .logo-subtitle {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-tertiary);
          letter-spacing: 0.02em;
          text-transform: uppercase;
        }

        .header-divider {
          width: 1px;
          height: 20px;
          background: var(--border-secondary);
          margin: 0 4px;
        }

        .header-actions .ant-btn {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          color: var(--text-secondary);
          transition: all 0.15s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .header-actions .ant-btn:hover {
          color: var(--text-primary);
          background: var(--surface-hover);
          transform: scale(1.05);
        }

        .header-actions .ant-btn:active {
          transform: scale(0.98);
        }
      `}</style>
    </header>
  );
};
