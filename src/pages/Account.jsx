import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Account = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="w-[375px] bg-white min-h-screen">
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-lg font-semibold cursor-pointer">
            Account Settings
          </h2>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="text-sm text-red-500 cursor-pointer"
          >
            Logout
          </button>
        </div>

        {/* Profile Section */}
        <div className="p-4 flex items-center gap-4">
          {/* Profile Image */}
          <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center text-gray-600">
            M
          </div>

          {/* User Info */}
          <div>
            <h3 className="font-semibold">Marry Doe</h3>
            <p className="text-sm text-gray-500">marrydoe@gmail.com</p>
          </div>
        </div>

        {/* Description */}
        <div className="px-4">
          <p className="text-sm text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
            erat.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Account;
