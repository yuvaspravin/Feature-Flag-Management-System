import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';

/**
 * MainLayout
 * Primary viewport layout structure for authenticated users.
 * Combines collapsible Sidebar navigation, sticky Header, and page viewport.
 */
import useAuth from '../hooks/useAuth';

export const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { role } = useAuth();

  const showSidebar = role !== 'END_USER';

  return (
    <div className="h-screen w-screen flex bg-bg-base overflow-hidden select-none">
      
      {/* Navigation Sidebar */}
      {showSidebar && (
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />
      )}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden min-w-0 relative">
        
        {/* Sticky Top Header */}
        <Header
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          setMobileOpen={setMobileOpen}
        />

        {/* Content Viewport - Only this scrolls */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-8 select-text">
          <Outlet />
        </main>
        
      </div>
    </div>
  );
};

export default MainLayout;
