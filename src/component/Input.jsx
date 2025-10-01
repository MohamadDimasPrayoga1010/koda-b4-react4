import React, { useState } from "react";

const Input = ({ type, ...props }) => {
  const [error, setError] = useState("");

  const validate = (value) => {
    if (type === "email") {
      if (!value.includes("@")) {
        setError("Email harus menggunakan '@'");
      } else {
        setError("");
      }
    }

    if (!value.match(/[0-9]/)) {
      setError("Password harus mengandung angka");
    } else {
      setError("");
    }
  };

  return (
    <>
      <input
        {...props}
        type={type}
        onChange={(e) => {
          validate(e.target.value);
        }}
        className="w-full mt-1 pl-3 pr-4 py-2.5 border border-gray-300 rounded-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition text-sm bg-white"
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </>
  );
};

export default Input;
