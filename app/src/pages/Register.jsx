import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import AuthLayout, { authInput } from "../components/AuthLayout";

export default function Register() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  // One function for all inputs: uses the input's "name" to know which field to update
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register data:", form); // later: send to backend
    alert("Account created! Please sign in.");
    navigate("/login");
  };

  return (
    <AuthLayout>
      <h1 className="text-center text-3xl font-extrabold text-white">
        Create <span className="text-blue-400">account</span>
      </h1>
      <p className="mb-6 mt-1 text-center text-sm text-slate-400">Join thousands of users today — it's free</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-400">First name</label>
            <div className="relative">
              <User size={18} className="absolute left-4 top-3.5 text-slate-400" />
              <input name="firstName" required value={form.firstName} onChange={handleChange} placeholder="John" className={authInput} />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-400">Last name</label>
            <div className="relative">
              <User size={18} className="absolute left-4 top-3.5 text-slate-400" />
              <input name="lastName" required value={form.lastName} onChange={handleChange} placeholder="Doe" className={authInput} />
            </div>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-400">Email address</label>
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-3.5 text-slate-400" />
            <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" className={authInput} />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-400">Password</label>
          <div className="relative">
            <Lock size={18} className="absolute left-4 top-3.5 text-slate-400" />
            <input name="password" type={show ? "text" : "password"} required minLength={8} value={form.password} onChange={handleChange} placeholder="Min. 8 characters" className={authInput} />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-3.5 text-slate-400">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30 hover:opacity-95">
          Create account
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-400">
        Already have an account? <Link to="/login" className="font-semibold text-blue-400 hover:text-blue-300">Sign in</Link>
      </p>
    </AuthLayout>
  );
}