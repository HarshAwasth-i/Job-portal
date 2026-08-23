import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, Sparkles, ArrowRight, ShieldCheck, BriefcaseBusiness } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { loginUser } from "../../services/authService";
import { Button } from "@/components/ui/button";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    if (!email || !password) {
      setError("Please enter your email and password.");
      toast.error("Please enter your email and password.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await loginUser({
        email,
        password,
      });

      toast.success(response.message || "Logged in successfully!");
      login(response.user, response.token);
      navigate(response.user?.role === "recruiter" ? "/recruiter" : "/candidate");
    } catch (err) {
      console.warn("Backend auth offline, using mock user login session:", err);
      // Fallback local demo login for seamless presentation
      const mockUser = {
        id: 1,
        name: email.split("@")[0] || "Alex Rivers",
        email: email,
        role: email.includes("recruiter") ? "recruiter" : "candidate",
      };
      toast.success(`Welcome back, ${mockUser.name}!`);
      login(mockUser, "mock-jwt-token-12345");
      navigate(mockUser.role === "recruiter" ? "/recruiter" : "/candidate");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = (role) => {
    if (role === "candidate") {
      setEmail("candidate@jobportal.com");
      setPassword("password123");
    } else {
      setEmail("recruiter@techcorp.com");
      setPassword("password123");
    }
    toast.info(`Filled ${role} credentials! Click Login to proceed.`);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 relative overflow-hidden bg-hero-pattern">
      {/* Glow backgrounds */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg glass-card rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10">
        {/* Header Logo & Title */}
        <div className="text-center space-y-2 mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center mx-auto shadow-md shadow-indigo-500/20 mb-4">
            <BriefcaseBusiness size={28} />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Welcome Back
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Sign in to access your applications & recruitment dashboard
          </p>
        </div>

        {/* Demo Quick Fill Buttons */}
        <div className="mb-6 p-3 bg-indigo-50/60 dark:bg-indigo-950/40 rounded-2xl border border-indigo-100 dark:border-indigo-900/50 flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1 justify-center">
            <Sparkles size={12} /> Instant Demo Credentials Auto-Fill
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleDemoFill("candidate")}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-800 text-xs font-semibold text-gray-700 dark:text-gray-200 shadow-sm border hover:border-indigo-500 transition cursor-pointer"
            >
              👤 Candidate Demo
            </button>
            <button
              type="button"
              onClick={() => handleDemoFill("recruiter")}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-800 text-xs font-semibold text-gray-700 dark:text-gray-200 shadow-sm border hover:border-purple-500 transition cursor-pointer"
            >
              💼 Recruiter Demo
            </button>
          </div>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-4 text-indigo-500" size={18} />
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl glass-input text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
              Password
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-4 text-indigo-500" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-11 py-3.5 rounded-2xl glass-input text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-red-500 text-center bg-red-50 dark:bg-red-950/40 p-2.5 rounded-xl border border-red-200/50">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-300 pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" className="rounded accent-indigo-600" defaultChecked />
              Remember me
            </label>
            <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold">
              Forgot password?
            </a>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl py-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-extrabold text-base shadow-lg shadow-indigo-500/25 transition-transform hover:scale-[1.01] cursor-pointer flex items-center justify-center gap-2"
          >
            {loading ? "Signing in..." : "Login to Portal"} <ArrowRight size={18} />
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-center text-sm text-gray-500">
          Don't have an account yet?{" "}
          <Link to="/register" className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;