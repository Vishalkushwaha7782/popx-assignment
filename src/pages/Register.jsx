import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
  });

  const [agency, setAgency] = useState("yes");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = () => {
    const { fullName, phone, email, password } = formData;

    if (fullName && phone && email && password) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/account");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="w-[375px] bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Create your PopX account</h2>

        {/* Inputs */}
        <div className="mb-3">
          <label className="text-xs text-purple-600">Full Name *</label>
          <input
            type="text"
            name="fullName"
            placeholder="Marry Doe"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 outline-none focus:border-purple-600"
          />
        </div>

        <div className="mb-3">
          <label className="text-xs text-purple-600">Phone number *</label>
          <input
            type="text"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 outline-none focus:border-purple-600"
          />
        </div>

        <div className="mb-3">
          <label className="text-xs text-purple-600">Email address *</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 outline-none focus:border-purple-600"
          />
        </div>

        <div className="mb-3">
          <label className="text-xs text-purple-600">Password *</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 outline-none focus:border-purple-600"
          />
        </div>

        <div className="mb-3">
          <label className="text-xs text-purple-600">Company name</label>
          <input
            type="text"
            name="company"
            placeholder="Enter company name"
            value={formData.company}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 outline-none focus:border-purple-600"
          />
        </div>

        {/* Radio */}
        <div className="mb-4">
          <p className="text-sm mb-2">Are you an Agency?</p>

          <div className="flex gap-4">
            <label className="flex items-center gap-1">
              <input
                type="radio"
                checked={agency === "yes"}
                onChange={() => setAgency("yes")}
              />
              Yes
            </label>

            <label className="flex items-center gap-1">
              <input
                type="radio"
                checked={agency === "no"}
                onChange={() => setAgency("no")}
              />
              No
            </label>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={handleRegister}
          disabled={
            !formData.fullName ||
            !formData.phone ||
            !formData.email ||
            !formData.password
          }
          className={`w-full py-2 rounded-md text-white cursor-pointer ${
            formData.fullName &&
            formData.phone &&
            formData.email &&
            formData.password
              ? "bg-[#6C25FF]"
              : "bg-gray-300 cursor-not-allowed"
          }`}
        >
          Create Account
        </button>
      </div>
    </div>
  );
};

export default Register;
