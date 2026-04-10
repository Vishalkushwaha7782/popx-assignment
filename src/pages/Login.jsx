import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email && password) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/account");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="w-[375px] bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-2">
          Signin to your PopX account
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit
        </p>

        {/* Email */}
        <div className="mb-4">
          <label className="text-xs text-purple-600">Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 outline-none focus:border-purple-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="text-xs text-purple-600">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 outline-none focus:border-purple-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          disabled={!email || !password}
          className={`w-full py-2 rounded-md text-white ${
            email && password
              ? "bg-[#6C25FF]"
              : "bg-gray-300 cursor-not-allowed"
          }`}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
