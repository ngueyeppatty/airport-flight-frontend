import { useEffect, useMemo, useState } from "react";
import {
  Plane,
  Building2,
  CheckCircle2,
  PauseCircle,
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
import SlideOver from "../components/SlideOver";
import Field, { inputClass } from "../components/Field";
import api from "../api";

// Backend returns lowercase status; UI shows capitalized
const statusLabel = { active: "Active", inactive: "Inactive" };

const empty = {
  name: "",
  code: "",
  country: "",
  email: "",
  status: "active",
};

export default function Airlines() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  // Fetch airlines from backend on mount
  useEffect(() => {
    fetchAirlines();
  }, []);

  const fetchAirlines = async () => {
    setLoading(true);
    try {
      const params = {};
      if (status !== "All") params.status = status.toLowerCase();
      if (search) params.search = search;

      const res = await api.get("/airlines", { params });
      setList(res.data.data);
    } catch (error) {
      console.error("Failed to fetch airlines:", error);
      alert("Failed to load airlines");
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch when filters change
  useEffect(() => {
    fetchAirlines();
  }, [status, search]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const count = (s) => list.filter((a) => a.status === s).length;

  const save = async () => {
    if (!form.name || !form.code || !form.country || !form.email) {
      return alert("Please fill all required fields");
    }
    setSaving(true);
    try {
      await api.post("/airlines", form);
      await fetchAirlines();
      setForm(empty);
      setOpen(false);
      alert("Airline added successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add airline");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this airline?")) return;
    try {
      await api.delete(`/airlines/${id}`);
      await fetchAirlines();
      alert("Airline deleted");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete airline");
    }
  };

  const reset = () => {
    setSearch("");
    setStatus("All");
  };

  if (loading) return <div className="p-8 text-center">Loading airlines...</div>;

  return (
    <div>
      <PageHeader
        icon={Plane}
        title="Airlines Management"
        subtitle="Manage airline operators across your airport network."
        action={
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={18} /> Add Airline
          </button>
        }
      />

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <StatCard
          icon={Building2}
          label="Total Airlines"
          value={list.length}
          color="blue"
        />
        <StatCard
          icon={CheckCircle2}
          label="Active Airlines"
          value={count("active")}
          color="green"
        />
        <StatCard
          icon={PauseCircle}
          label="Inactive Airlines"
          value={count("inactive")}
          color="purple"
        />
      </div>

      <div className="mb-4 flex flex-wrap gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="relative min-w-[200px] flex-1">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search airline..."
            className={`${inputClass} pl-9`}
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className={`${inputClass} !w-auto`}
        >
          <option value="All">All Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button
          onClick={reset}
          className="flex items-center gap-2 rounded-lg border border-blue-300 px-4 py-2 text-sm font-semibold text-blue-700"
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-blue-50/60">
            <tr>
              {["#", "Airline", "Code", "Country", "Contact", "Status", "Actions"].map(
                (h) => (
                  <th key={h} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {list.map((a, i) => (
              <tr key={a._id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3">{i + 1}</td>
                <td className="px-4 py-3 font-medium">{a.name}</td>
                <td className="px-4 py-3 font-mono">{a.code}</td>
                <td className="px-4 py-3">{a.country}</td>
                <td className="px-4 py-3">{a.email}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={statusLabel[a.status] || a.status} />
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
                      onClick={() => remove(a._id)}
                      className="rounded-lg bg-red-50 p-2 text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-slate-400">
                  No airlines found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <SlideOver
        open={open}
        onClose={() => setOpen(false)}
        icon={Plane}
        title="Add Airline"
        subtitle="Register a new airline in the system."
        onSave={save}
        saveLabel={saving ? "Saving..." : "Save Airline"}
      >
        <Field label="Airline Name" required>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. SkyBridge Airways"
            className={inputClass}
          />
        </Field>
        <Field label="Airline Code" required>
          <input
            name="code"
            value={form.code}
            onChange={handleChange}
            placeholder="e.g. SBA"
            maxLength={3}
            className={`${inputClass} uppercase`}
          />
        </Field>
        <Field label="Country" required>
          <input
            name="country"
            value={form.country}
            onChange={handleChange}
            placeholder="e.g. USA"
            className={inputClass}
          />
        </Field>
        <Field label="Contact Email" required>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="e.g. contact@airline.com"
            className={inputClass}
          />
        </Field>
        <Field label="Status" required>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </Field>
      </SlideOver>
    </div>
  );
}