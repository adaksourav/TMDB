import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

const ResetPassword = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordValue = watch("password");

  const validatePassword = (value) => {
    if (/\s/.test(value)) return "Password must not contain spaces";
    if (value.length < 6) return "Minimum 6 characters required";
    if (value.length > 15) return "Maximum 15 characters allowed";
    if (!/[A-Z]/.test(value)) return "At least one uppercase letter required";
    if (!/[a-z]/.test(value)) return "At least one lowercase letter required";
    if (!/[0-9]/.test(value)) return "At least one number required";
    if (!/[@$!%*?&]/.test(value))
      return "At least one special character required";
    return true;
  };

  const handleReset = (data) => {
    const userId = localStorage.getItem("resetUserId");
    if (!userId) {
      alert("Session expired");
      navigate("/login");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.id == userId ? { ...u, password: data.password } : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.removeItem("resetUserId");

    alert("Password reset successful");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 relative overflow-hidden">
  
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.18),transparent_60%)] blur-3xl"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl border border-white/20 p-6 md:p-8 space-y-5">
          <h2 className="text-2xl font-bold text-center text-white">
            Reset Password
          </h2>

          <form onSubmit={handleSubmit(handleReset)} className="space-y-5">
        
            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="New Password"
                  className="w-full border border-white/20 bg-white/10 text-white placeholder-gray-300 p-3 rounded-xl pr-12"
                  {...register("password", {
                    required: "Password is required",
                    validate: validatePassword,
                  })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-3 flex items-center text-gray-300 hover:text-white"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-sm text-red-400">
                  ⚠️ {errors.password.message}
                </p>
              )}
            </div>

           
            <div>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="w-full border border-white/20 bg-white/10 text-white placeholder-gray-300 p-3 rounded-xl pr-12"
                  {...register("confirmPassword", {
                    required: "Confirm password is required",
                    validate: (v) =>
                      v === passwordValue || "Passwords do not match",
                  })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-3 flex items-center text-gray-300 hover:text-white"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-400">
                  ⚠️ {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition">
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
