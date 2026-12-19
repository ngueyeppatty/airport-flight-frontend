import { Link } from "react-router-dom";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import {
  PlaneTakeoff, Plane, CheckCircle2, Clock, XCircle, Users, Plus, BarChart3, History, ArrowRight,
} from "lucide-react";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { activityOverview, flightsByAirport, recentActivities, flights } from "../data/mock";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Welcome back, {user?.name}!</h1>
          <p className="text-slate-500">Here's an overview of the airport network today.</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm">{today}</div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <StatCard icon={PlaneTakeoff} label="Total Airports" value="6" color="blue" />
        <StatCard icon={Plane} label="Total Flights" value="248" color="purple" />
        <StatCard icon={CheckCircle2} label="Active Flights" value="220" color="green" />
        <StatCard icon={Clock} label="Delayed Flights" value="12" color="orange" />
        <StatCard icon={XCircle} label="Cancelled Flights" value="6" color="red" />
        <StatCard icon={Users} label="Registered Users" value="1,240" color="blue" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="mb-4 font-bold text-slate-900">Flight Activity Overview</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={activityOverview}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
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
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} /> {s.name}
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
            <Link to="/activity-logs" className="flex items-center gap-1 text-sm font-medium text-blue-600">View All <ArrowRight size={14} /></Link>
          </div>
          <ul className="divide-y divide-slate-100">
            {recentActivities.map((a) => (
              <li key={a.text} className="flex items-center justify-between py-2.5 text-sm">
                <span>{a.text}</span>
                <span className="text-xs text-slate-400">{a.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Upcoming Departures</h2>
            <Link to="/flights" className="flex items-center gap-1 text-sm font-medium text-blue-600">View All <ArrowRight size={14} /></Link>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr><th className="p-2">Flight #</th><th className="p-2">Airline</th><th className="p-2">Destination</th><th className="p-2">Time</th><th className="p-2">Status</th></tr>
            </thead>
            <tbody>
              {flights.slice(0, 4).map((f) => (
                <tr key={f.id} className="border-t border-slate-100">
                  <td className="p-2 font-medium">{f.number}</td>
                  <td className="p-2">{f.airline}</td>
                  <td className="p-2">{f.to}</td>
                  <td className="p-2">{f.departure}</td>
                  <td className="p-2"><StatusBadge status={f.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/reports" className="flex items-center gap-2 rounded-xl border border-blue-300 px-5 py-3 text-sm font-semibold text-blue-700"><BarChart3 size={16} /> View Reports</Link>
      </div>
    </div>
  );
}