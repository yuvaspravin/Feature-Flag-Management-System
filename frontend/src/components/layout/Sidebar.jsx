import { NavLink } from "react-router-dom";
import { Drawer, Avatar } from "antd";
import {
  ApartmentOutlined,
  FlagOutlined,
  LogoutOutlined,
  UserOutlined,
} from "@ant-design/icons";
import useAuth from "../../hooks/useAuth";
import ROUTE_PATHS from "../../constants/routePaths";
import AppButton from "../common/AppButton";

const MENU_ITEMS = {
  SUPER_ADMIN: [
    {
      label: "Organizations",
      path: ROUTE_PATHS.SUPER_ADMIN.ORGANIZATIONS,
      icon: <ApartmentOutlined />,
    },
  ],
  ORG_ADMIN: [
    {
      label: "Feature Flags",
      path: ROUTE_PATHS.ORG_ADMIN.FEATURE_FLAGS,
      icon: <FlagOutlined />,
    },
  ],
  END_USER: [],
};

export const Sidebar = ({
  collapsed,
  mobileOpen,
  setMobileOpen,
}) => {
  const { role, logout, user } = useAuth();
  const menuList = MENU_ITEMS[role] || [];

  const handleNavClick = () => {
    if (setMobileOpen) {
      setMobileOpen(false);
    }
  };

  const renderContent = () => (
    <div className="h-full flex flex-col bg-white border-r border-slate-200/85">
      {/* Brand Header */}
      <div
        className={`p-6 flex items-center justify-between border-b border-slate-100 ${collapsed ? "justify-center" : ""}`}
      >
        <div className="flex items-center gap-3">
          <span className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl shadow-sm shrink-0">
            F
          </span>
          {!collapsed && (
            <span className="font-bold text-base tracking-tight text-text-base animate-fade-in">
              Feature Flag Management
            </span>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {menuList.map((item) => (
          <NavLink
            key={item.label}
            to={item.disabled ? "#" : item.path}
            onClick={(e) => {
              if (item.disabled) {
                e.preventDefault();
                alert(
                  `${item.label} is a placeholder and will be enabled in subsequent sprints.`,
                );
                return;
              }
              handleNavClick();
            }}
            className={({ isActive }) => {
              const base =
                "flex items-center gap-3.5 px-4 py-3 rounded-custom-sm text-sm font-medium transition-smooth select-none relative w-full";
              if (item.disabled) {
                return `${base} text-slate-300 cursor-not-allowed hover:bg-transparent`;
              }
              return isActive
                ? `${base} sidebar-link-active text-text-base`
                : `${base} text-text-muted hover:text-text-base hover:bg-slate-50`;
            }}
          >
            <span className="text-base shrink-0 w-6 flex items-center justify-center text-center">
              {item.icon}
            </span>
            {!collapsed && <span className="truncate ml-1">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Footer / User Info */}
      <div className="p-5 border-t border-slate-100 bg-slate-50/50">
        {!collapsed ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <Avatar
                size={40}
                className="bg-slate-200 text-slate-700 font-bold shrink-0"
              >
                {user?.name ? user.name[0].toUpperCase() : <UserOutlined />}
              </Avatar>
              <div className="min-w-0">
                <p className="text-xs font-bold text-text-base truncate m-0 leading-tight">
                  {user?.name || "User"}
                </p>
                <p className="text-[10px] text-text-muted truncate mt-0.5 m-0 leading-none">
                  {user?.email}
                </p>
              </div>
            </div>
            <AppButton
              variant="outline"
              size="sm"
              className="w-full justify-center text-xs border-slate-200/80"
              onClick={logout}
            >
              <LogoutOutlined className="mr-1.5 text-xs" /> Sign Out
            </AppButton>
          </div>
        ) : (
          <button
            onClick={logout}
            className="w-full flex justify-center py-2.5 text-text-muted hover:text-danger hover:bg-danger/5 rounded-custom-sm transition-smooth cursor-pointer"
            title="Sign Out"
          >
            <LogoutOutlined className="text-lg" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Drawer Layout for Mobile viewports */}
      <Drawer
        placement="left"
        onClose={() => setMobileOpen(false)}
        open={mobileOpen}
        styles={{ body: { padding: 0 } }}
        style={{ width: "260px" }}
        closable={false}
        className="md:hidden"
      >
        {renderContent()}
      </Drawer>

      {/* Collapsible Sidebar Layout for Desktop viewports */}
      <aside
        className={`hidden md:block shrink-0 h-screen transition-all duration-300 z-20 ${
          collapsed ? "w-[90px]" : "w-[260px]"
        }`}
      >
        {renderContent()}
      </aside>
    </>
  );
};

export default Sidebar;
