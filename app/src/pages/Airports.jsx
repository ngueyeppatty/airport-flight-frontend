import { useEffect, useMemo, useState } from "react";
import {
  PlaneTakeoff, CheckCircle2, AlertCircle, Globe, Plus,
  Search, Eye, Pencil, Trash2, Filter, RotateCcw,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import SlideOver from "../components/SlideOver";
import Field, { inputClass } from "../components/Field";
import api from "../api";

const emptyForm = { name: "", iata: "", icao: "", country: "", city: "", status: "Active" };

export default function Airports() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All");
  const [status, setStatus] = useState("All");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    setLoading(true);
    try {
      const params = { limit: 100 };
      if (search) params.search = search;
      if (status !== "All") params.status = status.toLowerCase();
      const { data } = await api.get("/airports", { params });
      setList(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [search, status]);

  const countries = [...new Set(list.map((a) => a.country))];

  const filtered = useMemo(
    () => list.filter((a) => {
      const text = `${a.name} ${a.code || a.iata} ${a.city}`.toLowerCase();
      return text.includes(search.toLowerCase()) &&
        (country === "All" || a.country === country);
    }),
    [list, search, country]
  );

  const reset = () => { setSearch(""); setCountry("All"); setStatus("All"); };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async () => {
    if (!form.name || !form.iata) return alert("Name and IATA code are required");
    try {
      await api.post("/airports", {
        name: form.name,
        code: form.iata,
        city: form.city,
        country: form.country,
        status: form.status.toLowerCase(),
      });
      setForm(emptyForm);
      setOpen(false);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save");
    }
  };

  const remove = async (id, name) => {
    if (!confirm(`Delete "${name}"?`)) return;
    try {
      await api.delete(`/airports/${id}`);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <div>
      <PageHeader
        icon={PlaneTakeoff}
        title="Airports Management"
        subtitle="Manage all airports in the airport network."
        action={
          <button onClick={() => setOpen(true)} className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            <Plus size={18} /> Add Airport
          </button>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon={PlaneTakeoff} label="Total Airports" value={list.length} color="blue" />
        <StatCard icon={CheckCircle2} label="Active Airports" value={list.filter((a) => (a.status || "").toLowerCase() === "active").length} color="green" />
        <StatCard icon={AlertCircle} label="Inactive Airports" value={list.filter((a) => (a.status || "").toLowerCase() === "inactive").length} color="red" />
        <StatCard icon={Globe} label="Countries" value={countries.length} color="purple" />
      </div>

      <div className="mb-4 flex flex-wrap gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="relative min-w-[220px] flex-1">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search airport..." className={`${inputClass} pl-9`} />
        </div>
        <select value={country} onChange={(e) => setCountry(e.target.value)} className={`${inputClass} !w-auto`}>
          <option value="All">All Countries</option>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputClass} !w-auto`}>
          <option value="All">All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <button onClick={reset} className="flex items-center gap-2 rounded-lg border border-blue-300 px-4 py-2 text-sm font-semibold text-blue-700">
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-blue-50/60 text-slate-700">
            <tr>
              {["#", "Airport Name", "IATA", "ICAO", "Country", "City", "Status", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={8} className="py-10 text-center text-slate-400">Loading...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={8} className="py-10 text-center text-slate-400">No airports found.</td></tr>
            ) : (
              filtered.map((a, i) => (
                <tr key={a._id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3 font-medium">{a.name}</td>
                  <td className="px-4 py-3">{a.code || a.iata}</td>
                  <td className="px-4 py-3">—</td>
                  <td className="px-4 py-3">{a.country}</td>
                  <td className="px-4 py-3">{a.city}</td>
                  <td className="px-4 py-3"><StatusBadge status={(a.status || "active") === "active" ? "Active" : "Inactive"} /></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="rounded-lg bg-blue-50 p-2 text-blue-600"><Eye size={16} /></button>
                      <button className="rounded-lg bg-blue-50 p-2 text-blue-600"><Pencil size={16} /></button>
                      <button onClick={() => remove(a._id, a.name)} className="rounded-lg bg-red-50 p-2 text-red-600"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div className="border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
          Showing {filtered.length} of {list.length} airports
        </div>
      </div>

      <SlideOver open={open} onClose={() => setOpen(false)} icon={PlaneTakeoff} title="Add Airport" subtitle="Register a new airport in the network." onSave={save} saveLabel="Save Airport">
        <Field label="Airport Name" required><input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Douala International Airport" className={inputClass} /></Field>
        <Field label="IATA Code" required><input name="iata" value={form.iata} onChange={handleChange} placeholder="e.g. DLA" maxLength={3} className={inputClass} /></Field>
        <Field label="ICAO Code"><input name="icao" value={form.icao} onChange={handleChange} placeholder="e.g. FKKD" maxLength={4} className={inputClass} /></Field>
        <Field label="Country" required><input name="country" value={form.country} onChange={handleChange} placeholder="e.g. Cameroon" className={inputClass} /></Field>
        <Field label="City" required><input name="city" value={form.city} onChange={handleChange} placeholder="e.g. Douala" className={inputClass} /></Field>
        <Field label="Status">
          <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
            <option>Active</option><option>Inactive</option>
          </select>
        </Field>
      </SlideOver>
    </div>
  );
}