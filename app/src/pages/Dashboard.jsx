import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import {
  PlaneTakeoff, Plane, CheckCircle2, Clock, XCircle, Users,
  Plus, BarChart3, ArrowRight,
} from "lucide-react";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { activityOverview, flightsByAirport, recentActivities } from "../data/mock";
import { useAuth } from "../context/AuthContext";
import api from "../api";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    airports: 0, flights: 0, active: 0, delayed: 0, cancelled: 0, users: 1240,
  });
  const [upcoming, setUpcoming] = useState([]);
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const load = async () => {
      try {
        const [airports, flights, delayed, cancelled, upcomingRes] = await Promise.all([
          api.get("/airports"),
          api.get(`/flights?date=${today}&limit=1`),
          api.get(`/flights?status=delayed&date=${today}`),
          api.get(`/flights?status=cancelled&date=${today}`),
          api.get(`/flights?date=${today}`),
        ]);
        setStats({
          airports: airports.data.total,
          flights: flights.data.total,
          active: flights.data.total - delayed.data.total - cancelled.data.total,
          delayed: delayed.data.total,
          cancelled: cancelled.data.total,
        
        });
        setUpcoming(upcomingRes.data.data);
      } catch (err) {
        console.error("Dashboard load error:", err);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Welcome back, {user?.name}!</h1>
          <p className="text-slate-500">Here's an overview of the airport network today.</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm">
          {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <StatCard icon={PlaneTakeoff} label="Total Airports" value={stats.airports} color="blue" />
        <StatCard icon={Plane} label="Total Flights" value={stats.flights} color="purple" />
        <StatCard icon={CheckCircle2} label="Active Flights" value={stats.active} color="green" />
        <StatCard icon={Clock} label="Delayed" value={stats.delayed} color="orange" />
        <StatCard icon={XCircle} label="Cancelled" value={stats.cancelled} color="red" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="mb-4 font-bold text-slate-900">Flight Activity Overview</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={activityOverview}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" /><YAxis /><Tooltip /><Legend />
                <Line type="monotone" dataKey="departures" stroke="#2563eb" strokeWidth={2} />
                <Line type="monotone" dataKey="arrivals" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-bold text-slate-900">Flights by Airport</h2>
          <div className="h-44">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={flightsByAirport} dataKey="value" innerRadius={45} outerRadius={75}>
                  {flightsByAirport.map((s) => <Cell key={s.name} fill={s.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 space-y-1 text-sm">
            {flightsByAirport.map((s) => (
              <li key={s.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="font-semibold">{s.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Recent Activities</h2>
            <Link to="/activity-logs" className="flex items-center gap-1 text-sm font-medium text-blue-600">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <ul className="divide-y divide-slate-100">
            {recentActivities.map((a, i) => (
              <li key={i} className="flex items-center justify-between py-2.5 text-sm">
                <span>{a.text}</span>
                <span className="text-xs text-slate-400">{a.time}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Upcoming Departures</h2>
            <Link to="/flights" className="flex items-center gap-1 text-sm font-medium text-blue-600">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="p-2">Flight #</th><th className="p-2">Airline</th>
                <th className="p-2">Destination</th><th className="p-2">Time</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {upcoming.slice(0, 4).map((f) => (
                <tr key={f._id} className="border-t border-slate-100">
                  <td className="p-2 font-medium">{f.flightNumber}</td>
                  <td className="p-2">{f.airline}</td>
                  <td className="p-2">{f.route?.destination?.code || "—"}</td>
                  <td className="p-2">{new Date(f.departureTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                  <td className="p-2"><StatusBadge status={f.status.charAt(0).toUpperCase() + f.status.slice(1)} /></td>
                </tr>
              ))}
              {upcoming.length === 0 && (
                <tr><td colSpan={5} className="p-4 text-center text-slate-400">No flights today</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/airports" className="flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white"><Plus size={16} /> Add Airport</Link>
        <Link to="/flights/new" className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"><Plus size={16} /> Add Flight</Link>
        <Link to="/reports" className="flex items-center gap-2 rounded-xl border border-blue-300 px-5 py-3 text-sm font-semibold text-blue-700"><BarChart3 size={16} /> View Reports</Link>
      </div>
    </div>
  );
}