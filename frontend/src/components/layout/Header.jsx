import { Avatar } from 'antd';
import { MenuOutlined, MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined } from '@ant-design/icons';
import useAuth from '../../hooks/useAuth';
import AppButton from '../common/AppButton';

/**
 * Header
 * Simplified top header showing logo, username, and sign-out option.
 */
export const Header = ({ collapsed, setCollapsed, setMobileOpen }) => {
  const { user, role, logout } = useAuth();
  const showToggles = role !== 'END_USER';

  return (
    <header className="sticky top-0 h-16 w-full bg-white border-b border-slate-200/85 flex items-center justify-between px-6 z-30 shadow-custom-sm select-none shrink-0">
      {/* Left side: Logo & Navigation triggers */}
      <div className="flex items-center gap-4">
        {showToggles && (
          <>
            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 rounded-custom-sm hover:bg-slate-50 text-text-muted hover:text-text-base transition-smooth cursor-pointer"
              title="Toggle Navigation Menu"
            >
              <MenuOutlined className="text-base" />
            </button>

            {/* Desktop Sidebar Collapse toggle */}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden md:flex p-2 rounded-custom-sm hover:bg-slate-50 text-text-muted hover:text-text-base transition-smooth cursor-pointer items-center justify-center"
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <MenuUnfoldOutlined className="text-base" />
              ) : (
                <MenuFoldOutlined className="text-base" />
              )}
            </button>
          </>
        )}

        {/* Application Logo (Visible for all roles) */}
        <div className="flex items-center gap-2.5">
          <span className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg shadow-sm shrink-0">
            F
          </span>
          <span className="font-bold text-base tracking-tight text-text-base">
            Feature Flag Management
          </span>
        </div>
      </div>

      {/* Right side: User card metadata & logout */}
      <div className="flex items-center gap-4">
        {user && (
          <div className="flex items-center gap-2">
            <Avatar size="small" className="bg-slate-200 text-slate-700 font-bold shrink-0">
              {user.name ? user.name[0].toUpperCase() : <UserOutlined />}
            </Avatar>
            <span className="text-xs font-semibold text-text-base hidden sm:inline">
              {user.name || "User"}
            </span>
          </div>
        )}

        <AppButton
          variant="outline"
          size="sm"
          onClick={logout}
          className="text-xs border-slate-200 hover:border-danger hover:text-danger px-3 py-1.5 h-8 font-semibold rounded-custom-sm shrink-0"
        >
          Logout
        </AppButton>
      </div>
    </header>
  );
};

export default Header;
