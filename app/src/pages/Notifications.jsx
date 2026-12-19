import { useEffect, useState } from "react";
import { Bell, Check, Trash2, Plane, AlertCircle, User, Settings, Info } from "lucide-react";
import PageHeader from "../components/PageHeader";
import api from "../api";

const typeIcon = {
  flight: Plane,
  system: Settings,
  user: User,
  airport: Info,
};

const typeColor = {
  flight: "bg-blue-50 text-blue-600",
  system: "bg-purple-50 text-purple-600",
  user: "bg-green-50 text-green-600",
  airport: "bg-orange-50 text-orange-600",
};

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const { data } = await api.get("/notifications");
        setNotifications(Array.isArray(data) ? data : data.data || []);
      } catch (err) {
        console.error("Failed to fetch notifications:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const filtered = filter === "all" ? notifications : notifications.filter((n) => n.type === filter);

  const markAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, read: true } : n)));
    } catch (err) {
      console.error("Failed to mark as read:", err);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.patch("/notifications/read-all");
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (err) {
      console.error("Failed to mark all as read:", err);
    }
  };

  const deleteNotification = async (id) => {
    if (!confirm("Delete this notification?")) return;
    try {
      await api.delete(`/notifications/${id}`);
      setNotifications((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      console.error("Failed to delete notification:", err);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Bell}
        title="Notifications"
        subtitle="Stay updated with the latest activities"
        action={
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 rounded-lg border border-blue-300 px-4 py-2 text-sm font-semibold text-blue-700 disabled:opacity-50"
          >
            <Check size={16} /> Mark all as read
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <Bell size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{notifications.length}</p>
              <p className="text-sm text-slate-500">Total</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{unreadCount}</p>
              <p className="text-sm text-slate-500">Unread</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
              <Plane size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{notifications.filter((n) => n.type === "flight").length}</p>
              <p className="text-sm text-slate-500">Flight Updates</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-50 text-purple-600">
              <Settings size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{notifications.filter((n) => n.type === "system").length}</p>
              <p className="text-sm text-slate-500">System</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        {["all", "flight", "system", "user", "airport"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${
              filter === f ? "bg-blue-600 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
            }`}
          >
            {f} {f === "all" && `(${notifications.length})`}
          </button>
        ))}
      </div>

      {/* Notifications list */}
      <div className="space-y-3">
        {loading ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center text-slate-400">
            Loading notifications...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center">
            <Bell size={48} className="mx-auto mb-3 text-slate-300" />
            <p className="text-lg font-semibold text-slate-600">No notifications</p>
            <p className="text-sm text-slate-400">You're all caught up!</p>
          </div>
        ) : (
          filtered.map((n) => {
            const Icon = typeIcon[n.type] || Bell;
            const timeStr = n.createdAt ? new Date(n.createdAt).toLocaleString() : (n.time || "Recently");
            return (
              <div
                key={n._id}
                className={`rounded-2xl border bg-white p-5 shadow-sm transition ${
                  n.read ? "border-slate-100" : "border-blue-200 bg-blue-50/30"
                }`}
              >
                <div className="flex gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${typeColor[n.type]}`}>
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="mb-1 flex items-start justify-between gap-3">
                      <div>
                        <h3 className={`font-semibold ${n.read ? "text-slate-700" : "text-slate-900"}`}>
                          {n.title}
                          {!n.read && <span className="ml-2 inline-block h-2 w-2 rounded-full bg-blue-600" />}
                        </h3>
                        <p className="text-sm text-slate-600">{n.message}</p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        {!n.read && (
                          <button
                            onClick={() => markAsRead(n._id)}
                            className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                            title="Mark as read"
                          >
                            <Check size={16} />
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(n._id)}
                          className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400">{timeStr}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}