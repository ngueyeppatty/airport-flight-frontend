import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  PlaneTakeoff,
  Plane,
  CheckCircle2,
  Clock,
  XCircle,
  Plus,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";
import api from "../api";

export default function AirportAdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalFlights: 0,
    scheduled: 0,
    delayed: 0,
    cancelled: 0,
  });
  const [recentFlights, setRecentFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Get flights for this airport
      const flightsRes = await api.get("/flights?limit=10");
      const flights = flightsRes.data.data;

      setStats({
        totalFlights: flightsRes.data.total,
        scheduled: flights.filter((f) => f.status === "scheduled").length,
        delayed: flights.filter((f) => f.status === "delayed").length,
        cancelled: flights.filter((f) => f.status === "cancelled").length,
      });

      setRecentFlights(
        flights.slice(0, 5).map((f) => ({
          id: f._id,
          number: f.flightNumber,
          airline: f.airline,
          from: `${f.route.origin.city} (${f.route.origin.code})`,
          to: `${f.route.destination.city} (${f.route.destination.code})`,
          departure: new Date(f.departureTime).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          status: f.status,
        }))
      );
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-pulse">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-slate-500">
            Managing {user?.airport?.name || "your airport"}
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard
          icon={Plane}
          label="Total Flights"
          value={stats.totalFlights}
          color="blue"
        />
        <StatCard
          icon={CheckCircle2}
          label="Scheduled"
          value={stats.scheduled}
          color="green"
        />
        <StatCard
          icon={Clock}
          label="Delayed"
          value={stats.delayed}
          color="orange"
        />
        <StatCard
          icon={XCircle}
          label="Cancelled"
          value={stats.cancelled}
          color="red"
        />
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">Recent Flights</h2>
          <Link
            to="/flights"
            className="flex items-center gap-1 text-sm font-medium text-blue-600"
          >
            View All <ArrowRight size={14} />
          </Link>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="p-2">Flight #</th>
              <th className="p-2">Airline</th>
              <th className="p-2">Route</th>
              <th className="p-2">Departure</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentFlights.map((f) => (
              <tr key={f.id} className="border-t border-slate-100">
                <td className="p-2 font-medium">{f.number}</td>
                <td className="p-2">{f.airline}</td>
                <td className="p-2">
                  {f.from} → {f.to}
                </td>
                <td className="p-2">{f.departure}</td>
                <td className="p-2">
                  <StatusBadge status={f.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/flights/new"
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
        >
          <Plus size={16} /> Add Flight
        </Link>
        <Link
          to="/reports"
          className="flex items-center gap-2 rounded-xl border border-blue-300 px-5 py-3 text-sm font-semibold text-blue-700"
        >
          <BarChart3 size={16} /> View Reports
        </Link>
      </div>
    </div>
  );
}