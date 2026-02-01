import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Feedback() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feedback stored successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 relative overflow-hidden">
    
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_60%)] blur-3xl"></div>

      <div className="w-full max-w-sm relative z-10">
        
        <form
          onSubmit={handleSubmit}
          className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl border border-white/20 p-6 space-y-4"
        >
          <h2 className="text-2xl font-bold text-center text-white">
            Feedback
          </h2>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            required
            className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" className="text-black">
              Select Rating
            </option>
            <option value="1" className="text-black">
              1 - Poor
            </option>
            <option value="2" className="text-black">
              2 - Fair
            </option>
            <option value="3" className="text-black">
              3 - Good
            </option>
            <option value="4" className="text-black">
              4 - Very Good
            </option>
            <option value="5" className="text-black">
              5 - Excellent
            </option>
          </select>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition shadow-lg"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
