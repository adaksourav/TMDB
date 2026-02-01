import React, { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    reset();
  }, [location.pathname, reset]);

  const validatePassword = (value) => {
    if (/\s/.test(value)) return "Password must not contain spaces";
    if (value.length < 6) return "Minimum 6 characters required";
    if (value.length > 15) return "Maximum 15 characters allowed";
    if (!/[A-Z]/.test(value)) return "At least one uppercase letter required";
    if (!/[a-z]/.test(value)) return "At least one lowercase letter required";
    if (!/[0-9]/.test(value)) return "At least one number required";
    if (!/[@$!%*?&]/.test(value))
      return "At least one special character (@$!%*?&) required";
    return true;
  };

  const handleLogin = async (formData) => {
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 300));

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === formData.email && u.password === formData.password
    );

    if (!user) {
      alert("Invalid email or password");
      setIsLoading(false);
      return;
    }

    const userSession = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    localStorage.setItem("currentUser", JSON.stringify(userSession));
    localStorage.setItem("isLoggedIn", "true");

    window.dispatchEvent(new Event("auth-change"));

    setIsLoading(false);
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 relative overflow-hidden">
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_60%)] blur-3xl"></div>

      <div className="w-full max-w-md relative z-10">
        
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl border border-white/20 p-6 md:p-8">
        
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
              <img
                src="../src/images/logo.png"
                alt="logo"
                className="h-10"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>

            <h2 className="text-3xl font-bold text-white">
              Welcome Back
            </h2>
            <p className="text-gray-300 mt-2">
              Sign in to your account
            </p>
          </div>

          
          <form
            onSubmit={handleSubmit(handleLogin)}
            className="space-y-6"
            autoComplete="off"
          >
          
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                autoComplete="off"
                className={`w-full border rounded-xl px-4 py-3.5 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 transition-all ${
                  errors.email
                    ? "border-red-400 focus:ring-red-300"
                    : "border-white/20 focus:ring-indigo-400"
                }`}
                {...register("email", {
                  required: "Email address is required",
                  pattern: {
                    value: /^[^\s]+@[^\s]+\.[^\s]+$/,
                    message: "Email must not contain spaces",
                  },
                })}
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-400">
                  ⚠️ {errors.email.message}
                </p>
              )}
            </div>

           
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-200">
                  Password
                </label>
                <button
                  type="button"
                  className="text-sm text-indigo-400 hover:text-indigo-300"
                  onClick={() => navigate("/forgot-password")}
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="new-password"
                  className={`w-full border rounded-xl px-4 py-3.5 pr-12 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 transition-all ${
                    errors.password
                      ? "border-red-400 focus:ring-red-300"
                      : "border-white/20 focus:ring-indigo-400"
                  }`}
                  {...register("password", {
                    required: "Password is required",
                    validate: validatePassword,
                  })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 px-4 flex items-center text-gray-300 hover:text-white"
                  onClick={() => setShowPassword((p) => !p)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>

              
              {errors.password && (
                <p className="mt-2 text-sm text-red-400">
                  ⚠️ {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="rememberMe"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-white/20 rounded bg-black"
                {...register("rememberMe")}
              />
              <label
                htmlFor="rememberMe"
                className="ml-2 block text-sm text-gray-300"
              >
                Remember me
              </label>
            </div>

         
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 shadow-lg ${
                isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

      
          <div className="mt-8 pt-6 border-t border-white/20">
            <p className="text-center text-gray-300">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-indigo-400 font-semibold hover:text-indigo-300 hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
