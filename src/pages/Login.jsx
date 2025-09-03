// src/pages/Login.jsx
import React, { useState } from "react";
import FooterNav from "../components/FooterNav";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isValid = email.trim() !== "" && password.trim() !== "";

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Top-aligned content inside the phone frame */}
      <div
        className="content-wrap"
        style={{ justifyContent: "flex-start", paddingTop: 20 }}
      >
        {/* Light panel with border (matches your XD) */}
        <div className="w-full bg-gray-50 border border-gray-200 p-4 rounded-sm">
          {/* Heading - top-left */}
          <h2 className="title">Signin to your PopX account</h2>
          <p className="subtitle">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit,
          </p>

          {/* Form */}
          <div className="mt-4">
            <label className="block text-xs text-primary font-semibold">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border border-gray-200 rounded-md p-2 text-sm"
            />

            <label className="block text-xs text-primary font-semibold mt-4">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border border-gray-200 rounded-md p-2 text-sm"
            />

            <button
              disabled={!isValid}
              className={`w-full mt-5 py-2 rounded-md text-sm font-medium ${
                isValid
                  ? "btn-primary"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Login
            </button>
          </div>
        </div>
      </div>

      {/* Footer navigation (home / prev / page counter / next) */}
      <FooterNav />
    </div>
  );
}
