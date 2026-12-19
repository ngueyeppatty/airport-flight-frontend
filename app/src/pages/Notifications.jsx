import { useEffect, useState } from "react";
import {
  Bell,
  Check,
  Trash2,
  CheckCheck,
  Info,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import api from "../api";

const typeIcons = {
  info: Info,
  warning: AlertTriangle,
  error: AlertCircle,
  success: CheckCircle2,
};

const typeColors = {
  info: "bg-blue-50 text-blue-600 border-blue-200",
  warning: "bg-orange-50 text-orange-600 border-orange-200",
  error: "bg-red-50 text-red-600 border-red-200",
  success: "bg-green-50 text-green-600 border-green-200",
};

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, unread, read

  useEffect(() => {
    fetchNotifications();
  }, [filter]);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const params = { limit: 50 };
      if (filter === "unread") params.read = "false";
      if (filter === "read") params.read = "true";

      const res = await api.get("/notifications", { params });
      setNotifications(res.data.data);
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      fetchNotifications();
    } catch (error) {
      console.error("Failed to mark as read:", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.patch("/notifications/read-all");
      fetchNotifications();
    } catch (error) {
      console.error("Failed to mark all as read:", error);
    }
  };

  const deleteNotification = async (id) => {
    if (!confirm("Delete this notification?")) return;
    try {
      await api.delete(`/notifications/${id}`);
      fetchNotifications();
    } catch (error) {
      console.error("Failed to delete notification:", error);
    }
  };

  const formatTime = (date) => {
    const now = new Date();
    const notifDate = new Date(date);
    const diffMs = now - notifDate;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return notifDate.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-pulse">Loading notifications...</div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        icon={Bell}
        title="Notifications"
        subtitle="Stay updated with the latest activities and alerts."
        action={
          notifications.length > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <CheckCheck size={18} /> Mark All as Read
            </button>
          )
        }
      />

      {/* Filter Tabs */}
      <div className="mb-4 flex gap-2 rounded-2xl border border-slate-100 bg-white p-2 shadow-sm">
        <button
          onClick={() => setFilter("all")}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition ${
            filter === "all"
              ? "bg-blue-600 text-white"
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("unread")}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition ${
            filter === "unread"
              ? "bg-blue-600 text-white"
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          Unread
        </button>
        <button
          onClick={() => setFilter("read")}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition ${
            filter === "read"
              ? "bg-blue-600 text-white"
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          Read
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map((notif) => {
          const Icon = typeIcons[notif.type] || Info;
          const colorClass = typeColors[notif.type] || typeColors.info;

          return (
            <div
              key={notif._id}
              className={`rounded-2xl border-2 p-5 transition ${
                notif.read ? "border-slate-100 bg-white" : `${colorClass} bg-opacity-50`
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${colorClass}`}
                >
                  <Icon size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {notif.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {notif.message}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        {formatTime(notif.createdAt)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {!notif.read && (
                        <button
                          onClick={() => markAsRead(notif._id)}
                          className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                          title="Mark as read"
                        >
                          <Check size={16} />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notif._id)}
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {notifications.length === 0 && (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white py-16 text-center text-slate-400">
            <Bell size={48} className="mx-auto mb-3 opacity-30" />
            <p>No notifications found</p>
          </div>
        )}
      </div>
    </div>
  );
}