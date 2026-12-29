import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, ArrowRight } from "lucide-react";
import { apiRequest, notifyAuthChanged } from "../api";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await apiRequest("/auth/login", { method: "POST", body: JSON.stringify(form) });
      localStorage.setItem("ray_token", result.token);
      localStorage.setItem("ray_user", JSON.stringify(result.user));
      notifyAuthChanged();
      window.location.assign(result.user.role === "admin" ? "/admin" : "/");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[85vh] flex items-center justify-center bg-white px-4 py-16">
      <div className="w-full max-w-md bg-white border border-gray-200 p-8 sm:p-10 shadow-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#3d1f00]">
            Welcome Back
          </span>
          <h1 className="font-head text-2xl sm:text-3xl font-extrabold uppercase tracking-wider text-black mt-1">
            Sign In To RAY
          </h1>
          <p className="font-body text-xs text-gray-500 mt-2 tracking-wide">
            Enter your details to access your account and orders.
          </p>
        </div>

        {/* Form */}
        <form id="login-form" onSubmit={handleSubmit} className="space-y-5">
          {error && <p role="alert" className="text-xs font-semibold text-red-600">{error}</p>}
          {/* Email Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-bold uppercase tracking-wider text-black"
            >
              Email Address <span className="text-[#3d1f00]">*</span>
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                name="email"
                placeholder="you@example.com"
                id="email"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 text-black text-xs font-medium placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-200"
              />
              <Mail className="absolute left-3 top-3.5 size-4 text-gray-400" />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-xs font-bold uppercase tracking-wider text-black"
              >
                Password <span className="text-[#3d1f00]">*</span>
              </label>
              <a
                href="#"
                className="text-xs font-semibold text-gray-500 hover:text-[#3d1f00] transition-colors"
              >
                Forgot?
              </a>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={form.password}
                onChange={handleChange}
                name="password"
                placeholder="••••••••"
                id="password"
                className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 text-black text-xs font-medium placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-200"
              />
              <Lock className="absolute left-3 top-3.5 size-4 text-gray-400" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-black transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
          </div>

          {/* Action Button */}
          <button
            type="submit"
            className="mt-6 cursor-pointer w-full flex items-center justify-center gap-2 bg-black text-white font-bold py-3.5 px-4 hover:bg-[#3d1f00] active:scale-[0.98] transition-all duration-300 uppercase text-xs tracking-wider shadow-sm"
          >
            {loading ? "Signing In..." : "Sign In"} <ArrowRight className="size-4" />
          </button>
        </form>

        {/* Footer Link */}
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-500 font-medium">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-bold text-black hover:text-[#3d1f00] uppercase tracking-wider underline ml-1"
            >
              Create One
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;
