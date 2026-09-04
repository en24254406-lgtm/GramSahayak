import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Heart,
  Settings,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    title: "Saved Schemes",
    icon: Heart,
    path: "/saved",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

function Sidebar() {
  return (
    <aside className="hidden lg:flex w-72 min-h-screen bg-white border-r border-gray-200 flex-col">

      <div className="h-20 flex items-center px-8 border-b">

        <div className="w-11 h-11 rounded-full bg-gradient-to-r from-red-700 to-orange-600 flex items-center justify-center text-white font-bold">
          📮
        </div>

        <div className="ml-3">
          <h1 className="font-bold text-xl text-red-700">
            PostSahay
          </h1>

          <p className="text-xs text-gray-500">
            Government Portal
          </p>
        </div>

      </div>

      <div className="flex-1 py-6 px-4">

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-5 py-4 rounded-xl mb-2 transition
                ${
                  isActive
                    ? "bg-red-600 text-white"
                    : "hover:bg-red-50 text-gray-700"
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

export default Sidebar;
