import React, { useState } from "react";
import FooterNav from "../components/FooterNav";

export default function CreateAccount() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "",
  });

  const isValid =
    form.fullName.trim() &&
    form.phone.trim() &&
    form.email.trim() &&
    form.password.trim();

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Phone-like container */}
      <div
        className="content-wrap"
        style={{ justifyContent: "flex-start", paddingTop: 20 }}
      >
        <div className="w-full bg-gray-50 border border-gray-200 p-4 rounded-sm">
          {/* Heading */}
          <h2 className="title">Create your PopX account</h2>

          {/* Form */}
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-xs text-primary font-semibold">
                Full Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Marry Doe"
                value={form.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                className="mt-1 w-full border border-gray-200 rounded-md p-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-primary font-semibold">
                Phone number<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Marry Doe"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="mt-1 w-full border border-gray-200 rounded-md p-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-primary font-semibold">
                Email address<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Marry Doe"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="mt-1 w-full border border-gray-200 rounded-md p-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-primary font-semibold">
                Password<span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                placeholder="Marry Doe"
                value={form.password}
                onChange={(e) => handleChange("password", e.target.value)}
                className="mt-1 w-full border border-gray-200 rounded-md p-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-primary font-semibold">
                Company name
              </label>
              <input
                type="text"
                placeholder="Marry Doe"
                value={form.company}
                onChange={(e) => handleChange("company", e.target.value)}
                className="mt-1 w-full border border-gray-200 rounded-md p-2 text-sm"
              />
            </div>

            {/* Radio group */}
            <div>
              <label className="block text-xs text-primary font-semibold">
                Are you an Agency?<span className="text-red-500">*</span>
              </label>
              <div className="flex items-center mt-1 space-x-4">
                <label className="flex items-center space-x-1 text-sm">
                  <input
                    type="radio"
                    name="agency"
                    value="yes"
                    checked={form.isAgency === "yes"}
                    onChange={(e) => handleChange("isAgency", e.target.value)}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  <span>Yes</span>
                </label>
                <label className="flex items-center space-x-1 text-sm">
                  <input
                    type="radio"
                    name="agency"
                    value="no"
                    checked={form.isAgency === "no"}
                    onChange={(e) => handleChange("isAgency", e.target.value)}
                    className="text-purple-600 focus:ring-purple-500"
                  />
                  <span>No</span>
                </label>
              </div>
            </div>
          </div>

          {/* Button */}
          <button
            disabled={!isValid}
            className={`w-full mt-6 py-2 rounded-md text-sm font-medium ${
              isValid
                ? "btn-primary"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Create Account
          </button>
        </div>
      </div>

      {/* Footer navigation */}
      <FooterNav />
    </div>
  );
}
