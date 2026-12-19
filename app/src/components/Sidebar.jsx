import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, PlaneTakeoff, Plane, Building2, CalendarDays, Users,
  BarChart3, Bell, History, Settings, LogOut, Radar,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

// The sidebar menu is a LIST. To add a page later, just add one line here.
export const menu = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/airports", label: "Airports", icon: PlaneTakeoff },
  { to: "/flights", label: "Flights", icon: Plane },
  { to: "/airlines", label: "Airlines", icon: Building2 },
  { to: "/aircraft", label: "Aircraft", icon: Plane },
  // { to: "/users", label: "Users", icon: Users },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/activity-logs", label: "Activity Logs", icon: History },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();

  return (
    <>
      {/* dark cover on mobile when menu is open */}
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={onClose} />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-gradient-to-b from-navy-900 to-navy-800 text-white transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-3 px-6 py-6">
          <Radar size={34} className="text-sky-400" />
          <div>
            <p className="text-xl font-extrabold leading-tight">SkyVista</p>
            <p className="text-xs text-blue-200">A flight at your sight</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3">
          {menu.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isActive ? "bg-blue-600 text-white shadow" : "text-blue-100 hover:bg-white/10"
                }`
              }
            >
              <Icon size={20} /> {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold">
              {user?.name?.[0] || "S"}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user?.name}</p>
              <p className="truncate text-xs text-blue-200">{user?.email}</p>
            </div>
          </div>
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-blue-100 hover:bg-white/10">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}