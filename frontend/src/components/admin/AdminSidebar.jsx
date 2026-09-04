import {
  LayoutDashboard,
  FolderOpen,
  Bell,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menus = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/admin/dashboard",
  },
  {
    title: "Manage Schemes",
    icon: FolderOpen,
    path: "/admin/manage-schemes",
  },
  {
    title: "Updates",
    icon: Bell,
    path: "/admin/notifications",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/admin/settings",
  },
];

function AdminSidebar() {
  return (
    <aside className="w-72 min-h-screen bg-red-700 text-white">

      <div className="p-8 border-b border-red-600">

        <h1 className="text-3xl font-bold">
          PostSahay
        </h1>

        <p className="text-red-200">
          Admin Panel
        </p>

      </div>

      <div className="p-4">

        {menus.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-4 rounded-xl mb-2 ${
                  isActive
                    ? "bg-white text-red-700"
                    : "hover:bg-red-600"
                }`
              }
            >
              <Icon size={20} />

              {item.title}
            </NavLink>
          );
        })}

      </div>

    </aside>
  );
}

export default AdminSidebar;
