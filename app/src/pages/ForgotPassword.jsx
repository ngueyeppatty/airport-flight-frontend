import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, Unlock, AlertCircle, CheckCircle2 } from "lucide-react";
import AuthLayout, { authInput } from "../components/AuthLayout";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reset link for:", email); // later: call backend
    setSent(true);
  };

  return (
    <AuthLayout icon={Unlock}>
      <Link to="/login" className="absolute left-6 top-6 flex items-center gap-2 text-sm text-slate-400 hover:text-white">
        <ArrowLeft size={16} /> Back to login
      </Link>

      <h1 className="mt-6 text-center text-3xl font-extrabold text-white">
        Forgot <span className="text-blue-400">password?</span>
      </h1>
      <p className="mb-6 mt-1 text-center text-sm text-slate-400">No worries, we'll send you reset instructions</p>

      {sent ? (
        <div className="flex items-start gap-3 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
          <p>If <b>{email}</b> is registered, a reset link has been sent. Please check your inbox.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-blue-500/30 bg-blue-500/10 p-3 text-sm text-blue-200">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p>Enter your registered email address and we'll send you a link to reset your password.</p>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-400">Email address</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-3.5 text-slate-400" />
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={authInput} />
            </div>
          </div>
          <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30">
            Send reset link
          </button>
        </form>
      )}

      <p className="mt-5 text-center text-sm text-slate-400">
        Remembered it? <Link to="/login" className="font-semibold text-blue-400 hover:text-blue-300">Sign in</Link>
      </p>
    </AuthLayout>
  );
}