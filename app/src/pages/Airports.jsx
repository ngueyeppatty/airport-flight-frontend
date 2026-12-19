import ViewModal from "../components/ViewModal";
import { useEffect, useMemo, useState } from "react";
import {
  PlaneTakeoff,
  CheckCircle2,
  AlertCircle,
  Globe,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  Filter,
  RotateCcw,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import SlideOver from "../components/SlideOver";
import Field, { inputClass } from "../components/Field";
import api from "../api";

const emptyForm = {
  name: "",
  code: "",
  city: "",
  country: "",
  terminals: 1,
  status: "active",
};

export default function Airports() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
const [viewData, setViewData] = useState(null);
const [editOpen, setEditOpen] = useState(false);
const [editData, setEditData] = useState(null);

  // Fetch airports from backend
  useEffect(() => {
    fetchAirports();
  }, []);

  const fetchAirports = async () => {
    try {
      const response = await api.get("/airports?all=true");
      setList(response.data.data);
    } catch (error) {
      console.error("Failed to fetch airports:", error);
      alert("Failed to load airports");
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(
    () =>
      list.filter((a) => {
        const text = `${a.name} ${a.code} ${a.city}`.toLowerCase();
        return (
          text.includes(search.toLowerCase()) &&
          (status === "All" || a.status === status.toLowerCase())
        );
      }),
    [list, search, status]
  );

const view = (airport) => {
  setViewData(airport);
  setViewOpen(true);
};

const edit = (airport) => {
  setEditData(airport);
  setForm({
    name: airport.name,
    code: airport.code,
    city: airport.city,
    country: airport.country,
    terminals: airport.terminals,
    status: airport.status,
  });
  setEditOpen(true);
};

const update = async () => {
  if (!form.name || !form.code) {
    return alert("Name and code are required");
  }

  setSaving(true);
  try {
    await api.put(`/airports/${editData._id}`, {
      ...form,
      terminals: Number(form.terminals),
    });
    await fetchAirports();
    setForm(emptyForm);
    setEditOpen(false);
    setEditData(null);
    alert("Airport updated successfully!");
  } catch (error) {
    alert(error.response?.data?.message || "Failed to update airport");
  } finally {
    setSaving(false);
  }
};


  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const save = async () => {
    if (!form.name || !form.code) {
      return alert("Name and code are required");
    }

    setSaving(true);
    try {
      await api.post("/airports", {
        ...form,
        terminals: Number(form.terminals),
      });
      await fetchAirports(); // Refresh list
      setForm(emptyForm);
      setOpen(false);
      alert("Airport created successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create airport");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this airport?")) return;

    try {
      await api.delete(`/airports/${id}`);
      await fetchAirports(); // Refresh list
      alert("Airport deleted successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete airport");
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading airports...</div>;
  }

  return (
    <div>
      <PageHeader
        icon={PlaneTakeoff}
        title="Airports Management"
        subtitle="Manage all airports in the airport network."
        action={
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={18} /> Add Airport
          </button>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard
          icon={PlaneTakeoff}
          label="Total Airports"
          value={list.length}
          color="blue"
        />
        <StatCard
          icon={CheckCircle2}
          label="Active Airports"
          value={list.filter((a) => a.status === "active").length}
          color="green"
        />
        <StatCard
          icon={AlertCircle}
          label="Inactive Airports"
          value={list.filter((a) => a.status === "inactive").length}
          color="red"
        />
        <StatCard
          icon={Globe}
          label="Countries"
          value={[...new Set(list.map((a) => a.country))].length}
          color="purple"
        />
      </div>

      <div className="mb-4 flex flex-wrap gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={16}
            className="absolute left-3 top-3 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search airport..."
            className={`${inputClass} pl-9`}
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className={`${inputClass} !w-auto`}
        >
          <option value="All">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button
          onClick={() => {
            setSearch("");
            setStatus("All");
          }}
          className="flex items-center gap-2 rounded-lg border border-blue-300 px-4 py-2 text-sm font-semibold text-blue-700"
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-blue-50/60 text-slate-700">
            <tr>
              {["#", "Airport Name", "Code", "City", "Country", "Terminals", "Status", "Actions"].map(
                (h) => (
                  <th key={h} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((a, i) => (
              <tr key={a._id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3">{i + 1}</td>
                <td className="px-4 py-3 font-medium">{a.name}</td>
                <td className="px-4 py-3">{a.code}</td>
                <td className="px-4 py-3">{a.city}</td>
                <td className="px-4 py-3">{a.country}</td>
                <td className="px-4 py-3">{a.terminals}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={a.status === "active" ? "Active" : "Inactive"} />
                </td>
               <td className="px-4 py-3">
  <div className="flex gap-2">
    <button
      onClick={() => view(a)}
      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
      title="View"
    >
      <Eye size={16} />
    </button>
    <button
      onClick={() => edit(a)}
      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
      title="Edit"
    >
      <Pencil size={16} />
    </button>
    <button
      onClick={() => remove(a._id)}
      className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
      title="Delete"
    >
      <Trash2 size={16} />
    </button>
  </div>
</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="py-10 text-center text-slate-400">
                  No airports found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <ViewModal
  open={viewOpen}
  onClose={() => setViewOpen(false)}
  title="Airport Details"
>
  {viewData && (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-slate-500">Airport Name</p>
          <p className="font-semibold">{viewData.name}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500">Code</p>
          <p className="font-semibold">{viewData.code}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500">City</p>
          <p className="font-semibold">{viewData.city}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500">Country</p>
          <p className="font-semibold">{viewData.country}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500">Terminals</p>
          <p className="font-semibold">{viewData.terminals}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500">Status</p>
          <StatusBadge status={viewData.status === "active" ? "Active" : "Inactive"} />
        </div>
      </div>
    </div>
  )}
</ViewModal>

     <SlideOver
  open={editOpen}
  onClose={() => {
    setEditOpen(false);
    setEditData(null);
  }}
  icon={PlaneTakeoff}
  title="Edit Airport"
  subtitle="Update airport information."
  onSave={update}
  saveLabel={saving ? "Updating..." : "Update Airport"}
>
  {/* Same fields as Add Airport */}
  <Field label="Airport Name" required>
    <input
      name="name"
      value={form.name}
      onChange={handleChange}
      placeholder="e.g. Douala International Airport"
      className={inputClass}
    />
  </Field>
  <Field label="Airport Code" required>
    <input
      name="code"
      value={form.code}
      onChange={handleChange}
      placeholder="e.g. DLA"
      maxLength={3}
      className={inputClass}
    />
  </Field>
  <Field label="City" required>
    <input
      name="city"
      value={form.city}
      onChange={handleChange}
      placeholder="e.g. Douala"
      className={inputClass}
    />
  </Field>
  <Field label="Country" required>
    <input
      name="country"
      value={form.country}
      onChange={handleChange}
      placeholder="e.g. Cameroon"
      className={inputClass}
    />
  </Field>
  <Field label="Terminals">
    <input
      name="terminals"
      type="number"
      min="1"
      value={form.terminals}
      onChange={handleChange}
      placeholder="e.g. 2"
      className={inputClass}
    />
  </Field>
  <Field label="Status">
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