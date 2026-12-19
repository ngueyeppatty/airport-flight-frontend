import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import AuthLayout, { authInput } from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  
  const result = await login(email, password);
  console.log("Login result:", result);  // <-- ADD THIS
  
  if (result.ok) {
    console.log("Navigating to dashboard...");  // <-- ADD THIS
    navigate("/dashboard");
  } else {
    setError(result.message);
  }
};

  return (
    <AuthLayout>
      <h1 className="text-center text-3xl font-extrabold text-white">
        Welcome <span className="text-blue-400">back</span>
      </h1>
      <p className="mb-6 mt-1 text-center text-sm text-slate-400">Sign in to continue to your account</p>

      <div className="my-5 flex items-center gap-3 text-xs text-slate-500">
        <div className="h-px flex-1 bg-slate-700" /> or continue with email <div className="h-px flex-1 bg-slate-700" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-400">Email address</label>
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-3.5 text-slate-400" />
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={authInput} />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-400">Password</label>
          <div className="relative">
            <Lock size={18} className="absolute left-4 top-3.5 text-slate-400" />
            <input type={show ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className={authInput} />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-3.5 text-slate-400">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {error && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">{error}</p>}

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-slate-400">
            <input type="checkbox" className="rounded border-slate-600 bg-slate-800" /> Remember me
          </label>
          <Link to="/forgot-password" className="font-medium text-blue-400 hover:text-blue-300">Forgot password?</Link>
        </div>

        <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30 hover:opacity-95">
          Sign in
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-400">
        Don't have an account? <Link to="/register" className="font-semibold text-blue-400 hover:text-blue-300">Create one free</Link>
      </p>
      <p className="mt-4 rounded-lg bg-blue-500/10 px-3 py-2 text-center text-xs text-blue-300">
        Test login: superadmin@skyvista.com / Admin123!
      </p>
    </AuthLayout>
  );
}