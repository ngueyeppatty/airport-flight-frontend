import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Plane,
  ArrowLeft,
  Info,
  Save,
  RotateCcw,
  MapPin,
  Settings2,
} from "lucide-react";
import Field, { inputClass } from "../components/Field";
import api from "../api";

const empty = {
  flightNumber: "",
  airline: "",
  aircraft: "",
  origin: "",
  destination: "",
  depDate: "",
  depTime: "",
  arrDate: "",
  arrTime: "",
  status: "scheduled",
  terminal: "",
  gate: "",
  price: "",
};

export default function AddFlight() {
  const [form, setForm] = useState(empty);
  const [airports, setAirports] = useState([]);
  const [aircraftList, setAircraftList] = useState([]);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  // Load airports and aircraft for the dropdowns
  useEffect(() => {
    (async () => {
      try {
        const [apRes, acRes] = await Promise.all([
          api.get("/airports?all=true"),
          api.get("/aircraft"),
        ]);
        setAirports(apRes.data.data);
        setAircraftList(acRes.data.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load dropdowns");
      }
    })();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.origin === form.destination) {
      return alert("Departure and arrival airports must be different");
    }

    setSaving(true);
    try {
      // Build ISO datetime strings
      const departureTime = `${form.depDate}T${form.depTime || "00:00"}:00.000Z`;
      const arrivalTime = form.arrDate
        ? `${form.arrDate}T${form.arrTime || "00:00"}:00.000Z`
        : departureTime;

      await api.post("/flights", {
        flightNumber: form.flightNumber,
        airline: form.airline,
        origin: form.origin,
        destination: form.destination,
        aircraft: form.aircraft,
        gate: form.gate || "A1",
        terminal: form.terminal,
        price: Number(form.price) || 0,
        departureTime,
        arrivalTime,
      });
      navigate("/flights");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create flight");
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
      <Link
        to="/flights"
        className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
      >
        <ArrowLeft size={16} /> Back to Flights
      </Link>

      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
          <Plane size={28} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Add Flight</h1>
          <p className="text-sm text-slate-500">Create a new flight in the network</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <Section icon={Plane} title="Flight Information" />
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Flight Number" required>
            <input
              required
              name="flightNumber"
              value={form.flightNumber}
              onChange={handleChange}
              placeholder="e.g. SG101"
              className={inputClass}
            />
          </Field>
         <Field label="Airline" required>
  <select required name="airline" value={form.airline} onChange={handleChange} className={inputClass}>
    <option value="">Select Airline</option>
    {airlines.map((a) => (
      <option key={a._id} value={a.name}>
        {a.name} ({a.code})
      </option>
    ))}
  </select>
</Field>
          <Field label="Aircraft" required>
            <select
              required
              name="aircraft"
              value={form.aircraft}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select Aircraft</option>
              {aircraftList
                .filter((a) => a.status === "active")
                .map((a) => (
                  <option key={a._id} value={a._id}>
                    {a.registration} - {a.model}
                  </option>
                ))}
            </select>
          </Field>
        </div>

        <div className="mt-6">
          <Section icon={MapPin} title="Route & Schedule" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Field label="Departure Airport" required>
            <select
              required
              name="origin"
              value={form.origin}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select Departure Airport</option>
              {airports.map((a) => (
                <option key={a._id} value={a._id}>
                  {a.city} ({a.code})
                </option>
              ))}
            </select>
          </Field>
          <Field label="Arrival Airport" required>
            <select
              required
              name="destination"
              value={form.destination}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select Arrival Airport</option>
              {airports.map((a) => (
                <option key={a._id} value={a._id}>
                  {a.city} ({a.code})
                </option>
              ))}
            </select>
          </Field>
          <Field label="Departure Date" required>
            <input
              required
              type="date"
              name="depDate"
              value={form.depDate}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>
          <Field label="Departure Time" required>
            <input
              required
              type="time"
              name="depTime"
              value={form.depTime}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>
          <Field label="Arrival Date">
            <input
              type="date"
              name="arrDate"
              value={form.arrDate}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>
          <Field label="Arrival Time">
            <input
              type="time"
              name="arrTime"
              value={form.arrTime}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>
          <Field label="Terminal">
            <input
              name="terminal"
              value={form.terminal}
              onChange={handleChange}
              placeholder="e.g. T1"
              className={inputClass}
            />
          </Field>
          <Field label="Gate" required>
            <input
              required
              name="gate"
              value={form.gate}
              onChange={handleChange}
              placeholder="e.g. A1"
              className={inputClass}
            />
          </Field>
        </div>

        <div className="mt-6">
          <Section icon={Settings2} title="Additional Details" />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Price">
            <input
              name="price"
              type="number"
              min="0"
              value={form.price}
              onChange={handleChange}
              placeholder="e.g. 520"
              className={inputClass}
            />
          </Field>
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-700">
          <Info size={18} />
          The backend will automatically check for conflicts (aircraft availability, gate overlap, etc.)
        </div>

        <div className="mt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setForm(empty)}
            className="flex items-center gap-2 rounded-lg border border-blue-300 px-5 py-2.5 text-sm font-semibold text-blue-700"
          >
            <RotateCcw size={16} /> Reset
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <Save size={16} /> {saving ? "Saving..." : "Save Flight"}
          </button>
        </div>
      </form>
    </div>
  );
}