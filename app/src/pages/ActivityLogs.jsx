import { useEffect, useMemo, useState } from "react";
import { History, Search, RotateCcw, User, Plane, Building2, Settings } from "lucide-react";
import PageHeader from "../components/PageHeader";
import api from "../api";

const categoryIcon = {
  flight: Plane, airport: Building2, user: User, aircraft: Plane, settings: Settings, auth: User,
};

const actionColor = {
  Created: "bg-green-50 text-green-700",
  Updated: "bg-blue-50 text-blue-700",
  Deleted: "bg-red-50 text-red-700",
  "Changed Status": "bg-amber-50 text-amber-700",
  Login: "bg-slate-100 text-slate-700",
};

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [action, setAction] = useState("All");

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const { data } = await api.get("/activity-logs");
        // Handle both { data: [...] } and direct array responses
        setLogs(Array.isArray(data) ? data : data.data || []);
      } catch (err) {
        console.error("Failed to fetch activity logs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const filtered = useMemo(() => {
    return logs.filter((l) => {
      const text = `${l.user} ${l.action} ${l.target}`.toLowerCase();
      return (
        text.includes(search.toLowerCase()) &&
        (category === "All" || l.category === category) &&
        (action === "All" || l.action === action)
      );
    });
  }, [logs, search, category, action]);

  const reset = () => { setSearch(""); setCategory("All"); setAction("All"); };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={History}
        title="Activity Logs"
        subtitle="Track every action performed in the system"
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="relative min-w-[240px] flex-1">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by user, action, target..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm">
          <option value="All">All Categories</option>
          <option value="flight">Flights</option>
          <option value="airport">Airports</option>
          <option value="aircraft">Aircraft</option>
          <option value="user">Users</option>
          <option value="settings">Settings</option>
          <option value="auth">Authentication</option>
        </select>
        <select value={action} onChange={(e) => setAction(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm">
          <option value="All">All Actions</option>
          <option>Created</option>
          <option>Updated</option>
          <option>Deleted</option>
          <option>Changed Status</option>
          <option>Login</option>
        </select>
        <button onClick={reset}
          className="flex items-center gap-2 rounded-lg border border-blue-300 px-4 py-2.5 text-sm font-semibold text-blue-700">
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      {/* Logs table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              {["#", "User", "Action", "Target", "Category", "IP Address", "Time"].map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="py-10 text-center text-slate-400">Loading logs...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={7} className="py-10 text-center text-slate-400">No logs found.</td></tr>
            ) : (
              filtered.map((l, i) => {
                const Icon = categoryIcon[l.category] || History;
                // Format date nicely if it's a real Date object
                const timeStr = l.createdAt ? new Date(l.createdAt).toLocaleString() : (l.time || "N/A");
                return (
                  <tr key={l._id || i} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-slate-900">{l.user}</p>
                        <p className="text-xs text-slate-500">{l.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block rounded-md px-2 py-1 text-xs font-semibold ${actionColor[l.action] || "bg-slate-100"}`}>
                        {l.action}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">{l.target}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        <Icon size={12} /> {l.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">{l.ip || "N/A"}</td>
                    <td className="px-4 py-3 text-slate-500">{timeStr}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
        <div className="border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
          Showing {filtered.length} of {logs.length} entries
        </div>
      </div>
    </div>
  );
}