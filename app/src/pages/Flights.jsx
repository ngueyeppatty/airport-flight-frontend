import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plane, CheckCircle2, Clock, XCircle, Plus, Search, Eye, Pencil, Trash2, RotateCcw } from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { inputClass } from "../components/Field";
import api from "../api";

export default function Flights() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [number, setNumber] = useState("");
  const [status, setStatus] = useState("All");

  const load = async () => {
    setLoading(true);
    try {
      const params = { limit: 100 };
      if (number) params.search = number;
      if (status !== "All") params.status = status.toLowerCase();
      const { data } = await api.get("/flights", { params });
      setList(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [number, status]);

  const count = (s) => list.filter((f) => f.status === s.toLowerCase()).length;

  const remove = async (id, num) => {
    if (!confirm(`Delete flight ${num}?`)) return;
    try {
      await api.delete(`/flights/${id}`);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <div>
      <PageHeader
        icon={Plane}
        title="Flights Management"
        subtitle="View and manage all flights across the airport network."
        action={
          <Link to="/flights/new" className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            <Plus size={18} /> Add Flight
          </Link>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon={Plane} label="Total Flights" value={list.length} color="blue" />
        <StatCard icon={CheckCircle2} label="On Time" value={count("on time") + count("scheduled")} color="green" />
        <StatCard icon={Clock} label="Delayed" value={count("delayed")} color="orange" />
        <StatCard icon={XCircle} label="Cancelled" value={count("cancelled")} color="red" />
      </div>

      <div className="mb-4 flex flex-wrap items-end gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="min-w-[200px] flex-1">
          <p className="mb-1 text-xs font-semibold text-slate-600">Flight Number</p>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-3 text-slate-400" />
            <input value={number} onChange={(e) => setNumber(e.target.value)} placeholder="e.g. SV101" className={`${inputClass} pl-9`} />
          </div>
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold text-slate-600">Status</p>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputClass} !w-auto`}>
            <option value="All">All Statuses</option>
            {["On Time", "Delayed", "Scheduled", "Boarding", "Cancelled"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <button onClick={() => { setNumber(""); setStatus("All"); }} className="flex items-center gap-2 rounded-lg border border-blue-300 px-4 py-2.5 text-sm font-semibold text-blue-700">
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>{["#", "Flight Number", "Airline", "From", "To", "Departure", "Arrival", "Status", "Actions"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={9} className="py-10 text-center text-slate-400">Loading...</td></tr>
            ) : list.length === 0 ? (
              <tr><td colSpan={9} className="py-10 text-center text-slate-400">No flights found.</td></tr>
            ) : (
              list.map((f, i) => (
                <tr key={f._id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3 font-semibold">{f.flightNumber}</td>
                  <td className="px-4 py-3">{f.airline}</td>
                  <td className="px-4 py-3">{f.route?.origin?.code || "—"}</td>
                  <td className="px-4 py-3">{f.route?.destination?.code || "—"}</td>
                  <td className="px-4 py-3">{new Date(f.departureTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                  <td className="px-4 py-3">{new Date(f.arrivalTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                  <td className="px-4 py-3"><StatusBadge status={f.status === "on time" ? "On Time" : f.status.charAt(0).toUpperCase() + f.status.slice(1)} /></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="rounded-lg bg-blue-50 p-2 text-blue-600"><Eye size={16} /></button>
                      <button className="rounded-lg bg-blue-50 p-2 text-blue-600"><Pencil size={16} /></button>
                      <button onClick={() => remove(f._id, f.flightNumber)} className="rounded-lg bg-red-50 p-2 text-red-600"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div className="border-t border-slate-100 px-4 py-3 text-sm text-slate-500">Showing {list.length} flights</div>
      </div>
    </div>
  );
}