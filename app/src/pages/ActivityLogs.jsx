import { useState, useMemo } from "react";
import {
  History,
  Search,
  Filter,
  RotateCcw,
  User,
  Plane,
  Building2,
  Calendar,
  Edit,
  Plus,
  Trash2,
  LogIn,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { inputClass } from "../components/Field";

// Mock activity logs (later replace with API calls)
const initialLogs = [
  {
    id: 1,
    user: "Super Admin",
    action: "Created",
    resource: "Flight",
    details: "Flight SV101 from DLA to NSI",
    timestamp: "2026-12-19 10:30:00",
    type: "create",
  },
  {
    id: 2,
    user: "Admin User",
    action: "Updated",
    resource: "Airport",
    details: "Changed status of Douala Airport to Active",
    timestamp: "2026-12-19 10:15:00",
    type: "update",
  },
  {
    id: 3,
    user: "John Doe",
    action: "Logged in",
    resource: "System",
    details: "User logged in from IP 192.168.1.100",
    timestamp: "2026-12-19 09:45:00",
    type: "login",
  },
  {
    id: 4,
    user: "Super Admin",
    action: "Deleted",
    resource: "Aircraft",
    details: "Removed aircraft TJ-XYZ from system",
    timestamp: "2026-12-19 09:30:00",
    type: "delete",
  },
  {
    id: 5,
    user: "Admin User",
    action: "Created",
    resource: "Airline",
    details: "Added new airline: SkyBridge Airways",
    timestamp: "2026-12-19 09:00:00",
    type: "create",
  },
  {
    id: 6,
    user: "Jane Smith",
    action: "Updated",
    resource: "Flight",
    details: "Changed status of AF203 to Delayed",
    timestamp: "2026-12-19 08:45:00",
    type: "update",
  },
  {
    id: 7,
    user: "Super Admin",
    action: "Logged in",
    resource: "System",
    details: "User logged in from IP 192.168.1.50",
    timestamp: "2026-12-19 08:30:00",
    type: "login",
  },
  {
    id: 8,
    user: "Admin User",
    action: "Created",
    resource: "Route",
    details: "Added new route: DLA to CDG",
    timestamp: "2026-12-19 08:00:00",
    type: "create",
  },
];

const actionIcons = {
  create: Plus,
  update: Edit,
  delete: Trash2,
  login: LogIn,
};

const actionColors = {
  create: "bg-green-50 text-green-600",
  update: "bg-blue-50 text-blue-600",
  delete: "bg-red-50 text-red-600",
  login: "bg-purple-50 text-purple-600",
};

export default function ActivityLogs() {
  const [logs, setLogs] = useState(initialLogs);
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("All");
  const [userFilter, setUserFilter] = useState("All");

  const users = [...new Set(logs.map((log) => log.user))];

  const filtered = useMemo(
    () =>
      logs.filter((log) => {
        const text = `${log.user} ${log.action} ${log.resource} ${log.details}`.toLowerCase();
        return (
          text.includes(search.toLowerCase()) &&
          (actionFilter === "All" || log.action === actionFilter) &&
          (userFilter === "All" || log.user === userFilter)
        );
      }),
    [logs, search, actionFilter, userFilter]
  );

  const reset = () => {
    setSearch("");
    setActionFilter("All");
    setUserFilter("All");
  };

  return (
    <div>
      <PageHeader
        icon={History}
        title="Activity Logs"
        subtitle="Track all activities and changes made in the system."
      />

      {/* Filters */}
      <div className="mb-4 flex flex-wrap gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={16}
            className="absolute left-3 top-3 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activities..."
            className={`${inputClass} pl-9`}
          />
        </div>
        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          className={`${inputClass} !w-auto`}
        >
          <option value="All">All Actions</option>
          <option>Created</option>
          <option>Updated</option>
          <option>Deleted</option>
          <option>Logged in</option>
        </select>
        <select
          value={userFilter}
          onChange={(e) => setUserFilter(e.target.value)}
          className={`${inputClass} !w-auto`}
        >
          <option value="All">All Users</option>
          {users.map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
        <button
          onClick={reset}
          className="flex items-center gap-2 rounded-lg border border-blue-300 px-4 py-2 text-sm font-semibold text-blue-700"
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      {/* Activity List */}
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-4">
          <p className="text-sm text-slate-500">
            Showing {filtered.length} of {logs.length} activities
          </p>
        </div>
        <div className="divide-y divide-slate-100">
          {filtered.map((log) => {
            const Icon = actionIcons[log.type] || History;
            const colorClass = actionColors[log.type] || "bg-slate-50 text-slate-600";
            return (
              <div
                key={log.id}
                className="flex items-start gap-4 p-4 hover:bg-slate-50"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${colorClass}`}
                >
                  <Icon size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">
                        {log.user}{" "}
                        <span className="font-normal text-slate-600">
                          {log.action.toLowerCase()}
                        </span>{" "}
                        {log.resource}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {log.details}
                      </p>
                    </div>
                    <p className="text-xs text-slate-400">{log.timestamp}</p>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-10 text-center text-slate-400">
              No activities found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}