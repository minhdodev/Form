import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import { Mail, Lock, Apple, CircleHelp, User } from "lucide-react";
import { motion } from "framer-motion";

function BlueArtwork() {
  return (
    <div className="relative hidden md:block">
      {/* Background image with subtle dark overlay + glossy sweep */}
      <div className="absolute inset-0">
        <div
          className="h-full w-full bg-center bg-cover"
          style={{
            backgroundImage: "url('/src/assets/auth-art.jpg')",
          }}
        />
        {/* dark vignette */}
        <div className="absolute inset-0 bg-[#061a3d]/60" />
        {/* glossy conic sweep */}
        <div
          className="pointer-events-none absolute inset-0 mix-blend-screen opacity-70"
          style={{
            background:
              "conic-gradient(from_210deg_at_60%_40%,rgba(255,255,255,0.25),transparent_30deg,rgba(255,255,255,0.18)_60deg,transparent_120deg,rgba(255,255,255,0.1)_180deg,transparent_240deg)",
          }}
        />
      </div>
      {/* Glass copyright pill */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="rounded-2xl px-6 py-3 text-[11px] text-white/90 bg-white/10 backdrop-blur-md ring-1 ring-white/20 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)]">
          © 2025 Gradiator. All rights reserved.
        </div>
      </div>
    </div>
  );
}

// FIX: removed stray "()" that caused "Unexpected token" syntax error
function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="h-8 w-8 rounded-xl grid place-content-center bg-slate-900 text-white font-semibold">
        ★
      </div>
      <span className="text-xl font-semibold text-slate-900">Gradiator</span>
    </div>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("signin"); // 'signin' | 'signup'

  // controlled inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // fake async call
    await new Promise((r) => setTimeout(r, 700));

    // simple validations just to show state handling
    if (!email || !password || (mode === "signup" && !name)) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    // persist remember me in localStorage as a demo
    if (remember) localStorage.setItem("gradiator:user", email);
    else localStorage.removeItem("gradiator:user");

    setLoading(false);
    navigate("/dashboard", { replace: true, state: { email, mode } });
  };

  return (
    <div className="min-h-screen w-full bg-slate-950/90 flex items-center justify-center p-4">
      <div
        className="relative max-w-6xl w-full"
        style={{
          // soften outer glow more strongly to match screenshot
          filter: "saturate(1.1)",
        }}
      >
        <div className="absolute -inset-4 md:-inset-6 rounded-[34px] bg-gradient-to-b from-white/12 to-white/6 blur-2xl" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative grid grid-cols-1 md:grid-cols-2 rounded-[28px] overflow-hidden shadow-[0_50px_120px_-30px_rgba(2,6,23,0.65)] bg-white/95 backdrop-blur-xl supports-[backdrop-filter]:bg-white/85"
        >
          {/* LEFT: Form */}
          <div className="p-8 sm:p-10 md:p-12 lg:p-14">
            <Brand />

            <div className="mt-8">
              <h2 className="text-2xl font-semibold text-slate-900">
                {mode === "signin"
                  ? "Welcome Back Creative!"
                  : "Create Your Account"}
              </h2>
              <p className="text-slate-500 mt-1 text-sm">
                We are happy to see you {mode === "signin" ? "again" : "here"}
              </p>
            </div>

            {/* Tabs */}
            <div className="mt-6 inline-flex rounded-full bg-slate-100 p-1 text-sm ring-1 ring-slate-200">
              <button
                onClick={() => setMode("signin")}
                className={`px-5 py-2 rounded-full font-medium ${
                  mode === "signin"
                    ? "bg-white shadow-sm text-slate-900"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Sign in
              </button>
              <button
                onClick={() => setMode("signup")}
                className={`px-5 py-2 rounded-full font-medium ${
                  mode === "signup"
                    ? "bg-white shadow-sm text-slate-900"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Sign Up
              </button>
            </div>

            <form className="mt-8 space-y-4" onSubmit={onSubmit}>
              {mode === "signup" && (
                <label className="group relative block">
                  <span className="sr-only">Full name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full h-14 rounded-full border border-slate-200 bg-white/80 px-5 pl-12 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 text-slate-800 shadow-[inset_0_-1px_0_rgba(0,0,0,0.03)]"
                  />
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                </label>
              )}

              <label className="group relative block">
                <span className="sr-only">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full h-14 rounded-full border border-slate-200 bg-white/80 px-5 pl-12 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 text-slate-800 shadow-[inset_0_-1px_0_rgba(0,0,0,0.03)]"
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              </label>

              <label className="group relative block">
                <span className="sr-only">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-14 rounded-full border border-slate-200 bg-white/80 px-5 pl-12 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 text-slate-800 shadow-[inset_0_-1px_0_rgba(0,0,0,0.03)]"
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              </label>

              <div className="flex items-center justify-between text-sm">
                <label className="inline-flex items-center gap-2 select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-slate-600">Remember me</span>
                </label>
                <Link
                  to="/forgot"
                  className="text-blue-600 hover:underline inline-flex items-center gap-1"
                >
                  <CircleHelp className="h-4 w-4" />
                  Forgot Password?
                </Link>
              </div>

              {error && <p className="text-red-600 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 rounded-full py-3 font-semibold shadow-lg shadow-blue-600/25 bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-60"
              >
                {loading
                  ? "Processing..."
                  : mode === "signin"
                  ? "Login"
                  : "Create account"}
              </button>

              {/* Divider */}
              <div className="relative my-6">
                <div className="h-px bg-slate-200" />
                <span className="absolute inset-0 -top-3 mx-auto w-max bg-white/80 px-3 text-xs text-slate-400">
                  OR
                </span>
              </div>

              {/* Social auth */}
              <div className="space-y-3">
                <button
                  type="button"
                  className="w-full h-12 rounded-full py-3 font-semibold bg-black text-white inline-flex items-center justify-center gap-3 shadow-md hover:opacity-95"
                >
                  <Apple className="h-5 w-5" /> Continue with Apple
                </button>
                <button
                  type="button"
                  className="w-full h-12 rounded-full py-3 font-semibold border border-slate-300 bg-white/80 text-slate-800 inline-flex items-center justify-center gap-3 hover:bg-slate-50"
                >
                  <img
                    alt="google"
                    className="h-5 w-5"
                    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                  />
                  Continue with Google
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT: Artwork */}
          <BlueArtwork />
        </motion.div>
      </div>
    </div>
  );
}

function ForgotPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-screen w-full bg-slate-950/90 flex items-center justify-center p-4">
      <div className="max-w-lg w-full rounded-2xl bg-white/90 p-8 backdrop-blur shadow-2xl">
        <Brand />
        <h2 className="mt-6 text-2xl font-semibold text-slate-900">
          Reset your password
        </h2>
        <p className="text-slate-500 text-sm">
          Enter the email associated with your account and we will send you a
          reset link.
        </p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label className="group relative block">
            <span className="sr-only">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full h-14 rounded-full border border-slate-200 bg-white/80 px-5 pl-12 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 text-slate-800 shadow-[inset_0_-1px_0_rgba(0,0,0,0.03)]"
            />
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          </label>
          {sent && (
            <p className="text-green-600 text-sm">
              We sent a reset link to {email}.
            </p>
          )}
          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 rounded-full py-3 font-medium bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              Send link
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-full px-6 py-3 font-medium border border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              Back
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="min-h-screen grid place-items-center bg-slate-950 text-white p-6">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl font-semibold">You are in 🎉</h1>
        <p className="text-slate-300 mt-2">
          This is a placeholder dashboard route. Replace with your real app.
        </p>
        <Link
          to="/auth"
          className="inline-block mt-6 rounded-full bg-white text-slate-900 px-6 py-3 font-medium"
        >
          Log out
        </Link>
      </div>
    </div>
  );
}

// FIX: add missing AppRoutes to avoid ReferenceError when rendering <AppRoutes />
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/forgot" element={<ForgotPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<AuthPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
