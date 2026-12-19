import { useEffect, useMemo, useState } from "react";
import {
  Plane,
  CheckCircle2,
  Wrench,
  AlertCircle,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import SlideOver from "../components/SlideOver";
import Field, { inputClass } from "../components/Field";
import api from "../api";

const statusLabel = {
  active: "Available",
  maintenance: "Maintenance",
  retired: "Retired",
};

const empty = {
  registration: "",
  model: "",
  capacity: "",
  status: "active",
};

const models = [
  "Airbus A320",
  "Airbus A321",
  "Airbus A330",
  "Airbus A350",
  "Boeing 737-800",
  "Boeing 777-300",
  "Boeing 787-9",
  "Embraer E190",
];

export default function Aircraft() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchAircraft();
  }, []);

  const fetchAircraft = async () => {
    setLoading(true);
    try {
      const res = await api.get("/aircraft");
      setList(res.data.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load aircraft");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const count = (s) => list.filter((a) => a.status === s).length;

  const filtered = useMemo(
    () =>
      list.filter(
        (a) =>
          `${a.registration} ${a.model}`
            .toLowerCase()
            .includes(search.toLowerCase()) &&
          (status === "All" || a.status === status)
      ),
    [list, search, status]
  );

  const save = async () => {
    if (!form.registration || !form.model || !form.capacity) {
      return alert("Please fill all required fields");
    }
    setSaving(true);
    try {
      await api.post("/aircraft", {
        ...form,
        capacity: Number(form.capacity),
      });
      await fetchAircraft();
      setForm(empty);
      setOpen(false);
      alert("Aircraft added successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add aircraft");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this aircraft?")) return;
    try {
      await api.delete(`/aircraft/${id}`);
      await fetchAircraft();
      alert("Aircraft deleted");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete aircraft");
    }
  };

  if (loading) return <div className="p-8 text-center">Loading aircraft...</div>;

  return (
    <div>
      <PageHeader
        icon={Plane}
        title="Aircraft Management"
        subtitle="Track aircraft details, capacity and operating status."
        action={
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
          >
            <Plus size={18} /> Add Aircraft
          </button>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon={Plane} label="Total Aircraft" value={list.length} color="blue" />
        <StatCard icon={CheckCircle2} label="Active" value={count("active")} color="green" />
        <StatCard icon={Wrench} label="Maintenance" value={count("maintenance")} color="orange" />
        <StatCard icon={AlertCircle} label="Retired" value={count("retired")} color="red" />
      </div>

      <div className="mb-4 flex flex-wrap gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="relative min-w-[200px] flex-1">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search aircraft..."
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
          <option value="maintenance">Maintenance</option>
          <option value="retired">Retired</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-blue-50/60">
            <tr>
              {["#", "Registration", "Model", "Capacity", "Status", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((a, i) => (
              <tr key={a._id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3">{i + 1}</td>
                <td className="px-4 py-3 font-medium">{a.registration}</td>
                <td className="px-4 py-3">{a.model}</td>
                <td className="px-4 py-3">{a.capacity} seats</td>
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
          </tbody>
        </table>
      </div>

      <SlideOver
        open={open}
        onClose={() => setOpen(false)}
        icon={Plane}
        title="Add Aircraft"
        subtitle="Register a new aircraft in the system."
        onSave={save}
        saveLabel={saving ? "Saving..." : "Save Aircraft"}
      >
        <Field label="Registration Number" required>
          <input
            name="registration"
            value={form.registration}
            onChange={handleChange}
            placeholder="e.g. TJ-ABC"
            className={inputClass}
          />
        </Field>
        <Field label="Aircraft Model" required>
          <select
            name="model"
            value={form.model}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select model</option>
            {models.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </Field>
        <Field label="Passenger Capacity" required>
          <input
            name="capacity"
            type="number"
            min="1"
            value={form.capacity}
            onChange={handleChange}
            placeholder="e.g. 180"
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
            <option value="maintenance">Maintenance</option>
            <option value="retired">Retired</option>
          </select>
        </Field>
      </SlideOver>
    </div>
  );
}