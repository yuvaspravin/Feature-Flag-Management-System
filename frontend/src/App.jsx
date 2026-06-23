import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import './App.css';

/**
 * App
 * Main React Entry Wrapper.
 * Integrates global layout configs, router provider, auth states, and Ant Design themes.
 */
const App = () => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#10B981', // Emerald Primary
          colorSuccess: '#22C55E', // Success Color
          colorWarning: '#F59E0B', // Orange Accent/Warning
          colorError: '#EF4444',   // Danger Color
          colorTextBase: '#0F172A', // Slate 900 main text
          colorBgBase: '#F8FAFC',   // Slate 50 backdrop
          borderRadius: 16,        // 16px Rounded corners
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        },
        components: {
          Drawer: {
            colorBgContainer: '#FFFFFF',
          },
        },
      }}
    >
      <BrowserRouter>
        <AuthProvider>
          <div className="min-h-screen bg-bg-base text-text-base antialiased selection:bg-primary/20 select-text">
            <AppRoutes />
          </div>
        </AuthProvider>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
