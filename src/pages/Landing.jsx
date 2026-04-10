import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Landing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn) {
      navigate("/account");
    }
  }, [navigate]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="w-[375px] bg-white p-6 rounded-lg shadow-md text-center">
        <h1 className="text-2xl font-bold mb-2">Welcome to PopX</h1>

        <p className="text-gray-500 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit
        </p>

        <button
          onClick={() => navigate("/register")}
          className="w-full bg-[#6C25FF] text-white py-2 rounded-md mb-3 cursor-pointer"
        >
          Create Account
        </button>

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-[#E5D9FF] text-[#6C25FF] py-2 rounded-md cursor-pointer"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default Landing;
