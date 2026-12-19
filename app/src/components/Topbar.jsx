import { Search, Bell, Menu, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Topbar({ onMenu }) {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:px-8">
      <button onClick={onMenu} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden">
        <Menu size={22} />
      </button>

      <div className="ml-auto flex items-center gap-4">
        <button className="relative rounded-full p-2 hover:bg-slate-100">
          <Bell size={22} />
          <span className="absolute right-0.5 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">3</span>
        </button>
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
            {user?.name?.[0] || "S"}
          </div>
          <span className="hidden text-sm font-semibold sm:block">{user?.name}</span>

        </div>
      </div>
    </header>
  );
}