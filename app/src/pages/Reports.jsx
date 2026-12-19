import { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  Plane,
  DollarSign,
  Users,
  Calendar,
  Download,
  Filter,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import Field, { inputClass } from "../components/Field";

// Mock data for reports (later replace with API calls)
const monthlyFlights = [
  { month: "Jan", flights: 1240, passengers: 98500 },
  { month: "Feb", flights: 1180, passengers: 94200 },
  { month: "Mar", flights: 1350, passengers: 107800 },
  { month: "Apr", flights: 1420, passengers: 113400 },
  { month: "May", flights: 1580, passengers: 126200 },
  { month: "Jun", flights: 1690, passengers: 135000 },
];

const flightsByStatus = [
  { name: "On Time", value: 68, color: "#10b981" },
  { name: "Delayed", value: 18, color: "#f59e0b" },
  { name: "Cancelled", value: 8, color: "#ef4444" },
  { name: "Scheduled", value: 14, color: "#3b82f6" },
];

const topAirlines = [
  { name: "SkyVista Air", flights: 342, revenue: 2850000 },
  { name: "Air France", flights: 289, revenue: 2410000 },
  { name: "Emirates", flights: 256, revenue: 2130000 },
  { name: "Lufthansa", flights: 198, revenue: 1650000 },
  { name: "Turkish Airlines", flights: 176, revenue: 1470000 },
];

export default function Reports() {
  const [dateRange, setDateRange] = useState("last-30");
  const [reportType, setReportType] = useState("flights");

  return (
    <div>
      <PageHeader
        icon={BarChart3}
        title="Reports & Analytics"
        subtitle="Comprehensive insights into airport operations and performance."
        action={
          <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            <Download size={18} /> Export Report
          </button>
        }
      />

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="min-w-[200px]">
          <p className="mb-1 text-xs font-semibold text-slate-600">
            Report Type
          </p>
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className={inputClass}
          >
            <option value="flights">Flight Statistics</option>
            <option value="revenue">Revenue Report</option>
            <option value="passengers">Passenger Report</option>
          </select>
        </div>
        <div className="min-w-[200px]">
          <p className="mb-1 text-xs font-semibold text-slate-600">
            Date Range
          </p>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className={inputClass}
          >
            <option value="last-7">Last 7 Days</option>
            <option value="last-30">Last 30 Days</option>
            <option value="last-90">Last 90 Days</option>
            <option value="this-year">This Year</option>
          </select>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
          <Filter size={16} /> Apply Filters
        </button>
      </div>

      {/* Stats Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard
          icon={Plane}
          label="Total Flights"
          value="8,460"
          color="blue"
        />
        <StatCard
          icon={Users}
          label="Total Passengers"
          value="675,500"
          color="green"
        />
        <StatCard
          icon={DollarSign}
          label="Total Revenue"
          value="$42.5M"
          color="purple"
        />
        <StatCard
          icon={TrendingUp}
          label="On-Time Rate"
          value="87%"
          color="orange"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Trend */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-bold text-slate-900">
            Monthly Flight Trends
          </h2>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={monthlyFlights}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="flights"
                  stroke="#2563eb"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="passengers"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Flight Status Distribution */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-bold text-slate-900">
            Flight Status Distribution
          </h2>
          <div className="h-44">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={flightsByStatus}
                  dataKey="value"
                  innerRadius={45}
                  outerRadius={75}
                >
                  {flightsByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 space-y-1 text-sm">
            {flightsByStatus.map((s) => (
              <li key={s.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: s.color }}
                  />
                  {s.name}
                </span>
                <span className="font-semibold">{s.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Top Airlines Table */}
      <div className="mt-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-bold text-slate-900">Top Airlines Performance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">#</th>
                <th className="px-4 py-3 font-semibold">Airline</th>
                <th className="px-4 py-3 font-semibold">Total Flights</th>
                <th className="px-4 py-3 font-semibold">Revenue</th>
                <th className="px-4 py-3 font-semibold">Avg per Flight</th>
              </tr>
            </thead>
            <tbody>
              {topAirlines.map((airline, i) => (
                <tr key={airline.name} className="border-t border-slate-100">
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3 font-medium">{airline.name}</td>
                  <td className="px-4 py-3">{airline.flights}</td>
                  <td className="px-4 py-3">
                    ${airline.revenue.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    $
                    {Math.round(
                      airline.revenue / airline.flights
                    ).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}