import React, { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

 
  useEffect(() => {
    reset({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      pin: "",
    });
  }, [location.pathname, reset]);

  const passwordValue = watch("password");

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

  const handleRegistration = (formData) => {
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    const isExistingUser = existingUsers.some(
      (user) => user.email === formData.email
    );

    if (isExistingUser) {
      alert("An account with this email already exists");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password,
      pin: formData.pin,
    };

    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    const userSession = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };

    localStorage.setItem("currentUser", JSON.stringify(userSession));
    localStorage.setItem("isLoggedIn", "true");

    window.dispatchEvent(new Event("auth-change"));

    alert(
      "Registration successful! Please remember your PIN. If you lose your password, this PIN will be required to reset it."
    );

    reset();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 relative overflow-hidden">
     
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_60%)] blur-3xl"></div>

      <div className="w-full max-w-md relative z-10">
       
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl border border-white/20 p-6 md:p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-4">
              <span className="text-2xl text-white font-bold">
                <img src="../src/images/logo.png" alt="logo" className="h-10" />
              </span>
            </div>
            <h2 className="text-3xl font-bold text-white">
              Create Account
            </h2>
            <p className="text-gray-300 mt-2">
              Join our community today
            </p>
          </div>

          <form
            onSubmit={handleSubmit(handleRegistration)}
            className="space-y-5"
            autoComplete="off"
          >
          
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Full Name
              </label>
              <input
                type="text"
                autoComplete="off"
                placeholder="Enter your full name"
                className={`w-full border rounded-xl px-4 py-3.5 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all ${
                  errors.name
                    ? "border-red-400 focus:ring-red-300"
                    : "border-white/20 focus:ring-blue-400 focus:border-blue-400"
                }`}
                {...register("name", {
                  required: "Full name is required",
                  maxLength: {
                    value: 20,
                    message: "Maximum 20 characters allowed",
                  },
                  pattern: {
                    value: /^[A-Za-z]+( [A-Za-z]+){0,3}$/,
                    message:
                      "Only letters allowed, max 3 spaces in middle, no start/end space",
                  },
                })}
              />
              {errors.name && (
                <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                  <span>⚠️</span> {errors.name.message}
                </p>
              )}
            </div>

           
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Email Address
              </label>
              <input
                type="email"
                autoComplete="new-email"
                placeholder="you@example.com"
                className={`w-full border rounded-xl px-4 py-3.5 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all ${
                  errors.email
                    ? "border-red-400 focus:ring-red-300"
                    : "border-white/20 focus:ring-blue-400 focus:border-blue-400"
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
                <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                  <span>⚠️</span> {errors.email.message}
                </p>
              )}
            </div>

         
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Create a strong password"
                  className={`w-full border rounded-xl px-4 py-3.5 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all pr-12 ${
                    errors.password
                      ? "border-red-400 focus:ring-red-300"
                      : "border-white/20 focus:ring-blue-400 focus:border-blue-400"
                  }`}
                  {...register("password", {
                    required: "Password is required",
                    validate: validatePassword,
                  })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 px-4 flex items-center text-gray-300 hover:text-white transition-colors"
                  onClick={() => setShowPassword((p) => !p)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>

             
              {errors.password && (
                <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                  <span>⚠️</span> {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  className={`w-full border rounded-xl px-4 py-3.5 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all pr-12 ${
                    errors.confirmPassword
                      ? "border-red-400 focus:ring-red-300"
                      : "border-white/20 focus:ring-blue-400 focus:border-blue-400"
                  }`}
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === passwordValue || "Passwords do not match",
                  })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 px-4 flex items-center text-gray-300 hover:text-white transition-colors"
                  onClick={() =>
                    setShowConfirmPassword((p) => !p)
                  }
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>
              </div>

           
              {errors.confirmPassword && (
                <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                  <span>⚠️</span> {errors.confirmPassword.message}
                </p>
              )}
            </div>

         
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Security PIN (4 digits)
              </label>
              <input
                type="password"
                autoComplete="new-password"
                placeholder="Enter 4 digit PIN"
                className={`w-full border rounded-xl px-4 py-3.5 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all ${
                  errors.pin
                    ? "border-red-400 focus:ring-red-300"
                    : "border-white/20 focus:ring-blue-400 focus:border-blue-400"
                }`}
                {...register("pin", {
                  required: "PIN is required",
                  pattern: {
                    value: /^[0-9]{4}$/,
                    message: "PIN must be exactly 4 digits",
                  },
                })}
              />
              {errors.pin && (
                <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                  <span>⚠️</span> {errors.pin.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-semibold py-3.5 rounded-xl hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              Create Account
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/20">
            <p className="text-center text-gray-300">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-400 font-semibold hover:text-blue-300 hover:underline transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
