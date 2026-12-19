import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plane,
  CheckCircle2,
  Clock,
  XCircle,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  RotateCcw,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { inputClass } from "../components/Field";
import api from "../api";

// Backend status -> UI label
const statusLabel = {
  scheduled: "Scheduled",
  boarding: "Boarding",
  delayed: "Delayed",
  departed: "Departed",
  arrived: "Arrived",
  cancelled: "Cancelled",
};

export default function Flights() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [number, setNumber] = useState("");
  const [status, setStatus] = useState("All");

  // Fetch flights from backend
  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    setLoading(true);
    try {
      const params = { limit: 100 };
      if (status !== "All") params.status = status.toLowerCase();
      if (number) params.search = number;

      const res = await api.get("/flights", { params });
      // Reshape: backend gives route.origin.city, we want "City(CODE)"
      const reshaped = res.data.data.map((f) => ({
        id: f._id,
        number: f.flightNumber,
        airline: f.airline,
        from: `${f.route.origin.city} (${f.route.origin.code})`,
        to: `${f.route.destination.city} (${f.route.destination.code})`,
        departure: new Date(f.departureTime).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        arrival: new Date(f.arrivalTime).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        status: statusLabel[f.status] || f.status,
        rawStatus: f.status,
        _raw: f,
      }));
      setList(reshaped);
    } catch (error) {
      console.error("Failed to fetch flights:", error);
      alert("Failed to load flights");
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(
    () =>
      list.filter(
        (f) =>
          f.number.toLowerCase().includes(number.toLowerCase()) &&
          (status === "All" || f.rawStatus === status.toLowerCase())
      ),
    [list, number, status]
  );

  const count = (s) => list.filter((f) => f.rawStatus === s).length;

  const remove = async (id) => {
    if (!confirm("Delete this flight?")) return;
    try {
      await api.delete(`/flights/${id}`);
      await fetchFlights();
      alert("Flight deleted");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete flight");
    }
  };

  if (loading) return <div className="p-8 text-center">Loading flights...</div>;

  return (
    <div>
      <PageHeader
        icon={Plane}
        title="Flights Management"
        subtitle="View and manage all flights across the airport network."
        action={
          <Link
            to="/flights/new"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={18} /> Add Flight
          </Link>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon={Plane} label="Total Flights" value={list.length} color="blue" />
        <StatCard icon={CheckCircle2} label="Scheduled" value={count("scheduled")} color="green" />
        <StatCard icon={Clock} label="Delayed" value={count("delayed")} color="orange" />
        <StatCard icon={XCircle} label="Cancelled" value={count("cancelled")} color="red" />
      </div>

      <div className="mb-4 flex flex-wrap items-end gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="min-w-[200px] flex-1">
          <p className="mb-1 text-xs font-semibold text-slate-600">Flight Number</p>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-3 text-slate-400" />
            <input
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="e.g. SG101"
              className={`${inputClass} pl-9`}
            />
          </div>
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold text-slate-600">Status</p>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`${inputClass} !w-auto`}
          >
            <option value="All">All Statuses</option>
            <option>Scheduled</option>
            <option>Boarding</option>
            <option>Delayed</option>
            <option>Departed</option>
            <option>Arrived</option>
            <option>Cancelled</option>
          </select>
        </div>
        <button
          onClick={() => {
            setNumber("");
            setStatus("All");
          }}
          className="flex items-center gap-2 rounded-lg border border-blue-300 px-4 py-2.5 text-sm font-semibold text-blue-700"
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              {["#", "Flight Number", "Airline", "From", "To", "Departure", "Arrival", "Status", "Actions"].map(
                (h) => (
                  <th key={h} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((f, i) => (
              <tr key={f.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3">{i + 1}</td>
                <td className="px-4 py-3 font-semibold">{f.number}</td>
                <td className="px-4 py-3">{f.airline}</td>
                <td className="px-4 py-3">{f.from}</td>
                <td className="px-4 py-3">{f.to}</td>
                <td className="px-4 py-3">{f.departure}</td>
                <td className="px-4 py-3">{f.arrival}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={f.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="rounded-lg bg-blue-50 p-2 text-blue-600">
                      <Eye size={16} />
                    </button>
                    <button className="rounded-lg bg-blue-50 p-2 text-blue-600">
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => remove(f.id)}
                      className="rounded-lg bg-red-50 p-2 text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="py-10 text-center text-slate-400">
                  No flights found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}