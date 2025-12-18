import { useState } from "react";
import RightSideLoginPage from "./RightSIdeLoginPage";
import GoogleAuthPage from "./GoogleAuthPage";
import { validate } from "../lib/validator";
import { useAuthStore } from "../store/useAuthStore";
// import toast from 'react-hot-toast';

const AuthSplit = () => {
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);

  const { login, signup } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const isValid = validate(formData, mode); // ✅ pass data

    if (!isValid) {
      setLoading(false); // ✅ reset loading
      return;
    }

    if (mode === "login") {
      await login(formData);
    } else {
      console.log(formData)
      await signup(formData);
    }
    // Simulate API call
    setTimeout(() => setLoading(false), 2000);
  };

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="flex max-h-[calc(100vh-4rem)]  bg-linear-to-br from-slate-50 to-slate-100">
      {/* LEFT – AUTH SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative z-10">
        <div className="w-full max-w-md">
          {/* Toggle */}
          <div className="flex gap-2 mb-8 p-1.5 bg-slate-200 rounded-xl">
            <button
              onClick={() => setMode("login")}
              className={`flex-1 py-2.5 px-4 rounded-lg font-medium transition-all duration-300 ${
                mode === "login"
                  ? "bg-white text-slate-900 shadow-md shadow-slate-300/50"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setMode("signup")}
              className={`flex-1 py-2.5 px-4 rounded-lg font-medium transition-all duration-300 ${
                mode === "signup"
                  ? "bg-white text-slate-900 shadow-md shadow-slate-300/50"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              {mode === "login" ? "Welcome back 👋" : "Create your account"}
            </h2>
            <p className="text-slate-600">
              {mode === "login"
                ? "Enter your credentials to access your account"
                : "Join thousands of teams already using ChatPro"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === "signup" && (
              <div className="animate-fadeIn">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>
                <input
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  name="fullname"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-white text-black border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 "
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"          // ✅ REQUIRED
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-white text-black border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 "
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <input
                value={formData.password}
                onChange={handleChange}
                name="password"
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-white text-black border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 "
                required
              />
            </div>

            {mode === "login" && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-600">Remember me</span>
                </label>
                <a
                  href="#"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Forgot password?
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Processing...
                </span>
              ) : mode === "login" ? (
                "Sign In"
              ) : (
                "Get Started"
              )}
            </button>
          </form>
          {/* <GoogleAuthPage/> */}
        </div>
      </div>

      {/* RIGHT – CREATIVE / BRAND SIDE */}
      <RightSideLoginPage />

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default AuthSplit;
