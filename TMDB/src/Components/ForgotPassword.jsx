import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleVerify = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === data.email && u.pin === data.pin
    );

    if (!user) {
      alert("Invalid email or PIN");
      return;
    }

    localStorage.setItem("resetUserId", user.id);
    navigate("/reset-password");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 relative overflow-hidden">
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_60%)] blur-3xl"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl border border-white/20 p-6 md:p-8">
          <h2 className="text-2xl font-bold text-center text-white mb-6">
            Forgot Password
          </h2>

          <form onSubmit={handleSubmit(handleVerify)} className="space-y-5">
           
            <div>
              <input
                placeholder="Enter your email"
                className="w-full border border-white/20 bg-white/10 text-white placeholder-gray-300 px-4 py-3 rounded-xl"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s]+@[^\s]+\.[^\s]+$/,
                    message: "Invalid email format",
                  },
                })}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-400">
                  ⚠️ {errors.email.message}
                </p>
              )}
            </div>

            
            <div>
              <input
                placeholder="Enter 4 digit PIN"
                className="w-full border border-white/20 bg-white/10 text-white placeholder-gray-300 px-4 py-3 rounded-xl"
                {...register("pin", {
                  required: "PIN is required",
                  pattern: {
                    value: /^[0-9]{4}$/,
                    message: "PIN must be exactly 4 digits",
                  },
                })}
              />
              {errors.pin && (
                <p className="mt-1 text-sm text-red-400">
                  ⚠️ {errors.pin.message}
                </p>
              )}
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition">
              Verify
            </button>
          </form>

          <p className="text-center mt-4">
            <Link
              to="/login"
              className="text-blue-400 hover:text-blue-300"
            >
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
