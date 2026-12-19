import { useMemo, useState } from "react";
import Pagination from "../components/Pagination";
import usePagination from "../hooks/usePagination";
import { Plane, Building2, CheckCircle2, PauseCircle, Plus, Search, Eye, Pencil, Trash2 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import SlideOver from "../components/SlideOver";
import Field, { inputClass } from "../components/Field";
import { airlines as initial } from "../data/mock";

const empty = { name: "", code: "", country: "", email: "", status: "Active" };

export default function Airlines() {
  const [list, setList] = useState(initial);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [country, setCountry] = useState("All");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);

  const countries = [...new Set(list.map((a) => a.country))];
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const filtered = useMemo(
    () =>
      list.filter(
        (a) =>
          `${a.name} ${a.code}`.toLowerCase().includes(search.toLowerCase()) &&
          (status === "All" || a.status === status) &&
          (country === "All" || a.country === country)
      ),
    [list, search, status, country]
  );
  const pg = usePagination(filtered, `${search}|${country}|${status}`);

  const save = () => {
    if (!form.name || !form.code || !form.country || !form.email) return alert("Please fill all required fields");
    setList([...list, { ...form, id: Date.now() }]);
    setForm(empty);
    setOpen(false);
  };

  return (
    <div>
      <PageHeader
        icon={Plane}
        title="Airlines Management"
        subtitle="Manage airline operators across your airport network."
        action={<button onClick={() => setOpen(true)} className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"><Plus size={18} /> Add Airline</button>}
      />

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <StatCard icon={Building2} label="Total Airlines" value={list.length} color="blue" />
        <StatCard icon={CheckCircle2} label="Active Airlines" value={list.filter((a) => a.status === "Active").length} color="green" />
        <StatCard icon={PauseCircle} label="Inactive Airlines" value={list.filter((a) => a.status === "Inactive").length} color="purple" />
      </div>

      <div className="mb-4 flex flex-wrap gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="relative min-w-[200px] flex-1">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search airline..." className={`${inputClass} pl-9`} />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputClass} !w-auto`}>
          <option value="All">All Statuses</option><option>Active</option><option>Inactive</option>
        </select>
        <select value={country} onChange={(e) => setCountry(e.target.value)} className={`${inputClass} !w-auto`}>
          <option value="All">All Countries</option>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-blue-50/60"><tr>{["#", "Airline", "Code", "Country", "Contact", "Status", "Actions"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody>
            {pg.pageItems.map((a, i) => (
              <tr key={a.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3">{pg.startIndex + i + 1}</td>
                <td className="px-4 py-3 font-medium">{a.name}</td>
                <td className="px-4 py-3">{a.code}</td>
                <td className="px-4 py-3">{a.country}</td>
                <td className="px-4 py-3">{a.email}</td>
                <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="rounded-lg bg-blue-50 p-2 text-blue-600"><Eye size={16} /></button>
                    <button className="rounded-lg bg-blue-50 p-2 text-blue-600"><Pencil size={16} /></button>
                    <button onClick={() => confirm("Delete this airline?") && setList(list.filter((x) => x.id !== a.id))} className="rounded-lg bg-red-50 p-2 text-red-600"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination pg={pg} label="airlines" />
      </div>

      <SlideOver open={open} onClose={() => setOpen(false)} icon={Plane} title="Add Airline" subtitle="Register a new airline in the system." onSave={save} saveLabel="Save Airline">
        <Field label="Airline Name" required><input name="name" value={form.name} onChange={handleChange} placeholder="e.g. SkyBridge Airways" className={inputClass} /></Field>
        <Field label="Airline Code" required><input name="code" value={form.code} onChange={handleChange} placeholder="e.g. SBA" maxLength={3} className={inputClass} /></Field>
        <Field label="Country" required><input name="country" value={form.country} onChange={handleChange} placeholder="e.g. USA" className={inputClass} /></Field>
        <Field label="Contact Email" required><input name="email" type="email" value={form.email} onChange={handleChange} placeholder="e.g. contact@airline.com" className={inputClass} /></Field>
        <Field label="Status">
          <div className="grid grid-cols-2 gap-2">
            {["Active", "Inactive"].map((s) => (
              <button type="button" key={s} onClick={() => setForm({ ...form, status: s })} className={`rounded-lg border py-2.5 text-sm font-semibold ${form.status === s ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 text-slate-600"}`}>{s}</button>
            ))}
          </div>
        </Field>
      </SlideOver>
    </div>
  );
}