import { useEffect, useMemo, useState } from "react";
import { Plane, CheckCircle2, Wrench, AlertCircle, Plus, Search, Eye, Pencil, Trash2 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import SlideOver from "../components/SlideOver";
import Field, { inputClass } from "../components/Field";
import api from "../api";

const empty = { registration: "", model: "", capacity: "", status: "Available", description: "" };
const models = ["Airbus A320", "Airbus A321", "Airbus A330", "Airbus A350", "Boeing 737-800", "Boeing 777-300", "Boeing 787-9", "Embraer E190"];

export default function Aircraft() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/aircraft");
      setList(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const count = (s) => list.filter((a) => a.status === s.toLowerCase()).length;

  const filtered = useMemo(
    () => list.filter((a) =>
      `${a.registration} ${a.model}`.toLowerCase().includes(search.toLowerCase()) &&
      (status === "All" || a.status === status.toLowerCase())
    ),
    [list, search, status]
  );

  const save = async () => {
    if (!form.registration || !form.model || !form.capacity) return alert("Please fill all required fields");
    try {
      await api.post("/aircraft", {
        registration: form.registration,
        model: form.model,
        capacity: Number(form.capacity),
        status: form.status === "Available" ? "active" : form.status === "In Service" ? "active" : "maintenance",
      });
      setForm(empty);
      setOpen(false);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save");
    }
  };

  const remove = async (id, reg) => {
    if (!confirm(`Delete ${reg}?`)) return;
    try {
      await api.delete(`/aircraft/${id}`);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <div>
      <PageHeader
        icon={Plane}
        title="Aircraft Management"
        subtitle="Track aircraft details, capacity and operating status."
        action={
          <button onClick={() => setOpen(true)} className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white">
            <Plus size={18} /> Add Aircraft
          </button>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon={Plane} label="Total Aircraft" value={list.length} color="blue" />
        <StatCard icon={CheckCircle2} label="Available" value={count("active")} color="green" />
        <StatCard icon={Wrench} label="In Maintenance" value={count("maintenance")} color="orange" />
        <StatCard icon={AlertCircle} label="Retired" value={count("retired")} color="red" />
      </div>

      <div className="mb-4 flex flex-wrap gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="relative min-w-[200px] flex-1">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search aircraft..." className={`${inputClass} pl-9`} />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputClass} !w-auto`}>
          <option value="All">All Statuses</option>
          <option>Active</option>
          <option>Maintenance</option>
          <option>Retired</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-blue-50/60">
            <tr>{["#", "Registration", "Model", "Capacity", "Status", "Actions"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="py-10 text-center text-slate-400">Loading...</td></tr>
            ) : filtered.map((a, i) => (
              <tr key={a._id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3">{i + 1}</td>
                <td className="px-4 py-3 font-medium">{a.registration}</td>
                <td className="px-4 py-3">{a.model}</td>
                <td className="px-4 py-3">{a.capacity} seats</td>
                <td className="px-4 py-3"><StatusBadge status={a.status === "active" ? "Available" : a.status === "maintenance" ? "Maintenance" : "Inactive"} /></td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="rounded-lg bg-blue-50 p-2 text-blue-600"><Eye size={16} /></button>
                    <button className="rounded-lg bg-blue-50 p-2 text-blue-600"><Pencil size={16} /></button>
                    <button onClick={() => remove(a._id, a.registration)} className="rounded-lg bg-red-50 p-2 text-red-600"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SlideOver open={open} onClose={() => setOpen(false)} icon={Plane} title="Add Aircraft" subtitle="Register a new aircraft in the system." onSave={save} saveLabel="Save Aircraft">
        <Field label="Registration Number" required><input name="registration" value={form.registration} onChange={handleChange} placeholder="e.g. TJ-AAB" className={inputClass} /></Field>
        <Field label="Aircraft Model" required>
          <select name="model" value={form.model} onChange={handleChange} className={inputClass}>
            <option value="">Select model</option>
            {models.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>
        <Field label="Passenger Capacity" required><input name="capacity" type="number" min="1" value={form.capacity} onChange={handleChange} placeholder="e.g. 180" className={inputClass} /></Field>
        <Field label="Status" required>
          <div className="grid grid-cols-3 gap-2">
            {["Available", "In Service", "Maintenance"].map((s) => (
              <button type="button" key={s} onClick={() => setForm({ ...form, status: s })}
                className={`rounded-lg border px-2 py-2 text-xs font-semibold ${form.status === s ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 text-slate-600"}`}>{s}</button>
            ))}
          </div>
        </Field>
      </SlideOver>
    </div>
  );
}