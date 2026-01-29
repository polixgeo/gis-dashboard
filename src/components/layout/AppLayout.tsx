import { ConfigProvider } from 'antd';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { StatusBar } from './StatusBar';
import { MapView } from '../map/MapView';
import { darkTheme } from '../../config/theme';
import { useStore } from '../../store';

// Custom refined loading spinner
const LoadingOverlay = () => (
  <div className="loading-overlay">
    <div className="loader-container">
      <div className="loader-ring">
        <div className="loader-ring-inner" />
      </div>
      <div className="loader-text">Consultando OpenStreetMap</div>
      <div className="loader-dots">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
      </div>
    </div>

    <style>{`
      .loader-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
      }

      .loader-ring {
        width: 48px;
        height: 48px;
        position: relative;
      }

      .loader-ring::before,
      .loader-ring::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: 50%;
        border: 2px solid transparent;
      }

      .loader-ring::before {
        border-top-color: var(--accent-primary);
        animation: spin 1s linear infinite;
      }

      .loader-ring::after {
        border-top-color: rgba(255, 214, 10, 0.3);
        animation: spin 1.5s linear infinite reverse;
        inset: 4px;
      }

      .loader-ring-inner {
        position: absolute;
        inset: 8px;
        border-radius: 50%;
        border: 2px solid transparent;
        border-top-color: rgba(255, 214, 10, 0.15);
        animation: spin 2s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .loader-text {
        color: var(--text-secondary);
        font-size: 14px;
        font-weight: 500;
        letter-spacing: -0.01em;
      }

      .loader-dots {
        display: flex;
        gap: 6px;
      }

      .loader-dots .dot {
        width: 4px;
        height: 4px;
        background: var(--accent-primary);
        border-radius: 50%;
        animation: bounce 1.4s ease-in-out infinite;
      }

      .loader-dots .dot:nth-child(1) {
        animation-delay: 0s;
      }

      .loader-dots .dot:nth-child(2) {
        animation-delay: 0.2s;
      }

      .loader-dots .dot:nth-child(3) {
        animation-delay: 0.4s;
      }

      @keyframes bounce {
        0%, 80%, 100% {
          transform: translateY(0);
          opacity: 0.5;
        }
        40% {
          transform: translateY(-6px);
          opacity: 1;
        }
      }
    `}</style>
  </div>
);

export const AppLayout: React.FC = () => {
  const { filters } = useStore();

  return (
    <ConfigProvider theme={darkTheme}>
      <div className="app-layout">
        <Header />

        <div className="app-content">
          <Sidebar />

          <main className="app-main">
            <MapView />

            {filters.isLoading && <LoadingOverlay />}
          </main>
        </div>

        <StatusBar />
      </div>
    </ConfigProvider>
  );
};
