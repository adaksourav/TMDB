import React from "react";
import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/")}
      className="
        px-4 py-2
        bg-blue-600 text-white
        rounded shadow
        hover:bg-blue-700
        transition
      "
    >
      ⬅ Back
    </button>
  );
};

export default BackButton;
