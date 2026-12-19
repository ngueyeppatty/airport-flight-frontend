import { useEffect, useState, useMemo } from "react";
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
import { inputClass } from "../components/Field";
import api from "../api";

const actionIcons = {
  create: Plus,
  update: Edit,
  delete: Trash2,
  login: LogIn,
  logout: LogIn,
  status_change: Edit,
};

const actionColors = {
  create: "bg-green-50 text-green-600",
  update: "bg-blue-50 text-blue-600",
  delete: "bg-red-50 text-red-600",
  login: "bg-purple-50 text-purple-600",
  logout: "bg-gray-50 text-gray-600",
  status_change: "bg-orange-50 text-orange-600",
};

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("All");
  const [resourceFilter, setResourceFilter] = useState("All");
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchLogs();
    fetchStats();
  }, [actionFilter, resourceFilter]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const params = { limit: 50 };
      if (actionFilter !== "All") params.action = actionFilter.toLowerCase();
      if (resourceFilter !== "All") params.resource = resourceFilter.toLowerCase();

      const res = await api.get("/activity-logs", { params });
      setLogs(res.data.data);
    } catch (error) {
      console.error("Failed to fetch activity logs:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await api.get("/activity-logs/stats");
      setStats(res.data);
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const filtered = useMemo(
    () =>
      logs.filter((log) => {
        const text = `${log.user?.name} ${log.action} ${log.resource} ${log.details}`.toLowerCase();
        return text.includes(search.toLowerCase());
      }),
    [logs, search]
  );

  const reset = () => {
    setSearch("");
    setActionFilter("All");
    setResourceFilter("All");
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleString();
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-pulse">Loading activity logs...</div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        icon={History}
        title="Activity Logs"
        subtitle="Track all activities and changes made in the system."
      />

      {/* Stats */}
      {stats && (
        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Activities Today</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stats.totalToday}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Creations</p>
            <p className="mt-1 text-2xl font-bold text-green-600">
              {stats.byAction.create || 0}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Updates</p>
            <p className="mt-1 text-2xl font-bold text-blue-600">
              {stats.byAction.update || 0}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Deletions</p>
            <p className="mt-1 text-2xl font-bold text-red-600">
              {stats.byAction.delete || 0}
            </p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="mb-4 flex flex-wrap gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="relative min-w-[220px] flex-1">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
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
          <option value="create">Created</option>
          <option value="update">Updated</option>
          <option value="delete">Deleted</option>
          <option value="login">Logged in</option>
          <option value="logout">Logged out</option>
          <option value="status_change">Status Changed</option>
        </select>
        <select
          value={resourceFilter}
          onChange={(e) => setResourceFilter(e.target.value)}
          className={`${inputClass} !w-auto`}
        >
          <option value="All">All Resources</option>
          <option value="flight">Flights</option>
          <option value="airport">Airports</option>
          <option value="aircraft">Aircraft</option>
          <option value="airline">Airlines</option>
          <option value="route">Routes</option>
          <option value="user">Users</option>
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
            Showing {filtered.length} activities
          </p>
        </div>
        <div className="divide-y divide-slate-100">
          {filtered.map((log) => {
            const Icon = actionIcons[log.action] || History;
            const colorClass =
              actionColors[log.action] || "bg-slate-50 text-slate-600";
            return (
              <div
                key={log._id}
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
                        {log.user?.name || "Unknown User"}{" "}
                        <span className="font-normal text-slate-600">
                          {log.action.replace("_", " ")}
                        </span>{" "}
                        {log.resource}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {log.details}
                      </p>
                    </div>
                    <p className="text-xs text-slate-400">
                      {formatTime(log.createdAt)}
                    </p>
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