import { useEffect, useState } from "react";
import { Search, Bell, Menu, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api";

export default function Topbar({ onMenu }) {
  const { user } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchUnreadCount = async () => {
    try {
      const res = await api.get("/notifications?limit=1");
      setUnreadCount(res.data.unreadCount || 0);
    } catch (error) {
      console.error("Failed to fetch unread count:", error);
    }
  };

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:px-8">
      <button onClick={onMenu} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden">
        <Menu size={22} />
      </button>

      <div className="relative max-w-xl flex-1">
        <Search size={18} className="absolute left-4 top-3 text-slate-400" />
        <input
          placeholder="Search anything..."
          className="w-full rounded-xl bg-blue-50/70 py-2.5 pl-11 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <div className="ml-auto flex items-center gap-4">
        <Link
          to="/notifications"
          className="relative rounded-full p-2 hover:bg-slate-100"
        >
          <Bell size={22} />
          {unreadCount > 0 && (
            <span className="absolute right-0.5 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Link>
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
            {user?.name?.[0] || "S"}
          </div>
          <span className="hidden text-sm font-semibold sm:block">{user?.name}</span>
          <ChevronDown size={16} className="hidden sm:block" />
        </div>
      </div>
    </header>
  );
}