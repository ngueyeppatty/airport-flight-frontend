import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plane, ArrowLeft, Info, Save, RotateCcw, MapPin, Settings2 } from "lucide-react";
import Field, { inputClass } from "../components/Field";
import api from "../api";

export default function AddFlight() {
  const navigate = useNavigate();
  const [airports, setAirports] = useState([]);
  const [aircraft, setAircraft] = useState([]);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    flightNumber: "", airline: "", aircraft: "", origin: "", destination: "",
    departureTime: "", arrivalTime: "", gate: "", terminal: "", price: 0,
  });

  useEffect(() => {
    const load = async () => {
      const [a, c] = await Promise.all([
        api.get("/airports?all=true"),
        api.get("/aircraft"),
      ]);
      setAirports(a.data.data);
      setAircraft(c.data.data);
    };
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.origin === form.destination) return alert("Origin and destination must differ");
    setSaving(true);
    try {
      await api.post("/flights", { ...form, price: Number(form.price) });
      navigate("/flights");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create flight");
    } finally {
      setSaving(false);
    }
  };

  const Section = ({ icon: Icon, title }) => (
    <div className="mb-4 mt-2 flex items-center gap-3">
      <Icon size={20} className="text-blue-600" />
      <h2 className="font-bold text-slate-900">{title}</h2>
      <div className="h-px flex-1 bg-blue-100" />
    </div>
  );

  return (
    <div>
      <Link to="/flights" className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
        <ArrowLeft size={16} /> Back to Flights
      </Link>

      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white"><Plane size={28} /></div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Add Flight</h1>
          <p className="text-sm text-slate-500">Create a new flight</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <Section icon={Plane} title="Flight Information" />
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Flight Number" required>
            <input required name="flightNumber" value={form.flightNumber} onChange={handleChange} placeholder="e.g. SG101" className={inputClass} />
          </Field>
          <Field label="Airline" required>
            <input required name="airline" value={form.airline} onChange={handleChange} placeholder="e.g. Sahel Gate Airways" className={inputClass} />
          </Field>
          <Field label="Aircraft" required>
            <select required name="aircraft" value={form.aircraft} onChange={handleChange} className={inputClass}>
              <option value="">Select Aircraft</option>
              {aircraft.map((a) => <option key={a._id} value={a._id}>{a.registration} - {a.model}</option>)}
            </select>
          </Field>
        </div>

        <div className="mt-6"><Section icon={MapPin} title="Route & Schedule" /></div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Field label="Origin Airport" required>
            <select required name="origin" value={form.origin} onChange={handleChange} className={inputClass}>
              <option value="">Select</option>
              {airports.map((a) => <option key={a._id} value={a._id}>{a.city} ({a.code})</option>)}
            </select>
          </Field>
          <Field label="Destination Airport" required>
            <select required name="destination" value={form.destination} onChange={handleChange} className={inputClass}>
              <option value="">Select</option>
              {airports.map((a) => <option key={a._id} value={a._id}>{a.city} ({a.code})</option>)}
            </select>
          </Field>
          <Field label="Departure" required>
            <input required type="datetime-local" name="departureTime" value={form.departureTime} onChange={handleChange} className={inputClass} />
          </Field>
          <Field label="Arrival" required>
            <input required type="datetime-local" name="arrivalTime" value={form.arrivalTime} onChange={handleChange} className={inputClass} />
          </Field>
          <Field label="Gate" required>
            <input required name="gate" value={form.gate} onChange={handleChange} placeholder="e.g. A1" className={inputClass} />
          </Field>
          <Field label="Terminal">
            <input name="terminal" value={form.terminal} onChange={handleChange} placeholder="e.g. T1" className={inputClass} />
          </Field>
          <Field label="Price">
            <input type="number" name="price" value={form.price} onChange={handleChange} className={inputClass} />
          </Field>
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-700">
          <Info size={18} /> The system will check for conflicts (aircraft availability, gate clashes, etc.)
        </div>

        <div className="mt-4 flex justify-end gap-3">
          <button type="button" onClick={() => setForm({ ...form, flightNumber: "", airline: "", gate: "", terminal: "" })} className="flex items-center gap-2 rounded-lg border border-blue-300 px-5 py-2.5 text-sm font-semibold text-blue-700">
            <RotateCcw size={16} /> Reset
          </button>
          <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
            <Save size={16} /> {saving ? "Saving..." : "Save Flight"}
          </button>
        </div>
      </form>
    </div>
  );
}